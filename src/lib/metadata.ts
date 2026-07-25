import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
  englishPath?: string;
  type?: "website" | "article";
};

export function createPageMetadata({
  title,
  description,
  path,
  englishPath,
  type = "website",
}: PageMetadataInput): Metadata {
  const canonical = path === "/" ? siteConfig.url : `${siteConfig.url}${path}`;

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: englishPath
        ? {
            "pt-BR": canonical,
            en: `${siteConfig.url}${englishPath}`,
            "x-default": canonical,
          }
        : { "pt-BR": canonical, "x-default": canonical },
    },
    openGraph: {
      type,
      locale: "pt_BR",
      siteName: siteConfig.name,
      title,
      description,
      url: canonical,
      images: [
        {
          url: "/cinematic/core-hero.png",
          width: 1200,
          height: 630,
          alt: `${siteConfig.name} — ${siteConfig.tagline}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/cinematic/core-hero.png"],
    },
  };
}

export function createEnglishMetadata({
  title,
  description,
  path,
  portuguesePath,
}: {
  title: string;
  description: string;
  path: string;
  portuguesePath: string;
}): Metadata {
  const canonical = `${siteConfig.url}${path}`;
  const portuguese =
    portuguesePath === "/"
      ? siteConfig.url
      : `${siteConfig.url}${portuguesePath}`;

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        en: canonical,
        "pt-BR": portuguese,
        "x-default": portuguese,
      },
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: siteConfig.name,
      title,
      description,
      url: canonical,
      images: [
        {
          url: "/cinematic/core-hero.png",
          width: 1200,
          height: 630,
          alt: `${siteConfig.name} — ${siteConfig.tagline}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/cinematic/core-hero.png"],
    },
  };
}
