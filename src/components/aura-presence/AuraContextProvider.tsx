"use client";

import { usePathname } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useState,
  type ReactNode,
} from "react";
import { auraMachineReducer } from "./aura.machine";
import { initialAuraJourney, initialAuraState } from "./aura.constants";
import { getAuraRouteContext } from "./aura.route-context";
import type {
  AuraJourneyIntent,
  AuraJourneyState,
  AuraMachineState,
  AuraMessage,
  AuraMode,
  AuraRouteContext,
} from "./aura.types";

type AuraContextValue = {
  state: AuraMachineState;
  routeContext: AuraRouteContext;
  journey: AuraJourneyState;
  openAura: () => void;
  closeAura: () => void;
  setNarrativeMode: (mode: AuraMode) => void;
  observeJourney: (intent: AuraJourneyIntent) => void;
  sendMessage: (content: string) => Promise<void>;
  handoff: () => void;
};

const AuraContext = createContext<AuraContextValue | null>(null);
const SESSION_KEY = "dc-aura-session";

export function AuraContextProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const routeContext = getAuraRouteContext(pathname);
  const [state, dispatch] = useReducer(auraMachineReducer, initialAuraState);
  const [journey, setJourney] = useState<AuraJourneyState>(initialAuraJourney);

  useEffect(() => {
    const stored = sessionStorage.getItem(SESSION_KEY);
    if (!stored) return;
    try {
      const messages = JSON.parse(stored) as AuraMessage[];
      const frame = window.requestAnimationFrame(() => {
        dispatch({ type: "RESTORE", messages });
      });
      return () => window.cancelAnimationFrame(frame);
    } catch {
      sessionStorage.removeItem(SESSION_KEY);
    }
  }, []);

  useEffect(() => {
    sessionStorage.setItem(
      SESSION_KEY,
      JSON.stringify(state.messages.slice(-12)),
    );
  }, [state.messages]);

  const openAura = useCallback(() => {
    dispatch({ type: "ACTIVATE" });
  }, []);

  const closeAura = useCallback(() => {
    dispatch({ type: "CLOSE" });
    window.setTimeout(() => dispatch({ type: "REST" }), 900);
  }, []);

  const setNarrativeMode = useCallback((mode: AuraMode) => {
    dispatch({ type: "NARRATIVE", mode });
  }, []);

  const observeJourney = useCallback((intent: AuraJourneyIntent) => {
    setJourney((current) => {
      if (current.intent === intent) return current;
      const visited = current.visited.includes(intent)
        ? current.visited
        : [...current.visited, intent];
      return {
        intent,
        visited,
        confidence: Math.min(0.94, 0.22 + visited.length * 0.1),
      };
    });
  }, []);

  const handoff = useCallback(() => {
    dispatch({ type: "HANDOFF" });
  }, []);

  const sendMessage = useCallback(
    async (content: string) => {
      const message: AuraMessage = { role: "user", content };
      const nextMessages = [...state.messages, message].slice(-12);
      dispatch({ type: "SUBMIT", message });

      try {
        const response = await fetch("/api/aura", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            messages: nextMessages,
            context: routeContext,
            journeyIntent: journey.intent,
          }),
        });
        const data = (await response.json()) as {
          reply?: string;
          error?: string;
        };
        if (!response.ok || !data.reply) {
          throw new Error(data.error || "Aura indisponível");
        }
        dispatch({
          type: "RESOLVE",
          message: { role: "assistant", content: data.reply },
        });
      } catch {
        dispatch({
          type: "FAIL",
          message: {
            role: "assistant",
            content:
              "Não consegui concluir esta interpretação agora. Organizei um caminho seguro para você continuar com uma pessoa da DC Software.",
          },
        });
      }
    },
    [journey.intent, routeContext, state.messages],
  );

  useEffect(() => {
    const onOpen = () => openAura();
    const onFocus = () => setNarrativeMode("OBSERVING");
    const onError = () => setNarrativeMode("GUIDING");
    window.addEventListener("dc:aura:open", onOpen);
    window.addEventListener("dc:aura:focus", onFocus);
    window.addEventListener("dc:aura:error", onError);
    return () => {
      window.removeEventListener("dc:aura:open", onOpen);
      window.removeEventListener("dc:aura:focus", onFocus);
      window.removeEventListener("dc:aura:error", onError);
    };
  }, [openAura, setNarrativeMode]);

  const value = useMemo(
    () => ({
      state,
      routeContext,
      journey,
      openAura,
      closeAura,
      setNarrativeMode,
      observeJourney,
      sendMessage,
      handoff,
    }),
    [
      closeAura,
      handoff,
      journey,
      observeJourney,
      openAura,
      routeContext,
      sendMessage,
      setNarrativeMode,
      state,
    ],
  );

  return <AuraContext.Provider value={value}>{children}</AuraContext.Provider>;
}

export function useAura() {
  const context = useContext(AuraContext);
  if (!context) {
    throw new Error("useAura must be used inside AuraContextProvider");
  }
  return context;
}
