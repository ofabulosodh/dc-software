"use client";

import { useEffect, useState } from "react";
import {
  compactViewport,
  prefersLightVisuals,
  reducedMotion,
} from "@/lib/visual-preferences";

export type PerformanceTier = "high" | "medium" | "low";

type PerformanceProfile = {
  tier: PerformanceTier;
  reducedMotion: boolean;
  webgl: boolean;
  ready: boolean;
};

function supportsWebGL() {
  try {
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("webgl2", {
      failIfMajorPerformanceCaveat: true,
    });
    if (!context) return false;
    context.getExtension("WEBGL_lose_context")?.loseContext();
    return true;
  } catch {
    return false;
  }
}

function detectProfile(hasWebGL: () => boolean): PerformanceProfile {
  const mobile = window.matchMedia(compactViewport).matches;
  const lite = prefersLightVisuals();
  const cores = navigator.hardwareConcurrency || 4;
  const memory =
    "deviceMemory" in navigator && typeof navigator.deviceMemory === "number"
      ? navigator.deviceMemory
      : 4;

  let tier: PerformanceTier = "high";
  if (mobile || cores <= 4 || memory <= 4) tier = "low";
  else if (cores <= 8 || memory <= 8) tier = "medium";

  return {
    tier,
    reducedMotion: lite,
    webgl: !lite && hasWebGL(),
    ready: true,
  };
}

export function usePerformanceTier() {
  const [profile, setProfile] = useState<PerformanceProfile>({
    tier: "low",
    reducedMotion: false,
    webgl: false,
    ready: false,
  });

  useEffect(() => {
    const motionQuery = window.matchMedia(reducedMotion);
    const compactQuery = window.matchMedia(compactViewport);
    let frame = 0;
    let webgl: boolean | undefined;
    const update = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        setProfile(detectProfile(() => (webgl ??= supportsWebGL())));
      });
    };
    update();
    motionQuery.addEventListener("change", update);
    compactQuery.addEventListener("change", update);
    return () => {
      window.cancelAnimationFrame(frame);
      motionQuery.removeEventListener("change", update);
      compactQuery.removeEventListener("change", update);
    };
  }, []);

  return profile;
}
