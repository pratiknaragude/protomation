import {
  bestEffort, env, hmacHex, json, notifyOwner, safeEqual, unixToIso, upsertSubscriber,
} from "@/lib/care-plan-server";
import { readBody, RequestBodyError } from "@/lib/request-body";
import { isBilling } from "@/lib/care-plan";

type Meta = Record<string, string>;

/** Checks Stripe's `t=…,v1=…` header: HMAC of "t.body", within five minutes. */
function validSignature(raw: string, header: string, secret: string): boolean {
  const parts = header.split(",").map((part) => part.trim());
  const timestamp = parts.find((part) => /^t=\d+$/.test(part))?.slice(2);
  if (!timestamp || Math.abs(Date.now() / 1000 - Number(timestamp)) > 300) return false;
  const expected = hmacHex(secret, `${timestamp}.${raw}`);
  return parts.some((part) => part.startsWith("v1=") && safeEqual(expected, part.slice(3)));
}

const SUB_STATUS: Record<string, string> = {
  active: "active",
  trialing: "active",
  past_due: "past_due",
  unpaid: "past_due",
  canceled: "cancelled",
  incomplete_expired: "cancelled",
};

export async function POST(req: Request) {
  const secret = env("STRIPE_WEBHOOK_SECRET");
  if (!secret) return json({ error: "Not configured" }, 503);

  let raw: string;
  try {
    raw = await readBody(req, 512 * 1024);
  } catch (error) {
    return json({ error: "Invalid webhook body" }, error instanceof RequestBodyError ? error.status : 400);
  }
  if (!validSignature(raw, req.headers.get("stripe-signature") ?? "", secret)) {
    return json({ error: "Bad signature" }, 400);
  }

  let event: { type?: string; data?: { object?: Record<string, unknown> } };
  try {
    event = JSON.parse(raw);
    if (!event || typeof event !== "object" || Array.isArray(event)) return json({ error: "Bad body" }, 400);
  } catch {
    return json({ error: "Bad body" }, 400);
  }
  const obj = event.data?.object ?? {};

  try {
    if (
      (event.type === "checkout.session.completed" || event.type === "checkout.session.async_payment_succeeded") &&
      typeof obj.subscription === "string" &&
      (obj.payment_status === "paid" || obj.payment_status === "no_payment_required")
    ) {
      const m = (obj.metadata ?? {}) as Meta;
      const billing = isBilling(m.billing) ? m.billing : undefined;
      await upsertSubscriber({
        provider: "stripe",
        provider_ref: obj.subscription,
        billing,
        name: m.name || undefined,
        email: m.email || (obj.customer_email as string | undefined),
        phone: m.phone || null,
        business_name: m.businessName || null,
        user_id: m.user_id || null,
        status: "active",
      });
      if (m.email && billing) {
        await bestEffort("owner notification", () =>
          notifyOwner({ name: m.name ?? "", email: m.email, phone: m.phone ?? "", businessName: m.businessName ?? "" }, "stripe", billing),
        );
      }
    } else if (
      (event.type === "customer.subscription.updated" || event.type === "customer.subscription.deleted") &&
      typeof obj.id === "string"
    ) {
      const status = event.type === "customer.subscription.deleted" ? "cancelled" : SUB_STATUS[String(obj.status)] ?? String(obj.status);
      // Newer API versions moved the period end onto the subscription item
      const item = (obj.items as { data?: { current_period_end?: number }[] } | undefined)?.data?.[0];
      await upsertSubscriber({
        provider: "stripe",
        provider_ref: obj.id,
        status,
        current_period_end: unixToIso(obj.current_period_end ?? item?.current_period_end),
      });
    }
  } catch {
    console.error("[stripe] could not save subscriber");
    return json({ error: "Could not save" }, 500);
  }
  return json({ ok: true });
}
