import { businessCapabilities } from "@/data/marketing";
import { SectionHeading } from "@/components/ui/section-heading";

export function BusinessCapabilitiesSection() {
  return (
    <section className="page-section pt-0">
      <div className="site-container">
        <div className="section-shell p-8 sm:p-10">
          <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
            <SectionHeading
              eyebrow="Capability overview"
              title="A high-level view of what the Business side can support."
              description="This section stays intentionally broad, so the page feels capable without turning into an exhaustive technology inventory."
            />
            <div className="grid gap-3 sm:grid-cols-2">
              {businessCapabilities.map((capability, index) => (
                <div
                  key={capability}
                  className={`surface-muted px-5 py-4 text-sm font-medium text-slate-800 reveal reveal-delay-${Math.min(index + 1, 4)}`}
                >
                  {capability}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
