import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { cinematicAssets } from "@/config/cinematic-assets";
import { createEnglishMetadata } from "@/lib/metadata";

export const metadata: Metadata = createEnglishMetadata({
  title: "Digital solutions connected to operations",
  description:
    "AI, automation, software platforms and digital experiences designed as one connected structure.",
  path: "/en/solutions",
  portuguesePath: "/solucoes",
});

const solutions = [
  [
    "01",
    "Artificial Intelligence",
    "Systems that understand context, consult information and work within clear limits.",
  ],
  [
    "02",
    "Automation",
    "Connected workflows that reduce improvisation and preserve operational visibility.",
  ],
  [
    "03",
    "Systems & Platforms",
    "Custom software that organizes data, decisions and responsibilities.",
  ],
  [
    "04",
    "Sites & Experiences",
    "Premium digital presence combining narrative, engineering and conversion.",
  ],
];

export default function EnglishSolutionsPage() {
  return (
    <main id="conteudo" className="immersive-page immersive-page--solutions">
      <PageHero
        eyebrow="Solutions"
        code="DC / TERRITORIES"
        image={cinematicAssets.systems}
        title="Technology that understands, executes and makes an impression."
        description="We do not deliver isolated tools. We design the structure that connects service, data, operations and digital presence."
      />
      <section className="solutions-index">
        <Container>
          {solutions.map(([index, title, description]) => (
            <article className="solution-line" key={index} data-scroll-scene>
              <span>{index}</span>
              <div>
                <h2>{title}</h2>
                <p>{description}</p>
              </div>
              <span aria-hidden="true">/</span>
            </article>
          ))}
          <Link href="/en/contact" className="arrow-link arrow-link--primary">
            <span>Discuss a solution</span>
            <span className="arrow-link__mark" aria-hidden="true">
              ↗
            </span>
          </Link>
        </Container>
      </section>
    </main>
  );
}
