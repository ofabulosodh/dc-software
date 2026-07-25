require("dotenv").config();

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const { rateLimit } = require("express-rate-limit");

const auraRoutes = require("./routes/aura.routes");
const contatoRoutes = require("./routes/contato.routes");

const app = express();
const PORT = process.env.PORT || 3000;
app.set("trust proxy", 1);

app.use(
  helmet({
    crossOriginResourcePolicy: { policy: "same-site" },
  }),
);

// Health checks remain available without exposing application routes.
app.get("/health", (req, res) => {
  res.status(200).send("ok");
});

app.get("/", (req, res) => {
  res.send("Aura backend está vivo");
});

const allowed = (process.env.FRONTEND_ORIGIN || "")
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: (origin, cb) => {
      // Requests without an Origin header come from trusted server-to-server
      // proxies such as the Next.js route handlers, not browser CORS flows.
      if (!origin || allowed.includes(origin)) return cb(null, true);
      return cb(new Error("CORS blocked"));
    },
    methods: ["GET", "POST"],
    allowedHeaders: ["Content-Type"],
    maxAge: 600,
  }),
);
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 120,
    standardHeaders: "draft-8",
    legacyHeaders: false,
  }),
);
app.use(express.json({ limit: "20kb" }));
app.use(express.urlencoded({ extended: true, limit: "20kb" }));

app.use("/aura", auraRoutes);
app.use("/contato", contatoRoutes);

app.use((err, req, res, next) => {
  if (err?.message === "CORS blocked") {
    return res.status(403).json({ error: "Origem não autorizada" });
  }
  if (err?.type === "entity.too.large") {
    return res.status(413).json({ error: "Payload acima do limite" });
  }
  console.error("Unhandled backend error", {
    message: err?.message || "unknown",
  });
  return res.status(500).json({ error: "Erro interno" });
});

app.listen(PORT, () => {
  console.log(`Servidor Aura rodando na porta ${PORT}`);
});
