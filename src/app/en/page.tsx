import type { Metadata } from "next";
import { AuraTrigger } from "@/components/aura/AuraProvider";
import { CinematicAsset } from "@/components/media/CinematicAsset";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { cinematicAssets } from "@/config/cinematic-assets";
import { createEnglishMetadata } from "@/lib/metadata";

export const metadata: Metadata = createEnglishMetadata({
  title: "We build the next level",
  description:
    "Digital engineering, artificial intelligence, automation and experiences built to transform how companies operate and grow.",
  path: "/en",
  portuguesePath: "/",
});

export default function EnglishHomePage() {
  return (
    <main id="conteudo" className="english-home">
      <section
        className="home-hero home-hero--english"
        aria-labelledby="home-title"
      >
        <CinematicAsset
          src={cinematicAssets.hero}
          className="home-hero__media"
          priority
        />
        <div className="home-hero__shade" aria-hidden="true" />
        <Container className="home-hero__container">
          <div className="home-hero__copy">
            <span className="home-hero__micro">
              AI • SOFTWARE • AUTOMATION • DIGITAL EXPERIENCE
            </span>
            <h1 id="home-title">
              We build
              <br />
              <em>the next level.</em>
            </h1>
            <p>
              Digital engineering, artificial intelligence and experiences built
              for companies ready to grow with structure, intelligence and
              control.
            </p>
            <div className="home-hero__actions">
              <ArrowLink href="#english-manifesto" variant="primary">
                Explore the experience
              </ArrowLink>
              <ArrowLink href="/en/contact">Start a project</ArrowLink>
            </div>
          </div>
        </Container>
      </section>

      <section id="english-manifesto" className="english-manifesto">
        <Container>
          <SectionLabel index="02">Manifesto</SectionLabel>
          <p>The market is full of tools.</p>
          <p>But isolated tools do not transform companies.</p>
          <p>Transformation happens when everything connects.</p>
          <strong>Service. Data. Processes. Decisions.</strong>
          <h2>We build that structure.</h2>
        </Container>
      </section>

      <section
        className="english-territories"
        aria-labelledby="english-territories-title"
      >
        <CinematicAsset
          src={cinematicAssets.systems}
          className="english-section__media"
        />
        <div className="english-section__shade" aria-hidden="true" />
        <Container>
          <SectionLabel index="03">Territories</SectionLabel>
          <h2 id="english-territories-title">
            Intelligence. Operation. Experience.
          </h2>
          <div>
            <article>
              <span>01 / INTELLIGENCE</span>
              <h3>Systems that understand.</h3>
              <p>AI agents, intelligent service, triage and AI integrations.</p>
            </article>
            <article>
              <span>02 / OPERATION</span>
              <h3>Structures that execute.</h3>
              <p>Automation, platforms, apps, CRM and connected workflows.</p>
            </article>
            <article>
              <span>03 / EXPERIENCE</span>
              <h3>Brands that make an impression.</h3>
              <p>
                Premium websites, interactive interfaces and WebGL experiences.
              </p>
            </article>
          </div>
          <ArrowLink href="/en/solutions" variant="primary">
            Explore solutions
          </ArrowLink>
        </Container>
      </section>

      <section className="english-aura">
        <CinematicAsset
          src={cinematicAssets.aura}
          className="english-section__media"
        />
        <div className="english-section__shade" aria-hidden="true" />
        <Container>
          <SectionLabel index="04">Aura</SectionLabel>
          <div>
            <h2>Intelligence connected to operations.</h2>
            <p>
              Aura receives, interprets, organizes, consults information,
              executes authorized flows and transfers to people what truly
              requires human intervention.
            </p>
            <div className="final-cta__actions">
              <ArrowLink href="/en/aura">Discover Aura</ArrowLink>
              <AuraTrigger className="arrow-link arrow-link--primary">
                <span>Talk to Aura</span>
                <span className="arrow-link__mark" aria-hidden="true">
                  ↗
                </span>
              </AuraTrigger>
            </div>
          </div>
        </Container>
      </section>

      <section className="final-cta">
        <CinematicAsset
          src={cinematicAssets.final}
          className="english-section__media"
        />
        <div className="english-section__shade" aria-hidden="true" />
        <Container>
          <span className="final-cta__eyebrow">
            DC // BUILD WHAT COMES NEXT
          </span>
          <h2>
            The future will not only be watched.
            <br />
            <em>It will be built.</em>
          </h2>
          <p>Let&apos;s build the digital structure your company needs next.</p>
          <ArrowLink href="/en/contact" variant="primary">
            Start a project
          </ArrowLink>
        </Container>
      </section>
    </main>
  );
}
