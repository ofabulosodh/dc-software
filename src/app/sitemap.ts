import type { MetadataRoute } from "next";
import { sitemapRoutes } from "@/config/routes";
import { siteConfig } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date("2026-07-24T00:00:00.000Z");

  return sitemapRoutes.map((route) => ({
    url: route === "/" ? siteConfig.url : `${siteConfig.url}${route}`,
    lastModified: now,
    changeFrequency: route.includes("/insights/")
      ? "monthly"
      : route === "/"
        ? "weekly"
        : "monthly",
    priority: route === "/" ? 1 : route.split("/").length <= 2 ? 0.8 : 0.7,
  }));
}
