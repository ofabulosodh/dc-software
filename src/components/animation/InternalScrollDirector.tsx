"use client";

import { useEffect, useState } from "react";

type DesktopDirector =
  typeof import("./DesktopInternalScrollDirector").DesktopInternalScrollDirector;

export function InternalScrollDirector() {
  const [DesktopDirector, setDesktopDirector] =
    useState<DesktopDirector | null>(null);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 768px)");
    let active = true;

    if (media.matches) {
      void import("./DesktopInternalScrollDirector").then((module) => {
        if (active) {
          setDesktopDirector(() => module.DesktopInternalScrollDirector);
        }
      });
    }

    return () => {
      active = false;
    };
  }, []);

  return DesktopDirector ? <DesktopDirector /> : null;
}
