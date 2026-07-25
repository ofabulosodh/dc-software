import type { Service } from "@/types/content";

export const services: Service[] = [
  {
    slug: "inteligencia-artificial",
    index: "01",
    title: "Inteligência Artificial",
    eyebrow: "Sistemas que entendem",
    headline:
      "Inteligência aplicada ao contexto, à operação e às decisões do negócio.",
    description:
      "Projetamos agentes, atendimentos e integrações de IA que recebem contexto, consultam informações e colaboram com pessoas sem transformar a operação em uma caixa-preta.",
    thesis:
      "Uma IA útil não é uma janela de conversa isolada. Ela precisa conhecer limites, fontes, fluxos de exceção e o momento certo de envolver uma pessoa.",
    capabilities: [
      "Agentes de IA",
      "Atendimento inteligente",
      "Triagem e qualificação",
      "Análise de informações",
      "Chatbots personalizados",
      "Integrações com IA",
    ],
    approach: [
      "Mapeamento do conhecimento e das regras do negócio",
      "Arquitetura de contexto, ferramentas e permissões",
      "Fluxos de segurança e transferência humana",
      "Avaliação contínua das respostas e dos limites",
    ],
    faq: [
      {
        question: "A IA substitui completamente o atendimento humano?",
        answer:
          "Não. O desenho recomendado automatiza o que é repetitivo, organiza contexto e transfere para pessoas os casos que exigem julgamento, sensibilidade ou decisão.",
      },
      {
        question: "A solução pode consultar sistemas existentes?",
        answer:
          "Sim, quando os sistemas oferecem APIs ou outro meio seguro de integração. O acesso é definido por permissões e pelo mínimo de dados necessário para cada fluxo.",
      },
    ],
  },
  {
    slug: "automacoes",
    index: "02",
    title: "Automações",
    eyebrow: "Estruturas que executam",
    headline:
      "Processos conectados para reduzir improviso e sustentar a operação.",
    description:
      "Automatizamos rotinas, transferências de informação, confirmações e etapas operacionais para que o trabalho avance com clareza e rastreabilidade.",
    thesis:
      "Automação não é acelerar um processo confuso. Primeiro organizamos decisões, exceções e responsabilidades; depois transformamos o fluxo em software.",
    capabilities: [
      "Automação de atendimento",
      "Agendas e confirmações",
      "CRM e organização comercial",
      "Integrações entre sistemas",
      "Notificações operacionais",
      "Fluxos administrativos",
    ],
    approach: [
      "Diagnóstico do processo atual",
      "Definição de regras, responsáveis e exceções",
      "Integração progressiva com os sistemas existentes",
      "Monitoramento e evolução do fluxo",
    ],
    faq: [
      {
        question: "É necessário trocar todos os sistemas atuais?",
        answer:
          "Nem sempre. O primeiro passo é avaliar o que pode ser integrado, o que precisa ser reorganizado e onde uma substituição realmente cria valor.",
      },
      {
        question: "Como são tratadas as exceções?",
        answer:
          "Cada automação deve ter caminhos de exceção, registro do que ocorreu e critérios claros para encaminhamento humano.",
      },
    ],
  },
  {
    slug: "sistemas-e-plataformas",
    index: "03",
    title: "Sistemas e Plataformas",
    eyebrow: "Operação com estrutura",
    headline:
      "Software sob medida para organizar informação, decisões e crescimento.",
    description:
      "Construímos sistemas administrativos, plataformas, aplicativos e interfaces operacionais orientadas ao trabalho real de cada equipe.",
    thesis:
      "Um sistema deve tornar o trabalho mais legível. A arquitetura precisa refletir o negócio, proteger dados e permitir evolução sem reconstruções constantes.",
    capabilities: [
      "Sistemas administrativos",
      "Plataformas web",
      "Aplicativos",
      "Painéis operacionais",
      "APIs e integrações",
      "Bases de dados",
    ],
    approach: [
      "Modelagem dos usuários e das responsabilidades",
      "Arquitetura de domínio e dados",
      "Construção incremental das jornadas críticas",
      "Testes, observabilidade e evolução",
    ],
    faq: [
      {
        question: "Quando um sistema sob medida faz sentido?",
        answer:
          "Quando os processos centrais não cabem com segurança em ferramentas genéricas ou quando a integração entre elas se torna o principal obstáculo da operação.",
      },
      {
        question: "O sistema pode crescer por etapas?",
        answer:
          "Sim. Uma arquitetura modular permite começar pelos fluxos críticos e ampliar capacidades de acordo com a validação e a prioridade do negócio.",
      },
    ],
  },
  {
    slug: "sites-e-experiencias",
    index: "04",
    title: "Sites e Experiências",
    eyebrow: "Marcas que impressionam",
    headline:
      "Presença digital que comunica valor antes mesmo da primeira conversa.",
    description:
      "Criamos sites premium, interfaces interativas e experiências orientadas à conversão, combinando narrativa, engenharia e performance.",
    thesis:
      "Uma experiência digital forte não depende de efeitos aleatórios. Cada movimento, palavra e decisão visual deve revelar posicionamento e conduzir a próxima ação.",
    capabilities: [
      "Sites institucionais premium",
      "Landing pages",
      "Interfaces interativas",
      "Experiências WebGL",
      "SEO técnico e editorial",
      "Jornadas de conversão",
    ],
    approach: [
      "Estratégia de posicionamento e conteúdo",
      "Direção de arte e sistema visual",
      "Engenharia de interação e performance",
      "SEO, acessibilidade e mensuração",
    ],
    faq: [
      {
        question: "Efeitos visuais prejudicam a performance?",
        answer:
          "Podem prejudicar quando são tratados como decoração. Projetamos carregamento progressivo, alternativas para dispositivos limitados e conteúdo independente das animações.",
      },
      {
        question: "O site é construído pensando em SEO?",
        answer:
          "Sim. Estrutura semântica, conteúdo renderizado no servidor, metadata, links internos, performance e acessibilidade fazem parte da arquitetura desde o início.",
      },
    ],
  },
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}
