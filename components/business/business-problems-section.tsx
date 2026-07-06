import { businessProblemAreas } from "@/data/marketing";
import { SectionHeading } from "@/components/ui/section-heading";

export function BusinessProblemsSection() {
  return (
    <section className="page-section pt-0">
      <div className="site-container">
        <div className="section-shell p-8 sm:p-10">
          <SectionHeading
            eyebrow="Business needs"
            title="Problems OIC Hub Business can help frame and solve."
            description="The Business landing page focuses on customer needs and business outcomes rather than a long list of technologies."
          />
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {businessProblemAreas.map((area, index) => (
              <article
                key={area.title}
                className={`section-card p-6 reveal reveal-delay-${Math.min(index + 1, 4)}`}
              >
                <h2 className="text-xl font-semibold text-slate-900">
                  {area.title}
                </h2>
                <p className="mt-3 text-sm leading-7 text-slate-700">
                  {area.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
