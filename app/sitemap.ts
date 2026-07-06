import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/config/site";

const routes = [
  "",
  "/about",
  "/business",
  "/careers",
  "/contact",
  "/learn",
  "/learn/kids",
  "/learn/master-classes",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();

  return routes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
