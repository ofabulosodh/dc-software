import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/layout/PageHero";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { InsightArticle } from "@/components/sections/InsightArticle";
import { cinematicAssets } from "@/config/cinematic-assets";
import { siteConfig } from "@/config/site";
import { getInsight, insights } from "@/content/insights";
import { createPageMetadata } from "@/lib/metadata";

export function generateStaticParams() {
  return insights.map((insight) => ({ slug: insight.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const insight = getInsight(slug);
  if (!insight) return {};

  return createPageMetadata({
    title: insight.title,
    description: insight.description,
    path: `/insights/${insight.slug}`,
    type: "article",
  });
}

export default async function InsightPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const insight = getInsight(slug);
  if (!insight) notFound();

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: insight.title,
    description: insight.description,
    datePublished: "2026-07-24",
    dateModified: "2026-07-24",
    author: { "@id": `${siteConfig.url}/#organization` },
    publisher: { "@id": `${siteConfig.url}/#organization` },
    mainEntityOfPage: `${siteConfig.url}/insights/${insight.slug}`,
    inLanguage: "pt-BR",
  };

  return (
    <main
      id="conteudo"
      className="immersive-page immersive-page--insight-detail"
    >
      <JsonLd data={articleJsonLd} />
      <PageHero
        eyebrow={insight.readingLabel}
        code="DC / INSIGHT"
        image={cinematicAssets.insights}
        title={insight.title}
        description={insight.description}
      >
        <Breadcrumbs
          items={[
            { label: "Início", href: "/" },
            { label: "Insights", href: "/insights" },
            { label: insight.title, href: `/insights/${insight.slug}` },
          ]}
        />
      </PageHero>
      <InsightArticle insight={insight} />
    </main>
  );
}
