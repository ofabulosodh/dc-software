"use client";

import type { ReactNode } from "react";
import { useAura } from "@/components/aura-presence/AuraContextProvider";

export {
  AuraContextProvider as AuraProvider,
  useAura,
} from "@/components/aura-presence/AuraContextProvider";

export function AuraTrigger({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const { openAura } = useAura();

  return (
    <button type="button" className={className} onClick={openAura}>
      {children}
    </button>
  );
}
