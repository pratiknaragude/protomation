export class RequestBodyError extends Error {
  constructor(readonly status: 400 | 413 | 415) {
    super("Invalid request body");
  }
}

export function hasSameOrigin(request: Request) {
  const url = new URL(request.url);
  // Next.js can normalize its internal request hostname, even for a local request
  // to 127.0.0.1. Compare against the browser-facing Host when it is present.
  const host = request.headers.get("host") ?? url.host;
  const protocol = process.env.VERCEL === "1" ? "https:" : url.protocol;
  return request.headers.get("origin") === `${protocol}//${host}`;
}

/** Bound the streamed body even when the sender omits Content-Length. */
export async function readBody(request: Request, maxBytes: number): Promise<string> {
  if (Number(request.headers.get("content-length")) > maxBytes) throw new RequestBodyError(413);
  if (!request.body) return "";
  const reader = request.body.getReader();
  const decoder = new TextDecoder("utf-8", { fatal: true, ignoreBOM: true });
  let size = 0;
  let text = "";
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) return text + decoder.decode();
      size += value.byteLength;
      if (size > maxBytes) throw new RequestBodyError(413);
      text += decoder.decode(value, { stream: true });
    }
  } catch (error) {
    void reader.cancel().catch(() => {});
    if (error instanceof RequestBodyError) throw error;
    throw new RequestBodyError(400);
  } finally {
    reader.releaseLock();
  }
}

export async function readJson(request: Request, maxBytes: number): Promise<unknown> {
  if (request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json") {
    throw new RequestBodyError(415);
  }
  const raw = await readBody(request, maxBytes);
  try {
    return JSON.parse(raw);
  } catch {
    throw new RequestBodyError(400);
  }
}
