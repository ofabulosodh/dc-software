const express = require("express");
const { rateLimit } = require("express-rate-limit");
const router = express.Router();
const auraController = require("../controllers/aura.controller");

const auraLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 10,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    reply: "Muitas mensagens em pouco tempo. Tente novamente em instantes.",
  },
});

router.post("/", auraLimiter, auraController.handleMessage);

module.exports = router;
