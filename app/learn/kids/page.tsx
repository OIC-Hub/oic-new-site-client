import { KidsProgrammeGrid } from "@/components/learn/kids-programme-grid";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { createPageMetadata } from "@/config/seo";

export const metadata = createPageMetadata({
  title: "Kids Programmes",
  description:
    "See the confirmed OIC Hub Kids Programmes, including Summer of Code and the 13-Week Coding Camp for students who just completed JSS3.",
  path: "/learn/kids",
});

export default function KidsProgrammesPage() {
  return (
    <>
      <PageHero
        eyebrow="Kids Programmes"
        title="Structured learning options for younger learners."
        description="The Kids area keeps its own identity, with confirmed programmes for children and students who just completed JSS3."
      />

      <section className="page-section">
        <div className="site-container">
          <div className="section-card p-8 sm:p-10">
            <SectionHeading
              title="Confirmed programmes"
              description="Dates, venue details, schedules and full curriculum information will be added after owner confirmation."
            />
            <KidsProgrammeGrid className="mt-8" />
          </div>
        </div>
      </section>
    </>
  );
}
