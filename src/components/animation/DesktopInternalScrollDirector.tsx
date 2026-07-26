"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePathname } from "next/navigation";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function DesktopInternalScrollDirector() {
  const pathname = usePathname();

  useGSAP(
    () => {
      const main = document.querySelector("main");
      if (!main || main.querySelector(".cinematic-experience")) return;

      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      const scenes = gsap.utils.toArray<HTMLElement>(
        "main > section, [data-scroll-scene]",
      );

      document.body.dataset.internalJourney = "true";
      if (reducedMotion) {
        scenes.forEach((scene) => (scene.dataset.sceneVisible = "true"));
        return;
      }

      const cleanups = scenes.map((scene, index) => {
        scene.style.setProperty("--scene-index", String(index));
        const revealTargets = scene.querySelectorAll<HTMLElement>(
          "h1, h2, h3, p, li, .solution-line, .cases-listing__item, .insight-line",
        );
        const tween = gsap.fromTo(
          revealTargets,
          {
            y: index === 0 ? 28 : 72,
            opacity: index === 0 ? 0.72 : 0.18,
            filter: "blur(8px)",
          },
          {
            y: 0,
            opacity: 1,
            filter: "blur(0px)",
            duration: 1,
            stagger: Math.min(0.08, 0.5 / Math.max(1, revealTargets.length)),
            ease: "power3.out",
            scrollTrigger: {
              trigger: scene,
              start: index === 0 ? "top 92%" : "top 74%",
              end: "top 34%",
              scrub: index === 0 ? false : 0.8,
              onEnter: () => {
                scene.dataset.sceneVisible = "true";
                window.dispatchEvent(
                  new CustomEvent("dc:scene-change", {
                    detail: { index, total: scenes.length },
                  }),
                );
              },
              onEnterBack: () => {
                window.dispatchEvent(
                  new CustomEvent("dc:scene-change", {
                    detail: { index, total: scenes.length },
                  }),
                );
              },
            },
          },
        );
        return () => tween.kill();
      });

      const progressTrigger = ScrollTrigger.create({
        trigger: main,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          document.documentElement.style.setProperty(
            "--page-progress",
            self.progress.toFixed(4),
          );
          window.dispatchEvent(
            new CustomEvent("dc:page-progress", {
              detail: { progress: self.progress },
            }),
          );
        },
      });

      return () => {
        cleanups.forEach((cleanup) => cleanup());
        progressTrigger.kill();
        delete document.body.dataset.internalJourney;
      };
    },
    { dependencies: [pathname], revertOnUpdate: true },
  );

  return null;
}
