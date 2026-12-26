import { getPage, InspectError, parseAddress, type Page } from "./fetch.ts";
import { parseRobots } from "./robots.ts";
import { readPage, runRules, type Read } from "./rules.ts";
import { areas, type AreaId, type Finding, type Report } from "./types.ts";

export { InspectError, parseAddress } from "./fetch.ts";
export type { Finding, Report } from "./types.ts";

type Options = { maxPages?: number; allowLocal?: boolean; label?: string; budget?: number };

/** Checks that don’t depend on seeing the finished page. */
const READABLE = new Set(["robots", "noindex", "sitemap", "response", "weight", "viewport", "https", "lang"]);

const USEFUL = /contact|about|service|menu|book|tour|safari|price|pricing|product|shop|work|project/i;
const SKIP = /\.(?:jpe?g|png|gif|webp|svg|pdf|zip|mp4|mp3|docx?|xlsx?|css|js|xml|json|ico)$/i;

export async function inspect(input: string, options: Options = {}): Promise<Report> {
  const { maxPages = 5, allowLocal = false, label, budget = 25_000 } = options;
  const ends = Date.now() + budget;
  const typed = parseAddress(input, allowLocal);
  const get = (url: URL) => getPage(url, allowLocal, Math.min(8000, Math.max(1, ends - Date.now())));

  let first: Page;
  try {
    first = await get(typed);
  } catch (error) {
    // Older sites may answer only over http. Try it when no scheme was typed.
    if (/^https?:/i.test(input.trim())) throw error;
    first = await get(new URL(typed.href.replace(/^https:/, "http:"))).catch(() => { throw error; });
  }
  if ([401, 403, 429, 503].includes(first.status))
    throw new InspectError("This website blocks automated checks. Send it to us and we’ll look at it by hand.");
  if (first.status >= 400) throw new InspectError(`That page answered with an error (${first.status}). Check the address and try again.`);
  if (!/html/i.test(first.type)) throw new InspectError("That address isn’t a web page. Try your homepage.");

  const origin = new URL(first.url).origin;
  const [robotsPage, sitemapPage] = await Promise.all(
    ["/robots.txt", "/sitemap.xml"].map((path) => get(new URL(path, origin)).catch(() => null)),
  );
  const robotsText = robotsPage?.status === 200 && !/html/i.test(robotsPage.type) ? robotsPage.body : "";
  const robots = parseRobots(robotsText);
  const hasSitemap = robots.sitemaps.length > 0 ||
    Boolean(sitemapPage?.status === 200 && /<(?:urlset|sitemapindex)[\s>]/i.test(sitemapPage.body));

  const pages: Read[] = [readPage(first)];
  const seen = new Set([key(first.url), key(typed.href)]);
  const queue: URL[] = [];
  const broken: string[] = [];
  const collect = (read: Read) => {
    for (const link of read.links) {
      let url: URL;
      try {
        url = new URL(link.href, read.page.url);
      } catch {
        continue;
      }
      if (url.origin !== origin || SKIP.test(url.pathname) || seen.has(key(url.href))) continue;
      seen.add(key(url.href));
      url.hash = "";
      if (robots.allows(url.pathname + url.search, "WebsiteInspection")) queue.push(url);
    }
    queue.sort((a, b) => Number(USEFUL.test(b.pathname)) - Number(USEFUL.test(a.pathname)));
  };
  collect(pages[0]);

  while (queue.length && pages.length < maxPages && Date.now() < ends - 1000) {
    const batch = queue.splice(0, Math.min(4, maxPages - pages.length));
    const replies = await Promise.all(batch.map((url) => get(url).catch(() => null)));
    replies.forEach((reply, i) => {
      if (!reply) return;
      if (reply.status === 404 || reply.status === 410) return void broken.push(batch[i].pathname);
      if (reply.status !== 200 || !/html/i.test(reply.type) || new URL(reply.url).origin !== origin) return;
      if (reply.redirected && pages.some((p) => key(p.page.url) === key(reply.url))) return;
      seen.add(key(reply.url));
      const read = readPage(reply);
      pages.push(read);
      collect(read);
    });
  }

  // Such a page reaches us almost empty. Saying "no phone number" would be a guess, so we don’t.
  const limited = pages[0].words < 60 && pages[0].scripts > 2;
  const findings = rank(runRules({
    pages,
    googleAllowed: robots.allows(new URL(first.url).pathname, "Googlebot"),
    hasSitemap,
    broken,
    overNetwork: !allowLocal,
  }).map((f) => (limited && !READABLE.has(f.id) ? { ...f, status: "not-checked" as const } : f)));
  return {
    address: label ?? first.url,
    checkedAt: new Date().toISOString(),
    pages: pages.map((p) => p.path),
    ...scores(findings),
    findings,
    ...(limited ? { limited } : {}),
  };
}

function key(href: string): string {
  const url = new URL(href);
  return `${url.host.replace(/^www\./, "")}${url.pathname.replace(/\/(?:index\.html?)?$/, "")}${url.search}`;
}

const severity = { fail: 2, partly: 1, pass: 0, "not-checked": -1 } as const;

/** Problems first. Among them, the most effect for the least effort. */
export function rank(findings: Finding[]): Finding[] {
  const value = (f: Finding) => (severity[f.status] <= 0 ? severity[f.status] : severity[f.status] * f.effect * 10 - f.effort);
  return [...findings].sort((a, b) => value(b) - value(a));
}

export function scores(findings: Finding[]): Pick<Report, "score" | "areaScores"> {
  const parts = (Object.keys(areas) as AreaId[]).map((id) => {
    const counted = findings.filter((f) => f.area === id && f.status !== "not-checked");
    const possible = counted.reduce((n, f) => n + f.effect, 0);
    const earned = counted.reduce((n, f) => n + (f.status === "pass" ? f.effect : f.status === "partly" ? f.effect / 2 : 0), 0);
    return { id, exact: possible ? (earned / possible) * areas[id].weight : areas[id].weight, outOf: areas[id].weight };
  });
  const areaScores = parts.map(({ id, exact, outOf }) => ({ id, score: Math.round(exact), outOf }));
  return { areaScores, score: areaScores.reduce((n, a) => n + a.score, 0) };
}
