import { Fragment } from "react";

type CinematicTitleProps = {
  as: "h1" | "h2";
  children: string;
  id?: string;
  variant?:
    "awakening" | "editorial" | "depth" | "drift" | "focus" | "vertical";
  holdLast?: number;
};

export function CinematicTitle({
  as,
  children,
  id,
  variant = "awakening",
  holdLast = 0,
}: CinematicTitleProps) {
  const words = children.trim().split(/\s+/);
  const holdFrom = Math.max(0, words.length - holdLast);

  const visual = (
    <span className="cinematic-title__visual" aria-hidden="true">
      {words.map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          {index > 0 ? " " : null}
          <span
            className="cinematic-title__word"
            data-title-hold={
              index >= holdFrom && holdLast > 0 ? "true" : "false"
            }
          >
            <span className="cinematic-title__word-inner">{word}</span>
          </span>
        </Fragment>
      ))}
    </span>
  );

  const attributes = {
    id,
    "aria-label": children,
    "data-cinematic-title": true,
    "data-title-variant": variant,
  };

  if (as === "h1") {
    return <h1 {...attributes}>{visual}</h1>;
  }

  return <h2 {...attributes}>{visual}</h2>;
}
