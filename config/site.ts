import type { SiteConfig } from "@/types/site";

const fallbackSiteUrl = "http://localhost:3000";

export function getSiteUrl() {
  return process.env.NEXT_PUBLIC_SITE_URL ?? fallbackSiteUrl;
}

export const siteConfig: SiteConfig = {
  name: "OIC Hub Ltd",
  shortName: "OIC Hub",
  description:
    "Technology training and software solutions for learners, businesses and organisations.",
  primaryAudience: "Nigeria",
  primaryLocation: {
    city: "Osogbo",
    region: "Osun State",
    country: "Nigeria",
    formatted: "Osogbo, Osun State, Nigeria",
  },
  additionalPresence: {
    city: "Luton",
    country: "United Kingdom",
    formatted: "Luton, United Kingdom",
  },
  brandColors: {
    primary: "#2E3192",
    primaryDeep: "#07294D",
    accent: "#ED7123",
    surface: "#F5F7FF",
  },
  pillars: [
    {
      title: "Learn",
      slug: "learn",
      description:
        "Practical technology training for students, graduates, SIWES / IT students, aspiring technology professionals and younger learners.",
    },
    {
      title: "Business",
      slug: "business",
      description:
        "Software development, digital solutions and technology services for organisations, startups and businesses.",
    },
  ],
};
