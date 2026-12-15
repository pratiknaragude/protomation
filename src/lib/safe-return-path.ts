const BASE = new URL("https://local.invalid");

/** Keep authentication redirects on this site. */
export function safeReturnPath(value: unknown): string {
  if (typeof value !== "string" || !value.startsWith("/") || /[\\\u0000-\u0020\u007f]/.test(value)) return "/";
  if (value.startsWith("//")) return "/";
  const url = new URL(value, BASE);
  if (url.origin !== BASE.origin || url.pathname.startsWith("//")) return "/";
  return url.pathname + url.search + url.hash;
}
