import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { CinematicAsset } from "@/components/media/CinematicAsset";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { cinematicAssets } from "@/config/cinematic-assets";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Sobre — Construída em Minas Gerais",
  description:
    "A DC Software constrói tecnologia para reduzir improvisos, conectar operações e criar novas possibilidades de crescimento.",
  path: "/sobre",
  englishPath: "/en/about",
});

export default function AboutPage() {
  return (
    <main id="conteudo" className="immersive-page immersive-page--about">
      <PageHero
        eyebrow="Sobre"
        code="DC / ORIGIN"
        image={cinematicAssets.about}
        title={
          <>
            Nossa origem não
            <br />
            limita nosso alcance.
          </>
        }
        description="A DC Software nasceu para enfrentar problemas reais e construir a estrutura digital capaz de transformar a maneira como empresas operam e crescem."
      >
        <Breadcrumbs
          items={[
            { label: "Início", href: "/" },
            { label: "Sobre", href: "/sobre" },
          ]}
        />
      </PageHero>

      <section className="about-manifesto" data-scroll-scene>
        <Container>
          <SectionLabel index="02">Ponto de partida</SectionLabel>
          <div className="about-manifesto__grid">
            <h2>Não entramos no mercado para repetir o que já existe.</h2>
            <div>
              <p>
                Empresas não precisam apenas de mais uma ferramenta. Precisam
                entender o que conectar, o que automatizar e o que deve
                permanecer humano.
              </p>
              <p>
                Construímos software, inteligência e experiências para reduzir
                improvisos, organizar operações e abrir novas possibilidades.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section
        className="about-principles"
        aria-labelledby="principles-title"
        data-scroll-scene
      >
        <Container>
          <SectionLabel index="03">Princípios</SectionLabel>
          <h2 id="principles-title" className="sr-only">
            Princípios da DC Software
          </h2>
          <div className="about-principles__row">
            <span>01</span>
            <h3>Clareza antes de complexidade.</h3>
            <p>
              A arquitetura começa pelo problema e pelas decisões que o negócio
              precisa sustentar.
            </p>
          </div>
          <div className="about-principles__row">
            <span>02</span>
            <h3>Tecnologia conectada à operação.</h3>
            <p>
              Uma experiência só cria valor quando conversa com dados, pessoas e
              processos reais.
            </p>
          </div>
          <div className="about-principles__row">
            <span>03</span>
            <h3>Evolução sem promessas artificiais.</h3>
            <p>
              Trabalhamos com escopo, limites e aprendizado contínuo, sem
              métricas ou resultados inventados.
            </p>
          </div>
        </Container>
      </section>

      <section className="about-origin" data-scroll-scene>
        <Container>
          <div className="about-origin__material" aria-hidden="true">
            <CinematicAsset
              src={cinematicAssets.about}
              className="about-origin__asset"
            />
          </div>
          <div className="about-origin__copy">
            <p>
              Construída em <strong>Minas Gerais.</strong>
            </p>
            <p>
              Pensada para <strong>qualquer mercado.</strong>
            </p>
            <span>Atendimento remoto em todo o Brasil</span>
          </div>
        </Container>
      </section>

      <FinalCTA />
    </main>
  );
}
