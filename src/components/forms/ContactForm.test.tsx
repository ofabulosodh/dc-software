import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ContactForm } from "./ContactForm";

describe("ContactForm", () => {
  it("renders every required field and an enabled submission path", () => {
    render(<ContactForm />);
    expect(screen.getByLabelText(/Nome/)).toBeRequired();
    expect(screen.getByLabelText(/WhatsApp/)).toBeRequired();
    expect(screen.getByLabelText(/E-mail/)).toBeRequired();
    expect(screen.getByLabelText(/Tipo de solução/)).toBeRequired();
    expect(screen.getByLabelText(/Principal desafio/)).toBeRequired();
    expect(screen.getByLabelText(/Faixa de investimento/)).toBeRequired();
    expect(screen.getByLabelText(/Prazo desejado/)).toBeRequired();
    expect(
      screen.getByRole("button", { name: /Enviar solicitação/ }),
    ).toBeEnabled();
  });

  it("renders English labels when requested", () => {
    render(<ContactForm locale="en" />);
    expect(screen.getByLabelText(/Name/)).toBeRequired();
    expect(screen.getByLabelText(/Main challenge/)).toBeRequired();
    expect(screen.getByRole("button", { name: /Send request/ })).toBeEnabled();
  });
});
