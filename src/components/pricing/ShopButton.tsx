"use client";

import { useSyncExternalStore } from "react";
import type { Locale } from "@/i18n/config";
import { pick } from "@/i18n/localized";
import type { Dictionary } from "@/i18n/dictionaries/types";
import type { ShopLink } from "@/lib/affiliate";
import { interpolate } from "@/lib/i18n-helpers";
import type { ShopOffer } from "@/lib/shop-links";

const noSubscription = () => () => {};

/** The reader's clock is set to a European time zone (the server render assumes not). */
function readsFromEurope(): boolean {
  try {
    return (Intl.DateTimeFormat().resolvedOptions().timeZone ?? "").startsWith("Europe/");
  } catch {
    return false;
  }
}

/**
 * "See at <brand>" button to the official product page.
 * French pages use the French or European store, German pages the European store (US store
 * when the brand has no European one). English pages start on the US store,
 * then switch to the European store for readers whose clock is set to a European time zone.
 */
export function ShopButton({
  offer,
  brand,
  locale,
  labels,
}: {
  offer: ShopOffer;
  brand: string;
  locale: Locale;
  labels: Dictionary["machine"];
}) {
  const european = useSyncExternalStore(noSubscription, readsFromEurope, () => false);
  const link: ShopLink | undefined = pick(locale, {
    en: european ? offer.eu : offer.us,
    fr: offer.fr ?? offer.eu,
    de: offer.eu ?? offer.us,
  });

  if (!link) return null;

  return (
    <div className="mt-4">
      <a
        href={link.href}
        target="_blank"
        rel={link.affiliate ? "sponsored nofollow noopener" : "nofollow noopener"}
        className="flex h-11 w-full items-center justify-center rounded-md bg-amber-500 px-4 text-[15px] font-semibold text-stone-950 transition hover:bg-amber-400"
      >
        {interpolate(labels.shopCta, { brand })}
      </a>
      <p className="mt-1.5 text-xs leading-relaxed text-stone-500 dark:text-stone-400">
        {interpolate(link.affiliate ? labels.shopAffiliate : labels.shopOfficial, { host: link.host })}
      </p>
    </div>
  );
}
