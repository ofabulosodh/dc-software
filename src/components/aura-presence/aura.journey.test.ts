import { describe, expect, it } from "vitest";
import { getAuraJourneyIntent } from "./aura.journey";

describe("Aura journey inference", () => {
  it.each([
    [0, "discovery"],
    [0.34, "intelligence"],
    [0.51, "automation"],
    [0.59, "systems"],
    [0.67, "experiences"],
    [0.76, "proof"],
    [0.88, "delivery"],
    [0.96, "project"],
  ] as const)("maps progress %s to %s", (progress, intent) => {
    expect(getAuraJourneyIntent(progress)).toBe(intent);
  });
});
