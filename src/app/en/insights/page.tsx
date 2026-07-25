import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { cinematicAssets } from "@/config/cinematic-assets";
import { insights } from "@/content/insights";
import { createEnglishMetadata } from "@/lib/metadata";

export const metadata: Metadata = createEnglishMetadata({
  title: "Insights on AI, automation and digital experience",
  description:
    "Editorial perspectives on the decisions behind intelligent, connected digital systems.",
  path: "/en/insights",
  portuguesePath: "/insights",
});

export default function EnglishInsightsPage() {
  return (
    <main id="conteudo" className="immersive-page immersive-page--insights">
      <PageHero
        eyebrow="Insights"
        code="DC / JOURNAL"
        image={cinematicAssets.insights}
        title="Ideas for building with greater clarity."
        description="The full editorial library is currently available in Portuguese."
      />
      <section className="insights-index">
        <Container>
          {insights.map((insight, index) => (
            <Link
              href={`/insights/${insight.slug}`}
              key={insight.slug}
              className="insight-line"
              hrefLang="pt-BR"
              data-scroll-scene
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
              <div>
                <small>Portuguese article</small>
                <h2>{insight.title}</h2>
                <p>{insight.description}</p>
              </div>
              <span aria-hidden="true">Read ↗</span>
            </Link>
          ))}
        </Container>
      </section>
    </main>
  );
}
