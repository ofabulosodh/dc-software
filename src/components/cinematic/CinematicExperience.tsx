"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";
import { useAura } from "@/components/aura-presence/AuraContextProvider";
import { CinematicOverlay } from "./CinematicOverlay";
import { useCinematicTimeline } from "./useCinematicTimeline";
import { usePerformanceTier } from "./usePerformanceTier";
import type { CinematicVisualState } from "./CinematicImageCanvas";

const CinematicImageCanvas = dynamic(() => import("./CinematicImageCanvas"), {
  ssr: false,
});

export function CinematicExperience() {
  const rootRef = useRef<HTMLElement>(null);
  const visualStateRef = useRef<CinematicVisualState>({
    sceneFrom: 0,
    sceneTo: 1,
    blend: 0,
    sceneProgress: 0,
    coreProgress: 0,
    journeyProgress: 0,
    scrollEnergy: 0,
    finalFade: 0,
  });
  const pointerRef = useRef({ x: 0, y: 0 });
  const profile = usePerformanceTier();
  const { setNarrativeMode, observeJourney } = useAura();

  useCinematicTimeline({
    rootRef,
    visualStateRef,
    pointerRef,
    reducedMotion: profile.reducedMotion,
    setAuraMode: setNarrativeMode,
    observeJourney,
  });

  return (
    <section
      ref={rootRef}
      className={`cinematic-experience ${
        profile.reducedMotion ? "cinematic-experience--reduced" : ""
      }`}
      data-performance-tier={profile.tier}
      aria-label="Experiência cinematográfica DC Software"
    >
      {profile.ready && profile.webgl && !profile.reducedMotion ? (
        <div className="cinematic-webgl-stage" aria-hidden="true">
          <div className="cinematic-webgl-stage__sticky">
            <CinematicImageCanvas
              visualStateRef={visualStateRef}
              pointerRef={pointerRef}
              tier={profile.tier}
            />
          </div>
        </div>
      ) : null}
      <CinematicOverlay />
    </section>
  );
}
