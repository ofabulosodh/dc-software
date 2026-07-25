import nodemailer from "nodemailer";
import { NextResponse } from "next/server";
import { siteConfig } from "@/config/site";
import { checkRateLimit, getRequestKey } from "@/lib/rate-limit";
import { escapeHtml, isAllowedOrigin } from "@/lib/security";
import { contactSchema, type ContactPayload } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BODY_BYTES = 28_000;

function jsonError(error: string, status: number, retryAfter?: number) {
  const response = NextResponse.json({ error }, { status });
  if (retryAfter) response.headers.set("Retry-After", String(retryAfter));
  return response;
}

function buildEmail(payload: ContactPayload) {
  const fields = [
    ["Nome", payload.name],
    ["Empresa", payload.company || "Não informada"],
    ["WhatsApp", payload.whatsapp],
    ["E-mail", payload.email],
    ["Solução", payload.solution],
    ["Principal desafio", payload.challenge],
    ["Faixa de investimento", payload.investment],
    ["Prazo desejado", payload.deadline],
    ["Informações adicionais", payload.message || "Não informadas"],
  ] as const;

  return {
    text: fields.map(([label, value]) => `${label}: ${value}`).join("\n\n"),
    html: `
      <div style="font-family:Arial,sans-serif;color:#111620;line-height:1.6">
        <h1 style="font-size:22px">Novo contato pelo site DC Software</h1>
        ${fields
          .map(
            ([label, value]) =>
              `<p><strong>${escapeHtml(label)}:</strong><br>${escapeHtml(value)}</p>`,
          )
          .join("")}
      </div>
    `,
  };
}

async function deliverDirect(payload: ContactPayload) {
  if (
    !process.env.EMAIL_USER ||
    !process.env.EMAIL_PASS ||
    !process.env.EMAIL_TO
  ) {
    return false;
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });
  const email = buildEmail(payload);

  await transporter.sendMail({
    from: `"DC Software — Site" <${process.env.EMAIL_USER}>`,
    to: process.env.EMAIL_TO,
    replyTo: payload.email,
    subject: `Novo projeto — ${payload.solution}`,
    text: email.text,
    html: email.html,
  });
  return true;
}

async function deliverThroughBackend(payload: ContactPayload) {
  const backendUrl = (
    process.env.AURA_BACKEND_URL || "https://dc-software-backend.onrender.com"
  ).replace(/\/$/, "");
  const response = await fetch(`${backendUrl}/contato`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Origin: siteConfig.url,
    },
    body: JSON.stringify({
      nome: payload.name,
      email: payload.email,
      whatsapp: payload.whatsapp,
      mensagem: [
        `Empresa: ${payload.company || "Não informada"}`,
        `Solução: ${payload.solution}`,
        `Desafio: ${payload.challenge}`,
        `Investimento: ${payload.investment}`,
        `Prazo: ${payload.deadline}`,
        `Mensagem: ${payload.message || "Não informada"}`,
      ].join("\n"),
      website: payload.website,
    }),
    signal: AbortSignal.timeout(15_000),
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Contact backend returned ${response.status}`);
  }
}

export async function POST(request: Request) {
  if (!isAllowedOrigin(request)) {
    return jsonError("Origem não autorizada.", 403);
  }

  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > MAX_BODY_BYTES) {
    return jsonError("Solicitação acima do limite permitido.", 413);
  }

  const rate = checkRateLimit(getRequestKey(request, "contact"), {
    limit: 4,
    windowMs: 10 * 60_000,
  });
  if (!rate.allowed) {
    return jsonError(
      "Muitas solicitações em pouco tempo. Tente novamente mais tarde.",
      429,
      rate.retryAfter,
    );
  }

  let rawBody: string;
  try {
    rawBody = await request.text();
  } catch {
    return jsonError("Não foi possível ler a solicitação.", 400);
  }

  if (rawBody.length > MAX_BODY_BYTES) {
    return jsonError("Solicitação acima do limite permitido.", 413);
  }

  let body: unknown;
  try {
    body = JSON.parse(rawBody);
  } catch {
    return jsonError("Formato de solicitação inválido.", 400);
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return jsonError("Revise os dados enviados.", 400);
  }

  if (parsed.data.website) {
    return NextResponse.json({
      message: "Solicitação recebida.",
    });
  }

  try {
    const deliveredDirectly = await deliverDirect(parsed.data);
    if (!deliveredDirectly) {
      await deliverThroughBackend(parsed.data);
    }

    console.info("Contact request delivered", {
      solution: parsed.data.solution,
      hasCompany: Boolean(parsed.data.company),
    });
    return NextResponse.json({
      message:
        "Mensagem recebida. A DC Software retornará pelo contato informado.",
    });
  } catch (error) {
    console.error("Contact delivery failed", {
      message: error instanceof Error ? error.message : "unknown",
    });
    return jsonError(
      `Não foi possível concluir o envio. Continue pelo WhatsApp ${siteConfig.phoneDisplay}.`,
      503,
    );
  }
}
