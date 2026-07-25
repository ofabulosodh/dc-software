import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/layout/PageHero";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { ServicePageContent } from "@/components/sections/ServicePageContent";
import { cinematicAssets } from "@/config/cinematic-assets";
import { siteConfig } from "@/config/site";
import { getService, services } from "@/content/services";
import { createPageMetadata } from "@/lib/metadata";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};

  return createPageMetadata({
    title: `${service.title} — ${service.eyebrow}`,
    description: service.description,
    path: `/solucoes/${service.slug}`,
  });
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.description,
    provider: { "@id": `${siteConfig.url}/#organization` },
    areaServed: "Brasil",
    url: `${siteConfig.url}/solucoes/${service.slug}`,
  };

  return (
    <main
      id="conteudo"
      className="immersive-page immersive-page--service-detail"
    >
      <JsonLd data={serviceJsonLd} />
      <PageHero
        eyebrow={service.eyebrow}
        code={`DC / ${service.index}`}
        image={
          service.slug === "sites-e-experiencias"
            ? cinematicAssets.sites
            : service.slug === "inteligencia-artificial"
              ? cinematicAssets.aura
              : cinematicAssets.systems
        }
        title={service.headline}
        description={service.description}
      >
        <Breadcrumbs
          items={[
            { label: "Início", href: "/" },
            { label: "Soluções", href: "/solucoes" },
            { label: service.title, href: `/solucoes/${service.slug}` },
          ]}
        />
      </PageHero>
      <ServicePageContent service={service} />
    </main>
  );
}
