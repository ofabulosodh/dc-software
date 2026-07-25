import type { Metadata } from "next";
import { AuraTrigger } from "@/components/aura/AuraProvider";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { cinematicAssets } from "@/config/cinematic-assets";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { createEnglishMetadata } from "@/lib/metadata";

export const metadata: Metadata = createEnglishMetadata({
  title: "Aura — Intelligence connected to operations",
  description:
    "Aura interprets requests, consults information, executes flows and transfers what requires human intervention.",
  path: "/en/aura",
  portuguesePath: "/aura",
});

export default function EnglishAuraPage() {
  return (
    <main id="conteudo" className="immersive-page immersive-page--aura">
      <PageHero
        eyebrow="Aura"
        code="DC / INTELLIGENCE"
        image={cinematicAssets.aura}
        title="Intelligence connected to operations."
        description="Aura receives, interprets, organizes, consults information, executes authorized flows and transfers to people what truly requires human intervention."
      />
      <section className="aura-page-system" data-scroll-scene>
        <Container>
          <SectionLabel index="02">Connected system</SectionLabel>
          <div className="aura-page-system__heading">
            <h2>One conversation. Multiple operational layers.</h2>
            <p>
              Channels, business context, scheduling, CRM, databases, human
              service and reports can become part of one governed flow.
            </p>
          </div>
          <div className="aura-page-system__modules">
            {["Channels", "Context", "Operations", "People", "Visibility"].map(
              (item, index) => (
                <div key={item}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <h3>{item}</h3>
                  <p>Defined responsibilities, permissions and escalation.</p>
                </div>
              ),
            )}
          </div>
          <AuraTrigger className="arrow-link arrow-link--primary">
            <span>Talk to Aura</span>
            <span className="arrow-link__mark" aria-hidden="true">
              ↗
            </span>
          </AuraTrigger>
        </Container>
      </section>
    </main>
  );
}
