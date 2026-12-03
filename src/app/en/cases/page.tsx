import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { CinematicAsset } from "@/components/media/CinematicAsset";
import { Container } from "@/components/ui/Container";
import { cinematicAssets } from "@/config/cinematic-assets";
import { caseStudies } from "@/content/cases";
import { createEnglishMetadata } from "@/lib/metadata";

export const metadata: Metadata = createEnglishMetadata({
  title: "Cases — Structures built for real operations",
  description:
    "Explore websites, digital menus and customer-service automation projects built by DC Software.",
  path: "/en/cases",
  portuguesePath: "/cases",
});

const englishCases: Record<string, { category: string; summary: string }> = {
  "depyl-prime": {
    category: "Customer-service automation",
    summary:
      "An intake flow that organizes services, locations, scheduling and confirmations for the team.",
  },
  "dra-luiza": {
    category: "Website and local search",
    summary:
      "A Next.js website that organizes specialized content and helps visitors find the right way to get in touch.",
  },
  "janessandra-melo": {
    category: "Website and content architecture",
    summary:
      "Dedicated pages help visitors understand the different services before starting a conversation.",
  },
  "sabores-dalma": {
    category: "Digital menu and WhatsApp ordering",
    summary:
      "A digital menu for a café and restaurant in Barbacena, with item customization and ordering through WhatsApp.",
  },
};

export default function EnglishCasesPage() {
  return (
    <main id="conteudo" className="immersive-page immersive-page--cases">
      <PageHero
        eyebrow="Cases"
        code="DC / WORK"
        image={cinematicAssets.cases}
        title="The work appears in the structure."
        description="Explore the challenges our clients brought us and the websites, systems and automations we built in response."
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
                <small>
                  {englishCases[caseStudy.slug]?.category ?? "Project"}
                </small>
                <h2>{caseStudy.title}</h2>
                <div className="cases-listing__story">
                  <p>{englishCases[caseStudy.slug]?.summary}</p>
                </div>
                <Link href={`/cases/${caseStudy.slug}`} hrefLang="pt-BR">
                  Read case study in Portuguese{" "}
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
