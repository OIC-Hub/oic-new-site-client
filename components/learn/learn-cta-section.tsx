import Link from "next/link";

export function LearnCtaSection() {
  return (
    <div className="overflow-hidden rounded-[2rem] bg-brand-primary px-6 py-8 text-white shadow-brand-lg sm:px-8">
      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-white/70">
            Next step
          </p>
          <h2 className="mt-3 text-3xl font-semibold">
            Explore the Learn route, then continue the conversation with OIC Hub.
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-white/88">
            Detailed schedules, curriculum, pricing, and delivery formats can be
            added later when they are confirmed by the project owner.
          </p>
        </div>
        <div className="flex flex-wrap gap-4">
          <Link
            className="button-primary bg-brand-accent hover:bg-[#d66218]"
            href="/contact"
          >
            Make an Enquiry
          </Link>
          <Link
            className="button-secondary border-white/15 bg-white text-brand-primary"
            href="/learn/master-classes"
          >
            Browse Learn Areas
          </Link>
        </div>
      </div>
    </div>
  );
}
