import type { CaseStudy } from "@/types/content";

export const caseStudies: CaseStudy[] = [
  {
    slug: "depyl-prime",
    serviceSlug: "automacoes",
    liveUrl: "https://www.depylprime.com.br/",
    title: "Depyl Prime",
    category: "Automação de atendimento e operação",
    summary:
      "Uma estrutura para organizar cidades, procedimentos, agenda, clientes e confirmações dentro do fluxo de atendimento.",
    challenge:
      "Conectar as informações que orientam o atendimento a uma operação com diferentes cidades, procedimentos e momentos de agenda, preservando clareza para a equipe.",
    architecture: [
      "Entrada e identificação da necessidade",
      "Organização por cidade e procedimento",
      "Consulta e encaminhamento para agenda",
      "Registro de cliente e confirmação",
      "Integração com a operação",
    ],
    flows: [
      "Atendimento",
      "Cidades",
      "Procedimentos",
      "Agenda",
      "Clientes",
      "Confirmações",
    ],
  },
  {
    slug: "dra-luiza",
    liveUrl: "https://www.draluizabarradeandrade.com.br/",
    serviceSlug: "sites-e-experiencias",
    title: "Dra. Luiza Barra de Andrade",
    category: "Site, SEO local e aquisição",
    summary:
      "Presença em Next.js com páginas estratégicas, conteúdo especializado e jornada de contato conectada ao WhatsApp.",
    challenge:
      "Organizar temas especializados de forma compreensível, criar caminhos de descoberta local e conduzir o visitante até um contato responsável.",
    architecture: [
      "Arquitetura editorial por intenção",
      "Páginas estratégicas",
      "SEO local",
      "Conteúdo especializado",
      "Integração com WhatsApp",
    ],
    flows: ["Descoberta", "Conteúdo", "Especialidade", "Confiança", "Contato"],
  },
  {
    slug: "janessandra-melo",
    serviceSlug: "sites-e-experiencias",
    liveUrl: "https://www.janemelonutricionista.com.br/",
    title: "Janessandra Melo",
    category: "Arquitetura digital e autoridade",
    summary:
      "Organização das áreas de atuação em páginas específicas, com uma jornada editorial orientada à autoridade e ao contato.",
    challenge:
      "Apresentar diferentes áreas de atuação sem diluir o posicionamento, permitindo que cada visitante encontre contexto antes de iniciar uma conversa.",
    architecture: [
      "Arquitetura digital",
      "Organização das áreas de atuação",
      "Páginas específicas",
      "Autoridade editorial",
      "SEO e jornada de contato",
    ],
    flows: ["Posicionamento", "Áreas", "Páginas", "Autoridade", "Contato"],
  },
  {
    slug: "sabores-dalma",
    title: "Sabores D’Alma",
    category: "Cardápio digital e pedidos pelo WhatsApp",
    summary:
      "Cardápio digital para um café e restaurante de Barbacena. O cliente pode consultar preços, personalizar itens e montar o pedido antes de enviar pelo WhatsApp.",
    challenge:
      "Apresentar um cardápio amplo no celular e levar a seleção do cliente para o canal que a equipe já usa para receber pedidos.",
    architecture: [
      "Cardápio navegável por categoria",
      "Itens com descrição, preço e opções de personalização",
      "Resumo do pedido antes do envio",
      "Envio do pedido pelo WhatsApp, com atendimento pela equipe",
    ],
    flows: ["Cardápio", "Categoria", "Personalização", "Resumo", "WhatsApp"],
    serviceSlug: "sites-e-experiencias",
    liveUrl: "https://www.saboresdalma.com.br/pedir",
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((caseStudy) => caseStudy.slug === slug);
}
