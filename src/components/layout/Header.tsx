"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { englishNavigation, mainNavigation } from "@/config/site";
import { Logo } from "./Logo";

export function Header() {
  const pathname = usePathname();
  const isEnglish = pathname.startsWith("/en");
  const navigation = isEnglish ? englishNavigation : mainNavigation;
  const contactHref = isEnglish ? "/en/contact" : "/contato";
  const homeHref = isEnglish ? "/en" : "/";
  const localeHref = isEnglish ? "/" : "/en";
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <>
      <header
        className={`site-header ${scrolled || open ? "site-header--solid" : ""}`}
      >
        <div className="site-header__inner">
          <Logo href={homeHref} priority />

          <nav className="site-header__nav" aria-label="Navegação principal">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="site-header__actions">
            <Link
              href={localeHref}
              className="locale-switch"
              aria-label={
                isEnglish ? "Ver site em português" : "View site in English"
              }
              onClick={() => setOpen(false)}
            >
              {isEnglish ? "PT" : "EN"}
            </Link>
            <Link
              href={contactHref}
              className="header-project-link"
              onClick={() => setOpen(false)}
            >
              {isEnglish ? "Start a project" : "Iniciar projeto"}
            </Link>
            <button
              ref={menuButtonRef}
              type="button"
              className="menu-toggle"
              aria-label={open ? "Fechar menu" : "Abrir menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((current) => !current)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        className={`mobile-menu ${open ? "mobile-menu--open" : ""}`}
        aria-hidden={!open}
      >
        <button
          ref={closeRef}
          type="button"
          className="mobile-menu__close"
          onClick={() => {
            setOpen(false);
            menuButtonRef.current?.focus();
          }}
        >
          <span aria-hidden="true">×</span>
          <span className="sr-only">Fechar menu</span>
        </button>

        <nav aria-label="Navegação mobile" className="mobile-menu__nav">
          {navigation.map((item, index) => (
            <Link
              key={item.href}
              href={item.href}
              tabIndex={open ? 0 : -1}
              onClick={() => setOpen(false)}
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="mobile-menu__footer">
          <Link
            href={contactHref}
            tabIndex={open ? 0 : -1}
            onClick={() => setOpen(false)}
          >
            {isEnglish ? "Start a project" : "Iniciar projeto"}
          </Link>
          <Link
            href={localeHref}
            tabIndex={open ? 0 : -1}
            onClick={() => setOpen(false)}
          >
            {isEnglish ? "Português" : "English"}
          </Link>
        </div>
      </div>
    </>
  );
}
