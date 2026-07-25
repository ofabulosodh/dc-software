import type { AuraJourneyIntent } from "./aura.types";

export function getAuraJourneyIntent(progress: number): AuraJourneyIntent {
  if (progress < 0.29) return "discovery";
  if (progress < 0.49) return "intelligence";
  if (progress < 0.56) return "automation";
  if (progress < 0.63) return "systems";
  if (progress < 0.71) return "experiences";
  if (progress < 0.85) return "proof";
  if (progress < 0.92) return "delivery";
  return "project";
}
