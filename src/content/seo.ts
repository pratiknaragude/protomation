/**
 * Title and description for every page. Titles get "| Protomation" appended by the
 * layout's template; keep the whole thing under about 60 characters, and descriptions
 * under about 155.
 */
export const seo = {
  home: {
    title: "AI Automation for Clinics in India",
    description:
      "Appointment booking, reminders, WhatsApp chat, patient follow-ups and hospital-software workflows, automated. For IVF, skin, dental clinics and labs.",
    path: "/",
  },
  clinics: {
    title: "Automation for IVF, Skin, Dental Clinics & Labs",
    description:
      "Book more consults and cut admin. Automation for IVF centres, skin and hair clinics, dental chains and diagnostic labs in India.",
    path: "/clinics",
  },
  solutions: {
    title: "Clinic Automation Solutions",
    description:
      "Booking, reminders, follow-ups, WhatsApp and website chat, AI voice, ad leads, reports on WhatsApp and hospital-software workflows.",
    path: "/solutions",
  },
  education: {
    title: "AI Automation for Education Businesses",
    description:
      "Admissions enquiry replies, callbacks and counselling booking workflows for study-abroad, upskilling and coaching businesses. Scope agreed on a free call.",
    path: "/education",
  },
  audit: {
    title: "Clinic Automation Audit",
    description:
      "We map how your clinic runs, find what to automate first, and give you a written plan and a fixed quote. ₹15,000, credited against your build.",
    path: "/audit",
  },
  pricing: {
    title: "Clinic Automation Pricing",
    description:
      "Audit ₹15,000, single automations from ₹50,000, a full clinic system from ₹2,00,000, and an optional Managed Plan from ₹39,500 a month.",
    path: "/pricing",
  },
  security: {
    title: "Security & Patient Data",
    description:
      "How we handle patient data: AI disclosure, account ownership arrangements, no model training on patient data, and deployment-specific retention.",
    path: "/security",
  },
  work: {
    title: "Demo & Sample Report",
    description:
      "Try a fictional clinic chat and view a sample monthly report from the optional Managed Plan. Demo bookings are simulated; sample numbers are not client results.",
    path: "/work",
  },
  about: {
    title: "About Protomation",
    description:
      "A founder-led practice in Mumbai that builds AI automation for clinics and education businesses. Meet founder Pratik Naragude.",
    path: "/about",
  },
  contact: {
    title: "Request a Free 20-Minute Call",
    description:
      "Tell us about your clinic workflow. We reply within 6 working hours to arrange a free call about scope and whether an audit is appropriate.",
    path: "/contact",
  },
} as const;
