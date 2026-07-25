const auraService = require("../services/aura.service");
const { z } = require("zod");

const WHATSAPP_LINK = "https://wa.me/5532991563769";
const messageSchema = z.object({
  role: z.enum(["user", "assistant"]),
  content: z
    .string()
    .trim()
    .min(1)
    .max(800)
    .transform((value) =>
      value
        .replace(/<[^>]*>/g, "")
        .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, ""),
    ),
});
const requestSchema = z.object({
  messages: z.array(messageSchema).min(1).max(12),
});

exports.handleMessage = async (req, res) => {
  const parsed = requestSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      reply: `Mensagem inválida. Se preferir, fale no WhatsApp: ${WHATSAPP_LINK}`,
    });
  }

  console.info("Aura request accepted", {
    messages: parsed.data.messages.length,
  });

  try {
    const reply = await auraService.processMessages(parsed.data.messages);
    return res.json({ reply });
  } catch (err) {
    const status = err?.status || err?.response?.status;

    if (status === 429) {
      return res.status(429).json({
        reply: `No momento minha IA está indisponível por limite de uso. Fale comigo no WhatsApp: ${WHATSAPP_LINK}`,
      });
    }

    console.error("Aura service failed", {
      status: status || 500,
      message: err?.message || "unknown",
    });
    return res.status(500).json({
      reply: `Tive um problema técnico agora. Pode falar comigo no WhatsApp: ${WHATSAPP_LINK}`,
    });
  }
};
