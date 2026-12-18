import { LocaleLink } from "@/components/layout/LocaleLink";
import { ShopButton } from "@/components/pricing/ShopButton";
import type { Locale } from "@/i18n/config";
import { pick } from "@/i18n/localized";
import type { Dictionary } from "@/i18n/dictionaries/types";
import {
  formatCatalogPrice,
  formatCatalogPriceSecondary,
} from "@/lib/catalog-display";
import type { CatalogEntry } from "@/lib/catalog-types";
import { detectionView } from "@/lib/machine-source-copy";
import { formatDualPriceRange } from "@/lib/pricing";
import type { ShopOffer } from "@/lib/shop-links";
import type { Machine } from "@/types/machine";

type MachineLabels = Dictionary["machine"];

/** Catalog card : primary currency by locale (USD en, EUR indicatif fr and de). */
export function CatalogCardPrice({
  entry,
  locale,
  className = "",
}: {
  entry: CatalogEntry;
  locale: Locale;
  className?: string;
}) {
  const primary = formatCatalogPrice(entry, locale);
  const secondary = formatCatalogPriceSecondary(entry, locale);
  // Announced machines without an official price carry an estimate: say so on the card too.
  const estimated =
    Boolean(entry.primary.announced) &&
    /not announced|pas encore annoncé/i.test(detectionView(entry.primary).priceRange.note ?? "");

  return (
    <div className={className}>
      {estimated && (
        <p className="text-[11px] font-medium text-sky-700 dark:text-sky-400">
          {pick(locale, { en: "Estimated price", fr: "Prix estimé", de: "Geschätzter Preis" })}
        </p>
      )}
      <p className="text-base font-bold tabular-nums text-stone-900 dark:text-stone-100">{primary}</p>
      {secondary && (
        <p className="text-xs text-stone-500 dark:text-stone-400">{secondary}</p>
      )}
    </div>
  );
}

/** Detail sidebar : indicative range + secondary currency, optional SKU note. */
export function MachineDetailPrice({
  machine,
  locale,
  labels,
  variant = "card",
  shop,
}: {
  machine: Machine;
  locale: Locale;
  labels: MachineLabels;
  variant?: "card" | "inline";
  /** Official store pages for this profile, when known */
  shop?: ShopOffer;
}) {
  const { min, max, note } = machine.priceRange;
  const { usd, eurApprox } = formatDualPriceRange(min, max, locale);
  const primary = pick(locale, { en: usd, fr: eurApprox, de: eurApprox });
  const secondary = pick(locale, { en: eurApprox, fr: usd, de: usd });

  if (variant === "inline") {
    return (
      <div>
        <p className="text-xs font-medium text-stone-500 dark:text-stone-400">
          {labels.price}
        </p>
        <p className="mt-0.5 text-2xl font-bold text-stone-900 dark:text-stone-100">{primary}</p>
        <p className="text-sm text-stone-500 dark:text-stone-400">≈ {secondary}</p>
        {note?.trim() && (
          <p className="mt-1 max-w-xs text-xs text-stone-600 dark:text-stone-400">{note}</p>
        )}
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-stone-200 bg-white p-6 dark:border-stone-700 dark:bg-stone-900">
      <p className="text-xs font-medium text-stone-500 dark:text-stone-400">
        {labels.price}
      </p>
      <p className="mt-1 text-2xl font-bold text-stone-900 dark:text-stone-100">{primary}</p>
      <p className="text-sm text-stone-500 dark:text-stone-400">≈ {secondary}</p>
      {note?.trim() && (
        <p className="mt-2 text-xs leading-relaxed text-stone-600 dark:text-stone-400">
          {note}
        </p>
      )}
      {shop && !machine.discontinued && (
        <ShopButton offer={shop} brand={machine.brand} locale={locale} labels={labels} />
      )}
      <p className="mt-3 text-xs text-stone-500 dark:text-stone-400">
        {labels.pricingNote}{" "}
        <LocaleLink
          href="/methodology"
          locale={locale}
          className="font-medium text-amber-700 hover:underline dark:text-amber-400"
        >
          {labels.pricingMethodology}
        </LocaleLink>
        .
      </p>
    </div>
  );
}

/** Compare table cell : compact indicative range. */
export function ComparePriceCell({
  machine,
  locale,
}: {
  machine: Machine;
  locale: Locale;
}) {
  const { usd, eurApprox } = formatDualPriceRange(
    machine.priceRange.min,
    machine.priceRange.max,
    locale,
  );
  const primary = pick(locale, { en: usd, fr: eurApprox, de: eurApprox });
  return <span className="font-medium text-stone-900 dark:text-stone-100">{primary}</span>;
}
