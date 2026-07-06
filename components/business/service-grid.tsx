import { services } from "@/data/services";

type ServiceGridProps = {
  className?: string;
};

export function ServiceGrid({ className }: ServiceGridProps) {
  return (
    <div className={`card-grid ${className ?? ""}`.trim()}>
      {services.map((service, index) => (
        <article
          key={service.slug}
          className={`section-card hover-lift p-6 reveal reveal-delay-${Math.min(index + 1, 4)}`}
        >
          <div className="flex items-center justify-between gap-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-primary">
              Business service
            </p>
            <span className="feature-pill">Category</span>
          </div>
          <h3 className="mt-3 text-xl font-semibold text-slate-900">
            {service.title}
          </h3>
          <p className="mt-3 text-sm leading-7 text-slate-700">
            {service.summary}
          </p>
        </article>
      ))}
    </div>
  );
}
