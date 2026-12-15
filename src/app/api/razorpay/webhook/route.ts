import {
  bestEffort, env, hmacHex, json, notifyOwner, safeEqual, unixToIso, upsertSubscriber,
} from "@/lib/care-plan-server";
import { readBody, RequestBodyError } from "@/lib/request-body";
import { isBilling } from "@/lib/care-plan";

type Entity = {
  id: string;
  status?: string;
  current_end?: number | null;
  notes?: Record<string, string> | unknown[];
};

const STATUS: Record<string, string> = {
  "subscription.activated": "active",
  "subscription.charged": "active",
  "subscription.cancelled": "cancelled",
  "subscription.halted": "past_due",
  "subscription.completed": "ended",
};

/** Razorpay calls this on every subscription change. The signature is checked against the raw body. */
export async function POST(req: Request) {
  const secret = env("RAZORPAY_WEBHOOK_SECRET");
  if (!secret) return json({ error: "Not configured" }, 503);

  let raw: string;
  try {
    raw = await readBody(req, 512 * 1024);
  } catch (error) {
    return json({ error: "Invalid webhook body" }, error instanceof RequestBodyError ? error.status : 400);
  }
  const signature = req.headers.get("x-razorpay-signature") ?? "";
  if (!signature || !safeEqual(hmacHex(secret, raw), signature)) return json({ error: "Bad signature" }, 400);

  let event: { event?: string; payload?: { subscription?: { entity?: Entity } } };
  try {
    event = JSON.parse(raw);
    if (!event || typeof event !== "object" || Array.isArray(event)) return json({ error: "Bad body" }, 400);
  } catch {
    return json({ error: "Bad body" }, 400);
  }

  const status = event.event ? STATUS[event.event] : undefined;
  const sub = event.payload?.subscription?.entity;
  if (!status || !sub?.id) return json({ ok: true, ignored: true });

  const notes = (Array.isArray(sub.notes) ? {} : (sub.notes ?? {})) as Record<string, string>;
  const billing = isBilling(notes.billing) ? notes.billing : undefined;

  try {
    await upsertSubscriber({
      provider: "razorpay",
      provider_ref: sub.id,
      billing,
      name: notes.name || undefined,
      email: notes.email || undefined,
      phone: notes.phone || null,
      business_name: notes.businessName || null,
      user_id: notes.user_id || null,
      status,
      current_period_end: unixToIso(sub.current_end),
    });
  } catch {
    // A 500 makes Razorpay retry, which is what we want when the write failed
    console.error("[razorpay] could not save subscriber");
    return json({ error: "Could not save" }, 500);
  }

  if (event.event === "subscription.activated" && notes.email && billing) {
    await bestEffort("owner notification", () =>
      notifyOwner(
        { name: notes.name ?? "", email: notes.email, phone: notes.phone ?? "", businessName: notes.businessName ?? "" },
        "razorpay",
        billing,
      ),
    );
  }
  return json({ ok: true });
}
