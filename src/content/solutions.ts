/** Selected clinic workflows; the audit confirms scope and compatibility before a build. */
export type Solution = {
  id: string;
  title: string;
  line: string;
  points: { title: string; body: string }[];
};

export const solutionsHero = {
  eyebrow: "Solutions",
  title: "Automate your clinic's booking, follow-up and admin workflows.",
  lead: "We build the workflows you choose and connect supported tools. Start with one task; your fixed quote specifies the channels, integrations and staff handoff included.",
};

export const solutions: Solution[] = [
  {
    "id": "booking",
    "title": "Appointment booking",
    "line": "Offer available appointments without repeating the same scheduling conversation.",
    "points": [
      {
        "title": "What we set up",
        "body": "Booking through agreed channels, with slots from a supported calendar or clinic system."
      },
      {
        "title": "What patients can do",
        "body": "Request a booking, reschedule or cancel using the rules your clinic approves."
      },
      {
        "title": "What your team handles",
        "body": "Exceptions and requests that need staff attention. We check calendar compatibility before quoting."
      }
    ]
  },
  {
    "id": "follow-ups",
    "title": "Reminders & follow-ups",
    "line": "Send agreed reminders without keeping a separate daily calling list.",
    "points": [
      {
        "title": "What we set up",
        "body": "Appointment reminders, recall messages or follow-ups on the schedule you approve."
      },
      {
        "title": "What you provide",
        "body": "Approved wording and rules for when messages should stop or be rescheduled."
      },
      {
        "title": "What your team handles",
        "body": "Replies and delivery exceptions under an agreed handoff process. Outcomes depend on patient response."
      }
    ]
  },
  {
    "id": "chat",
    "title": "WhatsApp & website chat",
    "line": "Answer routine questions from clinic-approved information and pass other requests to staff.",
    "points": [
      {
        "title": "What we set up",
        "body": "A chat workflow using your approved timings, fees and booking information."
      },
      {
        "title": "What you provide",
        "body": "A connected WhatsApp Business account or website, and a contact for updating answers."
      },
      {
        "title": "What your team handles",
        "body": "Medical questions and unresolved enquiries. We agree the handoff and availability before launch."
      }
    ]
  },
  {
    "id": "voice",
    "title": "AI voice receptionist",
    "line": "Handle routine call types while your team focuses on patients in the clinic.",
    "points": [
      {
        "title": "What we set up",
        "body": "An agreed inbound or callback workflow with AI disclosure and staff handoff rules."
      },
      {
        "title": "What we check",
        "body": "Your number or forwarding setup, call types and supported languages. Hindi or English; others assessed on request."
      },
      {
        "title": "What your team handles",
        "body": "Medical or unusual requests. Availability and transfer arrangements are defined in the scope."
      }
    ]
  },
  {
    "id": "ads",
    "title": "Ad lead handling",
    "line": "Collect useful enquiry details and help interested leads reach the booking step.",
    "points": [
      {
        "title": "What we set up",
        "body": "A contact and qualification workflow for agreed Meta or Google lead sources."
      },
      {
        "title": "What you provide",
        "body": "Qualification questions, contact rules and a supported CRM or calendar destination."
      },
      {
        "title": "What your team receives",
        "body": "Lead details and requests that need a person. Contact timing and tracking are agreed for your setup."
      }
    ]
  },
  {
    "id": "reports",
    "title": "Reports on WhatsApp",
    "line": "Reduce manual document sending and collection enquiries.",
    "points": [
      {
        "title": "What we set up",
        "body": "Delivery of approved reports, prescriptions or invoices from a supported source."
      },
      {
        "title": "What we check",
        "body": "The document source, recipient checks, consent and delivery rules before connecting the workflow."
      },
      {
        "title": "What your team handles",
        "body": "Failed deliveries and exceptions. The workflow sends approved documents; it does not interpret medical results."
      }
    ]
  },
  {
    "id": "workflows",
    "title": "Clinic software workflows",
    "line": "Move agreed information between supported tools to reduce repeat data entry.",
    "points": [
      {
        "title": "What we set up",
        "body": "Named fields and tasks connected between your clinic software, calendar, WhatsApp or sheets."
      },
      {
        "title": "What we check",
        "body": "Supported connections or exports, permissions and which system controls each update."
      },
      {
        "title": "What your team handles",
        "body": "Errors and tasks outside the agreed workflow. Alerts and manual fallback are defined before launch."
      }
    ]
  }
];

export const needs = {
  title: "What we need from your clinic",
  items: [
    "One person who knows the workflow and can approve it",
    "Access to the supported tools named in your scope",
    "Approved answers, messages and staff handoff rules",
    "Time to review the pilot and check the agreed target",
  ],
};
