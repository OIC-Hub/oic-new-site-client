import { BusinessServicesSection } from "@/components/home/business-services-section";
import { CompanyIntroSection } from "@/components/home/company-intro-section";
import { FinalCtaSection } from "@/components/home/final-cta-section";
import { HomeHero } from "@/components/home/home-hero";
import { KidsProgrammesSection } from "@/components/home/kids-programmes-section";
import { MasterClassesSection } from "@/components/home/master-classes-section";
import { PathwaySelector } from "@/components/home/pathway-selector";
import { WhyOicSection } from "@/components/home/why-oic-section";
import { createPageMetadata } from "@/config/seo";

export const metadata = createPageMetadata({
  title: "Technology Training in Osogbo & Software Solutions",
  description:
    "OIC Hub offers technology training in Osogbo, Osun State, alongside software development and digital solutions for organisations in Nigeria.",
  path: "/",
});

export default function Home() {
  return (
    <>
      <HomeHero />
      <PathwaySelector />
      <CompanyIntroSection />
      <MasterClassesSection />
      <KidsProgrammesSection />
      <BusinessServicesSection />
      <WhyOicSection />
      <FinalCtaSection />
    </>
  );
}
