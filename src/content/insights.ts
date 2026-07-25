import type { Insight } from "@/types/content";

export const insights: Insight[] = [
  {
    slug: "agentes-de-ia-para-empresas",
    title: "Agentes de IA para empresas: de respostas automáticas à operação",
    description:
      "Como pensar agentes de IA conectados a contexto, sistemas, limites e atendimento humano.",
    readingLabel: "Inteligência aplicada",
    sections: [
      {
        title: "O agente começa no processo, não no modelo",
        paragraphs: [
          "A parte mais visível de um agente de inteligência artificial é a conversa. A parte mais importante, porém, está na estrutura que sustenta cada resposta: quais informações podem ser consultadas, quais ações são permitidas, como uma exceção é reconhecida e quando uma pessoa deve assumir.",
          "Começar pela escolha de um modelo ou pela aparência do chat costuma produzir uma demonstração interessante e uma operação frágil. O ponto de partida mais seguro é mapear o trabalho real. Quais perguntas se repetem? Que dados mudam a resposta? Que decisão exige autorização? Que erro não pode acontecer? Essas respostas definem o agente antes de qualquer linha de código.",
        ],
      },
      {
        title: "Contexto é diferente de acesso irrestrito",
        paragraphs: [
          "Um agente útil precisa de contexto, mas isso não significa abrir todos os sistemas e documentos. A arquitetura deve entregar apenas a informação necessária para a tarefa atual. Essa separação reduz exposição, facilita auditoria e torna as respostas mais previsíveis.",
          "As fontes também precisam ser identificáveis. Políticas internas, agenda, cadastro de serviços e histórico de uma solicitação possuem naturezas diferentes. Cada fonte pede uma estratégia de atualização, permissão e validação. Quando o agente não encontra base suficiente, admitir o limite é melhor do que completar a lacuna com uma suposição.",
        ],
        points: [
          "Permissões mínimas para cada ferramenta",
          "Fontes com responsabilidade e atualização definidas",
          "Registro das ações executadas",
          "Respostas de limite quando não há base confiável",
        ],
      },
      {
        title: "Ferramentas transformam conversa em operação",
        paragraphs: [
          "A diferença entre um chatbot e um agente operacional aparece quando a conversa pode consultar e executar ferramentas. Verificar uma agenda, registrar uma demanda, criar uma tarefa ou encaminhar um atendimento são ações concretas. Cada uma precisa de contrato, validação e retorno claro.",
          "É importante separar intenção de execução. O agente pode interpretar o pedido, mas a ação deve passar por regras determinísticas. Valores, identificadores, horários e permissões precisam ser validados pelo sistema responsável. A inteligência ajuda a compreender a linguagem; a engenharia protege a operação.",
        ],
      },
      {
        title: "O atendimento humano faz parte da arquitetura",
        paragraphs: [
          "Transferir uma conversa não deve significar abandonar o cliente em outro canal. Um bom handoff inclui resumo, dados já coletados, motivo do encaminhamento e uma indicação do próximo passo. Isso evita que a pessoa repita tudo e permite que a equipe humana comece com contexto.",
          "Os critérios de transferência devem ser explícitos: baixa confiança, solicitação sensível, decisão comercial, situação não prevista ou pedido direto por uma pessoa. O objetivo não é manter a automação a qualquer custo. É usar cada capacidade no ponto em que ela produz melhor resultado.",
        ],
      },
      {
        title: "Avaliar é uma atividade contínua",
        paragraphs: [
          "Agentes não ficam prontos apenas porque responderam corretamente em uma demonstração. É necessário construir um conjunto de situações representativas, incluindo perguntas ambíguas, dados ausentes, tentativas de ultrapassar permissões e mudanças de contexto.",
          "A avaliação deve observar utilidade, fidelidade às fontes, segurança, tempo de resposta e qualidade do encaminhamento. Com esse ciclo, a empresa deixa de tratar a IA como uma promessa genérica e passa a evoluí-la como parte mensurável da operação, sem depender de alegações artificiais.",
        ],
      },
    ],
  },
  {
    slug: "automacao-sem-perder-o-atendimento-humano",
    title: "Automação sem perder o atendimento humano",
    description:
      "Uma arquitetura prática para automatizar rotinas sem apagar contexto, responsabilidade e sensibilidade.",
    readingLabel: "Operação conectada",
    sections: [
      {
        title: "Automatizar não é remover pessoas",
        paragraphs: [
          "Muitas automações são apresentadas como substituição. Na prática, os melhores resultados surgem quando a tecnologia remove repetição e devolve atenção para o que exige interpretação. Confirmar um dado, organizar uma fila e registrar um histórico são tarefas diferentes de acolher uma situação delicada ou negociar uma decisão.",
          "A pergunta central não é quantas etapas podem ser automatizadas. É quais etapas ganham consistência com regras e quais perdem qualidade quando deixam de ter julgamento humano.",
        ],
      },
      {
        title: "O processo precisa ser legível",
        paragraphs: [
          "Automatizar um fluxo confuso apenas faz a confusão acontecer mais rápido. Antes da implementação, é necessário tornar visíveis entradas, decisões, responsáveis, exceções e saídas. Esse desenho revela etapas duplicadas, dados que não chegam ao lugar certo e dependências escondidas em mensagens ou planilhas pessoais.",
          "Um processo legível permite escolher pontos de automação pequenos e seguros. Em vez de tentar substituir toda a operação, a empresa pode conectar confirmações, distribuir demandas e registrar eventos enquanto observa o impacto real.",
        ],
        points: [
          "Qual evento inicia o fluxo",
          "Quais dados são obrigatórios",
          "Quem responde por cada decisão",
          "Como a exceção retorna para uma pessoa",
        ],
      },
      {
        title: "Continuidade importa mais do que canais",
        paragraphs: [
          "O cliente não pensa em CRM, agenda e mensageria como sistemas separados. Ele percebe uma única relação. Se o contexto se perde ao trocar de canal, a tecnologia aparece como obstáculo.",
          "Integrações devem preservar identidade, estágio, histórico relevante e próximo passo. Nem todo dado precisa circular, mas o necessário deve chegar com clareza. Essa continuidade reduz repetição e ajuda a equipe a entender o que já aconteceu.",
        ],
      },
      {
        title: "Exceções não são falhas de projeto",
        paragraphs: [
          "Toda operação real possui casos fora do padrão. A arquitetura madura não tenta esconder isso. Ela detecta quando faltam dados, quando uma regra entra em conflito ou quando o cliente precisa de outro tipo de atenção.",
          "O caminho de exceção precisa ser tão bem desenhado quanto o caminho principal. Deve existir registro, responsável e uma forma de retomar o fluxo depois da intervenção. Sem isso, a equipe cria soluções paralelas e a automação perde confiabilidade.",
        ],
      },
      {
        title: "Humanidade é contexto bem transportado",
        paragraphs: [
          "O atendimento humano não depende de deixar tudo manual. Ele depende de dar às pessoas tempo e informação para agir bem. Uma automação pode coletar preferências, organizar documentos e indicar urgência. A pessoa entra onde sua presença muda a qualidade da decisão.",
          "Quando esse limite é projetado de forma consciente, eficiência e proximidade deixam de ser opostos. A tecnologia cuida da continuidade; as pessoas cuidam do julgamento e da relação.",
        ],
      },
    ],
  },
  {
    slug: "o-que-separa-um-site-comum-de-uma-experiencia-digital",
    title: "O que separa um site comum de uma experiência digital",
    description:
      "Narrativa, engenharia e intenção: os elementos que transformam presença online em percepção de valor.",
    readingLabel: "Experiência digital",
    sections: [
      {
        title: "A primeira diferença é o ponto de vista",
        paragraphs: [
          "Um site comum costuma começar por uma lista de seções: hero, serviços, sobre e contato. Uma experiência começa pela transformação que a marca quer provocar na percepção de quem chega. A estrutura visual é consequência desse ponto de vista, não um molde preenchido.",
          "Isso não exige exagero. Uma página pode ser silenciosa e ainda assim ter presença. Ritmo, escala, contraste e linguagem mostram que as decisões pertencem àquela marca. Quando cada bloco poderia receber qualquer logotipo, o projeto ainda não encontrou sua identidade.",
        ],
      },
      {
        title: "Movimento precisa carregar significado",
        paragraphs: [
          "Animação não transforma automaticamente uma interface em experiência. Movimento sem relação com conteúdo aumenta tempo de carregamento e disputa atenção com a mensagem. O papel da animação é mostrar conexão, mudança, hierarquia ou continuidade.",
          "Uma entrada pode revelar precisão. Uma linha pode conectar etapas. Uma transição pode indicar que o visitante mudou de capítulo. Quando o movimento tem função, reduzir efeitos em dispositivos simples não destrói a narrativa, porque o conteúdo continua íntegro.",
        ],
      },
      {
        title: "Performance também comunica posicionamento",
        paragraphs: [
          "Uma direção de arte sofisticada perde credibilidade quando a página demora, salta durante o carregamento ou ignora o celular. Engenharia de experiência significa escolher onde investir processamento e onde preservar simplicidade.",
          "Carregamento progressivo, imagens adequadas, código dividido por rota e alternativas para WebGL não são ajustes finais. São decisões de projeto. O mesmo vale para foco visível, contraste, teclado e redução de movimento: uma experiência premium precisa permanecer utilizável.",
        ],
        points: [
          "Conteúdo disponível antes dos efeitos",
          "Interações que funcionam com teclado e toque",
          "Movimento reduzido sem perda de informação",
          "Elementos pesados carregados apenas quando necessários",
        ],
      },
      {
        title: "Conteúdo e arquitetura caminham juntos",
        paragraphs: [
          "Uma frase forte perde impacto quando está cercada por mensagens genéricas. O conteúdo precisa decidir o que o visitante deve compreender agora e o que pode descobrir depois. Títulos, microtextos, casos e chamadas para ação formam uma sequência.",
          "A arquitetura de informação também sustenta descoberta orgânica. Páginas específicas permitem aprofundar serviços, responder dúvidas reais e criar caminhos internos. SEO não deve produzir um segundo site escondido sob a experiência visual; o mesmo conteúdo deve servir pessoas e mecanismos de busca.",
        ],
      },
      {
        title: "Conversão é consequência de clareza",
        paragraphs: [
          "Botões maiores não resolvem incerteza. Antes de iniciar um contato, o visitante precisa entender o tipo de problema que a empresa enfrenta, como trabalha e qual próximo passo está disponível. Cases honestos, processo claro e escopo legível reduzem o risco percebido.",
          "Uma experiência digital de alto impacto termina em uma ação possível: explorar uma solução, conversar com uma assistente ou explicar um desafio. A forma impressiona; a estrutura transforma essa impressão em movimento.",
        ],
      },
    ],
  },
];

export function getInsight(slug: string) {
  return insights.find((insight) => insight.slug === slug);
}
