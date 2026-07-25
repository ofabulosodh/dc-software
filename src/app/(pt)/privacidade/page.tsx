import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/config/site";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Política de Privacidade",
  description:
    "Como a DC Software trata os dados enviados pelo formulário, pela Aura e pelos canais de contato.",
  path: "/privacidade",
});

export default function PrivacyPage() {
  return (
    <main id="conteudo">
      <PageHero
        eyebrow="Informações legais"
        code="DC / PRIVACY"
        title="Política de Privacidade"
        description="Esta política explica os dados tratados nos canais digitais da DC Software e as escolhas disponíveis ao titular."
      >
        <Breadcrumbs
          items={[
            { label: "Início", href: "/" },
            { label: "Privacidade", href: "/privacidade" },
          ]}
        />
      </PageHero>
      <article className="legal-content">
        <Container>
          <p className="legal-content__date">
            Atualizada em 24 de julho de 2026.
          </p>
          <h2>Dados que você decide enviar</h2>
          <p>
            O formulário pode receber nome, empresa, WhatsApp, e-mail,
            informações sobre o projeto, faixa de investimento, prazo e a
            mensagem escrita pelo visitante. A Aura recebe o conteúdo digitado
            na conversa. Os canais de WhatsApp e e-mail seguem também as
            políticas dos respectivos provedores.
          </p>
          <h2>Finalidades</h2>
          <p>
            Os dados são utilizados para responder solicitações, compreender o
            contexto de um possível projeto, operar a conversa da Aura, proteger
            os canais contra abuso e manter a continuidade do atendimento.
          </p>
          <h2>Serviços envolvidos</h2>
          <p>
            O site pode utilizar infraestrutura de hospedagem, serviço de
            e-mail, API de inteligência artificial e o backend operacional da
            Aura. Somente os dados necessários para cada função devem ser
            transmitidos. Credenciais e chaves não são expostas no navegador.
          </p>
          <h2>Segurança e retenção</h2>
          <p>
            São aplicados limites de tamanho, validação, controle de frequência
            e minimização de logs. A retenção deve durar apenas o período
            necessário para atendimento, segurança e obrigações aplicáveis.
            Nenhum sistema oferece risco zero, por isso as medidas são revistas
            junto à evolução da operação.
          </p>
          <h2>Seus direitos</h2>
          <p>
            Você pode solicitar confirmação de tratamento, acesso, correção,
            eliminação quando aplicável ou informações sobre o uso dos dados.
            Entre em contato pelo e-mail{" "}
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
          </p>
        </Container>
      </article>
    </main>
  );
}
