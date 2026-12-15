import Link from "next/link";
import { ArrowDownRight } from "lucide-react";
import { JobApplicationForm } from "@/components/job-application-form";

/** A compact homepage hiring signal that links to the full contract application form. */
export function HiringNotice() {
  return (
    <div className="shell py-4 sm:py-6">
      <Link
        href="#contract-ml-role"
        className="group flex flex-col gap-4 rounded-card border border-filament/30 bg-filament/[0.06] px-5 py-5 transition-colors hover:border-filament/60 sm:flex-row sm:items-center sm:justify-between sm:px-7"
      >
        <div className="flex items-start gap-4">
          <span aria-hidden="true" className="mt-1.5 flex size-3 shrink-0">
            <span className="absolute size-3 rounded-full bg-filament/40 motion-safe:animate-ping" />
            <span className="relative size-3 rounded-full bg-filament" />
          </span>
          <span>
            <span className="block font-mono text-[0.6875rem] tracking-[0.18em] text-signal uppercase">Contract role · Freshers welcome</span>
            <span className="mt-1 block font-display text-title font-semibold text-bone">We’re looking for machine learning talent for an upcoming project.</span>
          </span>
        </div>
        <span className="inline-flex items-center gap-2 pl-7 text-sm font-semibold text-bone sm:pl-0">
          See the role <ArrowDownRight className="size-4 transition-transform group-hover:translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </Link>
    </div>
  );
}

export function HiringSection() {
  return (
    <section id="contract-ml-role" aria-labelledby="contract-ml-title" className="scroll-mt-24 py-24 sm:py-32">
      <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <p className="font-mono text-xs tracking-[0.2em] text-signal uppercase">Contract · Upcoming project</p>
          <h2 id="contract-ml-title" className="mt-5 font-display text-display font-semibold tracking-[-0.02em] text-bone">
            Machine learning engineer
          </h2>
          <p className="mt-6 text-lede text-ash">
            We’re gathering interest from people with a relevant machine learning education for an upcoming project. Freshers are welcome to apply.
          </p>
          <p className="mt-5 text-sm leading-relaxed text-smoke">
            This is contract project work. Submitting this form is not a job offer. We’ll review applications and email candidates if their experience fits the project.
          </p>
        </div>
        <div className="rounded-panel border border-white/[0.08] bg-white/[0.02] p-6 sm:p-9 lg:col-span-7 lg:col-start-6">
          <div className="mb-7 flex items-center justify-between gap-4 border-b border-white/[0.06] pb-4 font-mono text-xs tracking-wider">
            <span className="font-semibold text-signal">{"// EXPRESS YOUR INTEREST"}</span>
            <span className="text-smoke">Five details</span>
          </div>
          <JobApplicationForm />
        </div>
      </div>
    </section>
  );
}
