/** /work copy. The sample report is dummy data for a fictional clinic and says so. */

export const workHero = {
  eyebrow: "Demo & sample",
  title: "Try the clinic demo and view a sample report.",
  lead: "Try a fictional patient conversation. Then see an example of the monthly report included with the optional Managed Plan.",
};

export const sampleReport: {
  title: string;
  caption: string;
  clinic: string;
  month: string;
  rows: { label: string; value: string; detail?: string }[];
  note: string;
} = {
  title: "Sample monthly report",
  caption: "Sample with dummy data for a fictional clinic. Not a client result.",
  clinic: "Protomation Demo Clinic",
  month: "October (sample)",
  rows: [
    { label: "Enquiries handled", value: "412" },
    { label: "Answered within 60 seconds", value: "97%" },
    { label: "Arrived after hours", value: "33%" },
    { label: "Consults booked", value: "61" },
    { label: "No-shows", value: "6" },
  ],
  note: "Most after-hours calls came between 8 and 10pm. Consider evening slots on Tuesdays.",
};
