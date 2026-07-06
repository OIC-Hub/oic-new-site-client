import Link from "next/link";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { createPageMetadata } from "@/config/seo";
import { siteConfig } from "@/config/site";

export const metadata = createPageMetadata({
  title: "Contact",
  description:
    "Contact OIC Hub for training enquiries, programme information and software solution discussions.",
  path: "/contact",
});

const enquiryCards = [
  {
    title: "Learn enquiries",
    description:
      "Use this path for Master Classes, Kids Programmes and SIWES / IT student questions.",
    href: "/learn",
    cta: "Explore Learn",
  },
  {
    title: "Business enquiries",
    description:
      "Use this path if you want to discuss software development, digital solutions or technology support.",
    href: "/business",
    cta: "Explore Business",
  },
];

const page = () => {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Talk to OIC Hub about learning or digital delivery."
        description="The shared contact experience is being rebuilt carefully, so only confirmed location information is published at this stage."
      />

      <section className="page-section">
        <div className="site-container grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="section-card p-8 sm:p-10">
            <SectionHeading
              title="Choose the right route"
              description="The website now separates learning enquiries from business enquiries so visitors can get to the right part of OIC Hub faster."
            />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {enquiryCards.map((card) => (
                <article
                  key={card.title}
                  className="rounded-2xl border border-brand-border bg-white p-6"
                >
                  <h2 className="text-xl font-semibold text-brand-primary">
                    {card.title}
                  </h2>
                  <p className="mt-3 text-sm leading-7 text-slate-700">
                    {card.description}
                  </p>
                  <Link className="button-secondary mt-5" href={card.href}>
                    {card.cta}
                  </Link>
                </article>
              ))}
            </div>
          </div>

          <aside className="section-card p-8 sm:p-10">
            <SectionHeading
              title="Published location details"
              description="Only confirmed location information is shown here. Street address, phone, WhatsApp and direct contact channels still need owner confirmation."
            />
            <dl className="mt-6 space-y-5 text-sm text-slate-700">
              <div>
                <dt className="font-semibold text-slate-900">Primary base</dt>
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
            </dl>
          </aside>
        </div>
      </section>
    </>
  );
};

export default page;
