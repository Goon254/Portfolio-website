import { inspect, InspectError, parseAddress, type Report } from "@/lib/inspect";
import { use, used, visitor } from "@/lib/limits";

export const maxDuration = 60;

const DAY = 86_400;
const SNAPSHOTS = 3;
const ATTEMPTS = 15;
const saved = new Map<string, { report: Report; until: number }>();

async function run(address: string, maxPages: number): Promise<Report> {
  const id = `${maxPages}:${parseAddress(address).href}`;
  const hit = saved.get(id);
  if (hit && hit.until > Date.now()) return hit.report;
  const report = await inspect(address, { maxPages });
  if (saved.size >= 200) saved.delete(saved.keys().next().value!);
  saved.set(id, { report, until: Date.now() + DAY * 1000 });
  return report;
}

const fail = (message: string, status: number) => Response.json({ error: message }, { status });

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as { url?: unknown; competitor?: unknown } | null;
  if (typeof body?.url !== "string") return fail("Enter a website address, such as example.com.", 400);
  const compare = body.competitor === true;

  try {
    parseAddress(body.url);
    const who = visitor(request);
    // A comparison has its own allowance, so it never uses up a snapshot.
    const quota = `${compare ? "compare" : "snapshot"}:${who}`;
    if ((await use(`attempt:${who}`, DAY)) > ATTEMPTS || (await used(quota)) >= SNAPSHOTS)
      return fail("You’ve used today’s free inspections. Come back tomorrow, or get the full report now.", 429);
    const report = await run(body.url, compare ? 1 : 5);
    await use(quota, DAY);
    return Response.json({ report });
  } catch (error) {
    if (error instanceof InspectError) return fail(error.message, 422);
    console.error("Inspection failed", error);
    return fail("The inspection stopped before it finished. Try again in a minute.", 500);
  }
}
