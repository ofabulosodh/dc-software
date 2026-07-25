"use client";

import { CinematicAsset } from "@/components/media/CinematicAsset";
import { cinematicAssets } from "@/config/cinematic-assets";
import type { AuraMode } from "./aura.types";

export function AuraFallback({ mode }: { mode: AuraMode }) {
  return (
    <div
      className="aura-fallback-entity"
      data-aura-mode={mode}
      aria-hidden="true"
    >
      <CinematicAsset
        src={cinematicAssets.aura}
        className="aura-fallback-entity__image"
      />
      <span className="aura-fallback-entity__light" />
    </div>
  );
}
