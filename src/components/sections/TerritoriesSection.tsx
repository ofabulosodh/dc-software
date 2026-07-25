import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";

const territories = [
  {
    index: "01",
    key: "INTELIGÊNCIA",
    headline: "Sistemas que entendem.",
    href: "/solucoes/inteligencia-artificial",
    items: [
      "agentes de IA",
      "atendimento inteligente",
      "triagem",
      "análise de informações",
      "chatbots personalizados",
      "integrações com IA",
    ],
  },
  {
    index: "02",
    key: "OPERAÇÃO",
    headline: "Estruturas que executam.",
    href: "/solucoes/automacoes",
    items: [
      "automações",
      "sistemas administrativos",
      "agendas",
      "CRM",
      "plataformas",
      "aplicativos",
      "integrações",
    ],
  },
  {
    index: "03",
    key: "EXPERIÊNCIA",
    headline: "Marcas que impressionam.",
    href: "/solucoes/sites-e-experiencias",
    items: [
      "sites premium",
      "interfaces interativas",
      "landing pages",
      "experiências WebGL",
      "presença digital",
      "plataformas orientadas à conversão",
    ],
  },
];

export function TerritoriesSection() {
  return (
    <section
      className="territories-section"
      aria-labelledby="territories-title"
    >
      <Container>
        <SectionLabel index="03">Territórios</SectionLabel>
        <div className="section-heading-grid">
          <h2 id="territories-title">
            Três frentes.
            <br />
            Uma estrutura conectada.
          </h2>
          <p>
            A tecnologia produz valor quando inteligência, operação e
            experiência deixam de competir por atenção e passam a trabalhar como
            um sistema.
          </p>
        </div>

        <div className="territory-list">
          {territories.map((territory) => (
            <Link
              key={territory.key}
              href={territory.href}
              className={`territory territory--${territory.index}`}
            >
              <div className="territory__meta">
                <span>{territory.index}</span>
                <span>{territory.key}</span>
              </div>
              <div className="territory__body">
                <h3>{territory.headline}</h3>
                <ul
                  aria-label={`Capacidades de ${territory.key.toLowerCase()}`}
                >
                  {territory.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="territory__visual" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <span className="territory__link">Explorar território ↗</span>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
