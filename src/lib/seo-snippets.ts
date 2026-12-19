import type { Locale } from "@/i18n/config";
import { pick } from "@/i18n/localized";
import { BEST_OF_YEAR } from "@/lib/best-of";
import { formatMachinePowerBubble } from "@/lib/power-display";
import { formatMoney } from "@/lib/pricing";
import type { Machine } from "@/types/machine";
import { formatScore } from "@/lib/utils";

/** Google shows roughly 155-160 characters of a meta description. */
const DESCRIPTION_MAX = 158;

function clip(text: string, max = DESCRIPTION_MAX): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(" ");
  return `${cut.slice(0, lastSpace > 80 ? lastSpace : cut.length).replace(/[,;:.\s]+$/, "")}…`;
}

function workArea(machine: Machine, locale: Locale): string {
  if (locale === "de") {
    // German keeps the measurement only, as on the cards; a value without one is left out.
    const area = machine.specs.workArea.split(" (")[0].trim();
    return /\d/.test(area) ? area : "";
  }
  // Drop the inch conversion "(3.9 × 3.9 in)" but keep the space before any text after it.
  return machine.specs.workArea.replace(/\s*\([^)]*\)/g, "").replace(/\s{2,}/g, " ").trim();
}

function startingPrice(machine: Machine, locale: Locale): string {
  return formatMoney(machine.priceRange.min, pick(locale, { en: "USD", fr: "EUR", de: "EUR" }), locale);
}

/** "xTool F2 vs xTool F1" reads as "xTool F2 vs F1", matching how people search. */
export function duelNames(a: Machine, b: Machine): [string, string] {
  if (a.brand === b.brand && b.name.startsWith(`${b.brand} `)) {
    return [a.name, b.name.slice(b.brand.length + 1)];
  }
  return [a.name, b.name];
}

/** "from $499", or a note when the machine is no longer sold new. */
function priceFact(machine: Machine, locale: Locale): string {
  if (machine.discontinued) {
    return pick(locale, {
      en: "no longer sold new",
      fr: "plus vendue neuve",
      de: "nicht mehr neu erhältlich",
    });
  }
  const price = startingPrice(machine, locale);
  return pick(locale, { en: `from ${price}`, fr: `dès ${price}`, de: `ab ${price}` });
}

function keyFacts(machine: Machine, locale: Locale): string {
  const power = formatMachinePowerBubble(machine, locale);
  const area = workArea(machine, locale);
  const hasArea = area && area !== "—";
  const areaFact = hasArea
    ? pick(locale, {
        en: `${area} work area`,
        fr: `zone de ${area}`,
        de: `${area} Arbeitsfläche`,
      })
    : null;
  return [power, areaFact, priceFact(machine, locale)].filter(Boolean).join(", ");
}

export function machineMetaTitle(machine: Machine, locale: Locale): string {
  return pick(locale, {
    en: `${machine.name} Review ${BEST_OF_YEAR}: Specs, Price, Verdict`,
    fr: `${machine.name} : avis ${BEST_OF_YEAR}, prix et caractéristiques`,
    de: `${machine.name} Bewertung ${BEST_OF_YEAR}: Daten, Preis, Fazit`,
  });
}

export function machineMetaDescription(machine: Machine, locale: Locale): string {
  return clip(`${keyFacts(machine, locale)}. ${machine.tldr}`);
}

export function duelMetaTitle(a: Machine, b: Machine, locale: Locale): string {
  const [na, nb] = duelNames(a, b);
  const full = pick(locale, {
    en: `${na} vs ${nb} (${BEST_OF_YEAR}): Which Should You Buy?`,
    fr: `${na} ou ${nb} (${BEST_OF_YEAR}) : laquelle choisir ?`,
    de: `${na} vs. ${nb} (${BEST_OF_YEAR}): Welcher lohnt sich?`,
  });
  // Long model names: keep the names and year, drop the question Google would cut off.
  if (full.length <= 60) return full;
  return pick(locale, {
    en: `${na} vs ${nb} (${BEST_OF_YEAR})`,
    fr: `${na} ou ${nb} (${BEST_OF_YEAR})`,
    de: `${na} vs. ${nb} (${BEST_OF_YEAR})`,
  });
}

/** Power and price only: both machines have to fit in one snippet. */
function duelFacts(machine: Machine, locale: Locale): string {
  const power = formatMachinePowerBubble(machine, locale);
  return `${power}, ${priceFact(machine, locale)}`;
}

function score(machine: Machine, locale: Locale): string {
  return formatScore(machine.rating.overall, locale);
}

export function duelMetaDescription(a: Machine, b: Machine, locale: Locale): string {
  const [na, nb] = duelNames(a, b);
  const [sa, sb] = [score(a, locale), score(b, locale)];
  const scored = !a.announced && !b.announced;
  const scores = scored
    ? pick(locale, {
        en: `We score them ${sa} and ${sb}/10. `,
        fr: `Nous les notons ${sa} et ${sb}/10. `,
        de: `Wir bewerten sie mit ${sa} und ${sb}/10. `,
      })
    : "";
  const [fa, fb] = [duelFacts(a, locale), duelFacts(b, locale)];
  return clip(
    pick(locale, {
      en: `${na} or ${nb}? ${scores}${na}: ${fa}. ${nb}: ${fb}. Speed, materials and verdict.`,
      fr: `${na} ou ${nb} ? ${scores}${na} : ${fa}. ${nb} : ${fb}. Vitesse, matériaux et verdict.`,
      de: `${na} oder ${nb}? ${scores}${na}: ${fa}. ${nb}: ${fb}. Geschwindigkeit, Materialien und Fazit.`,
    }),
  );
}
