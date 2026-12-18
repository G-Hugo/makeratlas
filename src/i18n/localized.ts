import type { Locale } from "./config";

/** One value per site language: TypeScript refuses an object that forgets a language. */
export type Localized<T> = Record<Locale, T>;

/** The value written for the active language: `pick(locale, { en: "…", fr: "…", de: "…" })`. */
export function pick<T>(locale: Locale, values: Localized<T>): T {
  return values[locale];
}

/** BCP 47 tag for Intl formatting (dates, numbers) and JSON-LD `inLanguage`. */
export const INTL_LOCALE: Localized<string> = {
  en: "en-US",
  fr: "fr-FR",
  de: "de-DE",
};

/** Open Graph `og:locale` value. */
export const OG_LOCALE: Localized<string> = {
  en: "en_US",
  fr: "fr_FR",
  de: "de_DE",
};

/** Page title when a slug matches nothing. */
export const NOT_FOUND_TITLE: Localized<string> = {
  en: "Not found",
  fr: "Introuvable",
  de: "Nicht gefunden",
};
