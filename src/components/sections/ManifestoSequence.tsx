"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const manifestoLines = [
  "O mercado está cheio de ferramentas.",
  "Mas ferramentas isoladas não transformam empresas.",
  "Transformação acontece quando tudo se conecta.",
  "Atendimento. Dados. Processos. Decisões.",
  "Tecnologia não deve apenas ocupar espaço.",
  "Ela deve mover o negócio.",
  "Nós construímos essa estrutura.",
];

export function ManifestoSequence() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".manifesto-sequence__progress",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 70%",
              end: "bottom 75%",
              scrub: 0.5,
            },
          },
        );

        gsap.utils
          .toArray<HTMLElement>(".manifesto-sequence__line")
          .forEach((line) => {
            gsap.fromTo(
              line,
              { autoAlpha: 0.18, y: 34 },
              {
                autoAlpha: 1,
                y: 0,
                duration: 0.8,
                ease: "power3.out",
                scrollTrigger: {
                  trigger: line,
                  start: "top 82%",
                  toggleActions: "play none none reverse",
                },
              },
            );
          });
      });
      return () => media.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      id="manifesto"
      className="manifesto-sequence"
      aria-labelledby="manifesto-title"
    >
      <Container>
        <SectionLabel index="02">Manifesto</SectionLabel>
        <h2 id="manifesto-title" className="sr-only">
          Manifesto DC Software
        </h2>
        <div className="manifesto-sequence__layout">
          <div className="manifesto-sequence__rail" aria-hidden="true">
            <span className="manifesto-sequence__progress" />
          </div>
          <div className="manifesto-sequence__copy">
            {manifestoLines.map((line, index) => (
              <p
                key={line}
                className={`manifesto-sequence__line ${
                  index === manifestoLines.length - 1
                    ? "manifesto-sequence__line--accent"
                    : ""
                }`}
              >
                {line === "Atendimento. Dados. Processos. Decisões." ? (
                  <>
                    Atendimento.
                    <br />
                    Dados.
                    <br />
                    Processos.
                    <br />
                    Decisões.
                  </>
                ) : (
                  line
                )}
              </p>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
