import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import type { Insight } from "@/types/content";

export function InsightArticle({ insight }: { insight: Insight }) {
  return (
    <article className="insight-article">
      {insight.sections.map((section, index) => (
        <section key={section.title} data-scroll-scene>
          <Container className="insight-article__grid">
            <div>
              <SectionLabel index={String(index + 1).padStart(2, "0")}>
                Capítulo
              </SectionLabel>
              <h2>{section.title}</h2>
            </div>
            <div className="insight-article__body">
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {section.points ? (
                <ul>
                  {section.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              ) : null}
            </div>
          </Container>
        </section>
      ))}
    </article>
  );
}
