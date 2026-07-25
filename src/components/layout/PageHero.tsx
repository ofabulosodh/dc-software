import { CinematicAsset } from "@/components/media/CinematicAsset";
import { Container } from "@/components/ui/Container";
import { cinematicAssets } from "@/config/cinematic-assets";

type PageHeroProps = {
  eyebrow: string;
  title: React.ReactNode;
  description: string;
  code?: string;
  children?: React.ReactNode;
  theme?: "dark" | "light";
  image?: string;
  imageAlt?: string;
  imagePosition?: "left" | "center" | "right";
};

export function PageHero({
  eyebrow,
  title,
  description,
  code = "DC / 01",
  children,
  theme = "dark",
  image = cinematicAssets.final,
  imageAlt = "",
  imagePosition = "right",
}: PageHeroProps) {
  return (
    <section
      className={`page-hero page-hero--${theme}`}
      aria-labelledby="page-title"
      data-image-position={imagePosition}
    >
      <CinematicAsset
        src={image}
        alt={imageAlt}
        className="page-hero__media"
        priority
      />
      <div className="page-hero__shade" aria-hidden="true" />
      <Container>
        <div className="page-hero__meta">
          <span>{code}</span>
          <span>{eyebrow}</span>
        </div>
        <div className="page-hero__grid">
          <h1 id="page-title">{title}</h1>
          <div className="page-hero__aside">
            <p>{description}</p>
            {children}
          </div>
        </div>
      </Container>
    </section>
  );
}
