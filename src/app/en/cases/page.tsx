import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { CinematicAsset } from "@/components/media/CinematicAsset";
import { Container } from "@/components/ui/Container";
import { cinematicAssets } from "@/config/cinematic-assets";
import { caseStudies } from "@/content/cases";
import { createEnglishMetadata } from "@/lib/metadata";

export const metadata: Metadata = createEnglishMetadata({
  title: "Cases — Structures built for real operations",
  description:
    "DC Software cases presented through challenges, flows and architecture without invented metrics.",
  path: "/en/cases",
  portuguesePath: "/cases",
});

export default function EnglishCasesPage() {
  return (
    <main id="conteudo" className="immersive-page immersive-page--cases">
      <PageHero
        eyebrow="Cases"
        code="DC / WORK"
        image={cinematicAssets.cases}
        title="The work appears in the structure."
        description="Conceptual maps of known project scopes. No fabricated interfaces, testimonials or performance numbers."
      />
      <section className="cases-listing">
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
                    <small>Problem</small>
                    <p>{caseStudy.challenge}</p>
                  </div>
                  <div>
                    <small>Solution</small>
                    <p>{caseStudy.summary}</p>
                  </div>
                  <div>
                    <small>Applied technology</small>
                    <p>{caseStudy.architecture.join(" · ")}</p>
                  </div>
                  <div>
                    <small>Structured result</small>
                    <p>{caseStudy.flows.join(" → ")}</p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </Container>
      </section>
    </main>
  );
}
