"use client";

import { usePathname } from "next/navigation";
import {
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { AuraConversation } from "./AuraConversation";
import { AuraFallback } from "./AuraFallback";
import { useAura } from "./AuraContextProvider";
import { auraJourneyProfiles } from "./aura.constants";

export function AuraPresence() {
  const pathname = usePathname();
  const { state, journey, openAura, closeAura, sendMessage, handoff } =
    useAura();
  const onCinematicHome = pathname === "/";
  const journeyProfile = auraJourneyProfiles[journey.intent];
  const presenceRef = useRef<HTMLDivElement>(null);
  const previousIntent = useRef(journey.intent);
  const [contextChanged, setContextChanged] = useState(false);
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 767px)");
    const syncViewport = () => setCompact(media.matches);
    syncViewport();
    media.addEventListener("change", syncViewport);
    return () => media.removeEventListener("change", syncViewport);
  }, []);

  useEffect(() => {
    if (previousIntent.current === journey.intent) return;
    previousIntent.current = journey.intent;
    const frame = window.requestAnimationFrame(() => setContextChanged(true));
    const timeout = window.setTimeout(() => setContextChanged(false), 920);
    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timeout);
    };
  }, [journey.intent]);

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const element = presenceRef.current;
    if (!element || event.pointerType === "touch") return;
    const bounds = element.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    element.style.setProperty("--aura-tilt-x", `${(-y * 2.4).toFixed(2)}deg`);
    element.style.setProperty("--aura-tilt-y", `${(x * 2.8).toFixed(2)}deg`);
    element.style.setProperty(
      "--aura-shine-x",
      `${((x + 0.5) * 100).toFixed(1)}%`,
    );
  };

  const onPointerLeave = () => {
    const element = presenceRef.current;
    if (!element) return;
    element.style.setProperty("--aura-tilt-x", "0deg");
    element.style.setProperty("--aura-tilt-y", "0deg");
    element.style.setProperty("--aura-shine-x", "50%");
  };

  return (
    <>
      <div
        ref={presenceRef}
        className={`aura-presence ${
          onCinematicHome ? "aura-presence--cinematic" : ""
        } ${contextChanged ? "aura-presence--context-change" : ""} ${
          state.conversationOpen ? "aura-presence--opening" : ""
        }`}
        data-aura-mode={state.mode}
        data-aura-context={journey.intent}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
      >
        {!compact ? <AuraFallback mode={state.mode} /> : null}
        <button
          type="button"
          className="aura-presence__invitation"
          onClick={openAura}
          aria-label="Conversar com a Aura"
        >
          <span key={journey.intent} className="aura-presence__context">
            <small>Aura</small>
            {journeyProfile.invitation}
          </span>
          <strong aria-hidden="true">↗</strong>
        </button>
      </div>

      <AuraConversation
        open={state.conversationOpen}
        mode={state.mode}
        messages={state.messages}
        status={state.status}
        journey={journey}
        close={closeAura}
        send={sendMessage}
        handoff={handoff}
      />
    </>
  );
}
