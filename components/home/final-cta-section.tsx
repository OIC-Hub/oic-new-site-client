import Link from "next/link";

export function FinalCtaSection() {
  return (
    <section className="page-section pt-0">
      <div className="site-container">
        <div className="overflow-hidden rounded-[2rem] bg-slate-950 px-6 py-10 text-white shadow-brand-lg sm:px-10">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <div>
              <p className="eyebrow border-white/15 bg-white/10 text-white">
                Next step
              </p>
              <h2 className="mt-5 max-w-3xl text-3xl font-semibold sm:text-4xl">
                Ready to learn with OIC Hub or discuss a digital project?
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-white/80">
                The core marketing journey now helps visitors choose the right
                route, then continue into Learn, Business, or contact-focused next
                steps.
              </p>
            </div>
            <div className="grid gap-4">
              <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5 text-sm leading-7 text-white/85">
                The next phase can deepen individual programme and service pages
                once more approved business detail is available.
              </div>
              <div className="flex flex-wrap gap-4">
                <Link
                  className="button-primary bg-brand-accent hover:bg-[#d66218]"
                  href="/contact"
                >
                  Contact OIC Hub
                </Link>
                <Link
                  className="button-secondary border-white/15 bg-transparent text-white hover:border-white hover:text-white"
                  href="/about"
                >
                  Learn More About OIC Hub
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
