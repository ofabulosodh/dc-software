import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/config/site";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Termos de Uso",
  description:
    "Condições de uso do site, da Aura e dos canais digitais da DC Software.",
  path: "/termos",
});

export default function TermsPage() {
  return (
    <main id="conteudo">
      <PageHero
        eyebrow="Informações legais"
        code="DC / TERMS"
        title="Termos de Uso"
        description="Condições gerais para utilização das informações, interfaces e canais disponíveis neste site."
      >
        <Breadcrumbs
          items={[
            { label: "Início", href: "/" },
            { label: "Termos", href: "/termos" },
          ]}
        />
      </PageHero>
      <article className="legal-content">
        <Container>
          <p className="legal-content__date">
            Atualizados em 24 de julho de 2026.
          </p>
          <h2>Uso do conteúdo</h2>
          <p>
            O conteúdo deste site apresenta posicionamento, serviços, processos
            e cases da DC Software. Ele não constitui proposta comercial,
            garantia de resultado ou compromisso de execução. Projetos são
            definidos por diagnóstico, escopo e condições acordadas entre as
            partes.
          </p>
          <h2>Aura</h2>
          <p>
            A Aura oferece orientação inicial e pode apresentar limitações ou
            indisponibilidade. Suas respostas não substituem avaliação humana,
            aconselhamento profissional ou confirmação formal de escopo, preço e
            prazo.
          </p>
          <h2>Conduta e disponibilidade</h2>
          <p>
            Não é permitido tentar comprometer os canais, contornar limites,
            automatizar abuso ou utilizar as interfaces para transmitir conteúdo
            ilícito. Funcionalidades podem ser ajustadas para segurança,
            manutenção e evolução.
          </p>
          <h2>Propriedade e referências</h2>
          <p>
            Marca, direção visual, textos e implementação pertencem aos seus
            respectivos titulares. Cases são apresentados sem métricas ou telas
            inventadas; o uso de nomes descreve o escopo fornecido para esta
            apresentação.
          </p>
          <h2>Contato</h2>
          <p>
            Dúvidas sobre estes termos podem ser enviadas para{" "}
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
          </p>
        </Container>
      </article>
    </main>
  );
}
