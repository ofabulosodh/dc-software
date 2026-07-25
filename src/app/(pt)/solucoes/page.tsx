import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { CinematicAsset } from "@/components/media/CinematicAsset";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Container } from "@/components/ui/Container";
import { cinematicAssets } from "@/config/cinematic-assets";
import { services } from "@/content/services";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Soluções digitais conectadas à operação",
  description:
    "Inteligência artificial, automações, sistemas, plataformas e experiências digitais construídas como uma estrutura única.",
  path: "/solucoes",
  englishPath: "/en/solutions",
});

export default function SolutionsPage() {
  const journeyServices = [services[3], services[2], services[0], services[1]];

  return (
    <main id="conteudo" className="immersive-page immersive-page--solutions">
      <PageHero
        eyebrow="Soluções"
        code="DC / TERRITORIES"
        image={cinematicAssets.systems}
        title={
          <>
            Tecnologia que entende,
            <br />
            executa e impressiona.
          </>
        }
        description="Não entregamos ferramentas isoladas. Projetamos a estrutura que conecta atendimento, dados, operação e presença digital."
      >
        <Breadcrumbs
          items={[
            { label: "Início", href: "/" },
            { label: "Soluções", href: "/solucoes" },
          ]}
        />
      </PageHero>

      <section className="solutions-journey" aria-label="Jornada de soluções">
        <Container>
          {journeyServices.map((service, index) => (
            <article
              key={service.slug}
              className="solution-chapter"
              data-scroll-scene
            >
              <CinematicAsset
                src={
                  service.slug === "sites-e-experiencias"
                    ? cinematicAssets.sites
                    : cinematicAssets.systems
                }
                className="solution-chapter__media"
              />
              <div className="solution-chapter__shade" aria-hidden="true" />
              <div className="solution-chapter__index">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <small>{service.eyebrow}</small>
              </div>
              <div className="solution-chapter__copy">
                <h2>{service.title}</h2>
                <strong>{service.headline}</strong>
                <p>{service.description}</p>
                <Link href={`/solucoes/${service.slug}`}>
                  Explorar solução <span aria-hidden="true">↗</span>
                </Link>
              </div>
              <div className="solution-chapter__capabilities">
                {service.capabilities.slice(0, 4).map((capability) => (
                  <span key={capability}>{capability}</span>
                ))}
              </div>
            </article>
          ))}
        </Container>
      </section>

      <FinalCTA />
    </main>
  );
}
