"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { siteConfig } from "@/config/site";
import { AuraComposer } from "./AuraComposer";
import { AuraMessage } from "./AuraMessage";
import { auraJourneyProfiles } from "./aura.constants";
import type {
  AuraJourneyState,
  AuraMessage as AuraMessageType,
  AuraMode,
} from "./aura.types";

export function AuraConversation({
  open,
  mode,
  messages,
  status,
  journey,
  close,
  send,
  handoff,
}: {
  open: boolean;
  mode: AuraMode;
  messages: AuraMessageType[];
  status: string;
  journey: AuraJourneyState;
  close: () => void;
  send: (message: string) => Promise<void>;
  handoff: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const journeyProfile = auraJourneyProfiles[journey.intent];

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const frame = window.requestAnimationFrame(() => closeRef.current?.focus());
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.cancelAnimationFrame(frame);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [close, open]);

  useEffect(() => {
    const element = scrollRef.current;
    if (!element) return;
    if (typeof element.scrollTo === "function") {
      element.scrollTo({
        top: element.scrollHeight,
        behavior: "smooth",
      });
    } else {
      element.scrollTop = element.scrollHeight;
    }
  }, [messages, mode]);

  return (
    <section
      className={`aura-conversation ${open ? "aura-conversation--open" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="aura-conversation-title"
      aria-hidden={!open}
      data-aura-mode={mode}
    >
      <header className="aura-conversation__header">
        <div>
          <span className="aura-conversation__signal" aria-hidden="true" />
          <p id="aura-conversation-title">Aura</p>
          <span>Presença ativa</span>
        </div>
        <button
          ref={closeRef}
          type="button"
          aria-label="Retornar à experiência"
          onClick={close}
          tabIndex={open ? 0 : -1}
        >
          <span>Retornar à experiência</span>
          <span aria-hidden="true">×</span>
        </button>
      </header>

      <div
        ref={scrollRef}
        className="aura-conversation__messages"
        aria-live="polite"
        aria-busy={mode === "THINKING"}
      >
        <article className="aura-conversation__reading">
          <span>Leitura do percurso</span>
          <strong>{journeyProfile.label}</strong>
          <p>{journeyProfile.observation}</p>
        </article>
        {messages.map((message, index) => (
          <AuraMessage
            key={`${message.role}-${index}-${message.content.slice(0, 12)}`}
            message={message}
            index={index}
          />
        ))}
        {mode === "THINKING" ? (
          <div className="aura-processing" role="status">
            <span>Interpretando o contexto</span>
          </div>
        ) : null}
      </div>

      <footer className="aura-conversation__composer">
        <AuraComposer
          busy={mode === "THINKING"}
          onSubmit={send}
          hint={journeyProfile.composerHint}
        />
        <div className="aura-conversation__handoff">
          <p className="sr-only" aria-live="polite">
            {status}
          </p>
          <Link
            href={siteConfig.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            onClick={handoff}
            tabIndex={open ? 0 : -1}
          >
            Conectar com uma pessoa
          </Link>
        </div>
      </footer>
    </section>
  );
}
