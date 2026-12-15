import "server-only";
import { APPLICATION_CONSENT_TEXT, type JobApplication } from "@/lib/job-application";

/** Sends a hiring application through the existing n8n webhook as a separate event. */
export async function notifyJobApplication(
  application: JobApplication,
  consentAt: string,
) {
  const url = process.env.N8N_LEAD_WEBHOOK_URL?.trim();
  const secret = process.env.N8N_LEAD_WEBHOOK_SECRET?.trim();
  if (!url || !secret) throw new Error("Application notifications are not configured");

  const response = await fetch(url, {
    method: "POST",
    headers: { "content-type": "application/json", "x-protomation-secret": secret },
    body: JSON.stringify({
      event: "job.application.created",
      receivedAt: new Date().toISOString(),
      application,
      consent: { text: APPLICATION_CONSENT_TEXT, at: consentAt },
      sourcePath: "/#contract-ml-role",
    }),
    signal: AbortSignal.timeout(10_000),
  });

  if (!response.ok) throw new Error(`n8n webhook responded ${response.status}`);
}
