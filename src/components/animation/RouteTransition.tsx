"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { CinematicAsset } from "@/components/media/CinematicAsset";
import { cinematicAssets } from "@/config/cinematic-assets";
import { prefersLightVisuals } from "@/lib/visual-preferences";

type TransitionPhase = "idle" | "covering" | "revealing";

export function RouteTransition() {
  const pathname = usePathname();
  const router = useRouter();
  const [phase, setPhase] = useState<TransitionPhase>("idle");
  const timeoutRef = useRef<number | null>(null);
  const previousPathname = useRef(pathname);

  useEffect(() => {
    if (previousPathname.current === pathname) return;
    previousPathname.current = pathname;
    let timeout = 0;
    const frame = window.requestAnimationFrame(() => {
      if (prefersLightVisuals()) {
        setPhase("idle");
        return;
      }
      setPhase("revealing");
      timeout = window.setTimeout(() => setPhase("idle"), 620);
    });
    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timeout);
    };
  }, [pathname]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (
        prefersLightVisuals() ||
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const anchor = (event.target as Element | null)?.closest("a[href]");
      if (!(anchor instanceof HTMLAnchorElement)) return;
      if (anchor.target && anchor.target !== "_self") return;
      if (anchor.hasAttribute("download")) return;

      const destination = new URL(anchor.href, window.location.href);
      const current = new URL(window.location.href);
      if (destination.origin !== current.origin) return;
      if (
        destination.pathname === current.pathname &&
        destination.search === current.search
      ) {
        return;
      }

      event.preventDefault();
      setPhase("covering");
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
      timeoutRef.current = window.setTimeout(() => {
        router.push(
          `${destination.pathname}${destination.search}${destination.hash}`,
        );
      }, 430);
    };

    document.addEventListener("click", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    };
  }, [router]);

  return (
    <div className="route-transition" data-phase={phase} aria-hidden="true">
      <CinematicAsset
        src={cinematicAssets.loader}
        className="route-transition__material"
      />
      <div className="route-transition__glow" />
    </div>
  );
}
