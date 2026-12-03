import { describe, expect, it } from "vitest";
import {
  englishRoutes,
  requiredPortugueseRoutes,
  sitemapRoutes,
} from "./routes";
import { caseStudies } from "@/content/cases";

describe("route configuration", () => {
  it("contains every required Portuguese route", () => {
    expect(requiredPortugueseRoutes).toEqual(
      expect.arrayContaining([
        "/",
        "/aura",
        "/contato",
        "/solucoes/inteligencia-artificial",
        "/cases/depyl-prime",
        "/insights/agentes-de-ia-para-empresas",
        "/privacidade",
        "/termos",
      ]),
    );
  });

  it("contains the main institutional routes in English", () => {
    expect(englishRoutes).toEqual(
      expect.arrayContaining([
        "/en",
        "/en/solutions",
        "/en/aura",
        "/en/cases",
        "/en/about",
        "/en/contact",
      ]),
    );
  });

  it("does not emit duplicate sitemap routes", () => {
    expect(new Set(sitemapRoutes).size).toBe(sitemapRoutes.length);
  });

  it("includes one indexable route for each Portuguese case", () => {
    expect(
      sitemapRoutes.filter((route) => route.startsWith("/cases/")),
    ).toEqual(caseStudies.map(({ slug }) => `/cases/${slug}`));
  });

  it("does not publish withdrawn case routes", () => {
    const withdrawnIdentifier = ["car", "lier"].join("");
    expect(
      sitemapRoutes.some((route) =>
        route.toLowerCase().includes(withdrawnIdentifier),
      ),
    ).toBe(false);
    expect(JSON.stringify(caseStudies).toLowerCase()).not.toContain(
      withdrawnIdentifier,
    );
  });
});
