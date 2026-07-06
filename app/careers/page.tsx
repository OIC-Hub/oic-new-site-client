import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { createPageMetadata } from "@/config/seo";

export const metadata = createPageMetadata({
  title: "Careers",
  description:
    "Follow OIC Hub for future careers, collaboration opportunities and programme-related openings.",
  path: "/careers",
});

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Career opportunities will be published here as they are confirmed."
        description="This route is now in place so the navigation stays valid while the wider site refactor continues."
      />

      <section className="page-section">
        <div className="site-container">
          <div className="section-card p-8 sm:p-10">
            <SectionHeading
              title="What to expect here"
              description="Confirmed openings, internships and collaboration opportunities can be added without rebuilding the navigation again."
            />
            <p className="mt-6 max-w-3xl text-sm leading-7 text-slate-700">
              No active roles or hiring claims are being published yet because the
              necessary details have not been confirmed by the project owner.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
