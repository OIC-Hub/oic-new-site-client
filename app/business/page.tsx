import { BusinessApproachSection } from "@/components/business/business-approach-section";
import { BusinessCapabilitiesSection } from "@/components/business/business-capabilities-section";
import { BusinessCtaSection } from "@/components/business/business-cta-section";
import { BusinessProblemsSection } from "@/components/business/business-problems-section";
import { BusinessWhySection } from "@/components/business/business-why-section";
import { ServiceGrid } from "@/components/business/service-grid";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { createPageMetadata } from "@/config/seo";

export const metadata = createPageMetadata({
  title: "Software Development & Digital Solutions",
  description:
    "OIC Hub provides software development, digital solutions and technology support for startups, SMEs and organisations in Nigeria.",
  path: "/business",
});

export default function BusinessPage() {
  return (
    <>
      <PageHero
        eyebrow="Business"
        title="Software development and digital solutions for organisations that need practical delivery."
        description="The Business side of OIC Hub focuses on secure, useful digital work for startups, SMEs, and organisations, while keeping Osogbo as the primary base and Luton as an additional presence."
        actions={[
          { href: "/contact", label: "Discuss a Project" },
          {
            href: "#service-categories",
            label: "View Service Categories",
            variant: "secondary",
          },
        ]}
        highlights={[
          "Software Development, Web & Digital Solutions, Cloud & DevOps, AI Solutions, and Maintenance & Support",
          "Business-first framing that focuses on needs and outcomes rather than a technology inventory",
          "Relevant for startups, SMEs, organisations, and Nigerian-first service positioning",
        ]}
      />

      <BusinessProblemsSection />

      <section className="page-section pt-0">
        <div className="site-container">
          <div id="service-categories" className="section-shell p-8 sm:p-10">
            <SectionHeading
              eyebrow="Service categories"
              title="A clear overview of the current Business service areas."
              description="These categories reflect the approved project direction without turning the page into a full service-detail catalogue."
            />
            <ServiceGrid className="mt-8" />
          </div>
        </div>
      </section>

      <BusinessApproachSection />
      <BusinessWhySection />
      <BusinessCapabilitiesSection />
      <BusinessCtaSection />
    </>
  );
}
