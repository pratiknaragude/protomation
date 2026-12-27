/** /audit copy: the paid first step. The price and name come from content/pricing.ts. */
import { AUDIT_NAME, CREDIT_WINDOW_DAYS, PRICES } from "@/content/pricing";

const price = `₹${new Intl.NumberFormat("en-IN").format(PRICES.audit)}`;

export const auditHero = {
  eyebrow: AUDIT_NAME,
  title: "Get a clinic automation plan and a fixed build quote.",
  lead: `We map how your clinic runs and give you a plan and a fixed quote. ${price}, credited against your build.`,
};

export const audit = {
  name: AUDIT_NAME,
  what: "We look at your clinic the way a patient and your staff experience it. No access to patient records needed.",
  includes: [
    "How patients reach you, and how fast you reply",
    "Where bookings, follow-ups and reports slip",
    "The admin your team repeats every day",
    "A plan for what to automate first, with a fixed quote",
  ],
  deliverable: "A written plan and a 30-minute walkthrough. Yours to keep.",
  timing: "Ready within 7 working days.",
  price,
  priceTerms: `Paid upfront by UPI or bank transfer. Credited in full if you build within ${CREDIT_WINDOW_DAYS} days. GST extra where applicable.`,
  whyPaid: "You receive a written plan and walkthrough, whether or not you commission a build. The audit fee is credited in full if you start a build within the 30-day window.",
  next: "Start with a free 20-minute call.",
};
