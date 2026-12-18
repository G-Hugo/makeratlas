import fs from "fs";
import { isMachineIndexable } from "@/lib/seo";
import path from "path";
import type { Locale } from "@/i18n/config";
import { pick } from "@/i18n/localized";
import { brandToSlug, normalizeBrandName } from "@/lib/brand-slug";
import { getBrandLogoSrc } from "@/lib/brand-logos";
import { getCatalogEntries } from "@/lib/catalog";
import type { CatalogEntry } from "@/lib/catalog-types";
import { machineMatchesLaserType } from "@/lib/laser-capabilities";
import type { BrandEditorial, BrandFlagship, BrandProfile } from "@/types/brand";
import type { LaserType } from "@/types/machine";

const brandsFile = path.join(process.cwd(), "content", "brands", "catalog.json");
/** Translated brand texts: content/translations/<locale>/brands/catalog.json (fr, de). */
function brandOverlayFile(locale: Exclude<Locale, "en">): string {
  return path.join(process.cwd(), "content", "translations", locale, "brands", "catalog.json");
}

type BrandCatalogFile = { brands: BrandEditorial[] };
type BrandOverlay = Record<
  string,
  Partial<
    Pick<
      BrandEditorial,
      "tagline" | "knownFor" | "overview" | "strengths" | "weaknesses" | "flagship"
    >
  >
>;

function readJsonFile<T>(filePath: string): T | undefined {
  if (!fs.existsSync(filePath)) return undefined;
  const raw = fs.readFileSync(filePath, "utf-8").replace(/^\uFEFF/, "");
  return JSON.parse(raw) as T;
}

function readBrandEditorials(): BrandEditorial[] {
  const data = readJsonFile<BrandCatalogFile>(brandsFile);
  return (data?.brands ?? []).filter((b) => b.status === "published");
}

function readBrandOverlays(locale: Exclude<Locale, "en">): BrandOverlay {
  return readJsonFile<BrandOverlay>(brandOverlayFile(locale)) ?? {};
}

/** Overlay of the page's language; each field falls back to the English one. */
function localizeBrandEditorial(brand: BrandEditorial, locale: Locale): BrandEditorial {
  if (locale === "en") return brand;
  const overlay = readBrandOverlays(locale)[brand.slug];
  if (!overlay) return brand;
  return {
    ...brand,
    tagline: overlay.tagline ?? brand.tagline,
    knownFor: overlay.knownFor ?? brand.knownFor,
    overview: overlay.overview ?? brand.overview,
    strengths: overlay.strengths ?? brand.strengths,
    weaknesses: overlay.weaknesses ?? brand.weaknesses,
    flagship: overlay.flagship
      ? { ...brand.flagship, ...overlay.flagship }
      : brand.flagship,
  };
}

function entryMatchesBrand(entry: CatalogEntry, brandSlug: string): boolean {
  return brandToSlug(entry.primary.brand) === brandSlug;
}

export function getCatalogEntriesByBrand(brandSlug: string, locale: Locale = "en"): CatalogEntry[] {
  return getCatalogEntries(locale).filter((e) => entryMatchesBrand(e, brandSlug));
}

function buildProfileFromCatalog(
  editorial: BrandEditorial,
  entries: CatalogEntry[],
  locale: Locale,
): BrandProfile {
  const localized = localizeBrandEditorial(editorial, locale);
  const laserTypes = [
    ...new Set(
      entries.flatMap((e) => {
        const types: LaserType[] = [];
        for (const t of ["diode", "co2", "fiber", "uv", "hybrid"] as LaserType[]) {
          if (machineMatchesLaserType(e.primary, t)) types.push(t);
        }
        return types;
      }),
    ),
  ];

  return {
    ...localized,
    lineCount: entries.length,
    laserTypes,
    priceMin: entries.length ? Math.min(...entries.map((e) => e.priceMin)) : 0,
    priceMax: entries.length ? Math.max(...entries.map((e) => e.priceMax)) : 0,
    logoSrc: getBrandLogoSrc(localized.slug),
  };
}

function fallbackFlagship(name: string, entries: CatalogEntry[], locale: Locale): BrandFlagship {
  const top = entries[0]?.primary;
  return {
    name: top?.name ?? name,
    machineSlug: top?.slug ?? "",
    summary: pick(locale, {
      en: `Our top-rated ${name} line on Maker Atlas — start your comparison here.`,
      fr: `Notre référence ${name} sur Maker Atlas : la gamme la mieux notée du catalogue pour débuter votre comparaison.`,
      de: `Die bestbewertete ${name}-Serie auf Maker Atlas: Beginnen Sie Ihren Vergleich hier.`,
    }),
  };
}

function fallbackEditorial(
  slug: string,
  name: string,
  entries: CatalogEntry[],
  locale: Locale,
): BrandEditorial {
  return {
    slug,
    name,
    tagline: pick(locale, {
      en: `${name} on Maker Atlas: laser lines, specs, and honest limits.`,
      fr: `${name} sur Maker Atlas : fiches et gammes laser.`,
      de: `${name} auf Maker Atlas: Laserserien, technische Daten und ehrliche Grenzen.`,
    }),
    knownFor: pick(locale, {
      en: `${name} laser engravers in the Maker Atlas catalog`,
      fr: `Graveuses laser ${name} référencées sur Maker Atlas`,
      de: `${name}-Lasergravierer im Katalog von Maker Atlas`,
    }),
    overview: [
      pick(locale, {
        en: `${name} has ${entries.length} catalog line${entries.length === 1 ? "" : "s"} on Maker Atlas. Use the profiles below to compare power tiers, work area, and honest material limits.`,
        fr: `${name} propose ${entries.length} gamme${entries.length > 1 ? "s" : ""} sur Maker Atlas. Consultez les fiches pour comparer puissance, surface utile et matériaux réalistes.`,
        de: `${name} ist mit ${entries.length} ${entries.length === 1 ? "Serie" : "Serien"} im Katalog von Maker Atlas vertreten. Vergleichen Sie in den Profilen unten Leistungsvarianten, Arbeitsfläche und ehrliche Materialgrenzen.`,
      }),
    ],
    strengths: [],
    weaknesses: [],
    flagship: fallbackFlagship(name, entries, locale),
    status: "published",
  };
}

/** Brands with at least one catalog line, merged with editorial content when available. */
// Content files do not change during a production build: compute once per locale.
// (Dev keeps recomputing so edits to content/ show up without a restart.)
const brandProfilesCache = new Map<Locale, BrandProfile[]>();

export function getAllBrandProfiles(locale: Locale = "en"): BrandProfile[] {
  const cached = brandProfilesCache.get(locale);
  if (cached) return [...cached];
  const profiles = buildAllBrandProfiles(locale);
  if (process.env.NODE_ENV === "production") brandProfilesCache.set(locale, profiles);
  return [...profiles];
}

function buildAllBrandProfiles(locale: Locale): BrandProfile[] {
  const entries = getCatalogEntries(locale);
  const editorialBySlug = new Map(readBrandEditorials().map((b) => [b.slug, b]));

  const slugToEntries = new Map<string, CatalogEntry[]>();
  for (const entry of entries) {
    const slug = brandToSlug(entry.primary.brand);
    const list = slugToEntries.get(slug) ?? [];
    list.push(entry);
    slugToEntries.set(slug, list);
  }

  const profiles: BrandProfile[] = [];

  for (const [slug, brandEntries] of slugToEntries) {
    const name = normalizeBrandName(brandEntries[0]!.primary.brand);
    const editorial = editorialBySlug.get(slug) ?? fallbackEditorial(slug, name, brandEntries, locale);
    profiles.push(buildProfileFromCatalog(editorial, brandEntries, locale));
  }

  return profiles.sort((a, b) => b.lineCount - a.lineCount || a.name.localeCompare(b.name));
}

/** A brand page is worth indexing only if it lists at least one indexable machine. */
export function isBrandIndexable(slug: string, locale: Locale = "en"): boolean {
  return getCatalogEntries(locale).some(
    (entry) => brandToSlug(entry.primary.brand) === slug && isMachineIndexable(entry.primary),
  );
}

export function getBrandBySlug(slug: string, locale: Locale = "en"): BrandProfile | undefined {
  return getAllBrandProfiles(locale).find((b) => b.slug === slug);
}

export function getBrandSlugForMachine(brand: string): string {
  return brandToSlug(brand);
}

export function machineBrandMatchesSlug(machineBrand: string, brandSlug: string): boolean {
  return brandToSlug(machineBrand) === brandSlug;
}
