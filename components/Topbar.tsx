import { T, LOCALES, LOCALE_NAMES, LOCALE_PATHS, type Locale } from "@/lib/i18n";

const NAV_LABEL: Record<Locale, string> = {
  es: "Secciones",
  en: "Sections",
  fr: "Sections",
};

const LANG_GROUP_LABEL: Record<Locale, string> = {
  es: "Idioma",
  en: "Language",
  fr: "Langue",
};

const THEME_LABEL: Record<Locale, string> = {
  es: "Cambiar tema",
  en: "Toggle theme",
  fr: "Changer le thème",
};

const MENU_LABEL: Record<Locale, string> = {
  es: "Abrir menú de secciones",
  en: "Open section menu",
  fr: "Ouvrir le menu des sections",
};

export default function Topbar({ locale = "es" }: { locale?: Locale }) {
  return (
    <header className="topbar">
      <div className="container topbar__inner">
        <a className="brand" href="#top" aria-label="Guillermo Albert García">
          <span className="brand__dot" aria-hidden="true"></span>
          <span>
            <b>Guillermo Albert</b>{" "}
            <span className="brand__domain">· guillermoalbert.dev</span>
          </span>
        </a>
        <nav className="nav" aria-label={NAV_LABEL[locale]}>
          <div className="nav__sections" id="nav-sections">
            <a className="navlink" href="#about">
              <span className="idx">01</span>
              <T locale={locale} es="Sobre mí" en="About" fr="À propos" />
            </a>
            <a className="navlink" href="#experience">
              <span className="idx">02</span>
              <T locale={locale} es="Experiencia" en="Experience" fr="Expérience" />
            </a>
            <a className="navlink" href="#stack">
              <span className="idx">03</span>
              <span>Stack</span>
            </a>
            <a className="navlink" href="#work">
              <span className="idx">04</span>
              <T locale={locale} es="Trabajo" en="Work" fr="Travaux" />
            </a>
            <a className="navlink" href="#publications">
              <span className="idx">05</span>
              <T locale={locale} es="Publicaciones" en="Publications" fr="Publications" />
            </a>
            <a className="navlink" href="#contact">
              <span className="idx">06</span>
              <T locale={locale} es="Contacto" en="Contact" fr="Contact" />
            </a>
          </div>
          {/* Real links between static routes (/, /en, /fr): crawlable internal
              links, zero-JS fallback, and full <head>/JSON-LD sync per locale. */}
          <div className="langtoggle" role="group" aria-label={LANG_GROUP_LABEL[locale]}>
            {LOCALES.map((l) => (
              <a
                key={l}
                href={LOCALE_PATHS[l]}
                hrefLang={l}
                lang={l}
                className={l === locale ? "is-on" : undefined}
                aria-label={LOCALE_NAMES[l]}
                aria-current={l === locale ? "page" : undefined}
              >
                {l.toUpperCase()}
              </a>
            ))}
          </div>
          <button
            type="button"
            className="iconbtn themetoggle"
            data-theme-toggle=""
            aria-label={THEME_LABEL[locale]}
            aria-pressed="false"
          >
            <svg
              className="ic ic-moon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
            </svg>
            <svg
              className="ic ic-sun"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
            </svg>
          </button>
          <button
            type="button"
            className="iconbtn navtoggle"
            aria-label={MENU_LABEL[locale]}
            aria-expanded="false"
            aria-controls="nav-sections"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
        </nav>
      </div>
      <span className="topbar__progress" aria-hidden="true"></span>
    </header>
  );
}
