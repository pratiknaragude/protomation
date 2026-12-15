/**
 * A small sliding-window limiter kept in memory. It only sees one server instance, so
 * it slows a single bot down rather than guaranteeing a hard limit across the fleet;
 * the honeypot and minimum fill time do the rest. If spam ever gets through, add a
 * Vercel Firewall rate-limit rule on the contact page.
 */
const hits = new Map<string, { times: number[]; expiresAt: number }>();
const MAX_KEYS = 5_000;
let nextSweep = 0;

/** Records an attempt for `key`. Returns true when this attempt is over the limit (block it). */
export function rateLimit(key: string, { max, windowMs }: { max: number; windowMs: number }, now = Date.now()): boolean {
  if (now >= nextSweep) {
    for (const [k, entry] of hits) if (entry.expiresAt <= now) hits.delete(k);
    nextSweep = now + 10_000;
  }
  const entry = hits.get(key);
  if (!entry && hits.size >= MAX_KEYS) return true;
  const recent = (entry?.times ?? []).filter((t) => now - t < windowMs);
  if (recent.length >= max) return true;
  recent.push(now);
  hits.set(key, { times: recent, expiresAt: now + windowMs });
  return false;
}

/** The caller's IP as Vercel reports it, for use as a rate-limit key. Never stored. */
export function clientIp(headers: Headers): string {
  const ip = process.env.VERCEL === "1" ? headers.get("x-vercel-forwarded-for") : null;
  return ip?.split(",")[0]?.trim().slice(0, 64) || "unknown";
}
