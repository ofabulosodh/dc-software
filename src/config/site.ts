export const siteConfig = {
  name: "DC Software",
  tagline: "Build what comes next.",
  description:
    "Engenharia digital, inteligência artificial, automação e experiências desenvolvidas para transformar a maneira como empresas atendem, organizam, operam e crescem.",
  url:
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
    "https://dcsoftware.com.br",
  locale: "pt_BR",
  email: "dcsoftware2026@hotmail.com",
  phoneDisplay: "(32) 99156-3769",
  whatsappNumber: "5532991563769",
  whatsappUrl: "https://wa.me/5532991563769",
  serviceArea: "Atendimento remoto em todo o Brasil",
} as const;

export const mainNavigation = [
  { label: "Soluções", href: "/solucoes" },
  { label: "Aura", href: "/aura" },
  { label: "Cases", href: "/cases" },
  { label: "Sobre", href: "/sobre" },
  { label: "Insights", href: "/insights" },
] as const;

export const englishNavigation = [
  { label: "Solutions", href: "/en/solutions" },
  { label: "Aura", href: "/en/aura" },
  { label: "Cases", href: "/en/cases" },
  { label: "About", href: "/en/about" },
  { label: "Insights", href: "/en/insights" },
] as const;
