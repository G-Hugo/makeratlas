"use client";

import type { Locale } from "@/i18n/config";
import { pick } from "@/i18n/localized";
import type { Dictionary } from "@/i18n/get-dictionary";
import { LocaleLink } from "@/components/layout/LocaleLink";
import type { CatalogEntry } from "@/lib/catalog-types";
import { MachineImage } from "@/components/machines/MachineImage";
import { PowerTierChips } from "@/components/machines/PowerTierChips";
import { getTierChipVariant } from "@/lib/catalog-display";
import { formatMachinePowerBubble } from "@/lib/power-display";
import { formatMachineLaserLabel } from "@/lib/laser-capabilities";
import { interpolate } from "@/lib/i18n-helpers";
import { MAX_COMPARE_MACHINES } from "@/lib/machine-compare";
import { getCardThumb } from "@/lib/machine-images";
import { CatalogCardPrice } from "@/components/pricing/MachinePrice";
import { formatScore } from "@/lib/utils";

interface MachineCardProps {
  entry: CatalogEntry;
  locale: Locale;
  dict: Dictionary;
  /** Save list scroll target before navigating to the detail page. */
  onBeforeNavigate?: (slug: string) => void;
  /** Compare selection state — button renders only when the handler is provided. */
  compareSelected?: boolean;
  compareDisabled?: boolean;
  onToggleCompare?: (slug: string) => void;
}

const cardShellClassName =
  "group relative grid scroll-mt-24 grid-cols-[112px_minmax(0,1fr)] overflow-hidden rounded-md sm:flex sm:flex-col border border-stone-200 bg-white transition hover:border-stone-400 dark:border-stone-700 dark:bg-stone-900 dark:hover:border-stone-500";

const profileLinkClassName =
  "block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500";

/** "Hybrid (diode + IR)" → "hybrid (diode + IR)" after a comma; leaves "CO₂", "UV" alone. German nouns keep their capital. */
function lowerFirst(label: string, locale: Locale): string {
  const lower = /^[A-Z][a-zà-ÿ]/.test(label) ? label[0].toLowerCase() + label.slice(1) : label;
  return pick(locale, { en: lower, fr: lower, de: label });
}

/** Keeps "220 × 220 mm" and "10 W" on one line. */
function keepTogether(text: string): string {
  return text.replace(/(\d) (×|mm|W\b)/g, "$1\u00a0$2").replace(/× (\d)/g, "×\u00a0$1");
}

export function MachineCard({
  entry,
  locale,
  dict,
  onBeforeNavigate,
  compareSelected,
  compareDisabled,
  onToggleCompare,
}: MachineCardProps) {
  const { primary, powerTiers, displayName } = entry;
  const multiTier = powerTiers.length > 1;
  const tierChipVariant = multiTier ? getTierChipVariant(powerTiers) : "power";
  const moduleBadgeLabel = pick(locale, {
    en: "Interchangeable modules",
    fr: "Modules interchangeables",
    de: "Wechselbare Module",
  });
  const workAreaLabel = primary.specs.workArea.split(" (")[0];
  const powerBubbleLabel = formatMachinePowerBubble(primary, locale);
  const cardPhoto = getCardThumb(primary);
  const detailHref = `/lasers/${primary.slug}`;
  const saveScroll = onBeforeNavigate
    ? () => onBeforeNavigate(primary.slug)
    : undefined;
  const scoreLabel = formatScore(primary.rating.overall, locale);
  const status = primary.announced
    ? { label: dict.machine.announcedBadge, className: "text-sky-800" }
    : primary.discontinued
      ? { label: dict.machine.discontinuedBadge, className: "text-stone-700" }
      : null;

  return (
    <article id={`catalog-card-${primary.slug}`} className={cardShellClassName}>
      <LocaleLink
        href={detailHref}
        locale={locale}
        onClick={saveScroll}
        className={`${profileLinkClassName} relative border-r border-stone-200 bg-white dark:border-stone-700 sm:border-b sm:border-r-0`}
        tabIndex={-1}
        aria-hidden
      >
        <MachineImage
          machine={primary}
          locale={locale}
          heroSrc={cardPhoto}
          imageKey={`${primary.slug}:${cardPhoto}`}
          qualityClassName="object-contain"
          className="h-full min-h-28 w-full sm:aspect-[4/3] sm:h-auto"
          sizes="(max-width: 640px) 100vw, 33vw"
        />
        {status && (
          <span
            className={`absolute left-2.5 top-2.5 hidden rounded border border-stone-300 bg-white px-2 py-0.5 text-[13px] ${status.className}`}
          >
            {status.label}
          </span>
        )}
      </LocaleLink>

      <div className="flex flex-1 flex-col gap-1 p-3 sm:gap-1.5 sm:p-4">
        {status && <p className={`text-[13px] sm:hidden ${status.className} dark:text-stone-300`}>{status.label}</p>}
        <p className="text-[13px] text-stone-600 dark:text-stone-400">
          {primary.brand}, {lowerFirst(formatMachineLaserLabel(primary, locale), locale)}
        </p>
        <div className="flex items-baseline justify-between gap-3">
          <LocaleLink
            href={detailHref}
            locale={locale}
            onClick={saveScroll}
            className={`${profileLinkClassName} min-w-0`}
          >
            <h3 className="text-base font-semibold leading-snug sm:text-lg text-stone-900 group-hover:text-amber-800 dark:text-stone-100 dark:group-hover:text-amber-400">
              {displayName}
            </h3>
          </LocaleLink>
          {!primary.announced && (
            <p className="shrink-0 text-lg font-bold tabular-nums sm:text-xl text-stone-900 dark:text-stone-100">
              {scoreLabel}
              <span className="text-[13px] font-normal text-stone-500 dark:text-stone-400">/10</span>
            </p>
          )}
        </div>
        {multiTier ? (
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <PowerTierChips
              tiers={powerTiers}
              linkable
              variant={tierChipVariant}
              size="sm"
              locale={locale}
              onTierNavigate={onBeforeNavigate}
            />
            {tierChipVariant === "module" && (
              <span className="text-[13px] text-stone-600 dark:text-stone-400">{moduleBadgeLabel}</span>
            )}
          </div>
        ) : (
          <p className="text-sm text-stone-800 dark:text-stone-200">
            {keepTogether(`${powerBubbleLabel}, ${workAreaLabel}`)}
          </p>
        )}
        <p className="hidden text-sm leading-relaxed text-stone-600 dark:text-stone-400 sm:line-clamp-2">
          {primary.mainObjective}
        </p>

        <div className="mt-auto flex flex-col gap-0.5 border-t border-stone-200 pt-2 dark:border-stone-700 sm:gap-1 sm:pt-3">
          <CatalogCardPrice entry={entry} locale={locale} />
          {onToggleCompare && (
            <button
              type="button"
              onClick={() => onToggleCompare(primary.slug)}
              disabled={compareDisabled && !compareSelected}
              title={
                compareDisabled && !compareSelected
                  ? interpolate(dict.compare.browseMaxReached, { max: MAX_COMPARE_MACHINES })
                  : undefined
              }
              aria-pressed={compareSelected}
              aria-label={
                compareSelected
                  ? `${dict.compare.removeMachine}: ${displayName}`
                  : `${dict.compare.addToCompare}: ${displayName}`
              }
              className="-ml-0.5 flex min-h-10 items-center gap-2 self-start text-sm text-stone-600 hover:text-stone-900 disabled:cursor-not-allowed disabled:opacity-50 dark:text-stone-400 dark:hover:text-stone-100"
            >
              <span
                aria-hidden
                className={`flex h-[18px] w-[18px] items-center justify-center rounded-sm border text-[12px] leading-none ${
                  compareSelected
                    ? "border-stone-900 bg-stone-900 text-white dark:border-stone-100 dark:bg-stone-100 dark:text-stone-900"
                    : "border-stone-400 dark:border-stone-500"
                }`}
              >
                {compareSelected ? "✓" : ""}
              </span>
              {dict.nav.compare}
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
