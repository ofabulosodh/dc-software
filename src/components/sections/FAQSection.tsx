import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import type { FAQItem } from "@/types/content";

export function FAQSection({
  items,
  title = "Perguntas que ajudam a decidir.",
}: {
  items: FAQItem[];
  title?: string;
}) {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <section className="faq-section" aria-labelledby="faq-title">
      <JsonLd data={faqJsonLd} />
      <Container>
        <SectionLabel>FAQ</SectionLabel>
        <div className="faq-section__grid">
          <h2 id="faq-title">{title}</h2>
          <div>
            {items.map((item) => (
              <details key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
