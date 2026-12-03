import { describe, expect, it } from "vitest";
import { resolveCompactScene } from "./useCompactCinematicTimeline";

const anchors = [
  { top: 0, scene: 0 },
  { top: 1000, scene: 1 },
  { top: 2000, scene: 4 },
];

describe("compact WebGL timeline", () => {
  it("starts with the hero without blending ahead of scroll", () => {
    expect(resolveCompactScene(anchors, 250)).toEqual({
      sceneFrom: 0,
      sceneTo: 1,
      sceneProgress: 0.25,
      blend: 0,
    });
  });

  it("blends towards the next chapter near its boundary", () => {
    expect(resolveCompactScene(anchors, 1810).blend).toBeCloseTo(0.5);
    expect(resolveCompactScene(anchors, 2000)).toMatchObject({
      sceneFrom: 4,
      sceneTo: 4,
      blend: 0,
    });
  });

  it("uses the initial scene if layout measurement has not yet run", () => {
    expect(resolveCompactScene([], 0)).toMatchObject({
      sceneFrom: 0,
      sceneTo: 0,
      blend: 0,
    });
  });
});
