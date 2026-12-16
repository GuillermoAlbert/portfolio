import type { ElementType } from "react";

export type Locale = "es" | "en" | "fr";

export const LOCALES: Locale[] = ["es", "en", "fr"];

export const LOCALE_PATHS: Record<Locale, string> = {
  es: "/",
  en: "/en",
  fr: "/fr",
};

export const LOCALE_NAMES: Record<Locale, string> = {
  es: "Español",
  en: "English",
  fr: "Français",
};

type TProps = {
  locale: Locale;
  /** Element to render (span by default). */
  as?: ElementType;
  /** HTML or plain-text strings per language. */
  es: string;
  en: string;
  fr: string;
  /** Any extra attributes (className, href, data-*, aria-*…). */
  [attr: string]: unknown;
};

// Localized text rendered statically per route (/, /en, /fr). Because language
// switching navigates to the route's own static HTML instead of rewriting DOM
// nodes in place, each page ships only its own language — cutting HTML payload
// and keeping <title>, meta tags, JSON-LD and OG cards in sync.
// Strings containing inline markup or HTML entities use dangerouslySetInnerHTML;
// plain text renders as a regular child.
export function T({ locale, as: Tag = "span", es, en, fr, ...rest }: TProps) {
  const value = locale === "en" ? en : locale === "fr" ? fr : es;
  if (/[<&]/.test(value)) {
    return <Tag {...rest} dangerouslySetInnerHTML={{ __html: value }} />;
  }
  return <Tag {...rest}>{value}</Tag>;
}

// Per-locale CV file, used for the static href/download attributes so the
// right PDF is linked even without JavaScript.
export function cvFile(locale: Locale) {
  return `Guillermo_Albert_CV_${locale.toUpperCase()}.pdf`;
}

// Contact email shown per language (hola@ for Spanish, contact@ otherwise).
export function contactEmail(locale: Locale) {
  return locale === "es" ? "hola@guillermoalbert.dev" : "contact@guillermoalbert.dev";
}
