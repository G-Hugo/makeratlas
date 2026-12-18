import type { Locale } from "@/i18n/config";
import { pick } from "@/i18n/localized";
import type { Machine, MachinePhoto } from "@/types/machine";
import cardThumbs from "./card-thumbs.json";

/** Default photo alt text. English and French pages keep the English wording they always had. */
export function machineImageAlt(machine: Pick<Machine, "name" | "brand">, locale: Locale = "en"): string {
  const english = `${machine.name} laser engraver by ${machine.brand}`;
  return pick(locale, {
    en: english,
    fr: english,
    de: `Lasergravierer ${machine.name} von ${machine.brand}`,
  });
}

function heroAlt(machine: Pick<Machine, "name" | "brand">, fallback?: string, locale?: Locale): string {
  return fallback?.trim() || machineImageAlt(machine, locale);
}

/** Card + detail page hero : same path as `machine.image`. */
export function getPrimaryImage(machine: Pick<Machine, "image" | "images">): string {
  return machine.image || machine.images?.[0]?.src || "";
}

/** Catalog card hero (catalogPrimary tier when present). */
export function getCatalogCardHero(machine: Pick<Machine, "image" | "images">): string {
  return getPrimaryImage(machine);
}

/**
 * Card photo: the main photo cropped and centred on a 4:3 white ground at a common scale
 * (scripts/card-thumbs.mjs). Falls back to the main photo for a machine not yet processed.
 */
export function getCardThumb(machine: Pick<Machine, "slug" | "image" | "images">): string {
  return (cardThumbs as Record<string, string>)[machine.slug] ?? getPrimaryImage(machine);
}

export interface MachinePhotosOptions {
  /** Pin the first slide to this URL (catalog card hero). */
  cardHeroSrc?: string;
  /** Language of the default alt text. */
  locale?: Locale;
}

/**
 * Gallery for the detail page; first slide matches the catalog card hero.
 */
export function getMachinePhotos(
  machine: Pick<Machine, "name" | "brand" | "image" | "images">,
  options?: MachinePhotosOptions,
): MachinePhoto[] {
  const heroSrc = options?.cardHeroSrc ?? getPrimaryImage(machine);
  if (!heroSrc) return [];

  const list = machine.images?.length ? [...machine.images] : [];
  const match = list.find((p) => p.src === heroSrc);
  const heroPhoto: MachinePhoto = match
    ? { ...match, src: heroSrc }
    : {
        src: heroSrc,
        alt: heroAlt(machine, list[0]?.alt, options?.locale),
      };

  const rest = list.filter((p) => p.src !== heroSrc);
  if (rest.length > 0 || match) return [heroPhoto, ...rest];

  return [heroPhoto];
}
