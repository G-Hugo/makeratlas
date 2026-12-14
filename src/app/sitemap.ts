import type { MetadataRoute } from "next";
import { defaultLocale, locales, type Locale } from "@/i18n/config";
import { localizedPath } from "@/i18n/navigation";
import { getAllGuidesMeta, getIndexableMachines } from "@/lib/content";
import { getAllBrandProfiles, isBrandIndexable } from "@/lib/brands";
import { BEST_OF_CATEGORIES } from "@/lib/best-of";
import { brandToSlug } from "@/lib/brand-slug";
import { BRAND_COMPARE_DUELS, brandDuelParam } from "@/lib/compare-brand-duels";
import { COMPARE_DUELS, duelParam } from "@/lib/compare-duels";
import { DEALS_CHECKED_ON } from "@/lib/deals";
import { isMachineIndexable, type AppPath } from "@/lib/seo";
import { SITE_URL } from "@/lib/site-url";

const BASE_URL = SITE_URL;
const laserTypes = ["diode", "co2", "fiber", "uv", "hybrid"];

type SitemapEntry = MetadataRoute.Sitemap[number];

function hreflangAlternates(path: string): NonNullable<SitemapEntry["alternates"]> {
  const languages: Record<string, string> = {
    "x-default": `${BASE_URL}${localizedPath(defaultLocale, path)}`,
  };
  for (const loc of locales) {
    languages[loc] = `${BASE_URL}${localizedPath(loc, path)}`;
  }
  return { languages };
}

function sitemapUrl(locale: Locale, path: string): string {
  return `${BASE_URL}${localizedPath(locale, path)}`;
}

function localizedEntry(
  locale: Locale,
  path: string,
  rest: Omit<SitemapEntry, "url" | "alternates">,
): SitemapEntry {
  return {
    url: sitemapUrl(locale, path),
    alternates: hreflangAlternates(path),
    ...rest,
  };
}

/**
 * Latest of the given "YYYY-MM-DD" dates (ISO strings sort in date order).
 * lastmod must reflect real content changes: a build-time `new Date()` on every
 * URL tells Google that everything changed at each deploy, and it then ignores
 * the site's lastmod values altogether.
 */
function latestDate(dates: readonly (string | undefined)[]): Date | undefined {
  let latest: string | undefined;
  for (const d of dates) {
    if (d && (!latest || d > latest)) latest = d;
  }
  return latest ? new Date(latest) : undefined;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const allMachines = getIndexableMachines();
  const machines = allMachines.filter(isMachineIndexable);
  const brands = getAllBrandProfiles("en").filter((b) => isBrandIndexable(b.slug));
  const entries: MetadataRoute.Sitemap = [];

  const updatedBySlug = new Map(allMachines.map((m) => [m.slug, m.lastUpdated]));
  const catalogUpdated = latestDate(allMachines.map((m) => m.lastUpdated));
  const brandUpdated = (brandSlugs: readonly string[]) =>
    latestDate(
      allMachines
        .filter((m) => brandSlugs.includes(brandToSlug(m.brand)))
        .map((m) => m.lastUpdated),
    ) ?? catalogUpdated;

  for (const locale of locales) {
    const guides = getAllGuidesMeta(locale);
    const guidesUpdated = latestDate(guides.map((g) => g.lastUpdated));

    // Pages without a dated source (about, legal…) get no lastmod rather than a made-up one.
    const staticPaths: { path: AppPath; rest: Omit<SitemapEntry, "url" | "alternates"> }[] = [
      { path: "/", rest: { lastModified: catalogUpdated, changeFrequency: "weekly", priority: 1 } },
      { path: "/lasers", rest: { lastModified: catalogUpdated, changeFrequency: "weekly", priority: 0.9 } },
      { path: "/brands", rest: { lastModified: catalogUpdated, changeFrequency: "weekly", priority: 0.88 } },
      { path: "/guides", rest: { lastModified: guidesUpdated, changeFrequency: "weekly", priority: 0.9 } },
      { path: "/compare", rest: { lastModified: catalogUpdated, changeFrequency: "monthly", priority: 0.8 } },
      { path: "/compare/brands", rest: { lastModified: catalogUpdated, changeFrequency: "monthly", priority: 0.78 } },
      { path: "/best", rest: { lastModified: catalogUpdated, changeFrequency: "weekly", priority: 0.88 } },
      { path: "/deals", rest: { lastModified: latestDate([DEALS_CHECKED_ON]), changeFrequency: "weekly", priority: 0.85 } },
      { path: "/finder", rest: { lastModified: catalogUpdated, changeFrequency: "monthly", priority: 0.8 } },
      { path: "/materials", rest: { lastModified: catalogUpdated, changeFrequency: "monthly", priority: 0.8 } },
      { path: "/about", rest: { changeFrequency: "monthly", priority: 0.5 } },
      { path: "/methodology", rest: { changeFrequency: "monthly", priority: 0.6 } },
      { path: "/transparency", rest: { changeFrequency: "monthly", priority: 0.6 } },
      { path: "/legal", rest: { changeFrequency: "yearly", priority: 0.4 } },
      { path: "/privacy", rest: { changeFrequency: "yearly", priority: 0.4 } },
      { path: "/cookies", rest: { changeFrequency: "yearly", priority: 0.4 } },
    ];

    for (const { path, rest } of staticPaths) {
      entries.push(localizedEntry(locale, path, rest));
    }

    for (const type of laserTypes) {
      entries.push(
        localizedEntry(locale, `/lasers/type/${type}`, {
          lastModified:
            latestDate(allMachines.filter((m) => m.laserType === type).map((m) => m.lastUpdated)) ??
            catalogUpdated,
          changeFrequency: "weekly",
          priority: 0.85,
        }),
      );
    }

    for (const category of BEST_OF_CATEGORIES) {
      entries.push(
        localizedEntry(locale, `/best/${category.slug}`, {
          lastModified: catalogUpdated,
          changeFrequency: "weekly",
          priority: 0.85,
        }),
      );
    }

    for (const pair of COMPARE_DUELS) {
      entries.push(
        localizedEntry(locale, `/compare/${duelParam(pair)}`, {
          lastModified:
            latestDate([updatedBySlug.get(pair[0]), updatedBySlug.get(pair[1])]) ?? catalogUpdated,
          changeFrequency: "monthly",
          priority: 0.75,
        }),
      );
    }

    for (const brandDuel of BRAND_COMPARE_DUELS) {
      entries.push(
        localizedEntry(locale, `/compare/brands/${brandDuelParam(brandDuel.brands)}`, {
          lastModified: brandUpdated(brandDuel.brands),
          changeFrequency: "monthly",
          priority: 0.74,
        }),
      );
    }

    for (const brand of brands) {
      entries.push(
        localizedEntry(locale, `/brands/${brand.slug}`, {
          lastModified: brandUpdated([brand.slug]),
          changeFrequency: "monthly",
          priority: 0.82,
        }),
      );
    }

    for (const m of machines) {
      entries.push(
        localizedEntry(locale, `/lasers/${m.slug}`, {
          lastModified: new Date(m.lastUpdated),
          changeFrequency: "monthly",
          priority: 0.8,
        }),
      );
    }

    for (const g of guides) {
      entries.push(
        localizedEntry(locale, `/guides/${g.slug}`, {
          lastModified: new Date(g.lastUpdated),
          changeFrequency: "monthly",
          priority: 0.85,
        }),
      );
    }
  }

  return entries;
}
