import { SectionIntro } from "@/components/ui/section-intro";
import { leaks } from "@/content/home";

/** Where clinics lose patients: three moments, each shown today and with automation. */
export function WhyNow() {
  return (
    <section aria-labelledby="leaks-title" className="py-24 sm:py-36">
      <div className="shell">
        <p className="text-sm font-medium text-smoke">{leaks.eyebrow}</p>
        <SectionIntro id="leaks-title" title={leaks.title} className="mt-5">
          {leaks.lead}
        </SectionIntro>

        <ul className="mt-16 grid gap-5 sm:mt-24 md:grid-cols-3">
          {leaks.moments.map((moment) => (
            <li key={moment.when} className="flex flex-col rounded-card border border-white/[0.08] bg-white/[0.02] p-8 sm:p-9">
              <p className="font-display text-title font-semibold text-bone">{moment.when}</p>
              <dl className="mt-auto space-y-5 pt-10">
                <div>
                  <dt className="text-sm font-medium text-smoke">Today</dt>
                  <dd className="mt-1.5 text-ash">{moment.without}</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-signal">With Protomation</dt>
                  <dd className="mt-1.5 text-bone">{moment.with}</dd>
                </div>
              </dl>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
