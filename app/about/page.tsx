import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { createPageMetadata } from "@/config/seo";
import { siteConfig } from "@/config/site";

export const metadata = createPageMetadata({
  title: "About",
  description:
    "Learn how OIC Hub combines practical technology training with software solutions for learners, businesses and organisations in Nigeria.",
  path: "/about",
});

const audienceGroups = [
  "Students, graduates and aspiring technology professionals",
  "Parents looking for practical technology programmes for younger learners",
  "Startups, SMEs and organisations that need digital solutions",
];

const page = () => {
  return (
    <>
      <PageHero
        eyebrow="About OIC Hub"
        title="One brand with two clear paths: Learn and Business."
        description="OIC Hub Ltd serves a Nigerian audience first, with practical technology training for learners and software services for organisations."
      />

      <section className="page-section">
        <div className="site-container grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="section-card p-8 sm:p-10">
            <SectionHeading
              title="What OIC Hub does"
              description="The website is being refactored to make both parts of the company easy to understand from the first visit."
            />
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {siteConfig.pillars.map((pillar) => (
                <article
                  key={pillar.slug}
                  className="rounded-2xl border border-brand-border bg-brand-muted/60 p-6"
                >
                  <h2 className="text-xl font-semibold text-brand-primary">
                    {pillar.title}
                  </h2>
                  <p className="mt-3 text-sm leading-7 text-slate-700">
                    {pillar.description}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <aside className="section-card p-8 sm:p-10">
            <SectionHeading
              title="Location focus"
              description="Osogbo remains the primary location across the site, with Luton shown only as an additional international presence."
            />
            <dl className="mt-6 space-y-5 text-sm text-slate-700">
              <div>
                <dt className="font-semibold text-slate-900">Primary location</dt>
                <dd className="mt-1">{siteConfig.primaryLocation.formatted}</dd>
              </div>
              <div>
                <dt className="font-semibold text-slate-900">
                  Additional presence
                </dt>
                <dd className="mt-1">
                  {siteConfig.additionalPresence.formatted}
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-slate-900">Primary audience</dt>
                <dd className="mt-1">{siteConfig.primaryAudience}</dd>
              </div>
            </dl>
          </aside>
        </div>
      </section>

      <section className="page-section pt-0">
        <div className="site-container">
          <div className="section-card p-8 sm:p-10">
            <SectionHeading
              title="Who the website serves"
              description="The refactor keeps the messaging locally relevant to Nigeria while remaining useful for visitors outside Osun State."
            />
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {audienceGroups.map((group) => (
                <article
                  key={group}
                  className="rounded-2xl border border-brand-border bg-white p-6"
                >
                  <p className="text-sm leading-7 text-slate-700">{group}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default page;
