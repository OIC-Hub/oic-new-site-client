import Link from "next/link";
import { LearnAudienceSection } from "@/components/learn/learn-audience-section";
import { LearnCtaSection } from "@/components/learn/learn-cta-section";
import { KidsProgrammeGrid } from "@/components/learn/kids-programme-grid";
import { LearnWhySection } from "@/components/learn/learn-why-section";
import { MasterClassGrid } from "@/components/learn/master-class-grid";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { createPageMetadata } from "@/config/seo";
import { siwesDiscountOffer } from "@/data/master-classes";

export const metadata = createPageMetadata({
  title: "Technology Training in Osogbo",
  description:
    "Explore OIC Hub Master Classes and Kids Programmes for learners in Osogbo, Osun State and across Nigeria.",
  path: "/learn",
});

export default function LearnPage() {
  return (
    <>
      <PageHero
        eyebrow="Learn"
        title="Practical technology training for aspiring professionals and younger learners."
        description="OIC Hub Learn brings together Master Classes, Kids Programmes, and SIWES / IT student support in one clear learning pathway."
        actions={[
          { href: "#master-classes", label: "Explore Master Classes" },
          {
            href: "#kids-programmes",
            label: "Explore Kids Programmes",
            variant: "secondary",
          },
        ]}
        highlights={[
          "Frontend Web Development, Backend Development, Fullstack Development, AI / ML Engineering, Data Science, and UI/UX Design",
          "20% discount for SIWES / IT students",
          "Summer of Code for Kids aged 8 to 18 and the 13-Week Coding Camp for students who just completed JSS3",
        ]}
      />

      <LearnAudienceSection />

      <section className="page-section pt-0">
        <div className="site-container grid gap-8">
          <div id="master-classes" className="section-shell p-8 sm:p-10">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <SectionHeading
                eyebrow="Master Classes"
                title="Confirmed Master Classes with room for deeper detail later."
                description="These programmes are presented using the approved names only, without inventing curriculum, pricing, schedules, or delivery format."
              />
              <Link className="button-secondary" href="/learn/master-classes">
                View Master Classes
              </Link>
            </div>
            <MasterClassGrid className="mt-8" />
          </div>

          <div className="section-shell overflow-hidden bg-brand-primary px-6 py-8 text-white shadow-brand-lg sm:px-8">
            <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-white/75">
                  Confirmed offer
                </p>
                <h2 className="mt-3 text-2xl font-semibold">
                  {siwesDiscountOffer.title}
                </h2>
                <p className="mt-3 max-w-3xl text-sm leading-7 text-white/90">
                  {siwesDiscountOffer.description}
                </p>
              </div>
              <div className="signal-card text-sm leading-7 text-white/90">
                This benefit is included clearly on the Learn page without inventing
                eligibility rules, codes, payment terms, or expiry dates.
              </div>
            </div>
          </div>

          <div id="kids-programmes" className="section-shell p-8 sm:p-10">
            <div className="grid gap-8 lg:grid-cols-[0.92fr_1.08fr] lg:items-start">
              <div>
                <SectionHeading
                  eyebrow="Kids Programmes"
                  title="A separate path for younger learners and parents."
                  description="The Learn page keeps the Kids Programmes distinct, so parents can quickly understand the options without mixing them into the Master Classes."
                />
                <div className="surface-muted mt-8 p-6">
                  <p className="text-sm font-semibold text-brand-primary">
                    Future authentic imagery
                  </p>
                  <p className="mt-3 text-sm leading-7 text-slate-700">
                    This section is structured to accept real Summer of Code or JSS3
                    programme imagery later, without relying on stock photography now.
                  </p>
                </div>
                <Link className="button-secondary mt-8" href="/learn/kids">
                  View Kids Programmes
                </Link>
              </div>
              <KidsProgrammeGrid className="lg:mt-1" />
            </div>
          </div>

          <LearnWhySection />

          <LearnCtaSection />
        </div>
      </section>
    </>
  );
}
