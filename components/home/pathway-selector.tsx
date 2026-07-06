import Link from "next/link";
import { siteConfig } from "@/config/site";
import { SectionHeading } from "@/components/ui/section-heading";

export function PathwaySelector() {
  return (
    <section className="page-section pt-0">
      <div className="site-container">
        <div className="section-shell p-8 sm:p-10">
          <SectionHeading
            eyebrow="Choose your path"
            title="Choose the OIC Hub path that fits your next step."
            description="The homepage is designed as a gateway: one route for practical learning and one route for business-focused digital delivery."
          />
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {siteConfig.pillars.map((pillar, index) => (
              <article
                key={pillar.slug}
                className={`split-card ${
                  pillar.slug === "business"
                    ? "bg-slate-950 text-white"
                    : "bg-brand-muted/70"
                } reveal reveal-delay-${Math.min(index + 1, 4)}`}
              >
                <p
                  className={`text-xs font-semibold uppercase tracking-[0.24em] ${
                    pillar.slug === "business" ? "text-white/65" : "text-brand-primary"
                  }`}
                >
                  {pillar.slug === "learn"
                    ? "Learn with OIC Hub"
                    : "Build with OIC Hub"}
                </p>
                <h2
                  className={`mt-3 text-2xl font-semibold ${
                    pillar.slug === "business" ? "text-white" : "text-brand-primary"
                  }`}
                >
                  {pillar.title}
                </h2>
                <p
                  className={`mt-3 text-sm leading-7 ${
                    pillar.slug === "business" ? "text-white/82" : "text-slate-700"
                  }`}
                >
                  {pillar.description}
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {(pillar.slug === "learn"
                    ? [
                        "Master Classes",
                        "Kids Programmes",
                        "SIWES / IT support",
                      ]
                    : [
                        "Software Development",
                        "Digital Solutions",
                        "Ongoing Support",
                      ]
                  ).map((item) => (
                    <span
                      key={item}
                      className={`feature-pill ${
                        pillar.slug === "business"
                          ? "border-white/15 bg-white/10 text-white"
                          : ""
                      }`}
                    >
                      {item}
                    </span>
                  ))}
                </div>
                <Link
                  className={`mt-8 inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition ${
                    pillar.slug === "business"
                      ? "bg-white text-brand-primary hover:bg-brand-muted"
                      : "bg-brand-primary text-white hover:bg-brand-primary-deep"
                  }`}
                  href={`/${pillar.slug}`}
                >
                  Explore {pillar.title}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
