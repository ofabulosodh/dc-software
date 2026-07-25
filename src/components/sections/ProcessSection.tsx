"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const steps = [
  {
    number: "01",
    title: "Diagnosticar",
    text: "Entender o problema, a operação, as restrições e o que precisa mudar.",
  },
  {
    number: "02",
    title: "Arquitetar",
    text: "Definir a estrutura que conecta experiência, dados, regras e evolução.",
  },
  {
    number: "03",
    title: "Construir",
    text: "Transformar decisões em software testável, acessível e observável.",
  },
  {
    number: "04",
    title: "Evoluir",
    text: "Aprender com o uso, corrigir limites e ampliar o que gera valor.",
  },
];

export function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".process-section__progress",
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 72%",
              end: "bottom 70%",
              scrub: 0.6,
            },
          },
        );
      });
      return () => media.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      className="process-section"
      aria-labelledby="process-title"
    >
      <Container>
        <SectionLabel index="07">Processo</SectionLabel>
        <h2 id="process-title">Complexidade bem construída parece simples.</h2>
        <div className="process-section__line" aria-hidden="true">
          <span className="process-section__progress" />
        </div>
        <ol>
          {steps.map((step) => (
            <li key={step.number}>
              <span>{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
