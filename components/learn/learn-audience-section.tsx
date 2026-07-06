import { learnAudienceGroups } from "@/data/marketing";
import { SectionHeading } from "@/components/ui/section-heading";

export function LearnAudienceSection() {
  return (
    <section className="page-section pt-0">
      <div className="site-container">
        <div className="section-shell p-8 sm:p-10">
          <SectionHeading
            eyebrow="Who Learn is for"
            title="A clearer route for different learner groups."
            description="The Learn landing page separates audiences and programme types so visitors can understand where they fit before they ask for more detail."
          />
          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {learnAudienceGroups.map((group, index) => (
              <article
                key={group.title}
                className={`section-card p-6 reveal reveal-delay-${Math.min(index + 1, 4)}`}
              >
                <h3 className="text-lg font-semibold text-slate-900">
                  {group.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-700">
                  {group.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
