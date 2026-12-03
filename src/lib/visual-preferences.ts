export const compactViewport = "(max-width: 760px)";
export const reducedMotion = "(prefers-reduced-motion: reduce)";

export function getDataConnection() {
  return (
    navigator as Navigator & {
      connection?: EventTarget & { saveData?: boolean };
    }
  ).connection;
}

export function prefersStaticVisuals() {
  return (
    window.matchMedia(reducedMotion).matches ||
    getDataConnection()?.saveData === true
  );
}

export function prefersLightVisuals() {
  return window.matchMedia(compactViewport).matches || prefersStaticVisuals();
}
