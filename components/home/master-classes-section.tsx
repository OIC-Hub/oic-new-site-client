import Link from "next/link";
import { MasterClassGrid } from "@/components/learn/master-class-grid";
import { SectionHeading } from "@/components/ui/section-heading";
import { siwesDiscountOffer } from "@/data/master-classes";

export function MasterClassesSection() {
  return (
    <section className="page-section pt-0">
      <div className="site-container">
        <div className="section-shell p-8 sm:p-10">
          <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
            <div>
              <SectionHeading
                eyebrow="Learn with OIC Hub"
                title="Master Classes for practical technology pathways."
                description="The homepage introduces the confirmed OIC Hub Master Classes without overloading visitors with unverified details."
              />
              <MasterClassGrid className="mt-8" />
            </div>
            <div className="grid gap-4 lg:pt-10">
              <article className="surface-muted p-6 reveal reveal-delay-1">
                <p className="text-sm font-semibold text-brand-primary">
                  {siwesDiscountOffer.title}
                </p>
                <p className="mt-3 text-sm leading-7 text-slate-700">
                  {siwesDiscountOffer.description}
                </p>
              </article>
              <article className="section-card p-6 reveal reveal-delay-2">
                <h3 className="text-lg font-semibold text-slate-900">
                  For different learner stages
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-700">
                  This part of the site speaks to students, graduates, SIWES / IT
                  students, beginners, and aspiring technology professionals.
                </p>
              </article>
              <Link className="button-secondary w-fit" href="/learn/master-classes">
                View Master Classes
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
