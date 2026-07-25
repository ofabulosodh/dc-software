import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AuraPresence } from "@/components/aura-presence/AuraPresence";
import { AuraProvider, AuraTrigger } from "./AuraProvider";

describe("AuraProvider", () => {
  it("opens an accessible dialog through the shared trigger", () => {
    render(
      <AuraProvider>
        <AuraTrigger>Open Aura</AuraTrigger>
        <AuraPresence />
      </AuraProvider>,
    );

    fireEvent.click(screen.getByRole("button", { name: "Open Aura" }));
    expect(screen.getByRole("dialog")).toHaveAttribute("aria-hidden", "false");
    expect(
      screen.getByLabelText("O que você precisa construir?"),
    ).toHaveAttribute("maxLength", "800");
  });
});
