import type { Metadata } from "next";
import { ResponsiveCinematicExperience } from "@/components/cinematic/ResponsiveCinematicExperience";
import { JsonLd } from "@/components/seo/JsonLd";
import { siteConfig } from "@/config/site";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Nós construímos o próximo nível",
  description:
    "Engenharia digital, inteligência artificial e experiências construídas para empresas que querem crescer com estrutura, inteligência e controle.",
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
        <ResponsiveCinematicExperience />
      </main>
    </>
  );
}
