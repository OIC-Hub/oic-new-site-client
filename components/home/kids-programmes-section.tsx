import Link from "next/link";
import { KidsProgrammeGrid } from "@/components/learn/kids-programme-grid";
import { SectionHeading } from "@/components/ui/section-heading";

export function KidsProgrammesSection() {
  return (
    <section className="page-section pt-0">
      <div className="site-container">
        <div className="section-shell p-8 sm:p-10">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div>
              <SectionHeading
                eyebrow="Kids Programmes"
                title="Separate learning routes for younger learners."
                description="The homepage introduces both confirmed Kids Programmes clearly, without presenting random stock photos or invented schedules."
              />
              <div className="surface-muted mt-8 p-6 reveal reveal-delay-1">
                <p className="text-sm font-semibold text-brand-primary">
                  Planned image area
                </p>
                <p className="mt-3 text-sm leading-7 text-slate-700">
                  This layout intentionally leaves room for future authentic OIC Hub
                  programme imagery, while using a non-photographic treatment in the
                  meantime.
                </p>
              </div>
              <Link className="button-secondary mt-8" href="/learn/kids">
                Explore Kids Programmes
              </Link>
            </div>
            <div>
              <KidsProgrammeGrid className="lg:mt-2" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
