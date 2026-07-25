import type {
  AuraJourneyIntent,
  AuraMachineState,
  AuraRouteContext,
} from "./aura.types";

export const initialAuraMessage = {
  role: "assistant" as const,
  content:
    "Estou presente nesta arquitetura. Posso ajudar a organizar uma necessidade de inteligência, automação, sistema ou experiência digital.",
};

export const initialAuraState: AuraMachineState = {
  mode: "DORMANT",
  conversationOpen: false,
  messages: [initialAuraMessage],
  status: "Aura em estado de repouso.",
};

export const auraContextLabels: Record<AuraRouteContext, string> = {
  home: "a experiência institucional da DC Software",
  intelligence: "soluções de inteligência artificial",
  automation: "automação de processos",
  systems: "sistemas e plataformas digitais",
  experiences: "sites e experiências digitais",
  aura: "a arquitetura da Aura",
  cases: "os cases da DC Software",
  "case-depyl-prime": "o case Depyl Prime",
  "case-dra-luiza": "o case Dra. Luiza Barra de Andrade",
  "case-janessandra-melo": "o case Janessandra Melo",
  contact: "o início de um novo projeto",
  general: "a DC Software",
};

export const conversationalAuraModes = new Set([
  "LISTENING",
  "THINKING",
  "RESPONDING",
  "HANDOFF",
]);

export const initialAuraJourney = {
  intent: "discovery",
  confidence: 0.18,
  visited: ["discovery"],
} satisfies {
  intent: AuraJourneyIntent;
  confidence: number;
  visited: AuraJourneyIntent[];
};

export const auraJourneyProfiles: Record<
  AuraJourneyIntent,
  {
    label: string;
    observation: string;
    invitation: string;
    composerHint: string;
  }
> = {
  discovery: {
    label: "Estrutura",
    observation:
      "Você parece estar procurando uma forma mais conectada de construir o próximo passo.",
    invitation: "Estou mapeando o que pode mudar",
    composerHint: "Conte o que hoje parece desconectado.",
  },
  intelligence: {
    label: "Inteligência",
    observation:
      "Seu percurso indica interesse em usar inteligência para compreender, triar e decidir melhor.",
    invitation: "Você está explorando inteligência",
    composerHint: "Descreva onde uma decisão precisa de mais contexto.",
  },
  automation: {
    label: "Operação",
    observation:
      "Você está observando como reduzir improviso e fazer processos avançarem com mais clareza.",
    invitation: "Você está olhando para a operação",
    composerHint: "Qual processo ainda depende de trabalho manual?",
  },
  systems: {
    label: "Sistemas",
    observation:
      "Seu foco parece estar em conectar dados, equipes e regras dentro de uma estrutura própria.",
    invitation: "Você está conectando sistemas",
    composerHint: "Quais ferramentas ou informações precisam conversar?",
  },
  experiences: {
    label: "Experiência",
    observation:
      "Você está avaliando como uma presença digital pode traduzir valor antes da primeira conversa.",
    invitation: "Você está buscando mais impacto",
    composerHint: "O que sua experiência atual ainda não comunica?",
  },
  proof: {
    label: "Evidência",
    observation:
      "Você chegou aos projetos reais. Parece importante entender como a arquitetura funciona na prática.",
    invitation: "Você está validando possibilidades",
    composerHint: "Qual resultado precisa deixar de ser apenas uma intenção?",
  },
  delivery: {
    label: "Execução",
    observation:
      "Seu percurso chegou ao método. Talvez a questão agora seja como transformar complexidade em execução.",
    invitation: "Você está pensando em como construir",
    composerHint: "O que precisa sair do improviso e virar estrutura?",
  },
  project: {
    label: "Próximo passo",
    observation:
      "Você percorreu toda a arquitetura. Já posso organizar uma primeira leitura do que precisa ser construído.",
    invitation: "Já entendi parte do que você procura",
    composerHint: "Descreva o próximo nível que você quer construir.",
  },
};
