/**
 * Daily and hourly limits for visitors.
 * With Upstash Redis keys set, limits hold across every server.
 * Without them, each server keeps its own count, which is weaker.
 */
const memory = new Map<string, { count: number; until: number }>();

async function redis(commands: (string | number)[][]): Promise<number[] | null> {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;
  try {
    const reply = await fetch(`${url}/multi-exec`, {
      method: "POST",
      headers: { authorization: `Bearer ${token}` },
      body: JSON.stringify(commands),
      cache: "no-store",
      signal: AbortSignal.timeout(2000),
    });
    if (!reply.ok) throw new Error(`status ${reply.status}`);
    return ((await reply.json()) as { result: unknown }[]).map((r) => Number(r.result ?? 0));
  } catch (error) {
    console.error("Limit store unavailable, using memory", error);
    return null;
  }
}

/** Adds one use and returns the total in this window. */
export async function use(key: string, seconds: number): Promise<number> {
  const stored = await redis([["INCR", key], ["EXPIRE", key, seconds, "NX"]]);
  if (stored) return stored[0];
  const now = Date.now();
  if (memory.size > 5000) for (const [k, v] of memory) if (v.until < now) memory.delete(k);
  const entry = memory.get(key);
  if (!entry || entry.until < now) {
    memory.set(key, { count: 1, until: now + seconds * 1000 });
    return 1;
  }
  return ++entry.count;
}

export async function used(key: string): Promise<number> {
  const stored = await redis([["GET", key]]);
  if (stored) return stored[0];
  const entry = memory.get(key);
  return entry && entry.until > Date.now() ? entry.count : 0;
}

export function visitor(request: Request): string {
  return request.headers.get("x-real-ip") ?? request.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "local";
}
