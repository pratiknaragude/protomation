/** /clinics copy. Each specialty's id is its anchor and its calculator preset. One sentence and three automations each. */

export type Specialty = {
  id: string;
  /** Short name for the jump links. */
  short: string;
  /** Calculator preset to open with, if any. */
  preset?: string;
  title: string;
  intro: string;
  does: string[];
  cta?: string;
};

export const clinicsHero = {
  eyebrow: "For clinics",
  title: "Handle patient enquiries and follow-ups across your clinic.",
  lead: "Choose a workflow for your specialty. We check your tools, agree what staff should handle and pilot the workflow before rollout."
};

export const specialties: Specialty[] = [
  {
    id: "ivf",
    short: "IVF & fertility",
    preset: "ivf",
    title: "IVF & fertility centres",
    intro: "When a couple asks about a first consultation, share your approved information and offer a booking. Medical questions go to the clinic team.",
    does: [
      "Answers enquiries warmly, after hours too",
      "Books consults and sends reminders",
      "Follows up between appointments",
    ],
    cta: "Run the numbers for IVF",
  },
  {
    id: "dermatology-hair",
    short: "Dermatology & hair",
    preset: "derm-hair",
    title: "Dermatology & hair clinics",
    intro: "When a lead asks about fees, share approved information and offer a consultation. Treatment suitability stays with your clinicians.",
    does: [
      "Replies through the agreed enquiry channels",
      "Books consults and sends reminders",
      "Follows up after treatment",
    ],
    cta: "Run the numbers for skin and hair",
  },
  {
    id: "dental",
    short: "Dental",
    preset: "dental",
    title: "Dental clinics and chains",
    intro: "Follow up on treatment enquiries and send recall reminders, with staff handling questions about the treatment plan.",
    does: [
      "Books appointments for every branch",
      "Follows up on treatment plans",
      "Sends recall reminders",
    ],
    cta: "Run the numbers for dental",
  },
  {
    id: "diagnostic-labs",
    short: "Diagnostic labs",
    preset: "diagnostics",
    title: "Diagnostic labs",
    intro: "When a patient requests home collection, check the agreed area and booking rules. Your team handles exceptions and clinical questions.",
    does: [
      "Books home collection by area",
      "Sends reports on WhatsApp automatically",
      "Reminds patients and rebooks cancellations",
    ],
    cta: "Run the numbers for labs",
  },
];
