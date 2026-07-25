import { describe, expect, it } from "vitest";
import { legacyRedirects } from "./next.config";

describe("legacy redirects", () => {
  it("keeps all legacy HTML paths as permanent redirects", () => {
    expect(legacyRedirects).toEqual([
      { source: "/index.html", destination: "/", permanent: true },
      {
        source: "/solucoes.html",
        destination: "/solucoes",
        permanent: true,
      },
      { source: "/ia.html", destination: "/aura", permanent: true },
      { source: "/ia", destination: "/aura", permanent: true },
      { source: "/sobre.html", destination: "/sobre", permanent: true },
      { source: "/contato.html", destination: "/contato", permanent: true },
    ]);
  });

  it("does not redirect any path to itself", () => {
    expect(
      legacyRedirects.every(
        (redirect) => String(redirect.source) !== String(redirect.destination),
      ),
    ).toBe(true);
  });
});
