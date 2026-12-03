import { CinematicAsset } from "@/components/media/CinematicAsset";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { cinematicAssets } from "@/config/cinematic-assets";
import type { CaseStudy } from "@/types/content";

export function CasePageContent({ caseStudy }: { caseStudy: CaseStudy }) {
  return (
    <>
      <section
        className="case-context"
        aria-labelledby="case-context-title"
        data-scroll-scene
      >
        <Container>
          <SectionLabel index="02">Contexto</SectionLabel>
          <div className="case-context__grid">
            <h2 id="case-context-title">
              O problema organizado antes da interface.
            </h2>
            <p>{caseStudy.challenge}</p>
          </div>
        </Container>
      </section>

      <section className="case-immersive-visual" data-scroll-scene>
        <Container>
          <div className="case-immersive-visual__frame">
            <CinematicAsset
              src={cinematicAssets.cases}
              className="case-immersive-visual__asset"
            />
            <div>
              <span>{caseStudy.category}</span>
              <strong>{caseStudy.title}</strong>
              <p>{caseStudy.summary}</p>
            </div>
          </div>
        </Container>
      </section>

      <section
        className="case-architecture"
        aria-labelledby="case-architecture-title"
        data-scroll-scene
      >
        <Container>
          <SectionLabel index="03">Arquitetura</SectionLabel>
          <h2 id="case-architecture-title">Fluxos conectados.</h2>
          <ol>
            {caseStudy.architecture.map((item, index) => (
              <li key={item}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{item}</p>
              </li>
            ))}
          </ol>
          <div className="case-architecture__note">
            <p>{caseStudy.flows.join(" → ")}</p>
            <ArrowLink href="/contato" variant="primary">
              Quero conversar sobre meu projeto
            </ArrowLink>
            <ArrowLink href={`/solucoes/${caseStudy.serviceSlug}`}>
              Conhecer esta solução
            </ArrowLink>
            {caseStudy.liveUrl ? (
              <ArrowLink href={caseStudy.liveUrl}>Ver projeto no ar</ArrowLink>
            ) : null}
          </div>
        </Container>
      </section>
    </>
  );
}
