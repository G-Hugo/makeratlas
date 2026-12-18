import type { Locale } from "@/i18n/config";

/**
 * USD is the source currency in machine JSON.
 * EUR is shown as an approximate guide for EU artisans (fixed rate, not live FX).
 */
export const USD_TO_EUR_RATE = 0.92;

export type DisplayCurrency = "USD" | "EUR";

const LOCALE: Record<DisplayCurrency, string> = {
  USD: "en-US",
  EUR: "fr-FR",
};

/**
 * Number format for a currency on a page. English and French pages keep the currency's own
 * style ("$1,299", "1 195 €"); German pages write both the German way ("1.299 $", "1.195 €").
 */
function moneyLocale(currency: DisplayCurrency, locale?: Locale): string {
  return locale === "de" ? "de-DE" : LOCALE[currency];
}

export function usdToEur(usd: number): number {
  return Math.round(usd * USD_TO_EUR_RATE);
}

export function formatMoney(
  amount: number,
  currency: DisplayCurrency = "USD",
  locale?: Locale,
): string {
  return new Intl.NumberFormat(moneyLocale(currency, locale), {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(currency === "EUR" ? usdToEur(amount) : amount);
}

export function formatPriceRange(
  min: number,
  max: number,
  currency: DisplayCurrency = "USD",
  locale?: Locale,
): string {
  if (min === max) return formatMoney(min, currency, locale);
  if (currency === "EUR" || locale === "de") {
    // French and German style: the sign once, after the range ("1 195 – 1 913 €", "1.195 – 1.913 €").
    const low = new Intl.NumberFormat(moneyLocale(currency, locale), { maximumFractionDigits: 0 }).format(
      currency === "EUR" ? usdToEur(min) : min,
    );
    return `${low} – ${formatMoney(max, currency, locale)}`;
  }
  return `${formatMoney(min, currency)} – ${formatMoney(max, currency)}`;
}

/** USD primary range plus approximate EUR (same min/max spread, converted). */
export function formatDualPriceRange(
  min: number,
  max: number,
  locale?: Locale,
): {
  usd: string;
  eurApprox: string;
} {
  return {
    usd: formatPriceRange(min, max, "USD", locale),
    eurApprox: formatPriceRange(min, max, "EUR", locale),
  };
}

