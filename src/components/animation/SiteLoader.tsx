"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { prefersLightVisuals } from "@/lib/visual-preferences";

const SESSION_KEY = "dc-cinematic-loader-seen";
const FULL_TIMING = {
  minimum: 770,
  maximum: 900,
  exit: 500,
};
const BRIEF_TIMING = {
  minimum: 390,
  maximum: 520,
  exit: 320,
};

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

function OfficialLogo({ decorative = false }: { decorative?: boolean }) {
  return (
    <svg
      className="site-loader__logo"
      viewBox="0 0 738 368"
      role={decorative ? undefined : "img"}
      aria-hidden={decorative || undefined}
      aria-label={decorative ? undefined : "DC Software"}
    >
      <image
        href="/assets/img/logo.png"
        width="738"
        height="368"
        preserveAspectRatio="xMidYMid meet"
      />
    </svg>
  );
}

export function SiteLoader() {
  const pathname = usePathname();
  const isHome = pathname === "/" || pathname === "/en";
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<"loading" | "opening">("loading");
  const [variant, setVariant] = useState<"full" | "brief">("full");
  const startedAt = useRef(0);

  useEffect(() => {
    if (!isHome) {
      document.documentElement.dataset.siteLoading = "false";
      return;
    }

    const seen = hasSeenLoader();
    const nextVariant = seen ? "brief" : "full";
    const timing = seen ? BRIEF_TIMING : FULL_TIMING;

    if (prefersLightVisuals()) {
      document.documentElement.dataset.siteLoading = "false";
      document.documentElement.dataset.introComplete = "true";
      const hideFrame = window.requestAnimationFrame(() => setVisible(false));
      return () => window.cancelAnimationFrame(hideFrame);
    }

    let cancelled = false;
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

    const finish = async () => {
      await Promise.race([
        document.fonts.ready.catch(() => undefined),
        new Promise((resolve) => window.setTimeout(resolve, timing.maximum)),
      ]);
      if (cancelled) return;

      const elapsed = performance.now() - startedAt.current;
      const remaining = Math.max(0, timing.minimum - elapsed);
      await new Promise((resolve) => window.setTimeout(resolve, remaining));
      if (cancelled) return;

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
        <span className="site-loader__logo-layer site-loader__logo-layer--symbol-ghost">
          <OfficialLogo decorative />
        </span>
        <span className="site-loader__logo-layer site-loader__logo-layer--symbol">
          <OfficialLogo decorative />
        </span>
        <span className="site-loader__logo-layer site-loader__logo-layer--wordmark-ghost">
          <OfficialLogo decorative />
        </span>
        <span className="site-loader__logo-layer site-loader__logo-layer--wordmark">
          <OfficialLogo decorative />
        </span>
        <span className="site-loader__brand-core" aria-hidden="true" />
      </div>
    </div>
  );
}
