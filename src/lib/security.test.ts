import { describe, expect, it } from "vitest";
import { safeReturnPath } from "./safe-return-path";
import { hasSameOrigin, readJson } from "./request-body";

describe("authentication return paths", () => {
  it("keeps local paths, queries, and anchors", () => {
    expect(safeReturnPath("/pricing?billing=monthly#care-plan")).toBe("/pricing?billing=monthly#care-plan");
  });

  it("uses the homepage when a destination is external or ambiguous", () => {
    for (const destination of [null, ["login"], "https://example.test/", "//example.test/", "/\\example.test/", "/a/..//example.test/"]) {
      expect(safeReturnPath(destination)).toBe("/");
    }
  });
});

describe("JSON request limits", () => {
  const endpoint = "https://example.test/api";
  const headers = { "content-type": "application/json", origin: "https://example.test" };
  const request = (body: string, extra: Record<string, string> = {}) =>
    new Request(endpoint, { method: "POST", body, headers: { ...headers, ...extra } });

  it("reads same-origin JSON", async () => {
    const req = request('{"city":"Mumbai"}');
    expect(hasSameOrigin(req)).toBe(true);
    await expect(readJson(req, 100)).resolves.toEqual({ city: "Mumbai" });
    expect(hasSameOrigin(request("{}", { origin: "https://other.test" }))).toBe(false);
  });

  it("uses the actual Host when Next normalizes the internal hostname", () => {
    const req = new Request("http://localhost:3000/api", {
      headers: { host: "127.0.0.1:3000", origin: "http://127.0.0.1:3000" },
    });
    expect(hasSameOrigin(req)).toBe(true);
  });

  it("counts actual UTF-8 bytes even without Content-Length", async () => {
    await expect(readJson(request('"é"'), 3)).rejects.toMatchObject({ status: 413 });
    await expect(readJson(request("{}", { "content-length": "100" }), 8)).rejects.toMatchObject({ status: 413 });
  });

  it("distinguishes malformed JSON from an unsupported media type", async () => {
    await expect(readJson(request("{"), 100)).rejects.toMatchObject({ status: 400 });
    await expect(readJson(request("{}", { "content-type": "text/plain" }), 100)).rejects.toMatchObject({ status: 415 });
  });
});
