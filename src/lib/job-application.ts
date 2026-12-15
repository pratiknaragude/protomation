export const APPLICATION_CONSENT_TEXT =
  "I agree that Protomation may use these details to review my application and contact me about this contract role.";

export const degreeOptions = [
  { value: "btech-cs", label: "B.Tech / B.E. in Computer Science" },
  { value: "btech-ai-ml", label: "B.Tech / B.E. in Artificial Intelligence and Machine Learning" },
  { value: "btech-data-science", label: "B.Tech / B.E. in Data Science" },
  { value: "btech-it", label: "B.Tech / B.E. in Information Technology" },
  { value: "bsc-cs", label: "B.Sc. in Computer Science" },
  { value: "bsc-mathematics", label: "B.Sc. in Mathematics" },
  { value: "bsc-statistics", label: "B.Sc. in Statistics" },
  { value: "bca", label: "Bachelor of Computer Applications (BCA)" },
  { value: "mtech-cs", label: "M.Tech / M.E. in Computer Science" },
  { value: "mtech-ai-ml", label: "M.Tech / M.E. in Artificial Intelligence and Machine Learning" },
  { value: "mtech-data-science", label: "M.Tech / M.E. in Data Science" },
  { value: "msc-cs", label: "M.Sc. in Computer Science" },
  { value: "msc-data-science", label: "M.Sc. in Data Science" },
  { value: "mca", label: "Master of Computer Applications (MCA)" },
  { value: "phd-related", label: "Ph.D. in Computer Science, AI/ML, Data Science, Mathematics, or Statistics" },
] as const;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const degreeValues = new Set<string>(degreeOptions.map(({ value }) => value));

export type JobApplication = {
  name: string;
  email: string;
  city: string;
  degree: (typeof degreeOptions)[number]["value"];
  salaryExpectation: number;
};

export type ApplicationParseResult =
  | { ok: true; application: JobApplication }
  | { ok: false; message: string };

function text(input: Record<string, unknown>, name: string, max: number) {
  return typeof input[name] === "string" ? input[name].trim().slice(0, max) : "";
}

export function parseJobApplication(input: unknown): ApplicationParseResult {
  const values = input && typeof input === "object" ? (input as Record<string, unknown>) : {};
  const name = text(values, "name", 120);
  const email = text(values, "email", 254);
  const city = text(values, "city", 120);
  const degree = text(values, "degree", 50);
  const salaryText = text(values, "salaryExpectation", 12);
  const salaryExpectation = Number(salaryText);

  if (!name) return { ok: false, message: "Add your name to continue." };
  if (!emailPattern.test(email)) return { ok: false, message: "Enter a valid email address." };
  if (!city) return { ok: false, message: "Add your city to continue." };
  if (!degreeValues.has(degree)) return { ok: false, message: "Choose your degree from the list." };
  if (!Number.isSafeInteger(salaryExpectation) || salaryExpectation < 1 || salaryExpectation > 100_000_000) {
    return { ok: false, message: "Enter a valid monthly salary expectation in rupees." };
  }
  if (values.consent !== true) return { ok: false, message: "Please agree to the application privacy notice." };

  return {
    ok: true,
    application: {
      name,
      email,
      city,
      degree: degree as JobApplication["degree"],
      salaryExpectation,
    },
  };
}
