import type { Metadata } from "next";
import { AuraTrigger } from "@/components/aura/AuraProvider";
import { PageHero } from "@/components/layout/PageHero";
import { CinematicAsset } from "@/components/media/CinematicAsset";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { FAQSection } from "@/components/sections/FAQSection";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { cinematicAssets } from "@/config/cinematic-assets";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Aura — Inteligência conectada à operação",
  description:
    "A Aura atende, interpreta, organiza, consulta informações, executa fluxos e transfere para pessoas o que exige intervenção humana.",
  path: "/aura",
  englishPath: "/en/aura",
});

const modules = [
  ["01", "Canais", "WhatsApp e Instagram"],
  ["02", "Contexto", "Dados, histórico e regras"],
  ["03", "Operação", "Agenda, CRM e sistemas"],
  ["04", "Pessoas", "Transferência com contexto"],
  ["05", "Visibilidade", "Painel e relatórios"],
];

const auraFaq = [
  {
    question: "A Aura funciona apenas como chatbot?",
    answer:
      "Não. A conversa é uma interface. A arquitetura pode consultar informações, organizar dados, executar fluxos autorizados e encaminhar casos com contexto.",
  },
  {
    question: "É possível manter atendimento humano?",
    answer:
      "Sim. O atendimento humano faz parte do desenho. A Aura identifica limites e transfere a conversa com as informações já organizadas.",
  },
  {
    question: "A Aura pode se integrar aos sistemas da empresa?",
    answer:
      "Pode, desde que exista um meio seguro de integração. Permissões, dados disponíveis e ações autorizadas são definidos para cada projeto.",
  },
];

export default function AuraPage() {
  return (
    <main id="conteudo" className="immersive-page immersive-page--aura">
      <PageHero
        eyebrow="Aura"
        code="DC / INTELLIGENCE"
        image={cinematicAssets.aura}
        title={
          <>
            Inteligência conectada
            <br />à operação.
          </>
        }
        description="A Aura atende, interpreta, organiza, consulta informações, executa fluxos e transfere para pessoas apenas o que realmente precisa de intervenção humana."
      >
        <Breadcrumbs
          items={[
            { label: "Início", href: "/" },
            { label: "Aura", href: "/aura" },
          ]}
        />
      </PageHero>

      <section
        className="aura-page-system"
        aria-labelledby="aura-system-title"
        data-scroll-scene
      >
        <Container>
          <SectionLabel index="02">Sistema conectado</SectionLabel>
          <div className="aura-page-system__heading">
            <h2 id="aura-system-title">
              Uma conversa.
              <br />
              Múltiplas camadas.
            </h2>
            <p>
              A interface simplifica a entrada. Por trás dela, cada módulo
              possui uma responsabilidade clara, permissões e um caminho de
              exceção.
            </p>
          </div>
          <div className="aura-page-system__modules">
            {modules.map(([number, title, description]) => (
              <div key={number}>
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section
        className="aura-demo"
        aria-labelledby="aura-demo-title"
        data-scroll-scene
      >
        <Container>
          <SectionLabel index="03">Demonstração</SectionLabel>
          <div className="aura-demo__grid">
            <div>
              <h2 id="aura-demo-title">
                Veja a interface.
                <br />
                Teste o fluxo.
              </h2>
              <p>
                O painel lateral usa uma API de mesma origem, valida mensagens,
                limita o histórico e mantém o prompt de sistema exclusivamente
                no servidor.
              </p>
              <AuraTrigger className="arrow-link arrow-link--primary">
                <span>Conversar com a Aura</span>
                <span className="arrow-link__mark" aria-hidden="true">
                  ↗
                </span>
              </AuraTrigger>
            </div>
            <div className="aura-demo__presence" aria-hidden="true">
              <CinematicAsset
                src={cinematicAssets.aura}
                className="aura-demo__asset"
              />
              <p>Contexto que ganha forma antes de se tornar ação.</p>
            </div>
          </div>
        </Container>
      </section>

      <section className="aura-responsibility" data-scroll-scene>
        <Container>
          <SectionLabel index="04">Responsabilidade</SectionLabel>
          <div className="aura-responsibility__grid">
            <h2>A automação conhece o próprio limite.</h2>
            <div>
              <p>
                A Aura não deve improvisar acesso, inventar informação ou manter
                uma conversa quando o caso pede julgamento humano.
              </p>
              <p>
                Fontes, ações, histórico e transferências são definidos como
                parte da arquitetura, não como correções posteriores.
              </p>
              <ArrowLink href="/solucoes/inteligencia-artificial">
                Explorar inteligência artificial
              </ArrowLink>
            </div>
          </div>
        </Container>
      </section>

      <FAQSection items={auraFaq} title="Perguntas reais sobre a Aura." />
    </main>
  );
}
