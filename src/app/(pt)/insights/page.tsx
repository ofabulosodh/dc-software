import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { CinematicAsset } from "@/components/media/CinematicAsset";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { cinematicAssets } from "@/config/cinematic-assets";
import { insights } from "@/content/insights";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Insights sobre IA, automação e experiência digital",
  description:
    "Conteúdo editorial da DC Software sobre inteligência artificial, automação, software e experiências digitais.",
  path: "/insights",
  englishPath: "/en/insights",
});

export default function InsightsPage() {
  return (
    <main id="conteudo" className="immersive-page immersive-page--insights">
      <PageHero
        eyebrow="Insights"
        code="DC / JOURNAL"
        image={cinematicAssets.insights}
        title={
          <>
            Ideias para construir
            <br />
            com mais clareza.
          </>
        }
        description="Análises evergreen sobre as decisões que conectam tecnologia, operação e experiência."
      >
        <Breadcrumbs
          items={[
            { label: "Início", href: "/" },
            { label: "Insights", href: "/insights" },
          ]}
        />
      </PageHero>
      <section className="insights-index">
        <Container>
          {insights.map((insight, index) => (
            <article
              key={insight.slug}
              className="insight-cover"
              data-scroll-scene
            >
              <div className="insight-cover__image" aria-hidden="true">
                <CinematicAsset
                  src={cinematicAssets.insights}
                  className="insight-cover__asset"
                  priority={index === 0}
                />
              </div>
              <div className="insight-cover__copy">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <small>{insight.readingLabel}</small>
                <h2>{insight.title}</h2>
                <p>{insight.description}</p>
                <Link href={`/insights/${insight.slug}`}>
                  Ler insight <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </article>
          ))}
        </Container>
      </section>
    </main>
  );
}
