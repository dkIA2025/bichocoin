import { useState, useCallback, useEffect } from "react";
import { PROJECT } from "../config/project";
import { WalletButton } from "./WalletButton";
import { useI18n } from "../i18n/I18nProvider";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { t, lang, setLang } = useI18n();

  const toggle = useCallback(() => setOpen((v) => !v), []);
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const NAV_LINKS = [
    { href: "#about", label: t("nav.about") },
    { href: "#how-it-works", label: t("nav.how") },
    { href: "#animals", label: t("nav.animals") },
    { href: "#play", label: t("nav.play") },
    { href: "#roadmap", label: t("nav.roadmap") },
    { href: "#faq", label: t("nav.faq") },
  ];

  return (
    <header className={`header${scrolled ? " header--scrolled" : ""}`}>
      <div className="header__inner">
        <a href="#" className="header__brand" aria-label={`${PROJECT.name} home`}>
          <img src="/logo-symbol.png" alt="" className="header__logo" />
          <span className="header__name">{PROJECT.name}</span>
        </a>

        <nav className={`header__nav${open ? " header__nav--open" : ""}`} aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={close}>
              {link.label}
            </a>
          ))}
          <button
            className="header__lang"
            onClick={() => setLang(lang === "pt" ? "en" : "pt")}
            aria-label="Toggle language"
          >
            {t("lang.toggle")}
          </button>
          <WalletButton />
        </nav>

        <button
          className="header__mobile-toggle"
          onClick={toggle}
          aria-expanded={open}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? (
              <path d="M6 6l12 12M6 18L18 6" />
            ) : (
              <>
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </>
            )}
          </svg>
        </button>
      </div>
    </header>
  );
}
