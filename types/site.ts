export type SiteLocation = {
  city: string;
  country: string;
  formatted: string;
  region?: string;
};

export type SitePillar = {
  title: string;
  slug: string;
  description: string;
};

export type SiteConfig = {
  name: string;
  shortName: string;
  description: string;
  primaryAudience: string;
  primaryLocation: SiteLocation;
  additionalPresence: SiteLocation;
  brandColors: {
    primary: string;
    primaryDeep: string;
    accent: string;
    surface: string;
  };
  pillars: SitePillar[];
};

export type MasterClassProgramme = {
  slug: string;
  title: string;
  summary: string;
};

export type KidsProgramme = {
  slug: string;
  title: string;
  summary: string;
  note?: string;
};

export type SiwesDiscountOffer = {
  title: string;
  description: string;
};

export type BusinessService = {
  slug: string;
  title: string;
  summary: string;
};
