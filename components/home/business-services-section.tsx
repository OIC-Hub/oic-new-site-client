import Link from "next/link";
import { ServiceGrid } from "@/components/business/service-grid";
import { SectionHeading } from "@/components/ui/section-heading";

export function BusinessServicesSection() {
  return (
    <section className="page-section pt-0">
      <div className="site-container">
        <div className="section-shell p-8 sm:p-10">
          <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
            <div>
              <SectionHeading
                eyebrow="Build with OIC Hub"
                title="Business services framed around delivery, operations, and support."
                description="The Business side of OIC Hub is presented as a professional service offering for organisations, not a secondary add-on to training."
              />
              <div className="mt-8 grid gap-3">
                {[
                  "Support real business operations with practical digital delivery",
                  "Focus on service outcomes instead of a long technology list",
                  "Stay credible for startups, SMEs, and organisations",
                ].map((point, index) => (
                  <div
                    key={point}
                    className={`surface-muted px-5 py-4 text-sm leading-7 text-slate-700 reveal reveal-delay-${Math.min(index + 1, 4)}`}
                  >
                    {point}
                  </div>
                ))}
              </div>
              <Link className="button-secondary mt-8" href="/business">
                Explore Business
              </Link>
            </div>
            <div>
              <ServiceGrid className="lg:mt-2" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
