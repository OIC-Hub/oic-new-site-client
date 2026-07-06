import { MasterClassGrid } from "@/components/learn/master-class-grid";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { createPageMetadata } from "@/config/seo";
import { siwesDiscountOffer } from "@/data/master-classes";

export const metadata = createPageMetadata({
  title: "Master Classes",
  description:
    "Explore the confirmed OIC Hub Master Classes for aspiring technology professionals in Nigeria.",
  path: "/learn/master-classes",
});

export default function MasterClassesPage() {
  return (
    <>
      <PageHero
        eyebrow="Master Classes"
        title="Technology training routes for learners building practical skills."
        description="The Master Classes cover the currently confirmed OIC Hub training areas without adding unapproved course details."
      />

      <section className="page-section">
        <div className="site-container grid gap-8">
          <div className="section-card p-8 sm:p-10">
            <SectionHeading
              title="Confirmed Master Classes"
              description="Individual programme pages can be expanded later when duration, delivery format and syllabus details are confirmed."
            />
            <MasterClassGrid className="mt-8" />
          </div>

          <div className="rounded-3xl border border-brand-border bg-white px-6 py-8 shadow-brand-sm sm:px-8">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-brand-primary">
              SIWES / Industrial Training support
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-slate-900">
              {siwesDiscountOffer.title}
            </h2>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-700">
              {siwesDiscountOffer.description}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
