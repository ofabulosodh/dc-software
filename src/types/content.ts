export type Locale = "pt-BR" | "en";

export type FAQItem = {
  question: string;
  answer: string;
};

export type Service = {
  slug: string;
  index: string;
  title: string;
  eyebrow: string;
  headline: string;
  description: string;
  thesis: string;
  capabilities: string[];
  approach: string[];
  faq: FAQItem[];
};

export type CaseStudy = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  challenge: string;
  architecture: string[];
  flows: string[];
  serviceSlug: string;
  liveUrl?: string;
};

export type InsightSection = {
  title: string;
  paragraphs: string[];
  points?: string[];
};

export type Insight = {
  slug: string;
  title: string;
  description: string;
  readingLabel: string;
  sections: InsightSection[];
};
