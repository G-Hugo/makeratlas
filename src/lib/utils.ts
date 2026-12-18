import type { Locale } from "@/i18n/config";
import { pick } from "@/i18n/localized";
import { formatPriceRange } from "./pricing";

export function formatPrice(min: number, max: number, currency: "USD" | "EUR" = "USD"): string {
  return formatPriceRange(min, max, currency);
}

export { formatReleaseDate } from "./machine-dates";

export function laserTypeLabel(type: string): string {
  const labels: Record<string, string> = {
    diode: "Diode",
    co2: "CO₂",
    fiber: "Fiber",
    uv: "UV",
    hybrid: "Hybrid",
  };
  return labels[type] ?? type;
}

export function laserTypeSlug(type: string): string {
  return type;
}

/** One colour for every score: 8.4 and 8.5 must not look like "average" and "good". */
/** Score out of 10 with one decimal, written the local way ("8,7" in French and German). */
export function formatScore(score: number, locale: Locale): string {
  const value = score.toFixed(1);
  const comma = value.replace(".", ",");
  return pick(locale, { en: value, fr: comma, de: comma });
}

export function ratingColor(_score: number): string {
  return "text-stone-900 dark:text-stone-100";
}

export function ratingBarColor(_score: number): string {
  return "bg-amber-500 dark:bg-amber-400";
}
