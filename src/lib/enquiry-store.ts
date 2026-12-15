import "server-only";
import type { Lead } from "@/lib/lead-schema";

/**
 * Leads live in the Protomation Supabase project, in public.protomation_enquiries
 * (supabase/protomation_enquiries.sql, extended by supabase/2026-11-front-desk-leads.sql).
 *
 * Prefer the storage project's server-only key. Existing deployments can keep
 * using their configured public key until the private-writes migration is applied.
 */
export function supabaseTarget(): { url: string; key: string } {
  const pick = (...names: string[]) => {
    for (const name of names) {
      const value = process.env[name]?.trim();
      if (value) return value;
    }
    return undefined;
  };
  const url = pick("SUPABASE_URL", "NEXT_PUBLIC_SUPABASE_URL");
  const key = pick("SUPABASE_FORM_WRITE_KEY", "SUPABASE_PUBLISHABLE_KEY", "NEXT_PUBLIC_SUPABASE_ANON_KEY");
  if (!url || !key) {
    throw new Error("Supabase form storage is not configured");
  }
  return { url, key };
}

/** Inserts one row without returning personal data to the application. */
export async function insertRow(table: "protomation_enquiries" | "protomation_site_events", row: Record<string, unknown>) {
  const { url, key } = supabaseTarget();
  const res = await fetch(`${url}/rest/v1/${table}`, {
    method: "POST",
    headers: {
      apikey: key,
      // Legacy JWT keys also go in Authorization. New API keys go in apikey only.
      ...(key.startsWith("eyJ") ? { Authorization: `Bearer ${key}` } : {}),
      "Content-Type": "application/json",
      Prefer: "return=minimal",
    },
    body: JSON.stringify(row),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) {
    throw new Error(`Supabase responded ${res.status}`);
  }
}

/** Records one lead from the "Book a free call" form. Throws when Supabase rejects it. */
export async function saveLead(lead: Lead) {
  await insertRow("protomation_enquiries", {
    name: lead.name,
    email: lead.email,
    phone: lead.phone,
    business_name: lead.businessName,
    business_type: lead.businessType,
    city: lead.city,
    monthly_enquiries: lead.monthlyEnquiries,
    task: lead.message,
    consent: lead.consent,
    consent_at: lead.consentAt,
    consent_text: lead.consentText,
    source_path: lead.sourcePath,
    utm_source: lead.utm.source,
    utm_medium: lead.utm.medium,
    utm_campaign: lead.utm.campaign,
    source: "website",
    form_type: "front_desk_enquiry",
  });
}
