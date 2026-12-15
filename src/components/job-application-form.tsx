"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { field } from "@/components/ui/field";
import { APPLICATION_CONSENT_TEXT, degreeOptions } from "@/lib/job-application";
import { siteConfig } from "@/site.config";

const label = "mb-2 block text-xs font-semibold uppercase tracking-widest text-smoke";
const chevron =
  "appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2216%22 height=%2216%22 fill=%22none%22 stroke=%22%23999%22 stroke-width=%222%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22><path d=%22m4 6 4 4 4-4%22/></svg>')] bg-[position:right_1rem_center] bg-no-repeat pr-12";

export function JobApplicationForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const startedAt = formRef.current?.elements.namedItem("startedAt");
    if (startedAt instanceof HTMLInputElement) startedAt.value = String(Date.now());
  }, []);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setPending(true);
    setMessage("");
    setError(false);

    try {
      const formData = new FormData(event.currentTarget);
      const response = await fetch("/api/job-applications", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          city: formData.get("city"),
          degree: formData.get("degree"),
          salaryExpectation: formData.get("salaryExpectation"),
          consent: formData.has("consent"),
          startedAt: formData.get("startedAt"),
          website: formData.get("website"),
        }),
      });
      const result = (await response.json()) as { success?: boolean; error?: string };
      if (!response.ok || !result.success) throw new Error(result.error || "We couldn’t send your application.");
      setSent(true);
      setMessage("Thanks for applying. We’ll review your details and email you if there’s a fit for an upcoming project.");
      formRef.current?.reset();
    } catch (cause) {
      setError(true);
      const text = cause instanceof Error ? cause.message : "We couldn’t send your application. Please try again.";
      setMessage(text);
    } finally {
      setPending(false);
    }
  };

  if (sent) {
    return (
      <div role="status" className="rounded-panel border border-white/[0.08] bg-white/[0.02] p-8 sm:p-10">
        <span aria-hidden="true" className="block size-3 rounded-full bg-volt shadow-[0_0_24px_6px_rgb(255_212_0/0.35)]" />
        <p className="mt-6 font-display text-title font-semibold text-bone">Application received</p>
        <p className="mt-3 text-ash">{message}</p>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="applicant-name" className={label}>Your name</label>
          <input id="applicant-name" name="name" autoComplete="name" required maxLength={120} className={`${field} h-14`} />
        </div>
        <div>
          <label htmlFor="applicant-email" className={label}>Email address</label>
          <input id="applicant-email" name="email" type="email" autoComplete="email" required maxLength={254} className={`${field} h-14`} />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="applicant-city" className={label}>City</label>
          <input id="applicant-city" name="city" autoComplete="address-level2" required maxLength={120} className={`${field} h-14`} />
        </div>
        <div>
          <label htmlFor="applicant-degree" className={label}>Degree</label>
          <select id="applicant-degree" name="degree" required defaultValue="" className={`${field} ${chevron} h-14`}>
            <option value="" disabled className="bg-neutral-900 text-smoke">Choose one…</option>
            {degreeOptions.map((option) => (
              <option key={option.value} value={option.value} className="bg-neutral-900 text-bone">{option.label}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="applicant-salary" className={label}>Salary expectation <span className="normal-case text-smoke/80">(₹ per month)</span></label>
        <input id="applicant-salary" name="salaryExpectation" type="number" inputMode="numeric" min="1" max="100000000" step="1000" required placeholder="e.g. 50000" className={`${field} h-14`} />
      </div>

      <div>
        <label className="flex cursor-pointer items-start gap-3 text-sm text-bone/90">
          <input type="checkbox" name="consent" required className="mt-1 size-5 shrink-0 cursor-pointer rounded accent-[var(--color-filament)]" />
          <span>
            {APPLICATION_CONSENT_TEXT}{" "}
            <a href="/privacy" className="underline decoration-white/30 underline-offset-4 hover:text-bone">Privacy Policy</a>.
          </span>
        </label>
      </div>

      <input type="hidden" name="startedAt" defaultValue="" />
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="applicant-website">Leave this empty</label>
        <input id="applicant-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-sm text-sm text-smoke">This is an expression of interest for contract project work, not a job offer.</p>
        <Button type="submit" size="lg" disabled={pending} icon={<ArrowUpRight className="size-4 shrink-0" />}>
          {pending ? "Sending…" : "Send application"}
        </Button>
      </div>

      {message && (
        <p id="application-status" role={error ? "alert" : "status"} className={error ? "text-sm text-signal" : "text-sm text-ash"}>
          {message}{error && message.includes("temporarily unavailable") && (
            <> Email <a className="underline underline-offset-4" href={`mailto:${siteConfig.contact.email}?subject=Machine%20Learning%20Contract%20Application`}>{siteConfig.contact.email}</a> instead.</>
          )}
        </p>
      )}
    </form>
  );
}
