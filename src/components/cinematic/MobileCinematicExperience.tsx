"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { useAura } from "@/components/aura-presence/AuraContextProvider";
import { cinematicAssets } from "@/config/cinematic-assets";
import { caseStudies } from "@/content/cases";
import { services } from "@/content/services";

const processSteps = [
  {
    index: "01",
    title: "Diagnosticar",
    description: "Ler o problema, a operação e o que realmente precisa mudar.",
  },
  {
    index: "02",
    title: "Arquitetar",
    description:
      "Conectar experiência, dados, regras e possibilidade de evolução.",
  },
  {
    index: "03",
    title: "Construir",
    description:
      "Transformar decisões em software testável, acessível e observável.",
  },
  {
    index: "04",
    title: "Evoluir",
    description: "Aprender com o uso e ampliar o que gera valor de verdade.",
  },
] as const;

const serviceVisuals = [
  cinematicAssets.aura,
  cinematicAssets.systems,
  cinematicAssets.systems,
  cinematicAssets.sites,
] as const;

function MobileVisual({
  src,
  alt,
  priority = false,
}: {
  src: string;
  alt: string;
  priority?: boolean;
}) {
  return (
    <figure className="mobile-lite__visual">
      <Image
        src={`${src}-mobile.webp`}
        alt={alt}
        width={960}
        height={540}
        priority={priority}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        sizes="100vw"
      />
    </figure>
  );
}

export function MobileCinematicExperience() {
  const rootRef = useRef<HTMLElement>(null);
  const { openAura } = useAura();

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    document.documentElement.dataset.mobileLite = "true";
    const sections = Array.from(
      root.querySelectorAll<HTMLElement>("[data-mobile-reveal]"),
    );
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reducedMotion || !("IntersectionObserver" in window)) {
      sections.forEach((section) => {
        section.dataset.mobileVisible = "true";
      });
      return () => {
        delete document.documentElement.dataset.mobileLite;
      };
    }

    root.dataset.enhanced = "true";
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          (entry.target as HTMLElement).dataset.mobileVisible = "true";
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );

    sections.forEach((section) => observer.observe(section));

    return () => {
      observer.disconnect();
      delete document.documentElement.dataset.mobileLite;
    };
  }, []);

  return (
    <section
      ref={rootRef}
      className="mobile-lite"
      aria-label="Experiência DC Software para dispositivos móveis"
    >
      <section
        className="mobile-lite__section mobile-lite__hero"
        data-mobile-reveal
        aria-labelledby="mobile-hero-title"
      >
        <MobileVisual
          src={cinematicAssets.hero}
          alt="Núcleo tecnológico da DC Software"
          priority
        />
        <div className="mobile-lite__copy">
          <p className="mobile-lite__kicker">
            Engenharia digital · DC Software
          </p>
          <h1 id="mobile-hero-title">Nós construímos o próximo nível.</h1>
          <p className="mobile-lite__lead">
            Engenharia digital, inteligência artificial e experiências
            construídas para empresas que querem crescer com estrutura,
            inteligência e controle.
          </p>
          <div className="mobile-lite__actions">
            <a href="#manifesto-mobile">Explorar a experiência</a>
            <Link href="/contato">Iniciar um projeto</Link>
          </div>
        </div>
      </section>

      <section
        id="manifesto-mobile"
        className="mobile-lite__section"
        data-mobile-reveal
        aria-labelledby="mobile-manifesto-title"
      >
        <MobileVisual
          src={cinematicAssets.openCore}
          alt="Estrutura tecnológica conectada"
        />
        <div className="mobile-lite__copy">
          <p className="mobile-lite__kicker">Uma estrutura conectada</p>
          <h2 id="mobile-manifesto-title">
            Ferramentas isoladas não transformam empresas. Conexões transformam.
          </h2>
          <p className="mobile-lite__lead">
            Atendimento, dados, processos e decisões deixam de competir por
            atenção e passam a mover o mesmo negócio.
          </p>
        </div>
      </section>

      <section
        className="mobile-lite__section"
        data-mobile-reveal
        aria-labelledby="mobile-intelligence-title"
      >
        <MobileVisual
          src={cinematicAssets.about}
          alt="Camadas de uma arquitetura digital"
        />
        <div className="mobile-lite__copy">
          <p className="mobile-lite__kicker">O núcleo se abre</p>
          <h2 id="mobile-intelligence-title">
            Tecnologia não deve apenas ocupar espaço. Ela deve mover o negócio.
          </h2>
          <p className="mobile-lite__lead">
            Entramos pelas camadas que precisam conversar: experiência,
            operação, inteligência e software.
          </p>
        </div>
      </section>

      <section
        className="mobile-lite__section"
        data-mobile-reveal
        aria-labelledby="mobile-systems-title"
      >
        <MobileVisual
          src={cinematicAssets.systems}
          alt="Sistemas e automações conectados"
        />
        <div className="mobile-lite__copy">
          <p className="mobile-lite__kicker">Sistemas que se conectam</p>
          <h2 id="mobile-systems-title">Uma estrutura. Quatro forças.</h2>
          <p className="mobile-lite__lead">
            Inteligência, operação, sistemas e experiência trabalhando como um
            organismo único, com responsabilidades e limites claros.
          </p>
        </div>
      </section>

      <section
        className="mobile-lite__section"
        data-mobile-reveal
        aria-labelledby="mobile-aura-title"
      >
        <MobileVisual
          src={cinematicAssets.aura}
          alt="Aura integrada à arquitetura digital"
        />
        <div className="mobile-lite__copy">
          <p className="mobile-lite__kicker">
            Inteligência dentro da arquitetura
          </p>
          <h2 id="mobile-aura-title">Aura</h2>
          <p className="mobile-lite__lead">
            Ela recebe contexto, consulta informação, executa fluxos autorizados
            e reconhece o momento de envolver uma pessoa.
          </p>
          <button type="button" onClick={openAura}>
            Conversar com a Aura
          </button>
        </div>
      </section>

      <section className="mobile-lite__services" aria-label="Soluções">
        {services.map((service, index) => (
          <article
            key={service.slug}
            className="mobile-lite__section"
            data-mobile-reveal
          >
            <MobileVisual
              src={serviceVisuals[index]}
              alt={`Tecnologia para ${service.title}`}
            />
            <div className="mobile-lite__copy">
              <p className="mobile-lite__kicker">{service.eyebrow}</p>
              <h2>{service.title}</h2>
              <strong>{service.headline}</strong>
              <p>{service.description}</p>
              <Link href={`/solucoes/${service.slug}`}>Explorar solução</Link>
            </div>
          </article>
        ))}
      </section>

      <section
        className="mobile-lite__section"
        data-mobile-reveal
        aria-labelledby="mobile-cases-title"
      >
        <MobileVisual
          src={cinematicAssets.cases}
          alt="Galeria de estruturas digitais construídas"
        />
        <div className="mobile-lite__copy">
          <p className="mobile-lite__kicker">Estruturas construídas</p>
          <h2 id="mobile-cases-title">Não é efeito. É estrutura real.</h2>
          <div className="mobile-lite__cases">
            {caseStudies.map((caseStudy) => (
              <Link href={`/cases/${caseStudy.slug}`} key={caseStudy.slug}>
                <span>{caseStudy.category}</span>
                <strong>{caseStudy.title}</strong>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section
        className="mobile-lite__section mobile-lite__process"
        data-mobile-reveal
        aria-labelledby="mobile-process-title"
      >
        <MobileVisual
          src={cinematicAssets.insights}
          alt="Processo de engenharia e evolução digital"
        />
        <div className="mobile-lite__copy">
          <p className="mobile-lite__kicker">Nossa forma de construir</p>
          <h2 id="mobile-process-title">
            Complexidade bem construída parece simples.
          </h2>
          <ol>
            {processSteps.map((step) => (
              <li key={step.index}>
                <span>{step.index}</span>
                <div>
                  <strong>{step.title}</strong>
                  <p>{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        className="mobile-lite__section mobile-lite__final"
        data-mobile-reveal
        aria-labelledby="mobile-final-title"
      >
        <MobileVisual
          src={cinematicAssets.final}
          alt="Estrutura digital pronta para o próximo movimento"
        />
        <div className="mobile-lite__copy">
          <p className="mobile-lite__kicker">O próximo capítulo</p>
          <h2 id="mobile-final-title">
            O próximo nível não vem pronto. Ele é construído.
          </h2>
          <p className="mobile-lite__lead">
            Vamos construir a estrutura digital que sua empresa precisa para o
            próximo movimento.
          </p>
          <div className="mobile-lite__actions">
            <button type="button" onClick={openAura}>
              Conversar com a Aura
            </button>
            <Link href="/contato">Iniciar um projeto</Link>
          </div>
        </div>
      </section>
    </section>
  );
}
