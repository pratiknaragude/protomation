import { siteConfig } from "@/site.config";
import { NOT_READY, env, json, checkoutInput, checkoutLimited } from "@/lib/care-plan-server";
import { hasSameOrigin } from "@/lib/request-body";
import { createClient } from "@/lib/supabase/server";

/** Creates a Stripe Checkout Session in subscription mode and returns its hosted-page URL. */
export async function POST(req: Request) {
  if (env("CARE_PLAN_CHECKOUT_ENABLED") !== "true") return NOT_READY();
  if (!hasSameOrigin(req)) return json({ error: "Start checkout from our website." }, 403);

  const user = await createClient().then((supabase) => supabase.auth.getUser())
    .then(({ data }) => data.user).catch(() => null);
  if (!user) return json({ error: "Please sign in before subscribing." }, 401);

  const secret = env("STRIPE_SECRET_KEY");
  if (!secret) return NOT_READY();

  if (checkoutLimited(req, user.id)) return json({ error: "Too many attempts. Please try again in a minute." }, 429);
  const input = await checkoutInput(req);
  if (input.response) return input.response;
  const { parsed } = input;
  if ("error" in parsed) return json({ error: parsed.error }, 400);
  if ("honeypot" in parsed) return json({ ok: true });

  // The price id comes from server config only, never from the browser
  const price = env(parsed.billing === "monthly" ? "STRIPE_PRICE_MONTHLY" : "STRIPE_PRICE_YEARLY");
  if (!price) return NOT_READY();
  const { name, email, phone, businessName } = parsed.customer;

  const body = new URLSearchParams({
    mode: "subscription",
    "line_items[0][price]": price,
    "line_items[0][quantity]": "1",
    customer_email: email,
    success_url: `${siteConfig.url}/pricing?subscribed=1#care-plan`,
    cancel_url: `${siteConfig.url}/pricing#care-plan`,
  });
  // On both the session and the subscription, so later subscription events carry the contact too
  for (const prefix of ["metadata", "subscription_data[metadata]"]) {
    body.set(`${prefix}[name]`, name);
    body.set(`${prefix}[email]`, email);
    body.set(`${prefix}[phone]`, phone);
    body.set(`${prefix}[businessName]`, businessName);
    body.set(`${prefix}[billing]`, parsed.billing);
    body.set(`${prefix}[user_id]`, user.id);
  }

  const res = await fetch("https://api.stripe.com/v1/checkout/sessions", {
    method: "POST",
    headers: { Authorization: `Bearer ${secret}`, "Content-Type": "application/x-www-form-urlencoded" },
    body,
    signal: AbortSignal.timeout(15_000),
  }).catch(() => null);
  if (!res?.ok) {
    console.error("[stripe] create session failed", res?.status);
    return json({ error: "We couldn't start checkout. Please try again or contact us." }, 502);
  }
  const session = (await res.json().catch(() => null)) as { url?: string } | null;
  if (!session?.url) return json({ error: "We couldn't start checkout." }, 502);
  return json({ url: session.url });
}
