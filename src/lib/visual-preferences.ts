export const compactViewport = "(max-width: 760px)";
export const reducedMotion = "(prefers-reduced-motion: reduce)";

export function prefersLightVisuals() {
  const connection = (
    navigator as Navigator & {
      connection?: { saveData?: boolean };
    }
  ).connection;
  return (
    window.matchMedia(compactViewport).matches ||
    window.matchMedia(reducedMotion).matches ||
    connection?.saveData === true
  );
}
