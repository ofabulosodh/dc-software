import { AuraTrigger } from "@/components/aura/AuraProvider";
import { CinematicAsset } from "@/components/media/CinematicAsset";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Container } from "@/components/ui/Container";
import { cinematicAssets } from "@/config/cinematic-assets";

export function FinalCTA() {
  return (
    <section className="final-cta" aria-labelledby="final-cta-title">
      <CinematicAsset
        src={cinematicAssets.final}
        className="final-cta__media"
      />
      <div className="final-cta__shade" aria-hidden="true" />
      <Container>
        <span className="final-cta__eyebrow">O próximo movimento</span>
        <h2 id="final-cta-title">
          O futuro do seu negócio não será comprado pronto.
          <br />
          <em>Será construído.</em>
        </h2>
        <p>
          Vamos criar a estrutura digital que sua empresa precisa para atender,
          operar e crescer em outro nível.
        </p>
        <div className="final-cta__actions">
          <ArrowLink href="/contato" variant="primary">
            Iniciar um projeto
          </ArrowLink>
          <AuraTrigger className="arrow-link arrow-link--secondary">
            <span>Conversar com a Aura</span>
            <span className="arrow-link__mark" aria-hidden="true">
              ↗
            </span>
          </AuraTrigger>
        </div>
        <span className="final-cta__signature">
          DC Software — Build what comes next.
        </span>
      </Container>
    </section>
  );
}
