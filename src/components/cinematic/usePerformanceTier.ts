"use client";

import { useEffect, useState } from "react";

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
    return Boolean(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl") || canvas.getContext("experimental-webgl")),
    );
  } catch {
    return false;
  }
}

function detectProfile(): PerformanceProfile {
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  const mobile = window.matchMedia(
    "(max-width: 760px), (pointer: coarse) and (max-width: 960px)",
  ).matches;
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
    reducedMotion,
    webgl: supportsWebGL(),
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
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      const frame = window.requestAnimationFrame(() => {
        setProfile(detectProfile());
      });
      return () => window.cancelAnimationFrame(frame);
    };
    const cancelFrame = update();
    motionQuery.addEventListener("change", update);
    window.addEventListener("resize", update);
    return () => {
      cancelFrame();
      motionQuery.removeEventListener("change", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return profile;
}
