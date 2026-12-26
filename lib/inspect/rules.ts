/**
 * Fixed rules. Each one states what it measured, so no score depends on a guess.
 */
import { SAXParser } from "parse5-sax-parser";
import type { Page } from "./fetch.ts";
import type { AreaId, Finding, Status } from "./types.ts";

export type Read = {
  page: Page;
  path: string;
  title: string;
  description: string;
  text: string;
  words: number;
  h1: string[];
  links: { href: string; text: string }[];
  images: { total: number; noAlt: number; noSize: number };
  viewport: string;
  noindex: boolean;
  lang: string;
  forms: number;
  headScripts: number;
  scripts: number;
  schema: string;
  hasAddressTag: boolean;
};

const clean = (s: string) => s.replace(/\s+/g, " ").trim();

const HIDDEN = new Set(["script", "style", "noscript", "template", "svg", "iframe"]);

/**
 * Reads the page as a stream of tags and never builds a tree,
 * so a hostile, deeply nested page can’t tie up the server.
 */
export function readPage(page: Page): Read {
  const read: Read = {
    page, path: new URL(page.url).pathname, title: "", description: "", text: "", words: 0, h1: [], links: [],
    images: { total: 0, noAlt: 0, noSize: 0 }, viewport: "", noindex: false, lang: "", forms: 0, headScripts: 0,
    scripts: 0, schema: "", hasAddressTag: false,
  };
  const body: string[] = [];
  let robots = page.robotsHeader;
  let hidden = 0;
  let inHead = true;
  let titles = 0;
  let inTitle = false;
  let inSchema = false;
  let inForm = false;
  let formCounted = false;
  let heading: string[] | null = null;
  let link: { href: string; label: string; text: string[] } | null = null;

  const closeLink = () => {
    if (link) read.links.push({ href: link.href, text: clean(link.text.join("")) || link.label });
    link = null;
  };
  const closeHeading = () => {
    if (heading) read.h1.push(clean(heading.join("")));
    heading = null;
  };

  const parser = new SAXParser();
  parser.on("startTag", ({ tagName, attrs, selfClosing }) => {
    const attr = (name: string) => attrs.find((a) => a.name === name)?.value;
    if (tagName === "html") read.lang = attr("lang")?.trim() ?? "";
    if (tagName === "body") inHead = false;
    if (tagName === "script") {
      read.scripts++;
      const type = (attr("type") ?? "").toLowerCase();
      inSchema = type === "application/ld+json";
      if (inHead && attr("src") && attr("async") === undefined && attr("defer") === undefined && type !== "module") read.headScripts++;
    }
    if (HIDDEN.has(tagName) && !selfClosing) hidden++;
    if (hidden) return;
    body.push(" ");
    if (tagName === "title" && titles++ === 0) inTitle = true;
    if (tagName === "meta") {
      const name = (attr("name") ?? "").toLowerCase();
      const content = attr("content") ?? "";
      if (name === "description") read.description ||= clean(content);
      if (name === "viewport") read.viewport ||= content;
      if (name === "robots" || name === "googlebot") robots += `,${content}`;
    }
    if (tagName === "h1") { closeHeading(); heading = []; }
    if (tagName === "a") {
      closeLink();
      const href = attr("href")?.trim();
      if (href) link = { href, label: clean(attr("aria-label") ?? ""), text: [] };
    }
    if (tagName === "img") {
      read.images.total++;
      if (attr("alt") === undefined) read.images.noAlt++;
      if (!attr("width") && !attr("height") && !/aspect-ratio|height/.test(attr("style") ?? "")) read.images.noSize++;
    }
    if (tagName === "form") { inForm = true; formCounted = false; }
    const type = (attr("type") ?? "").toLowerCase();
    if (inForm && !formCounted && (tagName === "textarea" || (tagName === "input" && (type === "email" || type === "tel")))) {
      read.forms++;
      formCounted = true;
    }
    if (tagName === "address") read.hasAddressTag = true;
  });
  parser.on("endTag", ({ tagName }) => {
    if (HIDDEN.has(tagName)) {
      hidden = Math.max(0, hidden - 1);
      inSchema = false;
      return;
    }
    if (hidden) return;
    body.push(" ");
    if (tagName === "head") inHead = false;
    if (tagName === "title") inTitle = false;
    if (tagName === "h1") closeHeading();
    if (tagName === "a") closeLink();
    if (tagName === "form") inForm = false;
  });
  parser.on("text", ({ text }) => {
    if (inSchema && read.schema.length < 200_000) read.schema += text;
    if (hidden) return;
    if (inTitle) { read.title += text; return; }
    body.push(text);
    heading?.push(text);
    link?.text.push(text);
  });
  parser.end(page.body);
  closeHeading();
  closeLink();

  read.title = clean(read.title);
  read.noindex = /\bnoindex\b|\bnone\b/i.test(robots);
  read.text = clean(body.join(""));
  read.words = read.text ? read.text.split(" ").length : 0;
  return read;
}

export type Context = {
  pages: Read[];
  googleAllowed: boolean;
  hasSitemap: boolean;
  broken: string[];
  /** False for a copy on this computer, where speed and security say nothing. */
  overNetwork: boolean;
};

const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;
const quote = (s: string, max = 90) => `“${s.length > max ? `${s.slice(0, max).trimEnd()}…` : s}”`;
const PHONE = /(?:\+|\b00)?\(?\d{2,4}\)?[\s.-]\d{3}[\s.-]?\d{3,4}\b|\+\d{9,14}\b/;
const ACTION = /\b(book|reserve|order|enquire|inquire|enquiry|inquiry|get a quote|request a quote|contact|call|whatsapp|buy|schedule|get in touch|plan (your|my))\b/i;

export function runRules(c: Context): Finding[] {
  const home = c.pages[0];
  const all = c.pages;
  const found: Finding[] = [];
  const add = (
    area: AreaId, id: string, status: Status,
    [effect, effort]: [1 | 2 | 3, 1 | 2 | 3],
    title: string, evidence: string, why: string, fix: string, page = home.path,
  ) => found.push({ area, id, status, effect, effort, title, evidence, why, fix, page });
  const share = (bad: number, of: number): Status => (bad === 0 ? "pass" : bad / of < 0.5 ? "partly" : "fail");

  // Can Google read it
  add("google", "robots", c.googleAllowed ? "pass" : "fail", [3, 1],
    c.googleAllowed ? "Google is allowed to visit the site" : "The site tells Google to stay away",
    c.googleAllowed ? "robots.txt doesn’t block the homepage" : "robots.txt blocks Googlebot from the homepage",
    "A blocked homepage can’t be read, so it rarely appears properly in search.",
    "Remove the rule that blocks Google in robots.txt.", "/robots.txt");

  const hidden = all.filter((p) => p.noindex);
  add("google", "noindex", home.noindex ? "fail" : share(hidden.length, all.length), [3, 1],
    hidden.length ? "Some pages are hidden from search" : "Pages may appear in search",
    hidden.length ? `${plural(hidden.length, "page")} marked “noindex”` : `No “noindex” marks on ${plural(all.length, "page")}`,
    "Google leaves out any page that carries this mark.",
    "Remove “noindex” from every page customers should find.", hidden[0]?.path);

  const noTitle = all.filter((p) => !p.title);
  const seen = new Map<string, number>();
  all.forEach((p) => p.title && seen.set(p.title, (seen.get(p.title) ?? 0) + 1));
  const repeated = [...seen].find(([, n]) => n > 1);
  add("google", "titles", noTitle.length ? share(noTitle.length, all.length) : repeated ? "partly" : "pass", [3, 1],
    noTitle.length ? "Pages are missing a search title" : repeated ? "Several pages share the same search title" : "Every page has its own search title",
    noTitle.length ? `No title on ${plural(noTitle.length, "page")}` : repeated ? `${quote(repeated[0])} is used on ${repeated[1]} pages` : quote(home.title),
    "The title is usually the blue line people tap in Google.",
    "Give each page a title that names the service and the place.", noTitle[0]?.path);

  const noDescription = all.filter((p) => !p.description);
  add("google", "descriptions", share(noDescription.length, all.length), [2, 1],
    noDescription.length ? "Search descriptions are missing" : "Every page has a search description",
    noDescription.length ? `No description on ${noDescription.length} of ${plural(all.length, "page")}` : quote(home.description),
    "Google often shows this text under the title. Without it, Google picks its own.",
    "Write one or two sentences for each page that say what you offer and where.", noDescription[0]?.path);

  add("google", "sitemap", c.hasSitemap ? "pass" : "fail", [1, 1],
    c.hasSitemap ? "The site has a list of pages for Google" : "There is no list of pages for Google",
    c.hasSitemap ? "A sitemap was found" : "No sitemap at /sitemap.xml or in robots.txt",
    "A sitemap helps Google find new and deeper pages.",
    "Publish a sitemap and submit it in Google Search Console.", "/sitemap.xml");

  add("google", "broken", c.broken.length ? "fail" : "pass", [2, 1],
    c.broken.length ? "A link on the site is broken" : "The links we followed work",
    c.broken.length ? c.broken.slice(0, 3).join(", ") : `${plural(all.length, "page")} opened correctly`,
    "Broken links lose customers and waste Google’s visit.",
    "Fix the link, or redirect the old address to the right page.");

  // Speed and phones
  const badViewport = all.filter((p) => !/width\s*=\s*device-width/i.test(p.viewport));
  add("speed", "viewport", share(badViewport.length, all.length), [3, 2],
    badViewport.length ? "Pages aren’t set up for phones" : "Pages are set up for phones",
    badViewport.length ? `No phone layout setting on ${plural(badViewport.length, "page")}` : "The phone layout setting is present",
    "Without it, a phone shows a tiny version of the desktop page.",
    "Add the viewport setting and check each page on a small phone.", badViewport[0]?.path);

  const ms = home.page.ms;
  add("speed", "response", !c.overNetwork ? "not-checked" : ms <= 800 ? "pass" : ms <= 1800 ? "partly" : "fail", [2, 3],
    !c.overNetwork ? "Server speed" : ms <= 800 ? "The server answers quickly" : "The server is slow to answer",
    c.overNetwork ? `First answer after ${(ms / 1000).toFixed(1)} seconds from our server` : "Measured on a local copy, so not scored",
    "Nothing can appear until the server answers.",
    "Use faster hosting or caching, then measure again.");

  const kb = Math.round(Buffer.byteLength(home.page.body) / 1024);
  add("speed", "weight", kb <= 200 ? "pass" : kb <= 500 ? "partly" : "fail", [2, 2],
    kb <= 200 ? "The homepage code is a sensible size" : "The homepage code is heavy",
    `${kb} KB before images and scripts`,
    "Heavy pages cost more data and take longer on a weak connection.",
    "Remove unused builder code and embedded data.");

  const blocking = home.headScripts;
  add("speed", "scripts", blocking <= 1 ? "pass" : blocking <= 4 ? "partly" : "fail", [2, 2],
    blocking <= 1 ? "Scripts don’t hold up the page" : "Scripts hold up the page",
    `${plural(blocking, "script")} must load before the page appears`,
    "The visitor waits while each one downloads.",
    "Load scripts after the content, and remove any you don’t use.");

  const imgs = all.reduce((n, p) => n + p.images.total, 0);
  const unsized = all.reduce((n, p) => n + p.images.noSize, 0);
  add("speed", "image-size", !imgs ? "not-checked" : share(unsized, imgs), [1, 1],
    unsized ? "Images make the page jump while loading" : "Images reserve their space",
    imgs ? `${unsized} of ${plural(imgs, "image")} have no width or height` : "No images found",
    "Text moves as images arrive, and people tap the wrong thing.",
    "Set a width and height on every image.");

  // Content
  const noH1 = all.filter((p) => !p.h1.some(Boolean));
  add("content", "h1", share(noH1.length, all.length), [2, 1],
    noH1.length ? "Pages have no main heading" : "Every page has a main heading",
    noH1.length ? `Missing on ${plural(noH1.length, "page")}` : quote(home.h1.find(Boolean) ?? ""),
    "The main heading tells people and Google what the page is about.",
    "Add one clear heading that says what the page offers.", noH1[0]?.path);

  // Contact and policy pages are meant to be short.
  const thin = all.filter((p) => p.words < 150 && !/contact|login|cart|privacy|terms/i.test(p.path));
  add("content", "thin", share(thin.length, all.length), [3, 3],
    thin.length ? "Some pages say very little" : "Pages have enough to read",
    thin.length ? `${plural(thin.length, "page")} under 150 words; the shortest has ${Math.min(...thin.map((p) => p.words))}` : `The shortest page has ${Math.min(...all.map((p) => p.words))} words`,
    "A nearly empty page rarely answers the question someone searched for.",
    "Answer real customer questions: price, place, timing, and what is included.", thin[0]?.path);

  const noAlt = all.reduce((n, p) => n + p.images.noAlt, 0);
  add("content", "alt", !imgs ? "not-checked" : share(noAlt, imgs), [1, 1],
    noAlt ? "Images have no description" : "Images have descriptions",
    imgs ? `${noAlt} of ${plural(imgs, "image")} without alt text` : "No images found",
    "People who can’t see the image, and Google Images, rely on this text.",
    "Describe each useful image in a few plain words.");

  add("content", "lang", home.lang ? "pass" : "fail", [1, 1],
    home.lang ? "The page language is set" : "The page language isn’t set",
    home.lang ? `Language: ${home.lang}` : "No lang setting on the page",
    "Browsers and screen readers use it to translate and pronounce the page.",
    "Set the language in the page’s html tag.");

  // Turning visitors into customers
  const links = all.flatMap((p) => p.links.map((l) => ({ ...l, path: p.path })));
  const tel = links.find((l) => /^tel:/i.test(l.href));
  const whatsapp = links.find((l) => /wa\.me\/|whatsapp/i.test(l.href));
  const homeDirect = home.links.some((l) => /^tel:|wa\.me\/|whatsapp/i.test(l.href));
  const typed = all.find((p) => PHONE.test(p.text));
  add("customers", "phone", homeDirect ? "pass" : tel || whatsapp || typed ? "partly" : "fail", [3, 1],
    homeDirect ? "Customers can call or message from the homepage"
      : tel || whatsapp ? "Calling or messaging isn’t offered on the homepage"
      : typed ? "The phone number can’t be tapped" : "There is no phone number or WhatsApp link",
    homeDirect ? "A tap-to-call or WhatsApp link was found"
      : tel || whatsapp ? `The first one is on ${(tel ?? whatsapp)!.path}`
      : typed ? `A number appears as plain text on ${typed.path}` : `Checked ${plural(all.length, "page")}`,
    "Many customers would rather call or message than fill in a form.",
    "Put a tap-to-call or WhatsApp link at the top of every page.");

  const form = all.find((p) => p.forms);
  const mail = links.find((l) => /^mailto:/i.test(l.href));
  add("customers", "form", form ? "pass" : mail ? "partly" : "fail", [2, 2],
    form ? "There is a form to reach you" : mail ? "Email is the only written way to reach you" : "We found no form or email link",
    form ? `Found on ${form.path}` : mail ? `Email link on ${mail.path}` : `Checked ${plural(all.length, "page")}`,
    "A short form catches customers outside business hours.",
    "Add a form that asks only what you need to reply.");

  const action = home.links.find((l) => ACTION.test(l.text) || /\/(book|contact|order|reserve|enquir)/i.test(l.href));
  add("customers", "action", action ? "pass" : "fail", [3, 1],
    action ? "The homepage offers a next step" : "The homepage doesn’t say what to do next",
    action ? `Link: ${quote(action.text || action.href, 40)}` : "No link to book, order, call or contact",
    "People leave when the next step isn’t obvious.",
    "Add one clear button, such as “Book a table” or “Ask about dates”.");

  // Trust and local presence
  const secure = home.page.url.startsWith("https:");
  add("trust", "https", !c.overNetwork ? "not-checked" : secure ? "pass" : "fail", [3, 1],
    !c.overNetwork ? "Secure connection" : secure ? "The connection is secure" : "Browsers mark the site as not secure",
    !c.overNetwork ? "Measured on a local copy, so not scored" : secure ? "The site opens over https" : "The site opens over http",
    "A warning next to your name makes people leave.",
    "Turn on a free security certificate with your host, and redirect to https.");

  const allSchema = all.map((p) => p.schema).join(" ");
  const place = all.some((p) => p.hasAddressTag) || /PostalAddress/.test(allSchema) || links.some((l) => /google\.[a-z.]+\/maps|maps\.app\.goo\.gl|goo\.gl\/maps|maps\.google/i.test(l.href));
  add("trust", "address", place ? "pass" : "partly", [2, 1],
    place ? "The site shows where you are" : "We couldn’t find where you are based",
    place ? "An address or map link was found" : "No marked address or map link",
    "People check that a business is real and near enough.",
    "Add your address or service area to the footer, with a map link.");

  const schema = /"@type"\s*:\s*\[?\s*"(?:[A-Za-z]*Business|Organization|Restaurant|TravelAgency|Store|[A-Za-z]*Service|Person)"/.test(allSchema);
  add("trust", "schema", schema ? "pass" : "fail", [2, 2],
    schema ? "Google can read your business details" : "Google isn’t given your business details",
    schema ? "Business information is marked up" : "No business information in structured data",
    "It helps Google connect your site with your name, address and hours.",
    "Add business details in the format Google reads, called structured data.");

  const reviews = all.some((p) => /\b(reviews?|testimonials?)\b/i.test(p.text)) || links.some((l) => /tripadvisor|trustpilot|yelp\.|g\.page/i.test(l.href));
  add("trust", "reviews", reviews ? "pass" : "partly", [2, 1],
    reviews ? "The site mentions reviews" : "We found no customer reviews",
    reviews ? "Reviews or a review site were found" : `Checked ${plural(all.length, "page")}`,
    "New customers look for proof from people like them.",
    "Show a few real reviews, and link to where they were posted.");

  return found;
}
