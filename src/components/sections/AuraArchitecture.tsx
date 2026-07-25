import { AuraTrigger } from "@/components/aura/AuraProvider";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";

const flow = [
  "Entrada",
  "Interpretação",
  "Consulta",
  "Agenda",
  "CRM",
  "Resposta",
  "Humano",
  "Relatório",
];

const modules = [
  "WhatsApp",
  "Instagram",
  "Agenda",
  "CRM",
  "Painel",
  "Atendimento humano",
  "Banco de dados",
  "Relatórios",
];

export function AuraArchitecture() {
  return (
    <section className="aura-architecture" aria-labelledby="aura-home-title">
      <Container>
        <SectionLabel index="04">Aura</SectionLabel>
        <div className="aura-architecture__intro">
          <div>
            <p>Inteligência conectada à operação.</p>
            <h2 id="aura-home-title">Aura</h2>
          </div>
          <p>
            A Aura atende, interpreta, organiza, consulta informações, executa
            fluxos e transfere para pessoas apenas o que realmente precisa de
            intervenção humana.
          </p>
        </div>

        <div className="aura-system">
          <div className="aura-system__flow" aria-label="Fluxo da Aura">
            {flow.map((item, index) => (
              <div key={item}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{item}</strong>
              </div>
            ))}
          </div>

          <div className="aura-system__core" aria-hidden="true">
            <div className="aura-system__pulse" />
            <span>AURA</span>
            <small>ORCHESTRATION LAYER</small>
          </div>

          <div className="aura-system__modules" aria-label="Módulos conectados">
            {modules.map((module) => (
              <span key={module}>{module}</span>
            ))}
          </div>
        </div>

        <div className="aura-architecture__actions">
          <ArrowLink href="/aura" variant="secondary">
            Conhecer a Aura
          </ArrowLink>
          <AuraTrigger className="arrow-link arrow-link--primary">
            <span>Conversar com a Aura</span>
            <span className="arrow-link__mark" aria-hidden="true">
              ↗
            </span>
          </AuraTrigger>
        </div>
      </Container>
    </section>
  );
}
