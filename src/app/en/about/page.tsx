import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { cinematicAssets } from "@/config/cinematic-assets";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { createEnglishMetadata } from "@/lib/metadata";

export const metadata: Metadata = createEnglishMetadata({
  title: "About — Built in Minas Gerais",
  description:
    "DC Software builds technology to reduce improvisation, connect operations and create new possibilities.",
  path: "/en/about",
  portuguesePath: "/sobre",
});

export default function EnglishAboutPage() {
  return (
    <main id="conteudo" className="immersive-page immersive-page--about">
      <PageHero
        eyebrow="About"
        code="DC / ORIGIN"
        image={cinematicAssets.about}
        title="Our origin does not limit our reach."
        description="DC Software was born to face real operational problems and build the digital structures companies need to grow."
      />
      <section className="about-manifesto" data-scroll-scene>
        <Container>
          <SectionLabel index="02">Point of view</SectionLabel>
          <div className="about-manifesto__grid">
            <h2>We did not enter the market to repeat what already exists.</h2>
            <div>
              <p>
                We build software, intelligence and experiences to reduce
                improvisation, organize operations and open new possibilities.
              </p>
              <p>
                Built in Minas Gerais. Designed for any market. Working remotely
                across Brazil.
              </p>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
