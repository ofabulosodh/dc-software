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
        "/cases/sabores-dalma",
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
    const withdrawn = [["car", "lier"].join(""), "depyl-prime"];
    for (const slug of withdrawn) {
      expect(sitemapRoutes.some((route) => route.includes(slug))).toBe(false);
      expect(caseStudies.some((study) => study.slug.includes(slug))).toBe(
        false,
      );
    }
  });
});
