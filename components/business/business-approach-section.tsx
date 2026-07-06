import { businessApproachSteps } from "@/data/marketing";
import { SectionHeading } from "@/components/ui/section-heading";

export function BusinessApproachSection() {
  return (
    <section className="page-section pt-0">
      <div className="site-container">
        <div className="section-shell p-8 sm:p-10">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <SectionHeading
              eyebrow="Delivery approach"
              title="A simple flow from problem understanding to ongoing support."
              description="The Business experience should feel structured and credible without pretending to publish internal process detail that has not been approved."
            />
            <div className="grid gap-4">
              {businessApproachSteps.map((step, index) => (
                <article
                  key={step.title}
                  className={`surface-muted p-6 reveal reveal-delay-${Math.min(index + 1, 4)}`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="text-lg font-semibold text-slate-900">
                      {step.title}
                    </h3>
                    <span className="feature-pill">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-7 text-slate-700">
                    {step.description}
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
