import { z } from "zod";

const cleanText = (max: number) =>
  z
    .string()
    .trim()
    .min(1)
    .max(max)
    .transform((value) =>
      value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, ""),
    );

export const investmentRanges = [
  "até R$ 5 mil",
  "de R$ 5 mil a R$ 15 mil",
  "de R$ 15 mil a R$ 30 mil",
  "de R$ 30 mil a R$ 60 mil",
  "acima de R$ 60 mil",
] as const;

export const solutionTypes = [
  "Inteligência Artificial",
  "Automações",
  "Sistemas e Plataformas",
  "Sites e Experiências",
  "Ainda não tenho certeza",
] as const;

export const contactSchema = z.object({
  name: cleanText(80),
  company: z.string().trim().max(120).default(""),
  whatsapp: cleanText(30),
  email: z.email().max(160),
  solution: z.enum(solutionTypes),
  challenge: cleanText(800),
  investment: z.enum(investmentRanges),
  deadline: cleanText(100),
  message: z.string().trim().max(1800).default(""),
  consent: z.literal(true),
  website: z.string().max(120).optional().default(""),
});

export const auraMessageSchema = z.object({
  role: z.enum(["user", "assistant"]),
  content: cleanText(800),
});

export const auraRouteContexts = [
  "home",
  "intelligence",
  "automation",
  "systems",
  "experiences",
  "aura",
  "cases",
  "case-depyl-prime",
  "case-dra-luiza",
  "case-janessandra-melo",
  "contact",
  "general",
] as const;

export const auraJourneyIntents = [
  "discovery",
  "intelligence",
  "automation",
  "systems",
  "experiences",
  "proof",
  "delivery",
  "project",
] as const;

export const auraRequestSchema = z.object({
  messages: z.array(auraMessageSchema).min(1).max(12),
  context: z.enum(auraRouteContexts).optional().default("general"),
  journeyIntent: z.enum(auraJourneyIntents).optional().default("discovery"),
});

export type ContactPayload = z.infer<typeof contactSchema>;
export type AuraRequestPayload = z.infer<typeof auraRequestSchema>;
