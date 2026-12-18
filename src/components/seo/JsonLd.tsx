import type { Machine } from "@/types/machine";
import type { Locale } from "@/i18n/config";
import { INTL_LOCALE } from "@/i18n/localized";
import { localizedPath } from "@/i18n/navigation";
import { absoluteUrl, SITE_URL } from "@/lib/site-url";
import { getShopOffer } from "@/lib/shop-links";

interface JsonLdProps {
  data: Record<string, unknown>;
}

export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

function toIsoReleaseDate(iso: string): string {
  const parts = iso.split("-");
  if (parts.length === 1) return `${iso}-01-01`;
  if (parts.length === 2) return `${iso}-01`;
  return iso;
}

/** Google's pros and cons markup: an ItemList of the statements shown on the page. */
function notesList(items: string[]) {
  return {
    "@type": "ItemList",
    itemListElement: items.map((name, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
    })),
  };
}

/**
 * `verdict` must be the pros and cons the page actually displays (resolveMachineEditorial),
 * not the raw JSON: Google checks that the markup matches the visible text.
 */
export function machineJsonLd(
  machine: Machine,
  locale: Locale,
  verdict?: { pros: string[]; cons: string[] },
) {
  const url = absoluteUrl(localizedPath(locale, `/lasers/${machine.slug}`));
  const image = machine.image.startsWith("http")
    ? machine.image
    : absoluteUrl(machine.image);
  const pros = verdict?.pros.filter(Boolean) ?? [];
  const cons = verdict?.cons.filter(Boolean) ?? [];
  // Google wants at least two statements in total before it shows pros and cons.
  const notes =
    pros.length + cons.length >= 2
      ? {
          ...(pros.length ? { positiveNotes: notesList(pros) } : {}),
          ...(cons.length ? { negativeNotes: notesList(cons) } : {}),
        }
      : {};
  // Official-store price range (USD, as in the profile). Not for machines no longer sold new,
  // nor for announced machines: their range is our estimate, not an offer anyone can buy.
  const { min, max, currency } = machine.priceRange;
  // offerCount: the official stores the page links to (US, EU, FR), at least the one the price comes from.
  const shop = getShopOffer(machine.slug);
  const offerCount = Math.max(1, shop ? new Set(Object.values(shop).map((s) => s.href)).size : 0);
  const offers =
    !machine.discontinued && !machine.announced && min > 0
      ? {
          offers: {
            "@type": "AggregateOffer",
            priceCurrency: currency || "USD",
            lowPrice: min,
            highPrice: Math.max(min, max),
            offerCount,
          },
        }
      : {};

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${url}#product`,
    name: machine.name,
    sku: machine.slug,
    url,
    image,
    brand: { "@type": "Brand", name: machine.brand },
    description: machine.tldr,
    category: "Laser Engraver",
    ...(machine.releaseDate
      ? { releaseDate: toIsoReleaseDate(machine.releaseDate) }
      : {}),
    ...offers,
    // No editorial score for machines that have not shipped.
    ...(machine.announced ? {} : { review: {
      "@type": "Review",
      reviewRating: {
        "@type": "Rating",
        ratingValue: machine.rating.overall,
        bestRating: 10,
        worstRating: 0,
      },
      author: { "@type": "Organization", name: "Maker Atlas" },
      reviewBody: machine.primaryUse,
      ...notes,
    } }),
  };
}

export function breadcrumbJsonLd(
  items: { name: string; path: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function guideJsonLd(
  guide: {
    title: string;
    description: string;
    slug: string;
    lastUpdated: string;
  },
  locale: Locale,
) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.description,
    url: absoluteUrl(localizedPath(locale, `/guides/${guide.slug}`)),
    inLanguage: INTL_LOCALE[locale],
    dateModified: guide.lastUpdated,
    publisher: {
      "@type": "Organization",
      name: "Maker Atlas",
      url: SITE_URL,
    },
  };
}

export function websiteJsonLd(locale: Locale, description: string) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "Maker Atlas",
        url: SITE_URL,
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: "Maker Atlas",
        url: absoluteUrl(localizedPath(locale, "/")),
        description,
        inLanguage: INTL_LOCALE[locale],
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
    ],
  };
}

export function faqJsonLd(faq: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
