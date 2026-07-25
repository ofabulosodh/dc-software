import type { AuraMessage as AuraMessageType } from "./aura.types";

export function AuraMessage({
  message,
  index,
}: {
  message: AuraMessageType;
  index: number;
}) {
  return (
    <article
      className={`aura-spatial-message aura-spatial-message--${message.role}`}
    >
      <span>
        {message.role === "assistant" ? "Aura" : "Você"} /{" "}
        {String(index + 1).padStart(2, "0")}
      </span>
      <p>{message.content}</p>
    </article>
  );
}
