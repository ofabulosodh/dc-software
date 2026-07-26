"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import type { MutableRefObject, RefObject } from "react";
import { getAuraJourneyIntent } from "@/components/aura-presence/aura.journey";
import type {
  AuraJourneyIntent,
  AuraMode,
} from "@/components/aura-presence/aura.types";
import type { CinematicVisualState } from "./CinematicImageCanvas";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

function modeFromProgress(progress: number): AuraMode {
  if (progress < 0.05) return "DORMANT";
  if (progress < 0.16) return "AWAKENING";
  if (progress < 0.38) return "OBSERVING";
  if (progress < 0.82) return "GUIDING";
  if (progress < 0.94) return "OBSERVING";
  return "INVITING";
}

export function useCinematicTimeline({
  rootRef,
  visualStateRef,
  pointerRef,
  reducedMotion,
  setAuraMode,
  observeJourney,
}: {
  rootRef: RefObject<HTMLElement | null>;
  visualStateRef: MutableRefObject<CinematicVisualState>;
  pointerRef: MutableRefObject<{ x: number; y: number }>;
  reducedMotion: boolean;
  setAuraMode: (mode: AuraMode) => void;
  observeJourney: (intent: AuraJourneyIntent) => void;
}) {
  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;

      const responsive = gsap.matchMedia();

      responsive.add(
        {
          compact:
            "(max-width: 760px), (pointer: coarse) and (max-width: 960px)",
          desktop: "(min-width: 761px) and (pointer: fine), (min-width: 961px)",
        },
        (context) => {
          const compact = Boolean(context.conditions?.compact);
          const chapters = Array.from(
            root.querySelectorAll<HTMLElement>("[data-cinematic-chapter]"),
          );
          const visualScenes = Array.from(
            root.querySelectorAll<HTMLElement>("[data-visual-scene]"),
          );

          if (reducedMotion) {
            const textBlocks = chapters
              .map(
                (chapter) =>
                  chapter.querySelector<HTMLElement>(
                    ".cinematic-cases__content, .cinematic-process__content",
                  ) ?? chapter.querySelector<HTMLElement>(".cinematic-copy"),
              )
              .filter((block): block is HTMLElement => Boolean(block));

            gsap.set(textBlocks, {
              opacity: 1,
              visibility: "visible",
              pointerEvents: "auto",
            });
            visualStateRef.current = {
              sceneFrom: 0,
              sceneTo: 0,
              blend: 0,
              sceneProgress: 0,
              coreProgress: 0,
              journeyProgress: 0,
              scrollEnergy: 0,
              finalFade: 0,
            };
            setAuraMode("OBSERVING");
            observeJourney("discovery");
            return;
          }

          root.classList.add("cinematic-text-fades");

          let previousMode: AuraMode = "DORMANT";
          let previousIntent: AuraJourneyIntent = "discovery";

          const updatePersistentVisual = (journeyProgress: number) => {
            const state = visualStateRef.current;
            const marker = window.scrollY + window.innerHeight * 0.58;
            const sceneStarts = visualScenes.map(
              (scene) => scene.getBoundingClientRect().top + window.scrollY,
            );
            const firstStart = sceneStarts[0] ?? Number.POSITIVE_INFINITY;
            state.journeyProgress = journeyProgress;

            if (marker < firstStart) {
              const approach = Math.min(1, Math.max(0, marker / firstStart));
              if (approach > 0.74) {
                state.sceneFrom = 1;
                state.sceneTo = 2;
                state.blend = gsap.utils.mapRange(0.74, 1, 0, 1, approach);
                state.sceneProgress = approach;
              } else {
                state.sceneFrom = 0;
                state.sceneTo = 1;
                state.blend = gsap.utils.mapRange(
                  0.42,
                  0.8,
                  0,
                  1,
                  state.coreProgress,
                );
                state.blend = Math.min(1, Math.max(0, state.blend));
                state.sceneProgress = state.coreProgress;
              }
              return;
            }

            let currentIndex = sceneStarts.findLastIndex(
              (start) => start <= marker,
            );
            if (currentIndex < 0) currentIndex = 0;
            const current = visualScenes[currentIndex];
            const next = visualScenes[currentIndex + 1];
            const currentCode = Number(current?.dataset.visualScene ?? 1);

            if (!next) {
              const end = root.getBoundingClientRect().bottom + window.scrollY;
              state.sceneFrom = currentCode;
              state.sceneTo = currentCode;
              state.blend = 0;
              state.sceneProgress = Math.min(
                1,
                Math.max(
                  0,
                  (marker - sceneStarts[currentIndex]) /
                    (end - sceneStarts[currentIndex]),
                ),
              );
              return;
            }

            const segmentLength =
              sceneStarts[currentIndex + 1] - sceneStarts[currentIndex];
            const segmentProgress = Math.min(
              1,
              Math.max(0, (marker - sceneStarts[currentIndex]) / segmentLength),
            );
            const nextCode = Number(next.dataset.visualScene ?? currentCode);
            state.sceneFrom = currentCode;
            state.sceneTo = nextCode;
            state.blend = Math.min(
              1,
              Math.max(0, gsap.utils.mapRange(0.74, 1, 0, 1, segmentProgress)),
            );
            state.sceneProgress = segmentProgress;
          };

          const narrativeProgress = ScrollTrigger.create({
            trigger: root,
            start: "top top",
            end: "bottom bottom",
            onUpdate: (self) => {
              visualStateRef.current.scrollEnergy = Math.max(
                visualStateRef.current.scrollEnergy,
                Math.min(1, Math.abs(self.getVelocity()) / 2400),
              );
              updatePersistentVisual(self.progress);
              const nextMode = modeFromProgress(self.progress);
              if (nextMode !== previousMode) {
                previousMode = nextMode;
                setAuraMode(nextMode);
              }

              const nextIntent = getAuraJourneyIntent(self.progress);
              if (nextIntent !== previousIntent) {
                previousIntent = nextIntent;
                observeJourney(nextIntent);
              }
            },
          });

          const coreSequence = root.querySelector<HTMLElement>(
            ".cinematic-core-sequence",
          );
          const closedCore = root.querySelector<HTMLElement>(
            ".cinematic-core-image--closed",
          );
          const openCore = root.querySelector<HTMLElement>(
            ".cinematic-core-image--open",
          );
          const coreLight = root.querySelector<HTMLElement>(
            ".cinematic-core-sequence__light",
          );
          if (!coreSequence || !closedCore || !openCore || !coreLight) return;

          const coreTransition = gsap.timeline({
            scrollTrigger: {
              trigger: coreSequence,
              start: "top top",
              end: "bottom bottom",
              scrub: 1.25,
              onUpdate: (self) => {
                visualStateRef.current.coreProgress = self.progress;
                updatePersistentVisual(visualStateRef.current.journeyProgress);
              },
            },
          });

          coreTransition
            .fromTo(
              closedCore,
              {
                scale: 1.1,
                xPercent: -1.6,
                yPercent: 1.2,
                rotation: -1.2,
                opacity: 1,
                filter: "brightness(0.88)",
              },
              {
                scale: 1.015,
                xPercent: 1.1,
                yPercent: -0.8,
                rotation: 2.6,
                opacity: 1,
                filter: "brightness(1)",
                ease: "power1.inOut",
                duration: 0.78,
              },
              0,
            )
            .to(
              closedCore,
              {
                scale: 1.08,
                opacity: 0,
                filter: compact
                  ? "brightness(0.78) blur(1px)"
                  : "brightness(0.72) blur(3px)",
                ease: "power2.inOut",
                duration: 0.52,
              },
              0.72,
            )
            .fromTo(
              openCore,
              {
                scale: 1.16,
                xPercent: 2.2,
                yPercent: 1.4,
                rotation: -2.4,
                opacity: 0.35,
                clipPath: "circle(0% at 61% 52%)",
                filter: compact
                  ? "brightness(0.74) blur(1px)"
                  : "brightness(0.68) blur(4px)",
              },
              {
                scale: 1.02,
                xPercent: 0,
                yPercent: 0,
                rotation: 0.8,
                opacity: 1,
                clipPath: "circle(86% at 61% 52%)",
                filter: "brightness(1) blur(0px)",
                ease: "power2.inOut",
                duration: 0.68,
              },
              0.58,
            )
            .fromTo(
              coreLight,
              { opacity: 0.08, scale: 0.68, xPercent: -18 },
              {
                opacity: 0.56,
                scale: 1.36,
                xPercent: 8,
                ease: "sine.inOut",
                duration: 0.72,
              },
              0.5,
            )
            .to(
              coreLight,
              {
                opacity: 0.14,
                scale: 1.82,
                xPercent: 26,
                ease: "sine.inOut",
                duration: 0.42,
              },
              1.18,
            );

          type MaterializationTargets = {
            titleWords: HTMLElement[];
            paragraphWords: HTMLElement[];
            secondary: HTMLElement[];
          };

          const titleInitial = compact
            ? "blur(2.5px) brightness(1.14) drop-shadow(0 0 12px rgba(128, 87, 255, 0.16))"
            : "blur(7px) brightness(1.28) drop-shadow(0 0 24px rgba(128, 87, 255, 0.28))";
          const paragraphInitial = compact
            ? "blur(1px) brightness(1.04)"
            : "blur(3px) brightness(1.08)";
          const cleanText =
            "blur(0px) brightness(1) drop-shadow(0 0 0px rgba(128, 87, 255, 0))";
          const cleanParagraph = "blur(0px) brightness(1)";
          const titleDissolve = compact
            ? "blur(1.5px) brightness(0.72) drop-shadow(0 0 0px rgba(128, 87, 255, 0))"
            : "blur(5px) brightness(0.62) drop-shadow(0 0 0px rgba(128, 87, 255, 0))";
          const paragraphDissolve = compact
            ? "blur(0.75px) brightness(0.76)"
            : "blur(2.5px) brightness(0.7)";
          const textSplits: SplitText[] = [];
          const targetsByBlock = new Map<HTMLElement, MaterializationTargets>();
          let heroEntrance: gsap.core.Timeline | null = null;

          const cappedStagger = (
            words: HTMLElement[],
            preferred: number,
            maximumSpan: number,
          ) =>
            words.length > 1
              ? Math.min(preferred, maximumSpan / (words.length - 1))
              : 0;

          const collectTargets = (
            block: HTMLElement,
          ): MaterializationTargets => {
            const titleWords = Array.from(
              block.querySelectorAll<HTMLElement>(
                ".cinematic-title__word-inner",
              ),
            );
            const paragraphWords: HTMLElement[] = [];
            const paragraphElements = Array.from(
              block.querySelectorAll<HTMLElement>(
                ".cinematic-lead, .cinematic-copy > p:not(.cinematic-kicker), .cinematic-copy > strong, .cinematic-cases__list span, .cinematic-cases__list strong, li > span, li strong, li p",
              ),
            );

            paragraphElements.forEach((element) => {
              try {
                const split = SplitText.create(element, {
                  type: "words",
                  wordsClass: "cinematic-paragraph-word",
                  aria: "auto",
                });
                textSplits.push(split);
                paragraphWords.push(...(split.words as HTMLElement[]));
              } catch {
                paragraphWords.push(element);
              }
            });

            const secondary = Array.from(
              block.querySelectorAll<HTMLElement>(
                ".cinematic-kicker, .cinematic-actions, .cinematic-copy > a, .cinematic-copy > button",
              ),
            );

            return { titleWords, paragraphWords, secondary };
          };

          const prepareBlock = (block: HTMLElement): MaterializationTargets => {
            const targets = collectTargets(block);
            targetsByBlock.set(block, targets);
            gsap.set(block, {
              attr: { "data-cinematic-text-active": "false" },
              opacity: 0,
              visibility: "hidden",
              pointerEvents: "none",
            });
            gsap.set(targets.titleWords, {
              opacity: 0,
              filter: titleInitial,
            });
            gsap.set(targets.paragraphWords, {
              opacity: 0,
              filter: paragraphInitial,
            });
            gsap.set(targets.secondary, { opacity: 0 });
            return targets;
          };

          const addMaterialization = (
            timeline: gsap.core.Timeline,
            block: HTMLElement,
            targets: MaterializationTargets,
            start: number,
          ) => {
            const titleStagger = cappedStagger(
              targets.titleWords,
              compact ? 0.004 : 0.007,
              compact ? 0.045 : 0.065,
            );
            const paragraphStagger = cappedStagger(
              targets.paragraphWords,
              compact ? 0.0016 : 0.0024,
              compact ? 0.05 : 0.075,
            );

            timeline
              .set(
                block,
                {
                  attr: { "data-cinematic-text-active": "true" },
                  opacity: 1,
                  visibility: "visible",
                  pointerEvents: "none",
                },
                start,
              )
              .to(
                targets.secondary,
                {
                  opacity: 1,
                  duration: 0.055,
                  ease: "sine.out",
                },
                start,
              )
              .to(
                targets.titleWords,
                {
                  opacity: 1,
                  filter: cleanText,
                  duration: compact ? 0.06 : 0.072,
                  stagger: titleStagger,
                  ease: "power1.out",
                },
                start + 0.008,
              )
              .to(
                targets.paragraphWords,
                {
                  opacity: 1,
                  filter: cleanParagraph,
                  duration: compact ? 0.055 : 0.065,
                  stagger: paragraphStagger,
                  ease: "sine.out",
                },
                start + 0.065,
              )
              .to(
                targets.titleWords,
                {
                  filter:
                    "blur(0px) brightness(1.075) drop-shadow(0 0 14px rgba(166, 145, 255, 0.16))",
                  duration: 0.025,
                  stagger: titleStagger,
                  ease: "sine.inOut",
                },
                start + 0.145,
              )
              .to(
                targets.titleWords,
                {
                  filter: cleanText,
                  duration: 0.04,
                  stagger: titleStagger,
                  ease: "sine.inOut",
                },
                start + 0.176,
              )
              .set(
                block,
                {
                  pointerEvents: "auto",
                },
                start + 0.23,
              );
          };

          const addDissolve = (
            timeline: gsap.core.Timeline,
            block: HTMLElement,
            targets: MaterializationTargets,
            start: number,
            end: number,
          ) => {
            const available = end - start;
            const titleStagger = cappedStagger(
              targets.titleWords,
              compact ? 0.003 : 0.005,
              available * 0.4,
            );
            const paragraphStagger = cappedStagger(
              targets.paragraphWords,
              compact ? 0.0012 : 0.0018,
              available * 0.32,
            );

            timeline
              .set(
                block,
                {
                  pointerEvents: "none",
                },
                start,
              )
              .to(
                targets.secondary,
                {
                  opacity: 0,
                  duration: available * 0.52,
                  ease: "sine.inOut",
                },
                start,
              )
              .to(
                targets.paragraphWords,
                {
                  opacity: 0,
                  filter: paragraphDissolve,
                  duration: available * 0.52,
                  stagger: { each: paragraphStagger, from: "end" },
                  ease: "sine.inOut",
                },
                start,
              )
              .to(
                targets.titleWords,
                {
                  opacity: 0,
                  filter: titleDissolve,
                  duration: available * 0.58,
                  stagger: { each: titleStagger, from: "end" },
                  ease: "sine.inOut",
                },
                start + available * 0.08,
              )
              .set(
                block,
                {
                  opacity: 0,
                  visibility: "hidden",
                  attr: { "data-cinematic-text-active": "false" },
                },
                end,
              );
          };

          const chapterTimelines = chapters.map((chapter, index) => {
            const textContainer =
              chapter.querySelector<HTMLElement>(
                ".cinematic-cases__content, .cinematic-process__content",
              ) ?? chapter.querySelector<HTMLElement>(".cinematic-copy");
            const isFinal = chapter.classList.contains("cinematic-final");
            const isCompactProcess =
              compact && chapter.classList.contains("cinematic-process");
            const textBlocks = isCompactProcess
              ? Array.from(
                  chapter.querySelectorAll<HTMLElement>(
                    ".cinematic-process__content > .cinematic-copy, .cinematic-process__content > ol",
                  ),
                )
              : textContainer
                ? [textContainer]
                : [];
            const textBlock = textBlocks[0];
            if (!textBlock) return null;

            textBlocks.forEach((block) => prepareBlock(block));

            if (index === 0) {
              const targets = targetsByBlock.get(textBlock);
              if (!targets) return null;
              const titleStagger = cappedStagger(
                targets.titleWords,
                compact ? 0.025 : 0.038,
                compact ? 0.12 : 0.19,
              );
              const paragraphStagger = cappedStagger(
                targets.paragraphWords,
                compact ? 0.008 : 0.012,
                compact ? 0.13 : 0.2,
              );

              heroEntrance = gsap.timeline({
                paused: true,
                defaults: { ease: "sine.out" },
                onComplete: () => {
                  document.documentElement.dataset.heroIntroComplete = "true";
                },
              });

              heroEntrance
                .set(textBlock, {
                  attr: { "data-cinematic-text-active": "true" },
                  opacity: 1,
                  visibility: "visible",
                  pointerEvents: "none",
                })
                .to(
                  targets.secondary,
                  {
                    opacity: 1,
                    duration: compact ? 0.22 : 0.28,
                  },
                  0,
                )
                .to(
                  targets.titleWords,
                  {
                    opacity: 1,
                    filter: cleanText,
                    duration: compact ? 0.28 : 0.36,
                    stagger: titleStagger,
                    ease: "power1.out",
                  },
                  0.06,
                )
                .to(
                  targets.paragraphWords,
                  {
                    opacity: 1,
                    filter: cleanParagraph,
                    duration: compact ? 0.22 : 0.28,
                    stagger: paragraphStagger,
                  },
                  compact ? 0.24 : 0.32,
                )
                .to(
                  targets.titleWords,
                  {
                    filter:
                      "blur(0px) brightness(1.075) drop-shadow(0 0 0.22em rgb(166 145 255 / 16%))",
                    duration: 0.12,
                    stagger: titleStagger * 0.65,
                    ease: "sine.inOut",
                  },
                  compact ? 0.5 : 0.64,
                )
                .to(
                  targets.titleWords,
                  {
                    filter: cleanText,
                    duration: 0.16,
                    stagger: titleStagger * 0.65,
                    ease: "sine.inOut",
                  },
                  compact ? 0.62 : 0.78,
                )
                .set(textBlock, { pointerEvents: "auto" });

              const heroTimeline = gsap.timeline({
                scrollTrigger: {
                  trigger: chapter,
                  start: "top top",
                  end: "bottom top",
                  scrub: 0.9,
                },
              });
              const heroProgress = { value: 0 };

              heroTimeline.to(
                heroProgress,
                {
                  value: 1,
                  duration: 1,
                  ease: "none",
                },
                0,
              );
              addDissolve(heroTimeline, textBlock, targets, 0.18, 0.33);
              return heroTimeline;
            }

            const timeline = gsap.timeline({
              scrollTrigger: {
                trigger: chapter,
                start: compact ? "top top" : "top bottom",
                end: compact
                  ? "bottom top"
                  : isFinal
                    ? "bottom bottom"
                    : "bottom top",
                scrub: compact ? 0.65 : 0.95,
                onUpdate: isFinal
                  ? (self) => {
                      visualStateRef.current.finalFade = gsap.utils.clamp(
                        0,
                        1,
                        gsap.utils.mapRange(0.7, 0.88, 0, 1, self.progress),
                      );
                    }
                  : undefined,
              },
            });
            const chapterProgress = { value: 0 };

            timeline.to(
              chapterProgress,
              {
                value: 1,
                duration: 1,
                ease: "none",
              },
              0,
            );

            if (isCompactProcess && textBlocks.length > 1) {
              const [processHeading, processSteps] = textBlocks;
              const headingTargets = targetsByBlock.get(processHeading);
              const stepsTargets = targetsByBlock.get(processSteps);
              if (!headingTargets || !stepsTargets) return timeline;

              addMaterialization(
                timeline,
                processHeading,
                headingTargets,
                0.02,
              );
              addDissolve(timeline, processHeading, headingTargets, 0.27, 0.38);
              addMaterialization(timeline, processSteps, stepsTargets, 0.4);
              addDissolve(timeline, processSteps, stepsTargets, 0.7, 0.82);
              return timeline;
            }

            const targets = targetsByBlock.get(textBlock);
            if (!targets) return timeline;
            addMaterialization(timeline, textBlock, targets, 0.02);
            addDissolve(
              timeline,
              textBlock,
              targets,
              isFinal ? 0.7 : 0.48,
              isFinal ? 0.88 : 0.62,
            );

            return timeline;
          });

          let heroIntroStarted = false;
          const playHeroEntrance = (
            introVariant: "full" | "brief" = "full",
          ) => {
            if (!heroEntrance || heroIntroStarted) return;
            heroIntroStarted = true;
            heroEntrance.timeScale(introVariant === "brief" ? 1.35 : 1).play(0);
          };
          const onIntroOpening = (event: Event) => {
            const detail = (
              event as CustomEvent<{ variant?: "full" | "brief" }>
            ).detail;
            playHeroEntrance(detail?.variant ?? "full");
          };

          window.addEventListener("dc:intro-opening", onIntroOpening);
          if (document.documentElement.dataset.introOpening === "true") {
            playHeroEntrance(
              document.documentElement.dataset.introVariant === "brief"
                ? "brief"
                : "full",
            );
          }
          const heroIntroFallback = window.setTimeout(() => {
            if (document.documentElement.dataset.siteLoading !== "true") {
              playHeroEntrance(
                document.documentElement.dataset.introVariant === "brief"
                  ? "brief"
                  : "full",
              );
            }
          }, 3200);

          const imageTimelines = Array.from(
            root.querySelectorAll<HTMLImageElement>(
              ".cinematic-scene-image img, .cinematic-service__image img",
            ),
          ).map((image, index) => {
            const scene = image.closest<HTMLElement>("section, article");
            const side = index % 2 === 0 ? -1 : 1;
            const distance = compact ? 0.45 : 1;
            const timeline = gsap.timeline({
              scrollTrigger: {
                trigger: scene,
                start: "top 112%",
                end: "bottom top",
                scrub: compact ? 0.8 : 1.35,
              },
            });

            timeline
              .fromTo(
                image,
                {
                  scale: 1.11,
                  xPercent: side * 2.8 * distance,
                  yPercent: -2.2 * distance,
                  rotation: side * -1.4 * distance,
                  filter: compact ? "none" : "brightness(0.82) saturate(0.9)",
                },
                {
                  scale: 1.018,
                  xPercent: 0,
                  yPercent: 0,
                  rotation: side * 1.1 * distance,
                  filter: compact ? "none" : "brightness(1) saturate(1)",
                  ease: "power1.inOut",
                  duration: 0.62,
                },
                0,
              )
              .to(
                image,
                {
                  scale: 1.065,
                  xPercent: side * -2.1 * distance,
                  yPercent: 1.8 * distance,
                  rotation: side * -0.8 * distance,
                  filter: compact ? "none" : "brightness(0.88) saturate(0.95)",
                  ease: "power1.inOut",
                  duration: 0.38,
                },
                0.62,
              );
            return timeline;
          });

          const pointerTarget = { x: 0, y: 0 };
          const pointerCurrent = { x: 0, y: 0 };
          const maxX = compact ? 8 : 14;
          const maxY = compact ? 6 : 10;

          const onPointerMove = (event: PointerEvent) => {
            pointerTarget.x =
              (event.clientX / window.innerWidth - 0.5) * maxX * 2;
            pointerTarget.y =
              (event.clientY / window.innerHeight - 0.5) * maxY * 2;
            pointerRef.current.x = event.clientX / window.innerWidth - 0.5;
            pointerRef.current.y = event.clientY / window.innerHeight - 0.5;
          };
          const onPointerLeave = () => {
            pointerTarget.x = 0;
            pointerTarget.y = 0;
            pointerRef.current.x = 0;
            pointerRef.current.y = 0;
          };
          const pointerTick = () => {
            pointerCurrent.x += (pointerTarget.x - pointerCurrent.x) * 0.055;
            pointerCurrent.y += (pointerTarget.y - pointerCurrent.y) * 0.055;
            root.style.setProperty(
              "--cinematic-pointer-x",
              `${pointerCurrent.x.toFixed(2)}px`,
            );
            root.style.setProperty(
              "--cinematic-pointer-y",
              `${pointerCurrent.y.toFixed(2)}px`,
            );
            root.style.setProperty(
              "--cinematic-pointer-tilt-x",
              `${((pointerCurrent.y / maxY) * -1.2).toFixed(2)}deg`,
            );
            root.style.setProperty(
              "--cinematic-pointer-tilt-y",
              `${((pointerCurrent.x / maxX) * 1.4).toFixed(2)}deg`,
            );
          };

          if (!compact) {
            window.addEventListener("pointermove", onPointerMove, {
              passive: true,
            });
            document.documentElement.addEventListener(
              "mouseleave",
              onPointerLeave,
            );
            gsap.ticker.add(pointerTick);
          }

          return () => {
            root.classList.remove("cinematic-text-fades");
            window.removeEventListener("dc:intro-opening", onIntroOpening);
            window.clearTimeout(heroIntroFallback);
            window.removeEventListener("pointermove", onPointerMove);
            document.documentElement.removeEventListener(
              "mouseleave",
              onPointerLeave,
            );
            gsap.ticker.remove(pointerTick);
            chapterTimelines.forEach((timeline) => {
              timeline?.scrollTrigger?.kill();
              timeline?.kill();
            });
            heroEntrance?.kill();
            textSplits.forEach((split) => {
              split.revert();
              split.kill();
            });
            imageTimelines.forEach((timeline) => {
              timeline.scrollTrigger?.kill();
              timeline.kill();
            });
            coreTransition.scrollTrigger?.kill();
            coreTransition.kill();
            narrativeProgress.kill();
          };
        },
      );

      return () => responsive.revert();
    },
    {
      scope: rootRef,
      dependencies: [
        observeJourney,
        pointerRef,
        reducedMotion,
        setAuraMode,
        visualStateRef,
      ],
      revertOnUpdate: true,
    },
  );
}
