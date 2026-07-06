import { learnWhyPoints } from "@/data/marketing";
import { SectionHeading } from "@/components/ui/section-heading";

export function LearnWhySection() {
  return (
    <div className="section-shell p-8 sm:p-10">
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <SectionHeading
          eyebrow="Why learn with OIC Hub"
          title="Designed to be clear, credible, and locally relevant."
          description="The Learn experience stays focused on approved programmes and a Nigerian audience, while giving parents and aspiring professionals a professional path into the content."
        />
        <div className="grid gap-4 sm:grid-cols-2">
          {learnWhyPoints.map((point, index) => (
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
  );
}
