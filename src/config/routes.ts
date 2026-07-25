export const requiredPortugueseRoutes = [
  "/",
  "/solucoes",
  "/solucoes/inteligencia-artificial",
  "/solucoes/automacoes",
  "/solucoes/sistemas-e-plataformas",
  "/solucoes/sites-e-experiencias",
  "/aura",
  "/cases",
  "/cases/depyl-prime",
  "/cases/dra-luiza",
  "/cases/janessandra-melo",
  "/sobre",
  "/insights",
  "/insights/agentes-de-ia-para-empresas",
  "/insights/automacao-sem-perder-o-atendimento-humano",
  "/insights/o-que-separa-um-site-comum-de-uma-experiencia-digital",
  "/contato",
  "/privacidade",
  "/termos",
] as const;

export const englishRoutes = [
  "/en",
  "/en/solutions",
  "/en/aura",
  "/en/cases",
  "/en/about",
  "/en/insights",
  "/en/contact",
  "/en/privacy",
  "/en/terms",
] as const;

export const sitemapRoutes = [
  ...requiredPortugueseRoutes,
  ...englishRoutes,
] as const;
