import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { CinematicAsset } from "@/components/media/CinematicAsset";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { cinematicAssets } from "@/config/cinematic-assets";
import { caseStudies } from "@/content/cases";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Portfólio de sites, sistemas e automações",
  description:
    "Conheça projetos da DC Software em sites, cardápios digitais e automação de atendimento. Veja o desafio, a solução e o que foi entregue em cada projeto.",
  path: "/cases",
  englishPath: "/en/cases",
});

export default function CasesPage() {
  return (
    <main id="conteudo" className="immersive-page immersive-page--cases">
      <PageHero
        eyebrow="Cases"
        code="DC / WORK"
        image={cinematicAssets.cases}
        title={
          <>
            O trabalho aparece
            <br />
            na estrutura.
          </>
        }
        description="Conheça os sites, sistemas e automações da DC Software pelo que cada projeto resolveu."
      >
        <Breadcrumbs
          items={[
            { label: "Início", href: "/" },
            { label: "Cases", href: "/cases" },
          ]}
        />
      </PageHero>
      <section className="cases-listing" aria-label="Cases da DC Software">
        <Container>
          {caseStudies.map((caseStudy, index) => (
            <article
              key={caseStudy.slug}
              className="cases-listing__item"
              data-scroll-scene
            >
              <div className="cases-listing__visual" aria-hidden="true">
                <CinematicAsset
                  src={cinematicAssets.cases}
                  className="cases-listing__asset"
                  priority={index === 0}
                />
                <span>{String(index + 1).padStart(2, "0")}</span>
              </div>
              <div className="cases-listing__copy">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <small>{caseStudy.category}</small>
                <h2>{caseStudy.title}</h2>
                <div className="cases-listing__story">
                  <div>
                    <small>Problema</small>
                    <p>{caseStudy.challenge}</p>
                  </div>
                  <div>
                    <small>Solução</small>
                    <p>{caseStudy.summary}</p>
                  </div>
                  <div>
                    <small>Tecnologia aplicada</small>
                    <p>{caseStudy.architecture.join(" · ")}</p>
                  </div>
                  <div>
                    <small>Resultado estruturado</small>
                    <p>{caseStudy.flows.join(" → ")}</p>
                  </div>
                </div>
                <Link href={`/cases/${caseStudy.slug}`}>
                  Ver projeto: {caseStudy.title}{" "}
                  <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </article>
          ))}
        </Container>
      </section>
    </main>
  );
}
