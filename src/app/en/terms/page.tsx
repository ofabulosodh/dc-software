import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { createEnglishMetadata } from "@/lib/metadata";

export const metadata: Metadata = createEnglishMetadata({
  title: "Terms of Use",
  description: "General terms for using the DC Software website and Aura.",
  path: "/en/terms",
  portuguesePath: "/termos",
});

export default function EnglishTermsPage() {
  return (
    <main id="conteudo">
      <PageHero
        eyebrow="Legal information"
        code="DC / TERMS"
        title="Terms of Use"
        description="General conditions for the information, interfaces and channels available on this website."
      />
      <article className="legal-content">
        <Container>
          <p className="legal-content__date">Updated on July 24, 2026.</p>
          <h2>Website content</h2>
          <p>
            Content presents DC Software&apos;s positioning, services and
            process. It is not a commercial proposal or a guarantee of results.
          </p>
          <h2>Aura</h2>
          <p>
            Aura provides initial guidance and may be unavailable or limited.
            Its responses do not replace human evaluation or a formal project
            agreement.
          </p>
          <h2>Responsible use</h2>
          <p>
            Attempts to compromise, abuse or circumvent the site&apos;s
            protections are not permitted.
          </p>
        </Container>
      </article>
    </main>
  );
}
