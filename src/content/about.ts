/** /about copy, kept short. */

export const aboutHero = {
  title: "Clinic automation, from a founder you can reach.",
  lead: "A founder-led practice in Mumbai.",
};

export const founderBio =
  "Pratik Naragude designs and builds the enquiry, booking and follow-up workflows your clinic chooses to automate. He is your contact through setup. Builds include 30 days of fixes after launch; ongoing monitoring and monthly reporting are part of the optional Managed Plan.";

export const principles = [
  { title: "Measure the workflow you choose", body: "We agree a pilot target before building. The optional Managed Plan includes a monthly report." },
  { title: "People stay in charge", body: "Your team sets the rules and can take over anytime." },
  { title: "No invented results", body: "We publish client numbers only with permission." },
];

export type TeamMember = {
  name: string;
  role: string;
  /** Portrait in /public/assets (see ASSETS.md). Clay illustrations until photos arrive. */
  image: string;
  alt: string;
  bio: string;
  focus: string[];
};

export const team: TeamMember[] = [
  {
    name: "Pratik Naragude",
    role: "Founder",
    image: "/assets/team-orchestrator.webp",
    alt: "Illustrated portrait of Pratik Naragude conducting glowing tiles for calls, chat, email, calendar and documents",
    bio: "Designs, builds and runs every automation.",
    focus: ["Clinic workflows", "Voice and WhatsApp"],
  },
  {
    name: "Shrawani",
    role: "Design Analyst",
    image: "/assets/team-designer.webp",
    alt: "Illustrated portrait of Shrawani sketching a layout on a tablet with a glowing stylus",
    bio: "Shapes how every automation looks and reads, from patient messages to the monthly report.",
    focus: ["Conversation design", "Report design"],
  },
];

export const where = "Mumbai, India. Working with clients worldwide.";
