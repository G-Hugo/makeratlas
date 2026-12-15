import { LocaleLink } from "@/components/layout/LocaleLink";
import { MachineCard } from "@/components/machines/MachineCard";
import { OpenSearchButton } from "@/components/search/OpenSearchButton";
import { JsonLd, websiteJsonLd } from "@/components/seo/JsonLd";
import type { Metadata } from "next";
import { isLocale, type Locale } from "@/i18n/config";
import { getDictionary, type Dictionary } from "@/i18n/get-dictionary";
import { interpolate } from "@/lib/i18n-helpers";
import { BEST_OF_CATEGORIES, getBestOfRanking } from "@/lib/best-of";
import { getAllResolvedBrandDuels } from "@/lib/compare-brand-duels";
import { getAllResolvedDuels } from "@/lib/compare-duels";
import {
  getAllGuidesMeta,
  getCatalogEntries,
  getLaserTypeCounts,
  getMachineBySlug,
} from "@/lib/content";
import { LASER_TYPES_ORDER } from "@/lib/laser-capabilities";
import { getCardThumb } from "@/lib/machine-images";
import { buildPageMetadata } from "@/lib/seo";
import type { GuideMeta, LaserType } from "@/types/machine";
import { notFound } from "next/navigation";

interface PageProps {
  params: Promise<{ locale: string }>;
}

/** Machine pictured on each laser-type tile. */
const TYPE_TILE_MACHINE: Record<LaserType, string> = {
  diode: "sculpfun-s10-10w",
  co2: "xtool-p2s",
  fiber: "commarker-b6-mopa-30w",
  uv: "commarker-omni-x-uv",
  hybrid: "laserpecker-5",
};
const COMPARE_TILE_MACHINES = ["xtool-f2", "commarker-b4-20w"] as const;
const START_GUIDES = [
  "laser-buying-guide-2026",
  "understanding-laser-types",
  "laser-safety-basics",
  "laser-ventilation-setup",
];

function guideCategoryLabel(category: GuideMeta["category"], dict: Dictionary): string {
  switch (category) {
    case "buying-guide":
      return dict.guides.categoryBuying;
    case "safety":
      return dict.guides.categorySafety;
    case "laser-types":
      return dict.guides.categoryTypes;
    case "setup":
      return dict.guides.categorySetup;
    case "specialty":
      return dict.guides.categorySpecialty;
    default:
      return "";
  }
}

const moreLinkClassName =
  "text-[15px] font-medium text-amber-800 underline underline-offset-4 hover:text-amber-900 dark:text-amber-400 dark:hover:text-amber-300";
const rowLinkClassName =
  "flex items-baseline justify-between gap-3 border-b border-stone-200 py-2.5 text-[15px] text-stone-900 hover:text-amber-800 dark:border-stone-800 dark:text-stone-100 dark:hover:text-amber-400";

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale: localeParam } = await params;
  if (!isLocale(localeParam)) return {};
  const dict = getDictionary(localeParam);
  return buildPageMetadata({
    locale: localeParam,
    path: "/",
    title: `${dict.meta.siteName} · ${dict.meta.siteTagline}`,
    description: dict.meta.defaultDescription,
    titleAbsolute: true,
  });
}

export default async function HomePage({ params }: PageProps) {
  const { locale: localeParam } = await params;
  if (!isLocale(localeParam)) notFound();
  const locale = localeParam as Locale;
  const dict = getDictionary(locale);
  const h = dict.home;

  const entries = getCatalogEntries(locale);
  const featured = entries.slice(0, 4);
  const typeCounts = getLaserTypeCounts(locale);
  const allGuides = getAllGuidesMeta(locale);
  const startGuides = START_GUIDES.map((slug) => allGuides.find((g) => g.slug === slug)).filter(
    (g): g is GuideMeta => Boolean(g),
  );
  const duels = getAllResolvedDuels(locale).slice(0, 8);
  const brandDuels = getAllResolvedBrandDuels(locale).slice(0, 8);
  const rankings = BEST_OF_CATEGORIES.slice(0, 8);

  const photo = (slug: string) => {
    const m = getMachineBySlug(slug, locale);
    return m ? getCardThumb(m) : "";
  };
  const typeTiles = LASER_TYPES_ORDER.map((type) => ({
    type,
    label: dict.laserTypes[type],
    count: typeCounts[type] ?? 0,
    blurb: h.typeBlurbs[type],
    photo: photo(TYPE_TILE_MACHINE[type]),
  }));

  const tileClassName =
    "group flex flex-col overflow-hidden rounded-md border border-stone-200 bg-white transition hover:border-stone-400 dark:border-stone-700 dark:bg-stone-900 dark:hover:border-stone-500";

  return (
    <div>
      <JsonLd data={websiteJsonLd(locale, dict.meta.defaultDescription)} />

      <section className="border-b border-stone-200 bg-white dark:border-stone-800 dark:bg-stone-900">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-8 sm:px-6 sm:py-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <h1 className="text-balance text-[32px] font-bold leading-[1.08] tracking-tight text-stone-900 dark:text-stone-100 sm:text-[42px]">
              {interpolate(h.heroTitle, { count: entries.length })}
            </h1>
            <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-stone-600 dark:text-stone-300">
              {h.heroBody}
            </p>
            <div className="mt-6">
              <OpenSearchButton label={h.searchLabel} placeholder={h.searchPlaceholder} button={h.searchButton} />
            </div>
            <LocaleLink
              href="/finder"
              locale={locale}
              className="mt-3 flex h-12 w-full items-center justify-center rounded-md bg-amber-500 px-5 text-[15px] font-semibold text-stone-950 transition hover:bg-amber-400 sm:inline-flex sm:w-auto"
            >
              {h.ctaFinder}
            </LocaleLink>
            <p className="mt-3 text-[15px] text-stone-600 dark:text-stone-400">
              {h.beginnerLead}{" "}
              <LocaleLink
                href="/guides/laser-buying-guide-2026"
                locale={locale}
                className="text-amber-800 underline underline-offset-4 hover:text-amber-900 dark:text-amber-400 dark:hover:text-amber-300"
              >
                {h.beginnerLink}
              </LocaleLink>
              .
            </p>
          </div>

          <div className="lg:col-span-7">
            <ul aria-label={h.typesLabel} className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3">
              {typeTiles.map((tile) => (
                <li key={tile.type} className="flex">
                  <LocaleLink href={`/lasers/type/${tile.type}`} locale={locale} className={`${tileClassName} w-full`}>
                    <span className="block aspect-[4/3] border-b border-stone-200 bg-white dark:border-stone-700">
                      {tile.photo && (
                        // eslint-disable-next-line @next/next/no-img-element -- same plain img as the cards
                        <img src={tile.photo} alt="" loading="eager" className="h-full w-full object-contain" />
                      )}
                    </span>
                    <span className="flex flex-1 flex-col px-3 pb-3 pt-2">
                      <span className="flex items-baseline justify-between gap-2">
                        <span className="text-base font-semibold text-stone-900 dark:text-stone-100">{tile.label}</span>
                        <span className="text-sm text-stone-600 dark:text-stone-400">{tile.count}</span>
                      </span>
                      <span className="mt-0.5 hidden text-sm leading-snug text-stone-600 dark:text-stone-400 sm:block">
                        {tile.blurb}
                      </span>
                    </span>
                  </LocaleLink>
                </li>
              ))}
              <li className="flex">
                <LocaleLink href="/compare" locale={locale} className={`${tileClassName} w-full`}>
                  <span className="grid aspect-[4/3] grid-cols-[1fr_auto_1fr] items-center border-b border-stone-200 bg-white dark:border-stone-700">
                    {/* eslint-disable-next-line @next/next/no-img-element -- same plain img as the cards */}
                    <img src={photo(COMPARE_TILE_MACHINES[0])} alt="" className="w-full object-contain" />
                    <span className="text-[13px] font-semibold text-stone-600">vs</span>
                    {/* eslint-disable-next-line @next/next/no-img-element -- same plain img as the cards */}
                    <img src={photo(COMPARE_TILE_MACHINES[1])} alt="" className="w-full object-contain" />
                  </span>
                  <span className="flex flex-1 flex-col px-3 pb-3 pt-2">
                    <span className="text-base font-semibold text-stone-900 dark:text-stone-100">{h.compareTileTitle}</span>
                    <span className="mt-0.5 hidden text-sm leading-snug text-stone-600 dark:text-stone-400 sm:block">
                      {h.compareTileBody}
                    </span>
                  </span>
                </LocaleLink>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
          <div>
            <h2 className="text-2xl font-bold text-stone-900 dark:text-stone-100 sm:text-[28px]">{h.featuredTitle}</h2>
            <p className="mt-1 text-[15px] text-stone-600 dark:text-stone-400">{h.featuredSubtitle}</p>
          </div>
          <LocaleLink href="/lasers" locale={locale} className={moreLinkClassName}>
            {interpolate(h.catalogLink, { count: entries.length })}
          </LocaleLink>
        </div>
        <div className="grid gap-2.5 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {featured.map((entry) => (
            <MachineCard key={entry.primary.id} entry={entry} locale={locale} dict={dict} />
          ))}
        </div>
      </section>

      <section className="border-t border-stone-200 dark:border-stone-800">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-3">
          <div>
            <h2 className="mb-2 text-xl font-bold text-stone-900 dark:text-stone-100">{h.rankingsTitle}</h2>
            <ul>
              {rankings.map((category) => {
                const top = getBestOfRanking(category, locale)[0]?.entry;
                return (
                  <li key={category.slug}>
                    <LocaleLink
                      href={`/best/${category.slug}`}
                      locale={locale}
                      className="group block border-b border-stone-200 py-2.5 dark:border-stone-800"
                    >
                      <span className="block text-[15px] text-stone-900 group-hover:text-amber-800 dark:text-stone-100 dark:group-hover:text-amber-400">
                        {category.copy[locale].title.replace(/\s+\d{4}$/, "")}
                      </span>
                      {top && (
                        <span className="mt-0.5 block truncate text-sm text-stone-600 dark:text-stone-400">
                          {interpolate(h.rankTop, { name: top.displayName })}
                        </span>
                      )}
                    </LocaleLink>
                  </li>
                );
              })}
            </ul>
            <LocaleLink href="/best" locale={locale} className={`${moreLinkClassName} mt-4 inline-block`}>
              {interpolate(h.rankingsAll, { count: BEST_OF_CATEGORIES.length })}
            </LocaleLink>
          </div>

          <div>
            <h2 className="mb-2 text-xl font-bold text-stone-900 dark:text-stone-100">{h.duelsTitle}</h2>
            <ul>
              {duels.map((duel) => (
                <li key={duel.param}>
                  <LocaleLink href={`/compare/${duel.param}`} locale={locale} className={rowLinkClassName}>
                    <span className="min-w-0 truncate">
                      {duel.machines[0].name} vs {duel.machines[1].name}
                    </span>
                  </LocaleLink>
                </li>
              ))}
            </ul>
            <LocaleLink href="/compare" locale={locale} className={`${moreLinkClassName} mt-4 inline-block`}>
              {h.duelsAll}
            </LocaleLink>
          </div>

          <div>
            <h2 className="mb-2 text-xl font-bold text-stone-900 dark:text-stone-100">{h.brandDuelsTitle}</h2>
            <ul>
              {brandDuels.map((duel) => (
                <li key={duel.param}>
                  <LocaleLink href={`/compare/brands/${duel.param}`} locale={locale} className={rowLinkClassName}>
                    <span>
                      {duel.brands[0].name} vs {duel.brands[1].name}
                    </span>
                  </LocaleLink>
                </li>
              ))}
            </ul>
            <LocaleLink href="/compare/brands" locale={locale} className={`${moreLinkClassName} mt-4 inline-block`}>
              {h.brandDuelsAll}
            </LocaleLink>
          </div>
        </div>
      </section>

      <section className="border-t border-stone-200 dark:border-stone-800">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
            <div>
              <h2 className="text-2xl font-bold text-stone-900 dark:text-stone-100 sm:text-[28px]">{h.startHereTitle}</h2>
              <p className="mt-1 text-[15px] text-stone-600 dark:text-stone-400">{h.startHereBody}</p>
            </div>
            <LocaleLink href="/guides" locale={locale} className={moreLinkClassName}>
              {interpolate(h.guidesAll, { count: allGuides.length })}
            </LocaleLink>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {startGuides.map((guide) => (
              <LocaleLink
                key={guide.slug}
                href={`/guides/${guide.slug}`}
                locale={locale}
                className="group flex flex-col gap-1.5 border-t-2 border-stone-900 pt-3.5 dark:border-stone-200"
              >
                <span className="text-[13px] text-stone-600 dark:text-stone-400">
                  {[guideCategoryLabel(guide.category, dict), guide.readTime].filter(Boolean).join(", ")}
                </span>
                <span className="text-[17px] font-semibold leading-snug text-stone-900 group-hover:text-amber-800 dark:text-stone-100 dark:group-hover:text-amber-400">
                  {guide.title}
                </span>
                <span className="line-clamp-3 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                  {guide.description}
                </span>
              </LocaleLink>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-stone-100 dark:bg-stone-900">
        <div className="mx-auto grid max-w-6xl gap-3 px-4 py-10 sm:px-6 lg:grid-cols-12 lg:gap-10">
          <h2 className="text-[22px] font-bold text-stone-900 dark:text-stone-100 lg:col-span-4">{h.methodTitle}</h2>
          <div className="max-w-3xl space-y-2.5 text-stone-600 dark:text-stone-300 lg:col-span-8">
            <p>{h.methodBody}</p>
            <p>
              {h.methodExample}{" "}
              <LocaleLink
                href="/methodology"
                locale={locale}
                className="text-amber-800 underline underline-offset-4 hover:text-amber-900 dark:text-amber-400 dark:hover:text-amber-300"
              >
                {h.methodLink}
              </LocaleLink>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
