import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { Logo } from "./Logo";

type FooterProps = {
  locale?: "pt" | "en";
};

export function Footer({ locale = "pt" }: FooterProps) {
  const english = locale === "en";
  return (
    <footer className="site-footer">
      <Container>
        <div className="site-footer__lead">
          <Logo href={english ? "/en" : "/"} />
          <p>
            {english
              ? "Digital engineering for companies ready to build what comes next."
              : "Engenharia digital para empresas prontas para construir o próximo nível."}
          </p>
        </div>

        <div className="site-footer__grid">
          <div>
            <span className="footer-label">
              {english ? "Navigation" : "Navegação"}
            </span>
            <Link href={english ? "/en/solutions" : "/solucoes"}>
              {english ? "Solutions" : "Soluções"}
            </Link>
            <Link href={english ? "/en/aura" : "/aura"}>Aura</Link>
            <Link href={english ? "/en/cases" : "/cases"}>Cases</Link>
            <Link href={english ? "/en/about" : "/sobre"}>
              {english ? "About" : "Sobre"}
            </Link>
          </div>
          <div>
            <span className="footer-label">
              {english ? "Contact" : "Contato"}
            </span>
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            <a href={siteConfig.whatsappUrl} target="_blank" rel="noreferrer">
              {siteConfig.phoneDisplay}
            </a>
            <span>{siteConfig.serviceArea}</span>
          </div>
          <div>
            <span className="footer-label">
              {english ? "Information" : "Informações"}
            </span>
            <Link href={english ? "/en/privacy" : "/privacidade"}>
              {english ? "Privacy" : "Privacidade"}
            </Link>
            <Link href={english ? "/en/terms" : "/termos"}>
              {english ? "Terms" : "Termos"}
            </Link>
            <Link href={english ? "/" : "/en"}>
              {english ? "Português" : "English"}
            </Link>
          </div>
        </div>

        <div className="site-footer__bottom">
          <span>© {new Date().getFullYear()} DC Software</span>
          <span>DC Software — Build what comes next.</span>
        </div>
      </Container>
    </footer>
  );
}
