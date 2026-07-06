import Link from "next/link";
import { mainNavigation } from "@/config/navigation";
import { siteConfig } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-brand-border bg-white/95">
      <div className="site-container grid gap-10 py-12 lg:grid-cols-[1.1fr_0.75fr_0.9fr]">
        <div>
          <p className="eyebrow">OIC Hub Ltd</p>
          <h2 className="mt-4 text-2xl font-semibold text-slate-900">
            Technology training and software solutions for a Nigerian-first audience.
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-7 text-slate-700">
            Based in {siteConfig.primaryLocation.formatted}, with an additional
            presence in {siteConfig.additionalPresence.formatted}.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <span className="feature-pill">Learn</span>
            <span className="feature-pill">Business</span>
            <span className="feature-pill">Osogbo first</span>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-primary">
            Navigation
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-slate-700">
            {mainNavigation.map((item) => (
              <li key={item.title}>
                <Link className="transition hover:text-brand-primary" href={item.href}>
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-primary">
            Publishing note
          </h3>
          <p className="mt-4 text-sm leading-7 text-slate-700">
            Exact street address, direct contact channels and social links will be
            added once they are confirmed by the project owner.
          </p>
        </div>
      </div>
    </footer>
  );
}
