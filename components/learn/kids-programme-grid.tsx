import { kidsProgrammes } from "@/data/kids-programmes";

type KidsProgrammeGridProps = {
  className?: string;
};

export function KidsProgrammeGrid({ className }: KidsProgrammeGridProps) {
  return (
    <div className={`grid gap-4 lg:grid-cols-2 ${className ?? ""}`.trim()}>
      {kidsProgrammes.map((programme, index) => (
        <article
          key={programme.slug}
          className={`section-card hover-lift p-6 reveal reveal-delay-${Math.min(index + 1, 4)}`}
        >
          <div className="flex items-center justify-between gap-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-primary">
              Kids Programme
            </p>
            <span className="feature-pill">
              {index === 0 ? "Ages 8-18" : "JSS3 Focus"}
            </span>
          </div>
          <h3 className="mt-3 text-xl font-semibold text-slate-900">
            {programme.title}
          </h3>
          <p className="mt-3 text-sm leading-7 text-slate-700">
            {programme.summary}
          </p>
          {programme.note ? (
            <p className="mt-4 rounded-2xl bg-brand-muted px-4 py-3 text-sm text-slate-700">
              {programme.note}
            </p>
          ) : null}
        </article>
      ))}
    </div>
  );
}
