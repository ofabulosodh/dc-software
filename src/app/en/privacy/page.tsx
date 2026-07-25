import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/config/site";
import { createEnglishMetadata } from "@/lib/metadata";

export const metadata: Metadata = createEnglishMetadata({
  title: "Privacy Policy",
  description:
    "How DC Software handles data sent through its digital channels.",
  path: "/en/privacy",
  portuguesePath: "/privacidade",
});

export default function EnglishPrivacyPage() {
  return (
    <main id="conteudo">
      <PageHero
        eyebrow="Legal information"
        code="DC / PRIVACY"
        title="Privacy Policy"
        description="How information submitted through the contact form, Aura and direct channels is handled."
      />
      <article className="legal-content">
        <Container>
          <p className="legal-content__date">Updated on July 24, 2026.</p>
          <h2>Information you provide</h2>
          <p>
            The site may receive contact information, project context and
            messages voluntarily submitted through the form or Aura.
          </p>
          <h2>Purpose and security</h2>
          <p>
            Data is used to answer requests, operate the conversation and
            protect channels against abuse. Payload limits, validation, rate
            limiting and minimized logs are applied.
          </p>
          <h2>Your choices</h2>
          <p>
            Requests concerning access, correction or deletion when applicable
            can be sent to{" "}
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
          </p>
        </Container>
      </article>
    </main>
  );
}
