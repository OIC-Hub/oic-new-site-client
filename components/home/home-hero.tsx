import Link from "next/link";
import { siteConfig } from "@/config/site";

export function HomeHero() {
  return (
    <section className="page-section pb-10 pt-12 sm:pt-16">
      <div className="site-container">
        <div className="relative overflow-hidden rounded-[2.25rem] bg-brand-primary px-6 py-10 text-white shadow-brand-lg sm:px-10 sm:py-14">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.18),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(237,113,35,0.28),transparent_24%)]" />
          <div className="absolute right-0 top-0 h-48 w-48 rounded-full border border-white/10 bg-white/5 blur-3xl" />
          <div className="absolute bottom-0 left-1/3 h-40 w-40 rounded-full bg-brand-accent/20 blur-3xl" />
          <div className="relative grid gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
            <div className="reveal">
              <p className="eyebrow border-white/20 bg-white/10 text-white">
                Based in {siteConfig.primaryLocation.formatted}
              </p>
              <h1 className="mt-6 max-w-4xl text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
                Learn practical technology skills and build digital solutions that support real work.
              </h1>
              <p className="mt-6 max-w-3xl text-base leading-8 text-white/90 sm:text-lg">
                OIC Hub helps learners grow into technology opportunities while also
                supporting startups, businesses, and organisations with software and
                digital delivery.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  className="button-primary bg-brand-accent hover:bg-[#d66218]"
                  href="/learn"
                >
                  Explore Learning
                </Link>
                <Link
                  className="button-secondary border-white/20 bg-white text-brand-primary"
                  href="/business"
                >
                  Explore Business Solutions
                </Link>
              </div>
              <div className="mt-8 flex flex-wrap gap-3 text-sm text-white/80">
                <span className="feature-pill border-white/15 bg-white/10 text-white">
                  Learn
                </span>
                <span className="feature-pill border-white/15 bg-white/10 text-white">
                  Business
                </span>
                <span className="feature-pill border-white/15 bg-white/10 text-white">
                  Additional presence in {siteConfig.additionalPresence.formatted}
                </span>
              </div>
            </div>

            <div className="grid gap-4">
              <article className="signal-card reveal reveal-delay-1">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-white/70">
                  Learn with OIC Hub
                </p>
                <h2 className="mt-3 text-2xl font-semibold">
                  Master Classes and technology programmes with clear routes for different stages.
                </h2>
                <p className="mt-4 text-sm leading-7 text-white/85">
                  For students, graduates, SIWES / IT students, aspiring
                  professionals, parents, and younger learners.
                </p>
              </article>

              <article className="signal-card reveal reveal-delay-2">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-white/70">
                  Build with OIC Hub
                </p>
                <h2 className="mt-3 text-2xl font-semibold">
                  Software development and digital solutions for organisations.
                </h2>
                <p className="mt-4 text-sm leading-7 text-white/85">
                  For startups, SMEs, and organisations that need practical digital
                  delivery and ongoing support.
                </p>
              </article>

              <div className="rounded-[1.5rem] border border-white/10 bg-slate-950/20 px-5 py-4 text-sm text-white/85 reveal reveal-delay-3">
                Osogbo remains the primary base across the site. Luton is presented
                as an additional international presence only.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
