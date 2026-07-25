import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";

const engineeringLayers = [
  "frontend",
  "backend",
  "APIs",
  "bancos de dados",
  "IA",
  "integrações",
  "infraestrutura",
  "segurança",
  "monitoramento",
  "performance",
];

export function EngineeringSection() {
  return (
    <section
      className="engineering-section"
      aria-labelledby="engineering-title"
    >
      <Container>
        <SectionLabel index="06">Engenharia</SectionLabel>
        <div className="engineering-section__grid">
          <div>
            <h2 id="engineering-title">O invisível também importa.</h2>
            <p>
              Uma experiência pode parecer simples na tela. Por trás dela
              existem arquitetura, integração, segurança, performance, dados,
              testes e decisões capazes de determinar se uma solução realmente
              funciona.
            </p>
          </div>
          <div className="engineering-stack" aria-label="Camadas de engenharia">
            {engineeringLayers.map((layer, index) => (
              <div key={layer}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{layer}</strong>
                <span className="engineering-stack__line" aria-hidden="true" />
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
