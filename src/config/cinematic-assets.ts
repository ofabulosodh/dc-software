export const cinematicAssets = {
  hero: "/cinematic/core-hero",
  loader: "/cinematic/loader-macro",
  openCore: "/cinematic/core-open",
  aura: "/cinematic/aura-intelligence",
  systems: "/cinematic/systems-automation",
  sites: "/cinematic/sites-experiences",
  cases: "/cinematic/cases-gallery",
  about: "/cinematic/about-minas",
  insights: "/cinematic/insights-archive",
  final: "/cinematic/final-structure",
} as const;

export type CinematicAssetName = keyof typeof cinematicAssets;
