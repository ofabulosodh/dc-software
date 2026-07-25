"use client";

import Link from "next/link";
import { useState } from "react";
import { siteConfig } from "@/config/site";
import {
  contactSchema,
  investmentRanges,
  solutionTypes,
} from "@/lib/validation";

type FormState = "idle" | "loading" | "success" | "error";

export function ContactForm({ locale = "pt" }: { locale?: "pt" | "en" }) {
  const english = locale === "en";
  const [state, setState] = useState<FormState>("idle");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === "loading") return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    const raw = {
      name: String(formData.get("name") || ""),
      company: String(formData.get("company") || ""),
      whatsapp: String(formData.get("whatsapp") || ""),
      email: String(formData.get("email") || ""),
      solution: String(formData.get("solution") || ""),
      challenge: String(formData.get("challenge") || ""),
      investment: String(formData.get("investment") || ""),
      deadline: String(formData.get("deadline") || ""),
      message: String(formData.get("message") || ""),
      consent: formData.get("consent") === "on",
      website: String(formData.get("website") || ""),
    };

    const parsed = contactSchema.safeParse(raw);
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      parsed.error.issues.forEach((issue) => {
        const field = String(issue.path[0] || "form");
        if (!fieldErrors[field]) fieldErrors[field] = issue.message;
      });
      setErrors(fieldErrors);
      setState("error");
      setMessage(
        english
          ? "Review the highlighted fields before sending."
          : "Revise os campos indicados antes de enviar.",
      );
      return;
    }

    setErrors({});
    setState("loading");
    setMessage(
      english
        ? "Sending your request securely."
        : "Enviando sua solicitação com segurança.",
    );

    try {
      const response = await fetch("/api/contato", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const data = (await response.json()) as {
        message?: string;
        error?: string;
      };

      if (!response.ok) {
        throw new Error(data.error || "Não foi possível enviar.");
      }

      form.reset();
      setState("success");
      setMessage(
        data.message || english
          ? "Message received. DC Software will reply through the contact provided."
          : "Mensagem recebida. A DC Software retornará pelo contato informado.",
      );
    } catch {
      setState("error");
      setMessage(
        english
          ? "The request could not be completed now. Continue through WhatsApp."
          : "Não foi possível concluir o envio agora. Use o WhatsApp para continuar.",
      );
    }
  }

  function errorFor(field: string) {
    const error = errors[field];
    return error ? (
      <span className="field-error" id={`${field}-error`}>
        {error}
      </span>
    ) : null;
  }

  return (
    <form className="contact-form" noValidate onSubmit={handleSubmit}>
      <div className="contact-form__row">
        <div className="form-field">
          <label htmlFor="name">{english ? "Name" : "Nome"} *</label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            maxLength={80}
            required
            aria-describedby={errors.name ? "name-error" : undefined}
            aria-invalid={Boolean(errors.name)}
          />
          {errorFor("name")}
        </div>
        <div className="form-field">
          <label htmlFor="company">{english ? "Company" : "Empresa"}</label>
          <input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            maxLength={120}
          />
          {errorFor("company")}
        </div>
      </div>

      <div className="contact-form__row">
        <div className="form-field">
          <label htmlFor="whatsapp">WhatsApp *</label>
          <input
            id="whatsapp"
            name="whatsapp"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            maxLength={30}
            required
            aria-describedby={errors.whatsapp ? "whatsapp-error" : undefined}
            aria-invalid={Boolean(errors.whatsapp)}
          />
          {errorFor("whatsapp")}
        </div>
        <div className="form-field">
          <label htmlFor="email">E-mail *</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            maxLength={160}
            required
            aria-describedby={errors.email ? "email-error" : undefined}
            aria-invalid={Boolean(errors.email)}
          />
          {errorFor("email")}
        </div>
      </div>

      <div className="form-field">
        <label htmlFor="solution">
          {english ? "Type of solution" : "Tipo de solução"} *
        </label>
        <select
          id="solution"
          name="solution"
          defaultValue=""
          required
          aria-describedby={errors.solution ? "solution-error" : undefined}
          aria-invalid={Boolean(errors.solution)}
        >
          <option value="" disabled>
            {english
              ? "Select the closest area"
              : "Selecione a frente mais próxima"}
          </option>
          {solutionTypes.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
        {errorFor("solution")}
      </div>

      <div className="form-field">
        <label htmlFor="challenge">
          {english ? "Main challenge" : "Principal desafio"} *
        </label>
        <textarea
          id="challenge"
          name="challenge"
          rows={4}
          maxLength={800}
          required
          aria-describedby={errors.challenge ? "challenge-error" : undefined}
          aria-invalid={Boolean(errors.challenge)}
        />
        {errorFor("challenge")}
      </div>

      <div className="contact-form__row">
        <div className="form-field">
          <label htmlFor="investment">
            {english ? "Investment range" : "Faixa de investimento"} *
          </label>
          <select
            id="investment"
            name="investment"
            defaultValue=""
            required
            aria-describedby={
              errors.investment ? "investment-error" : undefined
            }
            aria-invalid={Boolean(errors.investment)}
          >
            <option value="" disabled>
              {english ? "Select a range" : "Selecione uma faixa"}
            </option>
            {investmentRanges.map((range) => (
              <option key={range} value={range}>
                {range}
              </option>
            ))}
          </select>
          {errorFor("investment")}
        </div>
        <div className="form-field">
          <label htmlFor="deadline">
            {english ? "Desired timeline" : "Prazo desejado"} *
          </label>
          <input
            id="deadline"
            name="deadline"
            type="text"
            maxLength={100}
            placeholder={
              english
                ? "E.g. start next quarter"
                : "Ex.: iniciar no próximo trimestre"
            }
            required
            aria-describedby={errors.deadline ? "deadline-error" : undefined}
            aria-invalid={Boolean(errors.deadline)}
          />
          {errorFor("deadline")}
        </div>
      </div>

      <div className="form-field">
        <label htmlFor="message">
          {english ? "Additional information" : "Informações adicionais"}
        </label>
        <textarea id="message" name="message" rows={4} maxLength={1800} />
        {errorFor("message")}
      </div>

      <div className="honeypot-field" aria-hidden="true">
        <label htmlFor="website">
          {english ? "Do not fill this field" : "Não preencha este campo"}
        </label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="consent-field">
        <input id="consent" name="consent" type="checkbox" required />
        <label htmlFor="consent">
          {english ? (
            <>
              I agree to the processing of this data to answer my request, as
              described in the <Link href="/en/privacy">Privacy Policy</Link>. *
            </>
          ) : (
            <>
              Concordo com o tratamento dos dados para resposta a esta
              solicitação, conforme a{" "}
              <Link href="/privacidade">Política de Privacidade</Link>. *
            </>
          )}
        </label>
      </div>
      {errorFor("consent")}

      <div className="contact-form__submit">
        <button type="submit" disabled={state === "loading"}>
          {state === "loading"
            ? english
              ? "Sending…"
              : "Enviando…"
            : english
              ? "Send request"
              : "Enviar solicitação"}
          <span aria-hidden="true">↗</span>
        </button>
        <p
          className={`form-status form-status--${state}`}
          role={state === "error" ? "alert" : "status"}
          aria-live="polite"
        >
          {message}
        </p>
        {state === "error" ? (
          <a
            href={siteConfig.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="contact-form__fallback"
          >
            {english ? "Continue on WhatsApp" : "Continuar no WhatsApp"}:{" "}
            {siteConfig.phoneDisplay}
          </a>
        ) : null}
      </div>
    </form>
  );
}
