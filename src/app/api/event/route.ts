import { isAnalyticsEvent } from "@/lib/analytics";
import { insertRow } from "@/lib/enquiry-store";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { hasSameOrigin, readJson } from "@/lib/request-body";
import { publicRoutes } from "@/redirects";

/**
 * Receives one first-party event from trackEvent() and stores it in protomation_site_events.
 * Stores the event name and a known page path, and nothing that identifies
 * the visitor. Always answers 204, so a counting problem never surfaces in the page.
 */
export async function POST(req: Request) {
  const done = new Response(null, { status: 204 });
  if (!hasSameOrigin(req)) return done;
  if (rateLimit(`event:${clientIp(req.headers)}`, { max: 60, windowMs: 60_000 })) return done;

  let body: unknown;
  try {
    body = await readJson(req, 2_000);
  } catch {
    return done;
  }
  const { name, path } = (body ?? {}) as Record<string, unknown>;
  if (!isAnalyticsEvent(name)) return done;

  try {
    await insertRow("protomation_site_events", {
      name,
      path: typeof path === "string" && publicRoutes.some((route) => route === path) ? path : null,
    });
  } catch {
    // Usually: the protomation_site_events table hasn't been created yet (supabase/2026-11-protomation-site-events.sql)
    console.error("[event] not stored");
  }
  return done;
}
