import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { Header } from "./Header";

let pathname = "/";

vi.mock("next/navigation", () => ({
  usePathname: () => pathname,
}));

describe("Header", () => {
  beforeEach(() => {
    pathname = "/";
  });

  it("exposes all primary navigation destinations", () => {
    render(<Header />);
    expect(
      screen.getAllByRole("link", { name: "Soluções" }).length,
    ).toBeGreaterThan(0);
    expect(
      screen.getAllByRole("link", { name: "Aura" }).length,
    ).toBeGreaterThan(0);
    expect(
      screen.getAllByRole("link", { name: "Cases" }).length,
    ).toBeGreaterThan(0);
    expect(
      screen.getAllByRole("link", { name: "Insights" }).length,
    ).toBeGreaterThan(0);
    expect(
      screen.getAllByRole("link", { name: "Iniciar projeto" }).length,
    ).toBeGreaterThan(0);
  });

  it("switches navigation copy for English routes", () => {
    pathname = "/en";
    render(<Header />);
    expect(
      screen.getAllByRole("link", { name: "Solutions" }).length,
    ).toBeGreaterThan(0);
    expect(
      screen.getAllByRole("link", { name: "Start a project" }).length,
    ).toBeGreaterThan(0);
  });
});
