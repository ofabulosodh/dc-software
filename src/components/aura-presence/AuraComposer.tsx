"use client";

import { useState } from "react";

export function AuraComposer({
  busy,
  onSubmit,
  hint = "Descreva um problema, processo ou ideia.",
}: {
  busy: boolean;
  onSubmit: (message: string) => Promise<void>;
  hint?: string;
}) {
  const [input, setInput] = useState("");

  async function submit() {
    const content = input.trim();
    if (!content || busy || content.length > 800) return;
    setInput("");
    await onSubmit(content);
  }

  return (
    <div className="aura-spatial-composer">
      <label htmlFor="aura-spatial-input">O que você precisa construir?</label>
      <div className="aura-spatial-composer__field">
        <textarea
          id="aura-spatial-input"
          value={input}
          rows={2}
          maxLength={800}
          placeholder={hint}
          onChange={(event) => setInput(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" && !event.shiftKey) {
              event.preventDefault();
              void submit();
            }
          }}
        />
        <button
          type="button"
          onClick={() => void submit()}
          disabled={busy || !input.trim()}
        >
          <span>{busy ? "Interpretando" : "Enviar"}</span>
          <span aria-hidden="true">↗</span>
        </button>
      </div>
      <span className="aura-spatial-composer__count">{input.length}/800</span>
    </div>
  );
}
