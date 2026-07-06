import { siteConfig } from "@/config/site";
import { SectionHeading } from "@/components/ui/section-heading";

export function CompanyIntroSection() {
  return (
    <section className="page-section pt-0">
      <div className="site-container">
        <div className="section-shell p-8 sm:p-10">
          <SectionHeading
            eyebrow="About OIC Hub"
            title="One brand serving learners, families, businesses, and organisations."
            description="OIC Hub is positioned as a technology company with two connected pillars: Learn for practical technology training, and Business for software and digital solutions."
          />
          <div className="mt-8 grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
            <article className="surface-muted p-6 reveal">
              <h2 className="text-lg font-semibold text-slate-900">
                Why this structure matters
              </h2>
              <p className="mt-3 text-sm leading-7 text-slate-700">
                Visitors should not have to guess whether OIC Hub is a place to learn
                practical technology skills or a team to hire for digital delivery.
                The official website now makes both routes clear from the start.
              </p>
            </article>
            <div className="grid gap-5 sm:grid-cols-2">
              <article className="section-card p-6 reveal reveal-delay-1">
                <h2 className="text-lg font-semibold text-slate-900">Primary focus</h2>
                <p className="mt-3 text-sm leading-7 text-slate-700">
                  {siteConfig.primaryLocation.formatted} remains the primary local SEO
                  location and the clearest statement of where OIC Hub is based.
                </p>
              </article>
              <article className="section-card p-6 reveal reveal-delay-2">
                <h2 className="text-lg font-semibold text-slate-900">
                  Additional presence
                </h2>
                <p className="mt-3 text-sm leading-7 text-slate-700">
                  {siteConfig.additionalPresence.formatted} is acknowledged as an
                  additional presence without changing the site into a UK-focused
                  platform.
                </p>
              </article>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
