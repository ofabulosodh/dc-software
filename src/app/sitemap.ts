import type { MetadataRoute } from "next";
import { sitemapRoutes } from "@/config/routes";
import { siteConfig } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return sitemapRoutes.map((route) => ({
    url: new URL(route, siteConfig.url).toString(),
  }));
}
