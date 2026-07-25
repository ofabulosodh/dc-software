import Link from "next/link";
import { caseStudies } from "@/content/cases";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function CasesEditorial() {
  return (
    <section className="cases-editorial" aria-labelledby="cases-home-title">
      <Container>
        <SectionLabel index="05" light>
          Cases
        </SectionLabel>
        <div className="cases-editorial__heading">
          <h2 id="cases-home-title">
            Estruturas reais.
            <br />
            Sem métricas inventadas.
          </h2>
          <p>
            Projetos apresentados pelo problema enfrentado e pela arquitetura
            construída. Os diagramas abaixo são mapas conceituais, não
            reproduções de telas.
          </p>
        </div>

        <div className="case-index">
          {caseStudies.map((caseStudy, index) => (
            <Link
              href={`/cases/${caseStudy.slug}`}
              key={caseStudy.slug}
              className="case-index__item"
            >
              <div className="case-index__number">
                {String(index + 1).padStart(2, "0")}
              </div>
              <div>
                <span>{caseStudy.category}</span>
                <h3>{caseStudy.title}</h3>
                <p>{caseStudy.summary}</p>
              </div>
              <div className="case-index__diagram" aria-hidden="true">
                {caseStudy.flows.slice(0, 5).map((flow) => (
                  <span key={flow}>{flow}</span>
                ))}
              </div>
              <span className="case-index__arrow" aria-hidden="true">
                ↗
              </span>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
