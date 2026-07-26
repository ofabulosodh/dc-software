"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { cinematicAssets } from "@/config/cinematic-assets";

const SESSION_KEY = "dc-cinematic-loader-seen";
const COMPACT_MEDIA =
  "(max-width: 760px), (pointer: coarse) and (max-width: 960px)";
const FULL_TIMING = {
  minimum: 1280,
  maximum: 1300,
  exit: 500,
};
const BRIEF_TIMING = {
  minimum: 390,
  maximum: 520,
  exit: 320,
};

const primaryImages = [
  cinematicAssets.loader,
  cinematicAssets.hero,
  cinematicAssets.openCore,
  cinematicAssets.systems,
  cinematicAssets.aura,
  cinematicAssets.sites,
  cinematicAssets.cases,
  cinematicAssets.final,
];

function preloadImage(src: string) {
  return new Promise<void>((resolve) => {
    const image = new window.Image();
    image.onload = () => resolve();
    image.onerror = () => resolve();
    image.src = src;
  });
}

function preloadPrimaryImages(full: boolean) {
  const compact = window.matchMedia(COMPACT_MEDIA).matches;
  const suffix = compact ? "-mobile.webp" : ".webp";
  const images = full
    ? primaryImages
    : [cinematicAssets.loader, cinematicAssets.hero];

  return Promise.allSettled(
    images.map((src) => preloadImage(`${src}${suffix}`)),
  );
}

function waitForWebGLReady() {
  if (document.documentElement.dataset.webglReady === "true") {
    return Promise.resolve();
  }

  return new Promise<void>((resolve) => {
    let settled = false;
    const complete = () => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timeout);
      window.removeEventListener("dc:webgl-ready", complete);
      resolve();
    };
    const timeout = window.setTimeout(complete, 1400);
    window.addEventListener("dc:webgl-ready", complete, { once: true });
  });
}

function hasSeenLoader() {
  try {
    const seen = sessionStorage.getItem(SESSION_KEY) === "true";
    if (seen) document.documentElement.dataset.loaderSeen = "true";
    return seen;
  } catch {
    return false;
  }
}

function rememberLoader() {
  try {
    sessionStorage.setItem(SESSION_KEY, "true");
    document.documentElement.dataset.loaderSeen = "true";
  } catch {
    // The session may block storage; the intro must still finish normally.
  }
}

function OfficialLogo() {
  return (
    <svg
      className="site-loader__logo"
      viewBox="0 0 706 353"
      role="img"
      aria-label="DC Software"
    >
      <defs>
        <linearGradient
          id="site-loader-logo-gradient"
          x1="260"
          y1="84"
          x2="445"
          y2="204"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#19bbff" />
          <stop offset="0.46" stopColor="#4050ff" />
          <stop offset="1" stopColor="#a044ea" />
        </linearGradient>
      </defs>
      <use
        className="site-loader__logo-part site-loader__logo-part--symbol-ghost"
        href="/assets/img/logo-loader.svg#dc-symbol"
      />
      <use
        className="site-loader__logo-part site-loader__logo-part--symbol"
        href="/assets/img/logo-loader.svg#dc-symbol"
      />
      <use
        className="site-loader__logo-part site-loader__logo-part--wordmark-ghost"
        href="/assets/img/logo-loader.svg#dc-wordmark"
      />
      <use
        className="site-loader__logo-part site-loader__logo-part--wordmark"
        href="/assets/img/logo-loader.svg#dc-wordmark"
      />
    </svg>
  );
}

export function SiteLoader() {
  const pathname = usePathname();
  const isHome = pathname === "/" || pathname === "/en";
  const [visible, setVisible] = useState(isHome);
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<"loading" | "opening">("loading");
  const [variant, setVariant] = useState<"full" | "brief">("full");
  const startedAt = useRef(0);

  useEffect(() => {
    if (!isHome) {
      document.documentElement.dataset.siteLoading = "false";
      return;
    }

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const seen = hasSeenLoader();
    const nextVariant = seen ? "brief" : "full";
    const timing = seen ? BRIEF_TIMING : FULL_TIMING;

    if (reducedMotion) {
      document.documentElement.dataset.siteLoading = "false";
      document.documentElement.dataset.introComplete = "true";
      const hideFrame = window.requestAnimationFrame(() => setVisible(false));
      return () => window.cancelAnimationFrame(hideFrame);
    }

    let cancelled = false;
    let finishing = false;
    let exitTimer = 0;
    const setupFrame = window.requestAnimationFrame(() => {
      setVisible(true);
      setVariant(nextVariant);
      setPhase("loading");
      setProgress(seen ? 18 : 4);
    });
    startedAt.current = performance.now();
    document.documentElement.dataset.siteLoading = "true";
    document.documentElement.dataset.introVariant = nextVariant;
    delete document.documentElement.dataset.introComplete;

    const tasks = seen
      ? [
          { weight: 0.3, promise: document.fonts.ready },
          { weight: 0.35, promise: preloadPrimaryImages(false) },
          { weight: 0.35, promise: waitForWebGLReady() },
        ]
      : [
          { weight: 0.18, promise: document.fonts.ready },
          {
            weight: 0.16,
            promise: preloadImage(
              `${cinematicAssets.loader}${
                window.matchMedia(COMPACT_MEDIA).matches
                  ? "-mobile.webp"
                  : ".webp"
              }`,
            ),
          },
          { weight: 0.42, promise: preloadPrimaryImages(true) },
          { weight: 0.24, promise: waitForWebGLReady() },
        ];
    let completedWeight = seen ? 0.18 : 0;

    const tracked = tasks.map(({ promise, weight }) =>
      Promise.resolve(promise)
        .catch(() => undefined)
        .then(() => {
          completedWeight += weight;
          if (!cancelled && !finishing) {
            setProgress(Math.min(96, Math.round(completedWeight * 96)));
          }
        }),
    );

    const finish = async () => {
      await Promise.race([
        Promise.allSettled(tracked),
        new Promise((resolve) => window.setTimeout(resolve, timing.maximum)),
      ]);
      if (cancelled) return;

      const elapsed = performance.now() - startedAt.current;
      const remaining = Math.max(0, timing.minimum - elapsed);
      await new Promise((resolve) => window.setTimeout(resolve, remaining));
      if (cancelled) return;

      finishing = true;
      setProgress(100);
      setPhase("opening");
      rememberLoader();
      document.documentElement.dataset.introOpening = "true";
      window.dispatchEvent(
        new CustomEvent("dc:intro-opening", {
          detail: { variant: nextVariant },
        }),
      );
      exitTimer = window.setTimeout(() => {
        if (cancelled) return;
        document.documentElement.dataset.siteLoading = "false";
        document.documentElement.dataset.introComplete = "true";
        delete document.documentElement.dataset.introOpening;
        setVisible(false);
      }, timing.exit);
    };

    void finish();
    return () => {
      cancelled = true;
      window.cancelAnimationFrame(setupFrame);
      window.clearTimeout(exitTimer);
      document.documentElement.dataset.siteLoading = "false";
      delete document.documentElement.dataset.introOpening;
    };
  }, [isHome]);

  if (!isHome || !visible) return null;

  return (
    <div
      className="site-loader"
      data-phase={phase}
      data-variant={variant}
      role="progressbar"
      aria-label="Carregando a experiência DC Software"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={progress}
      style={
        {
          "--loader-progress": `${progress}%`,
        } as CSSProperties
      }
    >
      <div className="site-loader__shade" aria-hidden="true" />
      <span className="site-loader__energy" aria-hidden="true" />
      <span className="site-loader__flare" aria-hidden="true" />
      <div className="site-loader__brand" aria-label="DC Software">
        <OfficialLogo />
        <span className="site-loader__brand-core" aria-hidden="true" />
      </div>
    </div>
  );
}
