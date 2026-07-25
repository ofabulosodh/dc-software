import type { AuraRouteContext } from "./aura.types";

export function getAuraRouteContext(pathname: string | null): AuraRouteContext {
  if (!pathname) return "home";
  if (pathname === "/") return "home";
  if (pathname.startsWith("/solucoes/inteligencia-artificial")) {
    return "intelligence";
  }
  if (pathname.startsWith("/solucoes/automacoes")) return "automation";
  if (pathname.startsWith("/solucoes/sistemas-e-plataformas")) {
    return "systems";
  }
  if (pathname.startsWith("/solucoes/sites-e-experiencias")) {
    return "experiences";
  }
  if (pathname.startsWith("/aura")) return "aura";
  if (pathname.startsWith("/cases/depyl-prime")) return "case-depyl-prime";
  if (pathname.startsWith("/cases/dra-luiza")) return "case-dra-luiza";
  if (pathname.startsWith("/cases/janessandra-melo")) {
    return "case-janessandra-melo";
  }
  if (pathname.startsWith("/cases")) return "cases";
  if (pathname.startsWith("/contato") || pathname.startsWith("/en/contact")) {
    return "contact";
  }
  return "general";
}
