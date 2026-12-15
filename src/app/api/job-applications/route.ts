import { notifyJobApplication } from "@/lib/job-application-webhook";
import { parseJobApplication } from "@/lib/job-application";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { hasSameOrigin, readJson, RequestBodyError } from "@/lib/request-body";

const MAX_REQUEST_BYTES = 20_000;

const fail = (message: string, status: number) => Response.json({ error: message }, { status });

export async function POST(request: Request) {
  if (!hasSameOrigin(request)) return fail("Please submit the form from our website.", 403);
  if (rateLimit(`jobs:${clientIp(request.headers)}`, { max: 5, windowMs: 10 * 60_000 })) {
    return fail("Too many attempts. Please try again later.", 429);
  }

  let input: unknown;
  try {
    input = await readJson(request, MAX_REQUEST_BYTES);
  } catch (error) {
    if (error instanceof RequestBodyError && error.status === 413) {
      return fail("The application is too large. Please shorten your answers and try again.", 413);
    }
    return fail("We couldn’t read that application. Please check the form and try again.",
      error instanceof RequestBodyError ? error.status : 400);
  }

  const values = input && typeof input === "object" ? (input as Record<string, unknown>) : {};
  if (typeof values.website === "string" && values.website) {
    return Response.json({ success: true });
  }
  const parsed = parseJobApplication(input);
  if (!parsed.ok) return fail(parsed.message, 400);

  try {
    await notifyJobApplication(parsed.application, new Date().toISOString());
    return Response.json({ success: true });
  } catch {
    return fail("The application form is temporarily unavailable. Please email your application instead.", 503);
  }
}
