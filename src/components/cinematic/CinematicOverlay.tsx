"use client";

import Link from "next/link";
import { useAura } from "@/components/aura-presence/AuraContextProvider";
import { caseStudies } from "@/content/cases";
import { services } from "@/content/services";
import { CinematicAsset } from "@/components/media/CinematicAsset";
import { cinematicAssets } from "@/config/cinematic-assets";
import { CinematicTitle } from "./CinematicTitle";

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
];

const serviceVisuals = [
  cinematicAssets.aura,
  cinematicAssets.systems,
  cinematicAssets.systems,
  cinematicAssets.sites,
];

const serviceVisualScenes = [3, 2, 2, 4];

export function CinematicOverlay() {
  const { openAura } = useAura();

  return (
    <div className="cinematic-overlay">
      <section className="cinematic-core-sequence">
        <div className="cinematic-core-sequence__visual" aria-hidden="true">
          <CinematicAsset
            src={cinematicAssets.hero}
            className="cinematic-core-image cinematic-core-image--closed"
            priority
          />
          <CinematicAsset
            src={cinematicAssets.openCore}
            className="cinematic-core-image cinematic-core-image--open"
          />
          <span className="cinematic-core-sequence__light" />
        </div>

        <div className="cinematic-core-sequence__chapters">
          <section
            className="cinematic-chapter cinematic-hero"
            data-cinematic-chapter
            data-compact-scene="0"
            aria-labelledby="cinematic-title"
          >
            <div className="cinematic-copy cinematic-copy--left">
              <p className="cinematic-kicker">DC Software · Barbacena, MG</p>
              <CinematicTitle
                as="h1"
                id="cinematic-title"
                variant="awakening"
                holdLast={2}
              >
                Nós construímos o próximo nível.
              </CinematicTitle>
              <p className="cinematic-lead">
                Desenvolvemos sites, sistemas sob medida e automações com IA
                para empresas em todo o Brasil.
              </p>
              <div className="cinematic-actions">
                <a href="#manifesto">Explorar a experiência</a>
                <Link href="/contato">Iniciar um projeto</Link>
              </div>
            </div>
          </section>

          <section
            id="manifesto"
            className="cinematic-chapter cinematic-manifesto"
            data-cinematic-chapter
            data-compact-scene="0"
            aria-label="Manifesto"
          >
            <div className="cinematic-copy cinematic-copy--left">
              <p className="cinematic-kicker">Uma estrutura conectada</p>
              <CinematicTitle as="h2" variant="editorial" holdLast={2}>
                Ferramentas isoladas não transformam empresas. Conexões
                transformam.
              </CinematicTitle>
              <p className="cinematic-lead">
                Atendimento, dados, processos e decisões deixam de competir por
                atenção e passam a mover o mesmo negócio.
              </p>
            </div>
          </section>

          <section
            className="cinematic-chapter cinematic-intelligence"
            data-cinematic-chapter
            data-compact-scene="1"
            aria-labelledby="intelligence-title"
          >
            <div className="cinematic-copy cinematic-copy--left">
              <p className="cinematic-kicker">O núcleo se abre</p>
              <CinematicTitle
                as="h2"
                id="intelligence-title"
                variant="depth"
                holdLast={2}
              >
                Tecnologia não deve apenas ocupar espaço. Ela deve mover o
                negócio.
              </CinematicTitle>
              <p className="cinematic-lead">
                Entramos pelas camadas que precisam conversar: experiência,
                operação, inteligência e software.
              </p>
            </div>
          </section>
        </div>
      </section>

      <section
        className="cinematic-systems"
        data-cinematic-chapter
        data-visual-scene="2"
        aria-labelledby="systems-title"
      >
        <CinematicAsset
          src={cinematicAssets.systems}
          className="cinematic-scene-image"
        />
        <div className="cinematic-scene-shade" />
        <div className="cinematic-copy cinematic-copy--left">
          <p className="cinematic-kicker">Sistemas que se conectam</p>
          <CinematicTitle
            as="h2"
            id="systems-title"
            variant="drift"
            holdLast={2}
          >
            Uma estrutura. Quatro forças.
          </CinematicTitle>
          <p className="cinematic-lead">
            Inteligência, operação, sistemas e experiência trabalhando como um
            organismo único, com responsabilidades e limites claros.
          </p>
        </div>
      </section>

      <section
        className="cinematic-aura-reveal"
        data-cinematic-chapter
        data-visual-scene="3"
        aria-labelledby="aura-reveal-title"
      >
        <CinematicAsset
          src={cinematicAssets.aura}
          className="cinematic-scene-image cinematic-scene-image--aura"
        />
        <div className="cinematic-scene-shade" />
        <div className="cinematic-copy cinematic-copy--right">
          <p className="cinematic-kicker">Inteligência dentro da arquitetura</p>
          <CinematicTitle
            as="h2"
            id="aura-reveal-title"
            variant="focus"
            holdLast={1}
          >
            Aura
          </CinematicTitle>
          <p className="cinematic-lead">
            Ela recebe contexto, consulta informação, executa fluxos autorizados
            e reconhece o momento de envolver uma pessoa.
          </p>
          <button type="button" onClick={openAura}>
            Conversar com a Aura
          </button>
        </div>
      </section>

      <section className="cinematic-services" aria-label="Soluções">
        {services.map((service, index) => (
          <article
            key={service.slug}
            className={`cinematic-service cinematic-service--${index + 1}`}
            data-cinematic-chapter
            data-visual-scene={serviceVisualScenes[index]}
          >
            <CinematicAsset
              src={serviceVisuals[index]}
              className="cinematic-service__image"
            />
            <div className="cinematic-scene-shade" />
            <div
              className={`cinematic-copy ${
                index % 2 === 0
                  ? "cinematic-copy--left"
                  : "cinematic-copy--right"
              }`}
            >
              <p className="cinematic-kicker">{service.eyebrow}</p>
              <CinematicTitle
                as="h2"
                variant={
                  (["depth", "drift", "editorial", "focus"] as const)[index]
                }
                holdLast={1}
              >
                {service.title}
              </CinematicTitle>
              <strong>{service.headline}</strong>
              <p>{service.description}</p>
              <Link href={`/solucoes/${service.slug}`}>Explorar solução</Link>
            </div>
          </article>
        ))}
      </section>

      <section
        className="cinematic-cases"
        data-cinematic-chapter
        data-visual-scene="5"
        aria-labelledby="cases-title"
      >
        <CinematicAsset
          src={cinematicAssets.cases}
          className="cinematic-scene-image"
        />
        <div className="cinematic-scene-shade" />
        <div className="cinematic-cases__content">
          <div className="cinematic-copy cinematic-copy--left">
            <p className="cinematic-kicker">Estruturas construídas</p>
            <CinematicTitle
              as="h2"
              id="cases-title"
              variant="editorial"
              holdLast={2}
            >
              Não é efeito. É estrutura real.
            </CinematicTitle>
          </div>
          <div className="cinematic-cases__list">
            <Link href="/cases">
              <span>Portfólio da DC Software</span>
              <strong>Ver todos os projetos ↗</strong>
            </Link>
            {caseStudies.slice(0, 4).map((caseStudy) => (
              <Link href={`/cases/${caseStudy.slug}`} key={caseStudy.slug}>
                <span>{caseStudy.category}</span>
                <strong>{caseStudy.title}</strong>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section
        className="cinematic-process"
        data-cinematic-chapter
        data-visual-scene="5"
        aria-labelledby="cinematic-process-title"
      >
        <div className="cinematic-process__content">
          <div className="cinematic-copy cinematic-copy--left">
            <p className="cinematic-kicker">Nossa forma de construir</p>
            <CinematicTitle
              as="h2"
              id="cinematic-process-title"
              variant="drift"
              holdLast={2}
            >
              Complexidade bem construída parece simples.
            </CinematicTitle>
          </div>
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
        className="cinematic-final"
        data-cinematic-chapter
        data-visual-scene="6"
        aria-labelledby="cinematic-final-title"
      >
        <CinematicAsset
          src={cinematicAssets.final}
          className="cinematic-scene-image"
        />
        <div className="cinematic-scene-shade" />
        <div className="cinematic-copy cinematic-copy--left">
          <p className="cinematic-kicker">O próximo capítulo</p>
          <CinematicTitle
            as="h2"
            id="cinematic-final-title"
            variant="vertical"
            holdLast={3}
          >
            O próximo nível não vem pronto. Ele é construído.
          </CinematicTitle>
          <p className="cinematic-lead">
            Vamos construir a estrutura digital que sua empresa precisa para o
            próximo movimento.
          </p>
          <div className="cinematic-actions">
            <button type="button" onClick={openAura}>
              Conversar com a Aura
            </button>
            <Link href="/contato">Iniciar um projeto</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
