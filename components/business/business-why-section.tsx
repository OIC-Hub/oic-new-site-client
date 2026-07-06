import { businessWhyPoints } from "@/data/marketing";
import { SectionHeading } from "@/components/ui/section-heading";

export function BusinessWhySection() {
  return (
    <section className="page-section pt-0">
      <div className="site-container">
        <div className="section-shell p-8 sm:p-10">
          <SectionHeading
            eyebrow="Why organisations work with OIC Hub"
            title="Credible positioning for startups, SMEs, and organisations."
            description="These points focus on what the Business section can confidently communicate now, without inventing logos, statistics, or project claims."
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {businessWhyPoints.map((point, index) => (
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
    </section>
  );
}
