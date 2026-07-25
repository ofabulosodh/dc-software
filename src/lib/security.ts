import { siteConfig } from "@/config/site";

export function normalizePlainText(value: string, max = 2000) {
  return value
    .replace(/<[^>]*>/g, "")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim()
    .slice(0, max);
}

export function escapeHtml(value: string) {
  return value.replace(
    /[&<>"']/g,
    (character) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;",
      })[character] ?? character,
  );
}

export function isAllowedOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return true;

  const host = request.headers.get("host");
  const sameOrigin =
    host && (origin === `https://${host}` || origin === `http://${host}`);
  if (sameOrigin) return true;

  const allowed = (process.env.FRONTEND_ORIGIN || siteConfig.url)
    .split(",")
    .map((value) => value.trim().replace(/\/$/, ""))
    .filter(Boolean);

  return allowed.includes(origin.replace(/\/$/, ""));
}
