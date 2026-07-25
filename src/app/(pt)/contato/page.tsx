import type { Metadata } from "next";
import { ContactForm } from "@/components/forms/ContactForm";
import { PageHero } from "@/components/layout/PageHero";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { siteConfig } from "@/config/site";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Contato — Iniciar um projeto",
  description:
    "Conte o principal desafio da sua empresa e inicie uma conversa sobre IA, automação, sistemas ou experiências digitais.",
  path: "/contato",
  englishPath: "/en/contact",
});

export default function ContactPage() {
  return (
    <main id="conteudo">
      <PageHero
        eyebrow="Iniciar projeto"
        code="DC / CONTACT"
        title={
          <>
            O próximo nível começa
            <br />
            com um problema claro.
          </>
        }
        description="Conte o que sua empresa precisa organizar, conectar ou transformar. A resposta pode começar pelo formulário, WhatsApp ou Aura."
      >
        <Breadcrumbs
          items={[
            { label: "Início", href: "/" },
            { label: "Contato", href: "/contato" },
          ]}
        />
      </PageHero>

      <section
        id="form-contato"
        className="contact-section"
        aria-labelledby="contact-form-title"
      >
        <Container>
          <SectionLabel index="02">Briefing inicial</SectionLabel>
          <div className="contact-section__grid">
            <div className="contact-section__intro">
              <h2 id="contact-form-title">Explique o desafio.</h2>
              <p>
                As informações abaixo ajudam a entender contexto, prioridade e o
                melhor próximo passo. Não é necessário ter a solução pronta.
              </p>
              <div>
                <span>E-mail</span>
                <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
              </div>
              <div>
                <span>WhatsApp</span>
                <a
                  href={siteConfig.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  {siteConfig.phoneDisplay}
                </a>
              </div>
              <div>
                <span>Atendimento</span>
                <p>{siteConfig.serviceArea}</p>
              </div>
            </div>
            <ContactForm />
          </div>
        </Container>
      </section>
    </main>
  );
}
