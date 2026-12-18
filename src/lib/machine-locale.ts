import fs from "fs";
import path from "path";
import type { Locale } from "@/i18n/config";
import { translateMaterialLine } from "@/lib/editorial-materials-fr";
import { polishFrenchEditorialText } from "@/lib/editorial-fr-polish";
import { sanitizePowerLabel } from "@/lib/power-display";
import { captureSourceCopy } from "@/lib/machine-source-copy";
import { translateSpecTextDe } from "@/lib/spec-text-de";
import type {
  Machine,
  MachineEditorialDepth,
  MachineFaq,
  MachineMaterials,
  ModuleSystem,
} from "@/types/machine";

/** Languages that have a machine overlay folder (content/translations/<locale>/machines). */
type OverlayLocale = Exclude<Locale, "en">;

function translationsRoot(locale: OverlayLocale): string {
  return path.join(process.cwd(), "content", "translations", locale, "machines");
}

/**
 * Translated overlay for a machine profile (English remains source of truth). French overlays
 * may be partial; German ones carry every field, plus example times and accessory notes.
 */
export interface MachineTranslation {
  tagline?: string;
  tldr?: string;
  mainObjective?: string;
  primaryUse?: string;
  beginnerNotes?: string;
  proTips?: string;
  bestFor?: string[];
  pros?: string[];
  cons?: string[];
  materials?: MachineMaterials;
  faq?: MachineFaq[];
  moduleSystem?: Pick<ModuleSystem, "headline" | "description"> & {
    options?: Array<{ label?: string }>;
  };
  specs?: {
    performance?: {
      engraveExample?: { description?: string; time?: string };
      cutExample?: { description?: string; time?: string };
    };
  };
  /** Same order and length as the English `accessories` list; {} where it has no note. */
  accessories?: Array<{ note?: string }>;
  priceRange?: { note?: string };
  images?: Array<{ alt?: string }>;
  editorialDepth?: MachineEditorialDepth;
  /** Same order and length as the English list; matched by index. */
  standoutFeatures?: Array<{ title?: string; body?: string }>;
}

const translationCache = new Map<string, MachineTranslation | null>();

const BROKEN_TRANSLATION = /MYMEMORY WARNING/i;
const ENGLISH_RESIDUE =
  /\b(with|for|and|the|large|frame|open|cutting|engraving|desktop|entry|level|workflow|maker|shop|without|power|series|bed|flagship|upgrade|seeker|seekers|heavy|panels|filled|simple|square|cut-out|updated|improved|original|small business|production|batch|seller|sellers|crafter|crafters|mixed media|sticker makers|sign shops)\b/i;
const FRENCH_MARKERS =
  /\b(avec|pour|et|les|des|découpe|gravure|atelier|puissance|série|haut de gamme|grand format)\b/i;

function isBrokenTranslation(value: string | undefined): boolean {
  return Boolean(value && BROKEN_TRANSLATION.test(value));
}

function looksEnglishResidue(value: string | undefined): boolean {
  if (!value) return false;
  return ENGLISH_RESIDUE.test(value) && !FRENCH_MARKERS.test(value);
}

function normalizeFiberToFibre(value: string): string {
  return value
    .replace(/\bFiber\b/g, "Fibre")
    .replace(/\bfiber\b/g, "fibre");
}

function normalizeCommonEnglishToFrench(value: string): string {
  const replacements: Array<[RegExp, string]> = [
    [/\bwith\b/gi, "avec"],
    [/\bwithout\b/gi, "sans"],
    [/\band\b/gi, "et"],
    [/\bfor\b/gi, "pour"],
    [/\bsmall business(es)?\b/gi, "petite entreprise"],
    [/\bshop(s)?\b/gi, "atelier"],
    [/\bworkflow\b/gi, "flux de travail"],
    [/\bdesktop\b/gi, "bureau"],
    [/\bentry[- ]level\b/gi, "niveau débutant"],
    [/\bupdated\b/gi, "mis à jour"],
    [/\bimproved\b/gi, "amélioré"],
    [/\boriginal\b/gi, "original"],
    [/\bflagship\b/gi, "haut de gamme"],
    [/\bproduction\b/gi, "production"],
    [/\bbatch\b/gi, "lot"],
    [/\bcutting\b/gi, "découpe"],
    [/\bengraving\b/gi, "gravure"],
    [/\bheavy\b/gi, "intensive"],
    // Not after "de", "plus"... where it is already the French word ("150 mm de large").
    [/(?<!\b(?:de|plus|très|assez|trop|moins|aussi) )\blarge\b/gi, "grand"],
    [/\bpanels\b/gi, "panneaux"],
    [/\bmaker(s)?\b/gi, "maker"],
    [/\bcrafter(s)?\b/gi, "créateur"],
    [/\bsticker makers?\b/gi, "créateurs de stickers"],
    [/\bmixed media\b/gi, "multi-matériaux"],
    [/\bsign shops?\b/gi, "ateliers d'enseignes"],
    [/\bsellers?\b/gi, "vendeurs"],
    [/\betsy\b/gi, "Etsy"],
    [/\bpower\b/gi, "puissance"],
    [/\bseries\b/gi, "série"],
    [/\bframe\b/gi, "châssis"],
    [/\bbed\b/gi, "plateau"],
    [/\bupgrade\b/gi, "mise à niveau"],
    [/\bseekers?\b/gi, "utilisateurs"],
    [/\bsimple\b/gi, "simple"],
    [/\bsquare\b/gi, "carrée"],
    [/\bfilled\b/gi, "remplie"],
  ];

  let out = value;
  for (const [pattern, replacement] of replacements) {
    out = out.replace(pattern, replacement);
  }
  return out.replace(/\s{2,}/g, " ").trim();
}

/** Prefer French when present and not a failed API placeholder. */
function pickTranslated(en: string, fr?: string): string {
  if (fr && !isBrokenTranslation(fr)) return fr;
  return en;
}

function localizeListItem(item: string, mode: "bestFor" | "bullet"): string {
  if (mode === "bestFor") {
    return localizeBestForTag(normalizeCommonEnglishToFrench(item));
  }
  return normalizeFiberToFibre(normalizeCommonEnglishToFrench(item));
}

function pickTranslatedList(
  en: string[],
  fr: string[] | undefined,
  mode: "bestFor" | "bullet" = "bullet",
): string[] {
  if (!fr?.length) {
    return en.map((item) => localizeListItem(item, mode));
  }
  return en.map((item, i) => {
    const candidate = fr[i];
    if (candidate && !isBrokenTranslation(candidate) && !looksEnglishResidue(candidate)) {
      return candidate;
    }
    return localizeListItem(candidate && !isBrokenTranslation(candidate) ? candidate : item, mode);
  });
}

function localizeBestForTag(tag: string): string {
  const lower = tag.trim().toLowerCase();
  const map: Record<string, string> = {
    "small business": "Petite entreprise",
    "side business": "Petite activité",
    "etsy sellers": "Vendeurs Etsy",
    "sticker makers": "Créateurs de stickers",
    crafters: "Créateurs",
    "mixed media": "Multi-matériaux",
    "sign shops": "Ateliers d'enseignes",
    "batch production": "Production en série",
    "heavy cutting": "Découpe intensive",
    "large panels": "Grands panneaux",
    "co2 alternative seekers": "Alternative au CO₂",
    "co₂ alternative seekers": "Alternative au CO₂",
    "filled engraving": "Gravure de remplissage",
    "small business workflow": "Flux atelier petite entreprise",
    "maker workshops": "Ateliers makers",
  };
  if (map[lower]) return map[lower];
  if (/cut/i.test(tag)) return "Découpe";
  if (/engrave|engraving/i.test(tag)) return "Gravure";
  if (/panel|large format|large/i.test(tag)) return "Grand format";
  if (/maker|shop|workflow/i.test(tag)) return "Atelier";
  if (/beginner|entry/i.test(tag)) return "Débutant";
  if (/co2|co₂|alternative/i.test(tag)) return "Alternative au CO₂";
  return tag;
}

function inferFrenchLaserLabel(machine: Machine): string {
  const power = machine.specs.power.toLowerCase();
  if (machine.moduleSystem?.style === "dual-laser") return "hybride";
  if (power.includes("co2") || power.includes("co₂") || machine.laserType === "co2") return "CO₂";
  if (power.includes("fiber") || power.includes("fibre") || machine.laserType === "fiber")
    return "fibre";
  if (power.includes("uv") || machine.laserType === "uv") return "UV";
  if (power.includes("infrared") || power.includes("ir")) return "IR";
  return "diode";
}

function inferFrenchUsage(machine: Machine): string {
  const bestFor = machine.bestFor.join(" ").toLowerCase();
  const power = machine.specs.power.toLowerCase();
  if (bestFor.includes("metal") || bestFor.includes("métal")) return "marquage métal";
  if (power.includes("co2") || power.includes("co₂")) return "découpe et gravure d'atelier";
  if (power.includes("70w") || power.includes("80w") || power.includes("60w"))
    return "découpe intensive";
  if (machine.moduleSystem?.style === "interchangeable" || machine.moduleSystem?.style === "dual-laser")
    return "usage polyvalent";
  return "gravure et découpe polyvalentes";
}

function inferFrenchFormat(machine: Machine): string {
  const area = machine.specs.workArea.toLowerCase();
  if (/(8\d{2}|9\d{2})\s*[x×]/.test(area)) return "grand format";
  if (/(6\d{2}|7\d{2})\s*[x×]/.test(area)) return "format atelier";
  if (/(4\d{2}|5\d{2})\s*[x×]/.test(area)) return "format bureau";
  return "format compact";
}

/** Model names already start with the brand ("xTool M1 Ultra"): never print it twice. */
function brandedName(machine: Machine): string {
  return machine.name.toLowerCase().startsWith(machine.brand.toLowerCase())
    ? machine.name
    : `${machine.brand} ${machine.name}`;
}

function buildFrenchObjective(machine: Machine): string {
  const laser = inferFrenchLaserLabel(machine);
  const usage = inferFrenchUsage(machine);
  const format = inferFrenchFormat(machine);
  return `${brandedName(machine)} : ${laser} pour ${usage} en ${format}`;
}

function normalizeArray(values: string[], normalizer: (value: string) => string): string[] {
  return values.map(normalizer);
}

function normalizeFaq(
  faq: MachineFaq[] | undefined,
  normalizer: (value: string) => string,
): MachineFaq[] | undefined {
  if (!faq?.length) return faq;
  return faq.map((item) => ({
    question: normalizer(item.question),
    answer: normalizer(item.answer),
  }));
}

function normalizeModuleSystem(
  moduleSystem: Machine["moduleSystem"],
  normalizer: (value: string) => string,
): Machine["moduleSystem"] {
  if (!moduleSystem) return moduleSystem;
  return {
    ...moduleSystem,
    headline: normalizer(moduleSystem.headline),
    description: normalizer(moduleSystem.description),
    options: moduleSystem.options.map((opt) => ({
      ...opt,
      label: normalizer(opt.label),
    })),
  };
}

const EXAMPLE_TIME_FR: Array<[RegExp, string]> = [
  [/^Not a cutter$/i, "Ne découpe pas"],
  [/^N\/A$/i, "—"],
  [/^Production sheet cut$/i, "Découpe de plaques en production"],
  [/^Blade only \(~?(\d+) min vinyl\)$/i, "Lame seule (~$1 min sur vinyle)"],
  [/\(several passes\)/i, "(plusieurs passes)"],
];

/** Example job durations are plain strings in the JSON: translate the few that are words. */
function frenchExampleTime(time: string): string {
  if (!time) return time;
  return EXAMPLE_TIME_FR.reduce((value, [pattern, fr]) => value.replace(pattern, fr), time);
}

function normalizeSpecs(
  specs: Machine["specs"],
  textNormalizer: (value: string) => string,
): Machine["specs"] {
  const normalizedSpecs: Machine["specs"] = {
    ...specs,
    power: sanitizePowerLabel(specs.power, "fr"),
  };

  if (specs.performance) {
    normalizedSpecs.performance = {
      ...specs.performance,
      engraveExample: {
        ...specs.performance.engraveExample,
        description: textNormalizer(specs.performance.engraveExample.description),
        time: frenchExampleTime(specs.performance.engraveExample.time),
      },
      cutExample: {
        ...specs.performance.cutExample,
        description: textNormalizer(specs.performance.cutExample.description),
        time: frenchExampleTime(specs.performance.cutExample.time),
      },
    };
  }

  return normalizedSpecs;
}

function normalizeMachineText(
  machine: Machine,
  normalizer: (value: string) => string,
  normalizeName = false,
): Machine {
  const normalized: Machine = {
    ...machine,
    ...(normalizeName ? { name: normalizer(machine.name) } : {}),
    tagline: normalizer(machine.tagline),
    tldr: normalizer(machine.tldr),
    mainObjective: normalizer(machine.mainObjective),
    primaryUse: normalizer(machine.primaryUse),
    beginnerNotes: normalizer(machine.beginnerNotes),
    proTips: normalizer(machine.proTips),
    bestFor: normalizeArray(machine.bestFor, normalizer),
    pros: normalizeArray(machine.pros, normalizer),
    cons: normalizeArray(machine.cons, normalizer),
    materials: {
      engrave: normalizeArray(machine.materials.engrave, normalizer),
      cut: normalizeArray(machine.materials.cut, normalizer),
      cannot: normalizeArray(machine.materials.cannot, normalizer),
    },
    faq: normalizeFaq(machine.faq, normalizer),
    moduleSystem: normalizeModuleSystem(machine.moduleSystem, normalizer),
    specs: normalizeSpecs(machine.specs, normalizer),
    images: machine.images?.map((img) => ({
      ...img,
      alt: normalizer(img.alt),
    })),
  };

  if (normalized.powerRating) {
    normalized.powerRating = sanitizePowerLabel(normalized.powerRating, "fr");
  }

  return normalized;
}

function sanitizeFrenchResiduals(machine: Machine): Machine {
  let localized = { ...machine };
  // Last-pass cleanup for French cards/detail pages: prevent residual English strings.
  if (looksEnglishResidue(localized.tagline)) {
    localized.tagline = `Graveuse laser ${brandedName(machine)}`;
  }
  if (looksEnglishResidue(localized.mainObjective)) {
    localized.mainObjective = buildFrenchObjective(machine);
  }
  if (looksEnglishResidue(localized.tldr)) {
    localized.tldr =
      "Machine orientée gravure et découpe, adaptée aux ateliers selon la puissance et le format de travail.";
  }
  localized.bestFor = localized.bestFor.map((tag) =>
    looksEnglishResidue(tag) ? localizeBestForTag(tag) : tag,
  );

  localized = normalizeMachineText(localized, normalizeFiberToFibre, true);
  localized = normalizeMachineText(localized, normalizeCommonEnglishToFrench);
  return localized;
}

function localizeMaterialItem(item: string, frItem?: string): string {
  const picked = frItem && !isBrokenTranslation(frItem) && !looksEnglishResidue(frItem)
    ? frItem
    : item;
  return translateMaterialLine(polishFrenchEditorialText(normalizeCommonEnglishToFrench(picked)));
}

function pickMaterials(en: MachineMaterials, fr?: MachineMaterials): MachineMaterials {
  return {
    engrave: en.engrave.map((item, i) => localizeMaterialItem(item, fr?.engrave?.[i])),
    cut: en.cut.map((item, i) => localizeMaterialItem(item, fr?.cut?.[i])),
    cannot: en.cannot.map((item, i) => localizeMaterialItem(item, fr?.cannot?.[i])),
  };
}

function pickFaq(en: MachineFaq[], fr?: MachineFaq[]): MachineFaq[] {
  if (!fr?.length) return en;
  return en.map((item, i) => ({
    question: pickTranslated(item.question, fr[i]?.question),
    answer: pickTranslated(item.answer, fr[i]?.answer),
  }));
}

export function loadMachineTranslation(
  slug: string,
  locale: OverlayLocale = "fr",
): MachineTranslation | null {
  const key = `${locale}:${slug}`;
  if (translationCache.has(key)) {
    return translationCache.get(key) ?? null;
  }

  const filePath = path.join(translationsRoot(locale), `${slug}.json`);
  if (!fs.existsSync(filePath)) {
    translationCache.set(key, null);
    return null;
  }

  try {
    const raw = fs.readFileSync(filePath, "utf-8").replace(/^\uFEFF/, "");
    const data = JSON.parse(raw) as MachineTranslation;
    translationCache.set(key, data);
    return data;
  } catch {
    translationCache.set(key, null);
    return null;
  }
}

export function hasMachineTranslation(slug: string, locale: OverlayLocale = "fr"): boolean {
  const tr = loadMachineTranslation(slug, locale);
  if (!tr) return false;
  const sample = tr.tagline ?? tr.tldr ?? tr.mainObjective;
  return Boolean(sample && !isBrokenTranslation(sample));
}

function mergeImages(
  base: Machine["images"],
  tr?: MachineTranslation["images"],
): Machine["images"] {
  if (!base?.length || !tr?.length) return base;
  return base.map((img, i) => ({
    ...img,
    alt: pickTranslated(img.alt, tr[i]?.alt),
  }));
}

/** Translated text, or the English when the overlay lacks it (German: field by field). */
function pickGerman(en: string, de?: string): string {
  return de?.trim() && !isBrokenTranslation(de) ? de : en;
}

function pickGermanList(en: string[], de?: string[]): string[] {
  return en.map((item, i) => pickGerman(item, de?.[i]));
}

/**
 * German overlay (content/translations/de/machines). Every field falls back to the English one
 * when the overlay lacks it; none of the French heuristics apply. The English wording stays on
 * the profile (`sourceCopy`) for the keyword heuristics.
 */
function localizeMachineGerman(machine: Machine): Machine {
  const tr = loadMachineTranslation(machine.slug, "de");
  const sourceCopy = captureSourceCopy(machine);
  const perf = machine.specs.performance;
  const trPerf = tr?.specs?.performance;

  const localized: Machine = {
    ...machine,
    tagline: pickGerman(machine.tagline, tr?.tagline),
    tldr: pickGerman(machine.tldr, tr?.tldr),
    mainObjective: pickGerman(machine.mainObjective, tr?.mainObjective),
    primaryUse: pickGerman(machine.primaryUse, tr?.primaryUse),
    beginnerNotes: pickGerman(machine.beginnerNotes, tr?.beginnerNotes),
    proTips: pickGerman(machine.proTips, tr?.proTips),
    bestFor: pickGermanList(machine.bestFor, tr?.bestFor),
    pros: pickGermanList(machine.pros, tr?.pros),
    cons: pickGermanList(machine.cons, tr?.cons),
    materials: {
      engrave: pickGermanList(machine.materials.engrave, tr?.materials?.engrave),
      cut: pickGermanList(machine.materials.cut, tr?.materials?.cut),
      cannot: pickGermanList(machine.materials.cannot, tr?.materials?.cannot),
    },
    ...(machine.faq
      ? {
          faq: machine.faq.map((item, i) => ({
            question: pickGerman(item.question, tr?.faq?.[i]?.question),
            answer: pickGerman(item.answer, tr?.faq?.[i]?.answer),
          })),
        }
      : {}),
    ...(machine.images
      ? {
          images: machine.images.map((img, i) => ({
            ...img,
            alt: pickGerman(img.alt, tr?.images?.[i]?.alt),
          })),
        }
      : {}),
    ...(machine.standoutFeatures?.length
      ? {
          standoutFeatures: machine.standoutFeatures.map((feature, i) => ({
            ...feature,
            title: pickGerman(feature.title, tr?.standoutFeatures?.[i]?.title),
            body: pickGerman(feature.body, tr?.standoutFeatures?.[i]?.body),
          })),
        }
      : {}),
    ...(machine.editorialDepth
      ? {
          editorialDepth: {
            advantages: pickGerman(
              machine.editorialDepth.advantages,
              tr?.editorialDepth?.advantages,
            ),
            limitations: pickGerman(
              machine.editorialDepth.limitations,
              tr?.editorialDepth?.limitations,
            ),
          },
        }
      : {}),
    ...(machine.accessories
      ? {
          accessories: machine.accessories.map((item, i) =>
            item.note ? { ...item, note: pickGerman(item.note, tr?.accessories?.[i]?.note) } : item,
          ),
        }
      : {}),
    priceRange: {
      ...machine.priceRange,
      ...(machine.priceRange.note
        ? { note: pickGerman(machine.priceRange.note, tr?.priceRange?.note) }
        : {}),
    },
    specs: {
      ...machine.specs,
      power: sanitizePowerLabel(machine.specs.power, "de"),
      workArea: translateSpecTextDe(machine.specs.workArea),
      ...(machine.specs.dimensions !== undefined
        ? { dimensions: translateSpecTextDe(machine.specs.dimensions) }
        : {}),
      ...(machine.specs.weight !== undefined
        ? { weight: translateSpecTextDe(machine.specs.weight) }
        : {}),
      ...(machine.specs.connectivity
        ? { connectivity: machine.specs.connectivity.map(translateSpecTextDe) }
        : {}),
      performance: {
        ...perf,
        precision: translateSpecTextDe(perf.precision),
        technical: {
          spotSize: translateSpecTextDe(perf.technical.spotSize),
          maxSpeed: translateSpecTextDe(perf.technical.maxSpeed),
          avgEngraveSpeed: translateSpecTextDe(perf.technical.avgEngraveSpeed),
          avgCutSpeed: translateSpecTextDe(perf.technical.avgCutSpeed),
        },
        engraveExample: {
          ...perf.engraveExample,
          description: pickGerman(perf.engraveExample.description, trPerf?.engraveExample?.description),
          time: pickGerman(perf.engraveExample.time, trPerf?.engraveExample?.time),
        },
        cutExample: {
          ...perf.cutExample,
          description: pickGerman(perf.cutExample.description, trPerf?.cutExample?.description),
          time: pickGerman(perf.cutExample.time, trPerf?.cutExample?.time),
        },
      },
    },
    sourceCopy,
  };

  if (machine.powerRating) {
    localized.powerRating = sanitizePowerLabel(machine.powerRating, "de");
  }

  if (machine.moduleSystem) {
    localized.moduleSystem = {
      ...machine.moduleSystem,
      headline: pickGerman(machine.moduleSystem.headline, tr?.moduleSystem?.headline),
      description: pickGerman(machine.moduleSystem.description, tr?.moduleSystem?.description),
      options: machine.moduleSystem.options.map((opt, i) => ({
        ...opt,
        label: pickGerman(opt.label, tr?.moduleSystem?.options?.[i]?.label),
      })),
    };
  }

  return localized;
}

/** Apply the overlay of the page's language (English is the source and comes back unchanged). */
export function localizeMachine(machine: Machine, locale: Locale): Machine {
  if (locale === "de") return localizeMachineGerman(machine);
  if (locale !== "fr") return machine;

  const tr = loadMachineTranslation(machine.slug);
  if (!tr) {
    const fallback = {
      ...machine,
      bestFor: pickTranslatedList(machine.bestFor, undefined, "bestFor"),
      pros: pickTranslatedList(machine.pros, undefined, "bullet"),
      cons: pickTranslatedList(machine.cons, undefined, "bullet"),
    };
    return sanitizeFrenchResiduals(fallback);
  }

  const localized: Machine = {
    ...machine,
    tagline: pickTranslated(machine.tagline, tr.tagline),
    tldr: pickTranslated(machine.tldr, tr.tldr),
    mainObjective: pickTranslated(machine.mainObjective, tr.mainObjective),
    primaryUse: pickTranslated(machine.primaryUse, tr.primaryUse),
    beginnerNotes: pickTranslated(machine.beginnerNotes, tr.beginnerNotes),
    proTips: pickTranslated(machine.proTips, tr.proTips),
    bestFor: pickTranslatedList(machine.bestFor, tr.bestFor, "bestFor"),
    pros: pickTranslatedList(machine.pros, tr.pros, "bullet"),
    cons: pickTranslatedList(machine.cons, tr.cons, "bullet"),
    materials: pickMaterials(machine.materials, tr.materials),
    faq: machine.faq ? pickFaq(machine.faq, tr.faq) : machine.faq,
    images: mergeImages(machine.images, tr.images),
    ...(machine.standoutFeatures?.length
      ? {
          standoutFeatures: machine.standoutFeatures.map((feature, index) => ({
            ...feature,
            title: pickTranslated(feature.title, tr.standoutFeatures?.[index]?.title),
            body: pickTranslated(feature.body, tr.standoutFeatures?.[index]?.body),
          })),
        }
      : {}),
    ...(machine.editorialDepth || tr.editorialDepth
      ? {
          editorialDepth: {
            advantages: pickTranslated(
              machine.editorialDepth?.advantages ?? "",
              tr.editorialDepth?.advantages,
            ),
            limitations: pickTranslated(
              machine.editorialDepth?.limitations ?? "",
              tr.editorialDepth?.limitations,
            ),
          },
        }
      : {}),
    priceRange: {
      ...machine.priceRange,
      ...(machine.priceRange.note || tr.priceRange?.note
        ? {
            note: pickTranslated(
              machine.priceRange.note ?? "",
              tr.priceRange?.note,
            ),
          }
        : {}),
    },
    specs: {
      ...machine.specs,
      performance: {
        ...machine.specs.performance,
        engraveExample: {
          ...machine.specs.performance.engraveExample,
          description: pickTranslated(
            machine.specs.performance.engraveExample.description,
            tr.specs?.performance?.engraveExample?.description,
          ),
        },
        cutExample: {
          ...machine.specs.performance.cutExample,
          description: pickTranslated(
            machine.specs.performance.cutExample.description,
            tr.specs?.performance?.cutExample?.description,
          ),
        },
      },
    },
  };

  if (tr.moduleSystem && machine.moduleSystem) {
    localized.moduleSystem = {
      ...machine.moduleSystem,
      headline: pickTranslated(machine.moduleSystem.headline, tr.moduleSystem.headline),
      description: pickTranslated(machine.moduleSystem.description, tr.moduleSystem.description),
      options: machine.moduleSystem.options.map((opt, i) => ({
        ...opt,
        label: pickTranslated(opt.label, tr.moduleSystem?.options?.[i]?.label),
      })),
    };
  }

  return sanitizeFrenchResiduals(localized);
}

export function localizeMachines(machines: Machine[], locale: Locale): Machine[] {
  return machines.map((m) => localizeMachine(m, locale));
}
