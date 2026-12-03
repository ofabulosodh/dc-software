"use client";

import dynamic from "next/dynamic";
import { Component, useRef, type ReactNode } from "react";
import { useAura } from "@/components/aura-presence/AuraContextProvider";
import { CinematicOverlay } from "./CinematicOverlay";
import { useCinematicTimeline } from "./useCinematicTimeline";
import { useCompactCinematicTimeline } from "./useCompactCinematicTimeline";
import { usePerformanceTier } from "./usePerformanceTier";
import type { CinematicVisualState } from "./CinematicImageCanvas";

const CinematicImageCanvas = dynamic(() => import("./CinematicImageCanvas"), {
  ssr: false,
});

class CanvasFallback extends Component<
  { children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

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
    reducedMotion: !profile.ready || profile.compact || profile.staticVisuals,
    setAuraMode: setNarrativeMode,
    observeJourney,
  });

  useCompactCinematicTimeline(
    rootRef,
    visualStateRef,
    profile.compact && profile.webgl,
  );

  return (
    <section
      ref={rootRef}
      className={`cinematic-experience ${
        profile.staticVisuals ? "cinematic-experience--reduced" : ""
      }`}
      data-performance-tier={profile.tier}
      data-cinematic-mode={
        profile.webgl ? (profile.compact ? "compact" : "full") : "static"
      }
      aria-label="Experiência cinematográfica DC Software"
    >
      {profile.ready && profile.webgl ? (
        <div className="cinematic-webgl-stage" aria-hidden="true">
          <div className="cinematic-webgl-stage__sticky">
            <CanvasFallback>
              <CinematicImageCanvas
                visualStateRef={visualStateRef}
                pointerRef={pointerRef}
                tier={profile.tier}
                compact={profile.compact}
              />
            </CanvasFallback>
          </div>
        </div>
      ) : null}
      <CinematicOverlay />
    </section>
  );
}
