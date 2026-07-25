export const auraModes = [
  "DORMANT",
  "AWAKENING",
  "OBSERVING",
  "GUIDING",
  "INVITING",
  "LISTENING",
  "THINKING",
  "RESPONDING",
  "HANDOFF",
  "RESTING",
] as const;

export type AuraMode = (typeof auraModes)[number];

export type AuraMessage = {
  role: "user" | "assistant";
  content: string;
};

export type AuraRouteContext =
  | "home"
  | "intelligence"
  | "automation"
  | "systems"
  | "experiences"
  | "aura"
  | "cases"
  | "case-depyl-prime"
  | "case-dra-luiza"
  | "case-janessandra-melo"
  | "contact"
  | "general";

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

export type AuraJourneyIntent = (typeof auraJourneyIntents)[number];

export type AuraJourneyState = {
  intent: AuraJourneyIntent;
  confidence: number;
  visited: AuraJourneyIntent[];
};

export type AuraMachineState = {
  mode: AuraMode;
  conversationOpen: boolean;
  messages: AuraMessage[];
  status: string;
};

export type AuraMachineEvent =
  | { type: "NARRATIVE"; mode: AuraMode }
  | { type: "ACTIVATE" }
  | { type: "SUBMIT"; message: AuraMessage }
  | { type: "RESOLVE"; message: AuraMessage }
  | { type: "FAIL"; message: AuraMessage }
  | { type: "HANDOFF" }
  | { type: "CLOSE" }
  | { type: "REST" }
  | { type: "RESTORE"; messages: AuraMessage[] };
