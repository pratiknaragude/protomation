import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { SampleReport } from "@/components/sample-report";
import { SectionIntro } from "@/components/ui/section-intro";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { seo } from "@/content/seo";
import { sampleReport, workHero } from "@/content/work";
import { PageHero } from "@/sections/page-hero";
import { LiveDemo } from "@/sections/live-demo";
import { FinalCta } from "@/sections/final-cta";

export const metadata: Metadata = pageMetadata(seo.work);

export default function WorkPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("Demo & sample", seo.work.path)} />
      <PageHero eyebrow={workHero.eyebrow} title={workHero.title}>
        {workHero.lead}
      </PageHero>
      <LiveDemo />
      <section aria-labelledby="report-title" className="py-24 sm:py-32">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <SectionIntro id="report-title" title={sampleReport.title} />
            <p className="mt-6 max-w-sm text-lede text-ash">On the managed plan, every month.</p>
          </div>
          <div className="lg:col-span-7">
            <SampleReport />
          </div>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
