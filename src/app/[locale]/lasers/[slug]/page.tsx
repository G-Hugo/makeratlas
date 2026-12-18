import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { MachineDetailView } from "@/components/machines/MachineDetailView";
import {
  breadcrumbJsonLd,
  faqJsonLd,
  JsonLd,
  machineJsonLd,
} from "@/components/seo/JsonLd";
import { getCatalogRedirectSlug } from "@/lib/catalog";
import { getShopOffer, type ShopOffer } from "@/lib/shop-links";
import { isLocale, locales, type Locale } from "@/i18n/config";
import { NOT_FOUND_TITLE, pick } from "@/i18n/localized";
import { getDictionary } from "@/i18n/get-dictionary";
import { localizedPath } from "@/i18n/navigation";
import { laserTypeLabelLocalized } from "@/lib/i18n-helpers";
import { buildAlternates, buildMachineMetadata, type AppPath } from "@/lib/seo";
import { hasMachineTranslation } from "@/lib/machine-locale";
import { getAllMachines, getMachineBySlug, getSimilarMachines } from "@/lib/content";
import { getMachineAlternatives, getMachineCompareDuels } from "@/lib/machine-alternatives";
import { getPowerTiersForMachine } from "@/lib/catalog";
import { resolveMachineEditorial } from "@/lib/power-tier-editorial";

interface PageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateStaticParams() {
  return locales.flatMap((locale) =>
    getAllMachines().map((machine) => ({ locale, slug: machine.slug })),
  );
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale: localeParam, slug } = await params;
  if (!isLocale(localeParam)) return { title: "Not found" };
  const locale = localeParam as Locale;
  const machine = getMachineBySlug(slug, locale);
  if (!machine) return { title: pick(locale, NOT_FOUND_TITLE) };

  const redirectSlug = getCatalogRedirectSlug(machine, locale);

  if (machine.catalogHidden) {
    const canonicalSlug = redirectSlug ?? slug;
    const displayMachine =
      redirectSlug ? getMachineBySlug(redirectSlug, locale) ?? machine : machine;
    return {
      ...buildMachineMetadata(displayMachine, locale),
      robots: { index: false, follow: true, googleBot: { index: false, follow: true } },
      alternates: buildAlternates(locale, `/lasers/${canonicalSlug}` as AppPath),
    };
  }

  return buildMachineMetadata(machine, locale);
}

export default async function MachinePage({ params }: PageProps) {
  const { locale: localeParam, slug } = await params;
  if (!isLocale(localeParam)) notFound();
  const locale = localeParam as Locale;
  const dict = getDictionary(locale);
  const m = dict.machine;

  const machine = getMachineBySlug(slug, locale);
  if (!machine) notFound();

  const redirectSlug = getCatalogRedirectSlug(machine, locale);
  if (redirectSlug && redirectSlug !== slug) {
    redirect(localizedPath(locale, `/lasers/${redirectSlug}`));
  }

  const powerTiers = getPowerTiersForMachine(machine, locale);
  const tiers = powerTiers.length > 0 ? powerTiers : [machine];
  // Related lists only for the tier being rendered: switching tier navigates to its own page.
  const similarBySlug = { [machine.slug]: getSimilarMachines(machine, locale) };
  const hasTranslationBySlug = Object.fromEntries(
    // Each language checks its own overlay (English pages keep the historical French check).
    tiers.map((tier) => [tier.slug, hasMachineTranslation(tier.slug, locale === "de" ? "de" : "fr")]),
  );
  const alternativesBySlug = { [machine.slug]: getMachineAlternatives(machine, locale) };
  const compareDuelsBySlug = { [machine.slug]: getMachineCompareDuels(machine, locale) };
  const shopBySlug: Record<string, ShopOffer> = {};
  for (const tier of tiers) {
    const offer = getShopOffer(tier.slug);
    if (offer) shopBySlug[tier.slug] = offer;
  }
  const successorMachine = machine.discontinued?.successor
    ? getMachineBySlug(machine.discontinued.successor, locale)
    : undefined;
  const successor = successorMachine
    ? { slug: successorMachine.slug, name: successorMachine.name }
    : undefined;

  return (
    <>
      {/* An announced machine has neither a price nor a rating yet: Google rejects a Product with neither. */}
      {!machine.announced && (
        <JsonLd data={machineJsonLd(machine, locale, resolveMachineEditorial(machine, tiers, locale))} />
      )}
      <JsonLd
        data={breadcrumbJsonLd([
          { name: m.breadcrumbLasers, path: localizedPath(locale, "/lasers") },
          {
            name: laserTypeLabelLocalized(machine.laserType, dict),
            path: localizedPath(locale, `/lasers/type/${machine.laserType}`),
          },
          { name: machine.name, path: localizedPath(locale, `/lasers/${machine.slug}`) },
        ])}
      />
      {machine.faq && machine.faq.length > 0 && (
        <JsonLd data={faqJsonLd(machine.faq)} />
      )}
      <MachineDetailView
        locale={locale}
        dict={dict}
        initialSlug={slug}
        tiers={tiers}
        similarBySlug={similarBySlug}
        hasTranslationBySlug={hasTranslationBySlug}
        alternativesBySlug={alternativesBySlug}
        compareDuelsBySlug={compareDuelsBySlug}
        successor={successor}
        shopBySlug={shopBySlug}
      />
    </>
  );
}
