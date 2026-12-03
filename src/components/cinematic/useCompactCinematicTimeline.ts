"use client";

import { useEffect, type RefObject } from "react";
import type { CinematicVisualState } from "./CinematicImageCanvas";

export type SceneAnchor = { top: number; scene: number };

export function resolveCompactScene(anchors: SceneAnchor[], marker: number) {
  const index = Math.max(
    0,
    anchors.findLastIndex(({ top }) => top <= marker),
  );
  const current = anchors[index] ?? { top: 0, scene: 0 };
  const next = anchors[index + 1];
  const sceneProgress = next
    ? Math.min(
        1,
        Math.max(
          0,
          (marker - current.top) / Math.max(1, next.top - current.top),
        ),
      )
    : 1;
  return {
    sceneFrom: current.scene,
    sceneTo: next?.scene ?? current.scene,
    sceneProgress,
    blend: next ? Math.max(0, (sceneProgress - 0.62) / 0.38) : 0,
  };
}

export function useCompactCinematicTimeline(
  rootRef: RefObject<HTMLElement | null>,
  visualStateRef: RefObject<CinematicVisualState>,
  enabled: boolean,
) {
  useEffect(() => {
    const root = rootRef.current;
    if (!enabled || !root) return;

    const scenes = Array.from(
      root.querySelectorAll<HTMLElement>(
        "[data-compact-scene], [data-visual-scene]",
      ),
    );
    let anchors: SceneAnchor[] = [];
    let frame = 0;
    let remeasure = true;
    let previousY = window.scrollY;

    const update = () => {
      frame = 0;
      const scrollY = window.scrollY;
      if (remeasure) {
        anchors = scenes.map((scene) => ({
          top: scene.getBoundingClientRect().top + scrollY,
          scene: Number(
            scene.dataset.compactScene ?? scene.dataset.visualScene ?? 0,
          ),
        }));
        remeasure = false;
      }

      const state = visualStateRef.current;
      const marker = scrollY + window.innerHeight * 0.52;
      Object.assign(state, resolveCompactScene(anchors, marker));
      state.journeyProgress = Math.max(
        0,
        Math.min(
          1,
          scrollY / Math.max(1, root.offsetHeight - window.innerHeight),
        ),
      );
      state.scrollEnergy = Math.max(
        state.scrollEnergy,
        Math.min(0.6, Math.abs(scrollY - previousY) / 160),
      );
      previousY = scrollY;
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    const layoutChanged = () => {
      remeasure = true;
      schedule();
    };
    const observer = new ResizeObserver(layoutChanged);
    observer.observe(root);
    window.addEventListener("resize", layoutChanged);
    window.addEventListener("scroll", schedule, { passive: true });
    update();

    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", layoutChanged);
      window.removeEventListener("scroll", schedule);
    };
  }, [enabled, rootRef, visualStateRef]);
}
