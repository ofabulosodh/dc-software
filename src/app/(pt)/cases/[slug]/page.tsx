import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/layout/PageHero";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { CasePageContent } from "@/components/sections/CasePageContent";
import { cinematicAssets } from "@/config/cinematic-assets";
import { caseStudies, getCaseStudy } from "@/content/cases";
import { createPageMetadata } from "@/lib/metadata";

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((caseStudy) => ({ slug: caseStudy.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const caseStudy = getCaseStudy(slug);
  if (!caseStudy) return {};

  return createPageMetadata({
    title: `${caseStudy.title}: ${caseStudy.category}`,
    description: caseStudy.summary,
    path: `/cases/${caseStudy.slug}`,
  });
}

export default async function CasePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const caseStudy = getCaseStudy(slug);
  if (!caseStudy) notFound();

  return (
    <main id="conteudo" className="immersive-page immersive-page--case-detail">
      <PageHero
        eyebrow={caseStudy.category}
        code="DC / CASE"
        image={cinematicAssets.cases}
        title={caseStudy.title}
        description={caseStudy.summary}
      >
        <Breadcrumbs
          items={[
            { label: "Início", href: "/" },
            { label: "Cases", href: "/cases" },
            { label: caseStudy.title, href: `/cases/${caseStudy.slug}` },
          ]}
        />
      </PageHero>
      <CasePageContent caseStudy={caseStudy} />
    </main>
  );
}
