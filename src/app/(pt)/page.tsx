import type { Metadata } from "next";
import { CinematicExperience } from "@/components/cinematic/CinematicExperience";
import { JsonLd } from "@/components/seo/JsonLd";
import { siteConfig } from "@/config/site";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Sites, sistemas e automação em Barbacena, MG",
  description:
    "A DC Software desenvolve sites, sistemas sob medida e automações com IA em Barbacena, Minas Gerais, com atendimento a empresas de todo o Brasil.",
  path: "/",
  englishPath: "/en",
});

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Engenharia digital, IA e automação",
  provider: { "@id": `${siteConfig.url}/#organization` },
  areaServed: "Brasil",
  serviceType: [
    "Inteligência Artificial",
    "Automação",
    "Sistemas e Plataformas",
    "Sites e Experiências Digitais",
  ],
  url: siteConfig.url,
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={serviceJsonLd} />
      <main id="conteudo">
        <CinematicExperience />
      </main>
    </>
  );
}
