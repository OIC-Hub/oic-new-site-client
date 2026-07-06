import Link from "next/link";

type PageHeroAction = {
  href: string;
  label: string;
  variant?: "primary" | "secondary";
};

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  actions?: PageHeroAction[];
  highlights?: string[];
};

export function PageHero({
  eyebrow,
  title,
  description,
  actions,
  highlights,
}: PageHeroProps) {
  return (
    <section className="page-section pb-10 pt-12 sm:pt-16">
      <div className="site-container">
        <div className="section-shell bg-white p-8 sm:p-10">
          <div className="relative z-10 grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
            <div className="reveal">
              <p className="eyebrow">{eyebrow}</p>
              <h1 className="mt-5 max-w-4xl text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
                {title}
              </h1>
              <p className="mt-5 max-w-3xl text-base leading-8 text-slate-700 sm:text-lg">
                {description}
              </p>
              {actions?.length ? (
                <div className="mt-8 flex flex-wrap gap-4">
                  {actions.map((action) => (
                    <Link
                      key={action.href}
                      className={
                        action.variant === "secondary"
                          ? "button-secondary"
                          : "button-primary"
                      }
                      href={action.href}
                    >
                      {action.label}
                    </Link>
                  ))}
                </div>
              ) : null}
            </div>

            {highlights?.length ? (
              <div className="grid gap-4 lg:pt-4">
                {highlights.map((highlight, index) => (
                  <article
                    key={highlight}
                    className={`surface-muted p-5 reveal reveal-delay-${Math.min(index + 1, 4)}`}
                  >
                    <p className="text-sm leading-7 text-slate-700">{highlight}</p>
                  </article>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
