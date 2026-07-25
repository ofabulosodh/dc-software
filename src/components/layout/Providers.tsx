"use client";

import type { ReactNode } from "react";
import { InternalScrollDirector } from "@/components/animation/InternalScrollDirector";
import { RouteTransition } from "@/components/animation/RouteTransition";
import { SiteLoader } from "@/components/animation/SiteLoader";
import { AuraProvider } from "@/components/aura/AuraProvider";
import { AuraPresence } from "@/components/aura-presence/AuraPresence";
import { LenisProvider } from "@/components/animation/LenisProvider";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <LenisProvider>
      <AuraProvider>
        <SiteLoader />
        <RouteTransition />
        <InternalScrollDirector />
        {children}
        <AuraPresence />
      </AuraProvider>
    </LenisProvider>
  );
}
