import Link from "next/link";

export function BusinessCtaSection() {
  return (
    <section className="page-section pt-0">
      <div className="site-container">
        <div className="overflow-hidden rounded-[2rem] bg-slate-950 px-6 py-8 text-white shadow-brand-lg sm:px-8">
          <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-white/70">
                Project discussion
              </p>
              <h2 className="mt-3 text-3xl font-semibold">
                Use the Business route to start a software or digital solutions conversation.
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-white/84">
                Detailed case studies, client logos, and project evidence can be
                added later when they are approved for publication.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link
                className="button-primary bg-brand-accent hover:bg-[#d66218]"
                href="/contact"
              >
                Discuss a Project
              </Link>
              <Link
                className="button-secondary border-white/15 bg-transparent text-white hover:border-white hover:text-white"
                href="/about"
              >
                About OIC Hub
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
