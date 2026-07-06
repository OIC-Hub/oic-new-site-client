import { masterClasses } from "@/data/master-classes";

type MasterClassGridProps = {
  className?: string;
};

export function MasterClassGrid({ className }: MasterClassGridProps) {
  return (
    <div className={`card-grid ${className ?? ""}`.trim()}>
      {masterClasses.map((programme, index) => (
        <article
          key={programme.slug}
          className={`section-card hover-lift p-6 reveal reveal-delay-${Math.min(index + 1, 4)}`}
        >
          <div className="flex items-center justify-between gap-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-primary">
              Master Class
            </p>
            <span className="feature-pill">{String(index + 1).padStart(2, "0")}</span>
          </div>
          <h3 className="mt-3 text-xl font-semibold text-slate-900">
            {programme.title}
          </h3>
          <p className="mt-3 text-sm leading-7 text-slate-700">
            {programme.summary}
          </p>
        </article>
      ))}
    </div>
  );
}
