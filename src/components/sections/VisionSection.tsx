import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function VisionSection() {
  return (
    <section className="vision-section" aria-labelledby="vision-title">
      <Container>
        <SectionLabel index="08">Visão</SectionLabel>
        <div className="vision-section__content">
          <h2 id="vision-title">
            Não entramos no mercado para repetir o que já existe.
          </h2>
          <div>
            <p>
              A DC Software nasceu para enfrentar problemas reais de empresas,
              profissionais, clínicas, equipes e clientes.
            </p>
            <p>
              Construímos tecnologia para reduzir improvisos, conectar
              operações, criar novas possibilidades e permitir que negócios
              cresçam em um mundo cada vez mais digital.
            </p>
            <p>Nossa origem não limita nosso alcance.</p>
            <strong>
              Construída em Minas Gerais.
              <br />
              Pensada para qualquer mercado.
            </strong>
          </div>
        </div>
      </Container>
    </section>
  );
}
