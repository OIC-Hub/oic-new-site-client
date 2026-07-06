import type { Metadata } from "next";
import { getSiteUrl, siteConfig } from "@/config/site";

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
};

const siteUrl = getSiteUrl();

export const rootMetadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "OIC Hub | Technology Training & Software Solutions",
    template: "%s | OIC Hub",
  },
  description:
    "OIC Hub provides practical technology training and software solutions from Osogbo, Osun State, with an additional presence in Luton, United Kingdom.",
  applicationName: siteConfig.name,
  openGraph: {
    type: "website",
    title: "OIC Hub | Technology Training & Software Solutions",
    description:
      "Practical technology training and software solutions for learners, businesses and organisations.",
    siteName: siteConfig.name,
    locale: "en_NG",
  },
  twitter: {
    card: "summary",
    title: "OIC Hub | Technology Training & Software Solutions",
    description:
      "Practical technology training and software solutions from Osogbo, Osun State, Nigeria.",
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/logo/favicon/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/logo/favicon/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [{ url: "/logo/favicon/apple-touch-icon.png", sizes: "180x180" }],
  },
};

export function createPageMetadata({
  title,
  description,
  path,
}: PageMetadataInput): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: `${title} | OIC Hub`,
      description,
      url: `${siteUrl}${path}`,
    },
  };
}
