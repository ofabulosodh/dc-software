import type { CSSProperties } from "react";

type CinematicAssetProps = {
  src: string;
  alt?: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
  style?: CSSProperties;
};

export function CinematicAsset({
  src,
  alt = "",
  className,
  priority = false,
  sizes = "100vw",
  style,
}: CinematicAssetProps) {
  return (
    <picture className={className} style={style}>
      <source
        media="(max-width: 760px), (pointer: coarse) and (max-width: 960px)"
        type="image/avif"
        srcSet={`${src}-mobile.avif`}
      />
      <source
        media="(max-width: 760px), (pointer: coarse) and (max-width: 960px)"
        type="image/webp"
        srcSet={`${src}-mobile.webp`}
      />
      <source type="image/avif" srcSet={`${src}.avif`} />
      <source type="image/webp" srcSet={`${src}.webp`} />
      <img
        src={`${src}.png`}
        alt={alt}
        width={1672}
        height={941}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        sizes={sizes}
      />
    </picture>
  );
}
