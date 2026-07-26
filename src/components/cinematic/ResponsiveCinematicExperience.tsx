"use client";

import { useEffect, useState } from "react";
import { MobileCinematicExperience } from "./MobileCinematicExperience";

type DesktopExperience =
  typeof import("./CinematicExperience").CinematicExperience;

export function ResponsiveCinematicExperience() {
  const [desktop, setDesktop] = useState(false);
  const [DesktopExperience, setDesktopExperience] =
    useState<DesktopExperience | null>(null);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 768px)");
    let active = true;
    let loading: Promise<void> | null = null;

    const syncExperience = () => {
      if (!media.matches) {
        setDesktop(false);
        return;
      }

      setDesktop(true);
      if (DesktopExperience || loading) return;

      loading = import("./CinematicExperience").then((module) => {
        if (active) {
          setDesktopExperience(() => module.CinematicExperience);
        }
      });
    };

    syncExperience();
    media.addEventListener("change", syncExperience);

    return () => {
      active = false;
      media.removeEventListener("change", syncExperience);
    };
  }, [DesktopExperience]);

  if (desktop) {
    return DesktopExperience ? (
      <DesktopExperience />
    ) : (
      <div className="cinematic-desktop-loading" aria-hidden="true" />
    );
  }

  return <MobileCinematicExperience />;
}
