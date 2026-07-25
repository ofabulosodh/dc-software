import { ArrowLink } from "@/components/ui/ArrowLink";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { FAQSection } from "./FAQSection";
import type { Service } from "@/types/content";

export function ServicePageContent({ service }: { service: Service }) {
  return (
    <>
      <section className="service-thesis" data-scroll-scene>
        <Container>
          <SectionLabel index="02">Princípio</SectionLabel>
          <div className="service-thesis__grid">
            <p>{service.thesis}</p>
            <div className="service-thesis__signal" aria-hidden="true">
              <span>{service.index}</span>
              <span />
              <span />
            </div>
          </div>
        </Container>
      </section>

      <section
        className="service-capabilities"
        aria-labelledby="capabilities-title"
        data-scroll-scene
      >
        <Container>
          <SectionLabel index="03">Capacidades</SectionLabel>
          <div className="service-capabilities__grid">
            <h2 id="capabilities-title">O que essa estrutura pode conectar.</h2>
            <ol>
              {service.capabilities.map((capability, index) => (
                <li key={capability}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <strong>{capability}</strong>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      <section
        className="service-approach"
        aria-labelledby="approach-title"
        data-scroll-scene
      >
        <Container>
          <SectionLabel index="04">Construção</SectionLabel>
          <h2 id="approach-title">Do problema à operação.</h2>
          <div className="service-approach__steps">
            {service.approach.map((step, index) => (
              <div key={step}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{step}</p>
              </div>
            ))}
          </div>
          <ArrowLink href="/contato" variant="primary">
            Discutir uma solução
          </ArrowLink>
        </Container>
      </section>

      <FAQSection items={service.faq} />
    </>
  );
}
