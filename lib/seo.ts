import type { Metadata } from "next";
import { LOCALE_PATHS, type Locale } from "@/lib/i18n";

export const SITE_URL = "https://guillermoalbert.dev";

// Reciprocal hreflang map, including x-default pointing to the canonical root.
// The three routes (/, /en, /fr) all declare the same alternates so crawlers
// and AI engines can find every language version.
export const LANGUAGE_ALTERNATES = {
  es: LOCALE_PATHS.es,
  en: LOCALE_PATHS.en,
  fr: LOCALE_PATHS.fr,
  "x-default": LOCALE_PATHS.es,
} as const;

const TITLE = "Guillermo Albert García — Backend-first Full Stack Developer";

const DESCRIPTION: Record<Locale, string> = {
  es: "Guillermo Albert García — Desarrollador Full Stack backend-first (Java, Spring Boot, Angular, PostgreSQL). Antes secuenciaba datos en un laboratorio; hoy diseño backends, modelos de datos y sistemas en producción.",
  en: "Guillermo Albert García — Backend-first Full Stack Developer (Java, Spring Boot, Angular, PostgreSQL). I used to sequence data in a lab; today I design backends, data models and production systems.",
  fr: "Guillermo Albert García — Développeur Full Stack backend-first (Java, Spring Boot, Angular, PostgreSQL). Avant, je séquençais des données en laboratoire ; aujourd'hui je conçois des backends, modèles de données et systèmes en production.",
};

const OG_LOCALE: Record<Locale, string> = { es: "es_ES", en: "en_GB", fr: "fr_FR" };

// Each locale route owns its own build-time opengraph-image.tsx (1200×630),
// which Next.js emits with a content hash and auto-wires into both og:image
// and twitter:image as long as `images` is not overridden here.

const KEYWORDS: Record<Locale, string[]> = {
  es: [
    "Guillermo Albert García",
    "Backend-first Full Stack Developer",
    "Full Stack Developer",
    "Backend Developer",
    "Java",
    "Spring Boot",
    "Angular",
    "PostgreSQL",
    "Docker",
    "Zaragoza",
    "España",
    "remoto",
  ],
  en: [
    "Guillermo Albert García",
    "Backend-first Full Stack Developer",
    "Full Stack Developer",
    "Backend Developer",
    "Java",
    "Spring Boot",
    "Angular",
    "PostgreSQL",
    "Docker",
    "Zaragoza",
    "Spain",
    "remote",
  ],
  fr: [
    "Guillermo Albert García",
    "Backend-first Full Stack Developer",
    "Développeur Full Stack",
    "Développeur Backend",
    "Java",
    "Spring Boot",
    "Angular",
    "PostgreSQL",
    "Docker",
    "Saragosse",
    "Espagne",
    "télétravail",
  ],
};

// Per-locale metadata shared by the language routes. Relative URLs resolve
// against `metadataBase` (set in each root layout via rootMetadata).
export function localeMetadata(locale: Locale): Metadata {
  const path = LOCALE_PATHS[locale];
  const description = DESCRIPTION[locale];
  const alternateLocale = (Object.keys(OG_LOCALE) as Locale[])
    .filter((l) => l !== locale)
    .map((l) => OG_LOCALE[l]);

  return {
    description,
    alternates: { canonical: path, languages: LANGUAGE_ALTERNATES },
    openGraph: {
      type: "website",
      url: path,
      siteName: "Guillermo Albert García",
      title: TITLE,
      description,
      locale: OG_LOCALE[locale],
      alternateLocale,
    },
    twitter: { card: "summary_large_image", title: TITLE, description },
  };
}

// Full metadata for a locale's root layout: the global, language-neutral fields
// (title template, author, robots, metadataBase) merged with the per-locale
// bits from localeMetadata (description, keywords, canonical, hreflang, og,
// twitter). Each route group's root layout exports rootMetadata(locale).
export function rootMetadata(locale: Locale): Metadata {
  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: TITLE,
      template: "%s · Guillermo Albert García",
    },
    keywords: KEYWORDS[locale],
    authors: [{ name: "Guillermo Albert García", url: SITE_URL }],
    creator: "Guillermo Albert García",
    robots: { index: true, follow: true },
    ...localeMetadata(locale),
  };
}
