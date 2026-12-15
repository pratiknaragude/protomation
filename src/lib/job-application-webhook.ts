import "server-only";
import { APPLICATION_CONSENT_TEXT, degreeOptions, type JobApplication } from "@/lib/job-application";

/** Sends a hiring application to its dedicated n8n endpoint as JSON. */
export async function notifyJobApplication(
  application: JobApplication,
  consentAt: string,
) {
  const url = process.env.N8N_JOB_APPLICATION_WEBHOOK_URL?.trim();
  const secret = process.env.N8N_JOB_APPLICATION_WEBHOOK_SECRET?.trim() || process.env.N8N_LEAD_WEBHOOK_SECRET?.trim();
  if (!url) throw new Error("Application notifications are not configured");
  const degree = degreeOptions.find((option) => option.value === application.degree)?.label ?? application.degree;

  const response = await fetch(url, {
    method: "POST",
    headers: { "content-type": "application/json", ...(secret ? { "x-protomation-secret": secret } : {}) },
    body: JSON.stringify({
      event: "job.application.created",
      receivedAt: new Date().toISOString(),
      name: application.name,
      email: application.email,
      city: application.city,
      degree,
      salaryExpectation: application.salaryExpectation,
      salaryCurrency: "INR",
      salaryPeriod: "month",
      consent: true,
      consentText: APPLICATION_CONSENT_TEXT,
      consentAt,
      sourcePath: "/#contract-ml-role",
    }),
    signal: AbortSignal.timeout(10_000),
  });

  if (!response.ok) throw new Error(`n8n webhook responded ${response.status}`);
}
