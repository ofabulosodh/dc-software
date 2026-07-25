const express = require("express");
const nodemailer = require("nodemailer");
const { rateLimit } = require("express-rate-limit");
const { z } = require("zod");

const router = express.Router();
const contactLimiter = rateLimit({
  windowMs: 10 * 60 * 1000,
  limit: 4,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: { error: "Muitas solicitações. Tente novamente mais tarde." },
});

const optionalText = (max) => z.string().trim().max(max).optional().default("");
const contactSchema = z.object({
  nome: z.string().trim().min(1).max(80),
  email: optionalText(160).refine(
    (value) => !value || z.string().email().safeParse(value).success,
    "E-mail inválido",
  ),
  whatsapp: optionalText(30),
  mensagem: z.string().trim().min(1).max(3500),
  website: optionalText(120),
});

const escapeHtml = (value) =>
  value.replace(
    /[&<>"']/g,
    (character) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;",
      })[character],
  );

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

router.post("/", contactLimiter, async (req, res) => {
  const parsed = contactSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "Dados incompletos" });
  }
  const { nome, email, whatsapp, mensagem, website } = parsed.data;
  if (website) return res.json({ success: true });

  try {
    await transporter.sendMail({
      from: `"Aura - DC Software" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_TO,
      subject: "📩 Novo contato pelo site DC Software",
      html: `
        <h2>Novo contato recebido</h2>
        <p><strong>Nome:</strong> ${escapeHtml(nome)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email || "Não informado")}</p>
        <p><strong>WhatsApp:</strong> ${escapeHtml(whatsapp || "Não informado")}</p>
        <p><strong>Mensagem:</strong></p>
        <p>${escapeHtml(mensagem).replace(/\n/g, "<br>")}</p>
      `,
    });

    console.info("Contact email delivered", {
      hasEmail: Boolean(email),
      hasWhatsapp: Boolean(whatsapp),
    });
    res.json({ success: true });
  } catch (err) {
    console.error("Contact email failed", {
      message: err?.message || "unknown",
    });
    res.status(500).json({ error: "Erro ao enviar email" });
  }
});

module.exports = router;
