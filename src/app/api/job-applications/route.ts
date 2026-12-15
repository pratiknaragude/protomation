import { notifyJobApplication } from "@/lib/job-application-webhook";
import { parseJobApplication } from "@/lib/job-application";
import { rateLimited } from "@/lib/care-plan-server";

export const runtime = "nodejs";

const MAX_REQUEST_BYTES = 20_000;

const fail = (message: string, status: number) => Response.json({ error: message }, { status });

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin) return fail("Please submit the form from our website.", 403);
  if (rateLimited(request, 5, 10 * 60_000)) return fail("Too many attempts. Please try again later.", 429);

  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > MAX_REQUEST_BYTES) return fail("The application is too large. Please shorten your answers and try again.", 413);

  let input: unknown;
  try {
    input = await request.json();
  } catch {
    return fail("We couldn’t read that application. Please check the form and try again.", 400);
  }

  const values = input && typeof input === "object" ? (input as Record<string, unknown>) : {};
  if (typeof values.website === "string" && values.website) {
    return Response.json({ success: true });
  }
  const startedAt = Number(values.startedAt);
  if (startedAt && Date.now() - startedAt < 2_000) return Response.json({ success: true });

  const parsed = parseJobApplication(input);
  if (!parsed.ok) return fail(parsed.message, 400);

  try {
    await notifyJobApplication(parsed.application, new Date().toISOString());
    return Response.json({ success: true });
  } catch {
    return fail("The application form is temporarily unavailable. Please email your application instead.", 503);
  }
}
