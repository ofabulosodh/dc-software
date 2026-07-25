import type { Metadata } from "next";
import { ContactForm } from "@/components/forms/ContactForm";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { siteConfig } from "@/config/site";
import { createEnglishMetadata } from "@/lib/metadata";

export const metadata: Metadata = createEnglishMetadata({
  title: "Contact — Start a project",
  description:
    "Share your main challenge and start a conversation about AI, automation, software or digital experience.",
  path: "/en/contact",
  portuguesePath: "/contato",
});

export default function EnglishContactPage() {
  return (
    <main id="conteudo">
      <PageHero
        eyebrow="Start a project"
        code="DC / CONTACT"
        title="The next level starts with a clear problem."
        description="Tell us what your company needs to organize, connect or transform."
      />
      <section id="form-contato" className="contact-section">
        <Container>
          <SectionLabel index="02">Initial brief</SectionLabel>
          <div className="contact-section__grid">
            <div className="contact-section__intro">
              <h2>Describe the challenge.</h2>
              <p>
                You do not need to have the solution ready. Context, priority
                and constraints are enough to start.
              </p>
              <div>
                <span>E-mail</span>
                <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
              </div>
              <div>
                <span>WhatsApp</span>
                <a href={siteConfig.whatsappUrl}>{siteConfig.phoneDisplay}</a>
              </div>
            </div>
            <ContactForm locale="en" />
          </div>
        </Container>
      </section>
    </main>
  );
}
