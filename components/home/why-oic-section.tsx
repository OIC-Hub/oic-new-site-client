import { siteConfig } from "@/config/site";
import { homepageTrustPoints } from "@/data/marketing";
import { SectionHeading } from "@/components/ui/section-heading";

export function WhyOicSection() {
  return (
    <section className="page-section pt-0">
      <div className="site-container">
        <div className="section-shell p-8 sm:p-10">
          <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
            <div>
              <SectionHeading
                eyebrow="Why OIC Hub"
                title="Trust built on clarity, positioning, and supportable messaging."
                description="This section uses only statements the current project can support while still giving visitors stronger reasons to continue."
              />
              <div className="mt-8 rounded-[1.75rem] bg-slate-950 px-6 py-6 text-white shadow-brand-sm reveal reveal-delay-1">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-white/65">
                  Additional UK presence
                </p>
                <p className="mt-3 text-sm leading-7 text-white/85">
                  OIC Hub is primarily based in {siteConfig.primaryLocation.formatted},
                  with a presence in {siteConfig.additionalPresence.formatted}.
                </p>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {homepageTrustPoints.map((point, index) => (
                <article
                  key={point.title}
                  className={`section-card p-6 reveal reveal-delay-${Math.min(index + 1, 4)}`}
                >
                  <h3 className="text-lg font-semibold text-slate-900">
                    {point.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-700">
                    {point.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
