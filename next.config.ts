import type { NextConfig } from "next";
import { siteConfig } from "./src/site.config";
import { legacyRedirects } from "./src/redirects";

// One canonical host for search engines: if the site lives on www, send the bare domain there with a 301.
// (This runs once the bare domain is attached to the Vercel project.)
const site = new URL(siteConfig.url);
const bareHost = site.hostname.replace(/^www\./, "");

function httpsOrigin(value?: string) {
  try {
    const url = new URL(value ?? "");
    return url.protocol === "https:" ? url.origin : "";
  } catch {
    return "";
  }
}

const supabase = httpsOrigin(process.env.NEXT_PUBLIC_SUPABASE_URL);
const calendar = httpsOrigin(siteConfig.contact.calendarUrl ?? undefined);
const google = "https://accounts.google.com";
const policy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' ${google}${process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : ""}`,
  `style-src 'self' 'unsafe-inline' ${google}`,
  "img-src 'self' data: blob:",
  `connect-src 'self' ${google} ${supabase}`.trim(),
  `frame-src ${google} ${calendar}`.trim(),
  "object-src 'none'",
  "base-uri 'self'",
  "frame-ancestors 'none'",
  "form-action 'self'",
].join("; ");

const nextConfig: NextConfig = {
  poweredByHeader: false,
  cacheComponents: true,
  partialPrefetching: true,
  // AVIF where the browser supports it (smaller), WebP otherwise
  images: { formats: ["image/avif", "image/webp"] },
  async headers() {
    return [{
      source: "/:path*",
      headers: [
        { key: "Content-Security-Policy", value: policy },
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "X-Frame-Options", value: "DENY" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ...(process.env.NODE_ENV === "production" ? [
          { key: "Strict-Transport-Security", value: "max-age=31536000" },
        ] : []),
      ],
    }];
  },
  async redirects() {
    // The old service pages and /team, kept alive as permanent redirects (src/redirects.ts)
    const legacy = legacyRedirects.map((r) => ({ ...r, permanent: true }));
    if (bareHost === site.hostname) return legacy;
    return [
      ...legacy,
      {
        source: "/:path*",
        has: [{ type: "host", value: bareHost }],
        destination: `${site.origin}/:path*`,
        statusCode: 301,
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
