import type { Locale } from "@/i18n/config";
import { pick } from "@/i18n/localized";
import { getCatalogDisplayName, parsePowerWatts } from "@/lib/catalog-display";
import { dedupeBulletList, filterBulletsAgainstDepth } from "@/lib/editorial-dedupe";
import { formatPowerTierChipLabel } from "@/lib/tier-chip";
import { noEmDash } from "@/lib/copy-style";
import { detectionView } from "@/lib/machine-source-copy";
import type { Machine, MachineEditorialDepth } from "@/types/machine";

export type PowerTierRole =
  | "engrave-only"
  | "engrave-first"
  | "mixed"
  | "cut-strong"
  | "cut-flagship"
  | "fiber-entry"
  | "fiber-mid"
  | "fiber-pro";

export interface TierEditorialCopy {
  bestFor: string[];
  pros: string[];
  cons: string[];
  beginnerNotes: string;
  proTips: string;
  mainObjective: string;
  primaryUse: string;
}

function stripTrailingPower(name: string): string {
  return name.replace(/\s+\d+(?:\.\d+)?\s*W\b/i, "").trim();
}

export function getPowerTierRole(machine: Machine): PowerTierRole {
  const w = parsePowerWatts(machine);
  if (machine.laserType === "fiber") {
    if (w == null || w <= 30) return "fiber-entry";
    if (w <= 50) return "fiber-mid";
    return "fiber-pro";
  }
  if (w == null) return "mixed";
  if (w <= 8) return "engrave-only";
  if (w <= 12) return "engrave-first";
  if (w <= 20) return "mixed";
  if (w <= 35) return "cut-strong";
  return "cut-flagship";
}

function enclosureSignals(profile: Machine): string {
  const machine = detectionView(profile);
  return [machine.name, machine.specs?.power ?? "", machine.tagline, machine.tldr, machine.primaryUse]
    .join(" ")
    .toLowerCase();
}

function isEnclosed(machine: Machine): boolean {
  if (machine.laserType === "co2") return true;
  const t = enclosureSignals(machine);
  if (/\bopen[- ]?frame\b|\bwithout enclosure\b|\bk40\b/.test(t)) return false;
  return /\benclosed\b|\benceinte\b|\bclass[- ]?1\b|\binterlock\b|\(\s*enclosed\s*\)/i.test(t);
}

/** Keep hand-written pro tips when they mention the brand or concrete workflow advice. */
export function preserveProTips(machine: Machine, fallback: string): string {
  const tips = machine.proTips?.trim();
  if (!tips) return fallback;
  // Judged on the English wording (translated pages), the page keeps its own words.
  const source = detectionView(machine).proTips?.trim() || tips;
  if (source.length >= 90) return tips;
  if (new RegExp(machine.brand.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i").test(source)) {
    return tips;
  }
  if (/material test|LightBurn|Facebook|Reddit|firmware|rotary|extension kit|Creative Space/i.test(source)) {
    return tips;
  }
  return fallback;
}

function hasInterchangeableModule(machine: Machine): boolean {
  return machine.moduleSystem?.style === "interchangeable";
}

function cutThicknessHint(machine: Machine): string {
  const cuts = detectionView(machine).materials?.cut ?? [];
  const joined = cuts.join(" ");
  const mm = joined.match(/(\d+)\s*mm/gi);
  if (mm?.length) {
    const nums = mm.map((m) => Number(m.replace(/\D/g, "")));
    return String(Math.max(...nums));
  }
  return roleDefaultCutDepth(getPowerTierRole(machine));
}

function roleDefaultCutDepth(role: PowerTierRole): string {
  if (role === "engrave-only" || role === "engrave-first") return "4";
  if (role === "mixed") return "6";
  return "8";
}

function formatWattList(watts: number[], locale: Locale): string {
  if (watts.length === 0) return "";
  const suffix = pick(locale, { en: "W", fr: "W", de: "W" });
  const parts = watts.map((w) => `${w}${suffix}`);
  if (parts.length === 1) return parts[0];
  if (parts.length === 2) {
    return pick(locale, {
      en: `${parts[0]} or ${parts[1]}`,
      fr: `${parts[0]} ou ${parts[1]}`,
      de: `${parts[0]} oder ${parts[1]}`,
    });
  }
  return parts.slice(0, -1).join(", ") + pick(locale, { en: " or ", fr: " ou ", de: " oder " }) + parts.at(-1);
}

function higherWattHint(machine: Machine, tiers: Machine[], locale: Locale): string {
  const w = parsePowerWatts(machine);
  if (w == null) return "";
  const higher = tiers
    .map((t) => parsePowerWatts(t))
    .filter((x): x is number => x != null && x > w);
  return formatWattList([...new Set(higher)], locale);
}

const COPY = {
  en: {
    bestFor: {
      "engrave-only": ["Fine engraving", "Photo & logo work", "Gifts & coasters", "First machine"],
      "engrave-first": ["Engraving-focused shops", "Leather & wood gifts", "Learning the line", "Detail-heavy work"],
      mixed: ["Mixed engrave & cut", "Hobby side business", "Signs & boxes", "Small-batch gifts"],
      "cut-strong": ["Faster cutting", "Thicker basswood", "Panel work", "Upgrade from 10W"],
      "cut-flagship": ["Maximum cuts in line", "Speed-focused hobby", "Thick soft woods", "Cut-heavy weeks"],
      "fiber-entry": ["Jewelry tags", "Small metal parts", "Learning fiber", "Bench marking"],
      "fiber-mid": ["Daily metal marking", "Tools & knives", "Shop labels", "Batch runs"],
      "fiber-pro": ["Deep metal engraving", "High throughput", "Production quotes", "Large mark jobs"],
    },
    enclosed: "Integrated cabinet helps contain the beam and everyday smoke versus open-frame diodes",
    openFrame: "Open-frame : plan laser glasses, exhaust, and workspace rules from day one",
    swappable: "Swappable head on the same chassis : upgrade power without replacing the whole machine",
    upgrade: (hint: string) =>
      hint ? `Higher modules in this line (${hint}) add cut speed and depth` : "",
    skipHigher: (hint: string) =>
      hint ? `Overkill if you only need engraving : compare ${hint} only for heavy cutting` : "",
    fiberNoCut: "Fiber marks metal : does not cut wood or acrylic",
    co2Vent: "CO₂ cutting needs outdoor exhaust or serious filtration : plan before unboxing",
    co2Acrylic: "Strong on acrylic and wood versus diodes on the same budget tier",
    thinCutOnly: (mm: string) => `Targets thin cuts (about ${mm} mm basswood class) : not thick production plywood`,
    thickCut: (mm: string) => `Strongest cut headroom in the line : about ${mm} mm basswood-class stock in benchmarks`,
    mixedCut: (mm: string) => `Everyday engrave and light cut mix : typical ${mm} mm basswood in several passes`,
    tldrLead: "Summary for this exact SKU:",
  },
  fr: {
    bestFor: {
      "engrave-only": ["Gravure fine", "Photo & logo", "Cadeaux & ardoise", "Première machine"],
      "engrave-first": ["Atelier gravure", "Cuir & bois cadeau", "Apprendre la gamme", "Détail prioritaire"],
      mixed: ["Gravure + découpe", "Petite activité", "Enseignes & boîtes", "Petites séries"],
      "cut-strong": ["Découpe plus rapide", "Bois plus épais", "Panneaux", "Montée depuis 10W"],
      "cut-flagship": ["Découpe max. de la gamme", "Atelier vitesse", "Bois épais", "Semaines découpe"],
      "fiber-entry": ["Bijoux & plaques", "Petites pièces métal", "Apprendre la fibre", "Marquage bureau"],
      "fiber-mid": ["Marquage métal quotidien", "Outils & couteaux", "Étiquettes atelier", "Lots"],
      "fiber-pro": ["Gravure métal profonde", "Débit élevé", "Devis prod.", "Grandes surfaces"],
    },
    enclosed: "Cabine intégrée : meilleur confinement du faisceau et des fumées qu’un châssis ouvert",
    openFrame: "Châssis ouvert : prévoyez lunettes, extraction et règles d’atelier dès le premier jour",
    swappable: "Tête interchangeable sur le même châssis : monter en puissance sans racheter la machine",
    upgrade: (hint: string) =>
      hint ? `Modules plus puissants dans la gamme (${hint}) : découpe plus rapide et plus profonde` : "",
    skipHigher: (hint: string) =>
      hint ? `Surdimensionné si vous ne gravez que : comparez ${hint} seulement pour la découpe intensive` : "",
    fiberNoCut: "Fibre = marquage métal : ne découpe pas bois ni acrylique",
    co2Vent: "CO₂ : évacuation extérieure ou filtration sérieuse : à prévoir avant déballage",
    co2Acrylic: "Très bon sur acrylique et bois vs diodes au même budget",
    thinCutOnly: (mm: string) =>
      `Vise les découpes fines (environ ${mm} mm de tilleul) : pas la production épaisse`,
    thickCut: (mm: string) => `Meilleure marge de découpe de la gamme : ~${mm} mm tilleul en benchmark`,
    mixedCut: (mm: string) => `Mix gravure + découpe légère : ~${mm} mm tilleul en plusieurs passes`,
    tldrLead: "Résumé pour ce SKU précis :",
  },
  de: {
    bestFor: {
      "engrave-only": ["Feine Gravuren", "Fotos & Logos", "Geschenke & Untersetzer", "Erste Maschine"],
      "engrave-first": [
        "Werkstätten mit Gravur-Schwerpunkt",
        "Geschenke aus Leder & Holz",
        "Einstieg in die Modellreihe",
        "Detailreiche Arbeiten",
      ],
      mixed: ["Gravieren & Schneiden gemischt", "Hobby-Nebengewerbe", "Schilder & Boxen", "Geschenke in Kleinserie"],
      "cut-strong": ["Schnelleres Schneiden", "Dickeres Lindenholz", "Plattenarbeiten", "Umstieg von 10 W"],
      "cut-flagship": [
        "Maximale Schneidleistung der Reihe",
        "Hobby mit Fokus auf Tempo",
        "Dicke Weichhölzer",
        "Wochen mit viel Schneidarbeit",
      ],
      "fiber-entry": ["Schmuckanhänger", "Kleine Metallteile", "Einstieg in Faserlaser", "Markieren am Arbeitsplatz"],
      "fiber-mid": ["Tägliche Metallmarkierung", "Werkzeuge & Messer", "Werkstatt-Etiketten", "Serienfertigung"],
      "fiber-pro": ["Tiefe Metallgravur", "Hoher Durchsatz", "Angebote für die Produktion", "Großflächige Markierungen"],
    },
    enclosed: "Integriertes Gehäuse hält Laserstrahl und alltäglichen Rauch besser zurück als offene Diodenlaser",
    openFrame: "Offener Rahmen: Planen Sie Laserschutzbrille, Abluft und Regeln für den Arbeitsplatz vom ersten Tag an ein",
    swappable: "Wechselbarer Laserkopf auf demselben Rahmen: mehr Leistung, ohne die ganze Maschine zu ersetzen",
    upgrade: (hint: string) =>
      hint ? `Stärkere Module dieser Reihe (${hint}) schneiden schneller und tiefer` : "",
    skipHigher: (hint: string) =>
      hint ? `Überdimensioniert, wenn Sie nur gravieren: Vergleichen Sie ${hint} nur für intensives Schneiden` : "",
    fiberNoCut: "Faserlaser markiert Metall: schneidet weder Holz noch Acryl",
    co2Vent: "CO₂-Schneiden braucht Abluft nach draußen oder eine ernsthafte Filterung: vor dem Auspacken planen",
    co2Acrylic: "Stark bei Acryl und Holz im Vergleich zu Diodenlasern derselben Preisklasse",
    thinCutOnly: (mm: string) =>
      `Für dünne Schnitte gedacht (etwa ${mm} mm Lindenholz): kein dickes Sperrholz für die Produktion`,
    thickCut: (mm: string) => `Größte Schneidreserve der Reihe: etwa ${mm} mm Lindenholz in den Benchmarks`,
    mixedCut: (mm: string) =>
      `Alltagsmix aus Gravur und leichtem Schneiden: typisch ${mm} mm Lindenholz in mehreren Durchgängen`,
    tldrLead: "Kurz gesagt zu genau dieser Variante:",
  },
} as const;

function labels(locale: Locale) {
  return COPY[locale];
}

const EN_TIPS_RESIDUE =
  /\b(Use air assist|lower scan speed|Multiple passes|Treat engraving|Run material test|Check the flagship|Everyday engraving|High-quality hobby)\b/i;

function looksEnglishTips(value: string | undefined): boolean {
  return Boolean(value?.trim() && EN_TIPS_RESIDUE.test(value));
}

function buildLocalizedMainObjective(machine: Machine, role: PowerTierRole, locale: Locale): string {
  if (locale !== "fr") return machine.mainObjective;
  const byRole: Record<PowerTierRole, string> = {
    "engrave-only": "Gravure fine et cadeaux — découpe légère seulement",
    "engrave-first": "Priorité gravure avec découpe occasionnelle sur petites épaisseurs",
    mixed: "Gravure quotidienne et découpe légère fiable sur bois, cuir et acrylique foncé",
    "cut-strong": "Découpe plus rapide sur bois moyen, gravure toujours utilisable",
    "cut-flagship": "Découpe intensive dans la gamme — gravure correcte en second plan",
    "fiber-entry": "Marquage métal bureau et petites pièces pour apprendre la fibre",
    "fiber-mid": "Marquage métal quotidien, outils et étiquettes atelier",
    "fiber-pro": "Gravure métal profonde et débit pour devis production",
  };
  const generated = byRole[role];
  if (looksEnglishTips(machine.mainObjective) || /\b(everyday|high-quality|reliable light)\b/i.test(machine.mainObjective)) {
    return generated;
  }
  return machine.mainObjective?.trim() ? machine.mainObjective : generated;
}

function buildLocalizedProTips(machine: Machine, role: PowerTierRole, locale: Locale, fallback: string): string {
  if (locale !== "fr") return preserveProTips(machine, fallback);
  const byRole: Partial<Record<PowerTierRole, string>> = {
    "engrave-only":
      "Commencez par des grilles de test en gravure. L’assistance air aide sur les petites découpes. Si la découpe dépasse ~30 % de votre temps, comparez le SKU supérieur via les pastilles.",
    "engrave-first":
      "Optimisez la gravure avant la découpe : vitesse de balayage plus basse pour les photos. L’assistance air reste utile sur le cuir et le bois fin.",
    mixed:
      "Utilisez l’assistance air pour la découpe, ralentissez pour la photo. Plusieurs passes modérées valent mieux qu’une passe agressive. Comparez le benchmark découpe du SKU supérieur pour vos devis.",
    "cut-strong":
      "Priorisez les profils découpe sur chutes épaisses. Pour la gravure photo, acceptez des vitesses plus lentes qu’avec un module 10W dédié.",
    "cut-flagship":
      "Chiffrez vos devis avec les benchmarks découpe de cette fiche. Testez l’évacuation avant les longues sessions sur bois épais.",
  };
  const tips = machine.proTips?.trim();
  if (tips && !looksEnglishTips(tips) && tips.length >= 40) return tips;
  return byRole[role] ?? fallback;
}

/**
 * Machine-specific tier copy for multi-power lines. Uses each profile's own
 * tagline, materials, benchmarks, enclosure, and module system : not generic watt templates.
 */
export function buildMachineTierEditorial(
  machine: Machine,
  tiers: Machine[],
  locale: Locale = "en",
): TierEditorialCopy | null {
  if (tiers.length < 1) return null;

  const role = getPowerTierRole(machine);
  const L = labels(locale);
  const shortName = stripTrailingPower(machine.name);
  const watts = parsePowerWatts(machine);
  const wattLabel = watts != null ? `${watts}W` : machine.specs.power;
  const enclosed = isEnclosed(machine);
  const swappable = hasInterchangeableModule(machine);
  const higher = higherWattHint(machine, tiers, locale);
  const cutMm = cutThicknessHint(machine);

  const pros: string[] = [];
  const cons: string[] = [];

  if (machine.laserType === "fiber") {
    pros.push(L.fiberNoCut);
    cons.push(
      pick(locale, {
        en: `${wattLabel} fiber: slower on deep marks than higher-watt siblings if you run large stainless jobs`,
        fr: `Fibre ${wattLabel} : plus lent en profondeur que les modules supérieurs de la même gamme si vous marquez de gros inox`,
        de: `${wattLabel}-Faserlaser: bei tiefen Markierungen langsamer als die stärkeren Varianten, wenn Sie große Edelstahl-Aufträge fahren`,
      }),
    );
    if (higher) {
      cons.push(
        pick(locale, {
          en: `Upgrade path to ${higher} if metal throughput becomes the bottleneck`,
          fr: `Montée possible vers ${higher} si le débit métal devient critique`,
          de: `Umstieg auf ${higher} möglich, wenn der Metalldurchsatz zum Engpass wird`,
        }),
      );
    }
  } else if (machine.laserType === "uv") {
    pros.push(
      pick(locale, {
        en: `${wattLabel} UV: cold marking on glass and heat-sensitive plastics`,
        fr: `${wattLabel} UV : marquage froid sur verre et plastiques sensibles à la chaleur`,
        de: `${wattLabel} UV: kalte Markierung auf Glas und hitzeempfindlichen Kunststoffen`,
      }),
    );
    cons.push(
      pick(locale, {
        en: "No wood/metal cutting : install another head on the chassis for those materials",
        fr: "Pas de découpe bois/métal : installez un autre module sur le châssis pour ces matériaux",
        de: "Kein Schneiden von Holz oder Metall: Montieren Sie für diese Materialien einen anderen Kopf auf dem Rahmen",
      }),
    );
  } else if (machine.laserType === "hybrid" && /ir|1064|infrared/i.test(detectionView(machine).specs.power)) {
    pros.push(
      pick(locale, {
        en: `${wattLabel} IR: metal marking on the same chassis as other modules`,
        fr: `${wattLabel} IR : marquage métal sur le même châssis que les autres modules`,
        de: `${wattLabel} IR: Metallmarkierung auf demselben Rahmen wie die anderen Module`,
      }),
    );
    cons.push(
      pick(locale, {
        en: "Requires the full chassis : this module alone does not replace a dedicated machine",
        fr: "Nécessite le châssis complet : ce module seul ne remplace pas une machine dédiée",
        de: "Benötigt den kompletten Rahmen: Dieses Modul allein ersetzt keine eigenständige Maschine",
      }),
    );
  } else if (machine.laserType === "co2") {
    pros.push(L.co2Acrylic);
    if (enclosed) pros.push(L.enclosed);
    cons.push(L.co2Vent);
    if (higher) cons.push(L.skipHigher(higher));
  } else {
    // Diode — lead with SKU-specific lines; enclosure note comes later
    if (role === "engrave-only" || role === "engrave-first") {
      pros.push(
        pick(locale, {
          en: `${wattLabel} on ${shortName}: engraving-first : photo fills and leather at moderate speeds`,
          fr: `${wattLabel} sur ${shortName} : priorité gravure : remplissages photo et cuir`,
          de: `${wattLabel} am ${shortName}, ausgelegt auf Gravur: Fotoflächen und Leder bei moderaten Geschwindigkeiten`,
        }),
      );
      cons.push(L.thinCutOnly(cutMm));
      if (higher) cons.push(L.upgrade(higher));
      cons.push(
        pick(locale, {
          en: `Not the SKU for a shop cutting ${cutMm} mm+ stock all day`,
          fr: `Pas le SKU pour une boutique qui découpe du ${cutMm} mm+ toute la journée`,
          de: `Nicht die richtige Variante für eine Werkstatt, die den ganzen Tag Material ab ${cutMm} mm schneidet`,
        }),
      );
    } else if (role === "cut-flagship" || role === "cut-strong") {
      pros.push(L.thickCut(cutMm));
      pros.push(
        pick(locale, {
          en: `${wattLabel}: the most cut-focused head in the ${shortName} line`,
          fr: `${wattLabel} : tête la plus orientée découpe de ${shortName}`,
          de: `${wattLabel}: der am stärksten aufs Schneiden ausgelegte Kopf der Reihe ${shortName}`,
        }),
      );
      cons.push(
        pick(locale, {
          en: `Ultra-fine photo engraving may need slower settings than a 10W engraving-first module`,
          fr: `Gravure photo très fine : ralentir vs un module 10W dédié gravure`,
          de: `Sehr feine Fotogravuren brauchen eventuell langsamere Einstellungen als ein auf Gravur ausgelegtes 10-W-Modul`,
        }),
      );
      if (machine.laserType === "diode") {
        cons.push(
          pick(locale, {
            en: "Still a diode : clear acrylic production wants CO₂",
            fr: "Toujours une diode : acrylique transparent et prod. acrylique = CO₂",
            de: "Immer noch ein Diodenlaser: Für transparentes Acryl in der Produktion braucht es CO₂",
          }),
        );
      }
    } else {
      pros.push(L.mixedCut(cutMm));
      if (higher) cons.push(L.upgrade(higher));
      cons.push(
        pick(locale, {
          en: `Verify the ${wattLabel} SKU : same chassis, different modules`,
          fr: `Vérifiez le SKU ${wattLabel} : même châssis, modules différents`,
          de: `Prüfen Sie die ${wattLabel}-Variante: gleicher Rahmen, unterschiedliche Module`,
        }),
      );
    }

    if (!enclosed) {
      cons.push(
        pick(locale, {
          en: "Open frame: kids, pets, and smoke are not contained",
          fr: "Châssis ouvert : enfants, animaux et fumées non confinées",
          de: "Offener Rahmen: kein Schutz für Kinder und Haustiere, Rauch wird nicht zurückgehalten",
        }),
      );
    }

    if (swappable) pros.push(L.swappable);
    if (enclosed) {
      pros.push(L.enclosed);
    } else if (!enclosed && machine.laserType === "diode") {
      pros.push(L.openFrame);
    }
  }

  // Trim duplicates and cap length
  let uniqPros = [...new Set(pros.filter(Boolean))].slice(0, 6);
  uniqPros = uniqPros.filter((p) => !hasBoilerplatePros([p]));

  if (uniqPros.length < 3 && machine.laserType === "diode") {
    const area = machine.specs?.workArea?.trim();
    if (area) {
      uniqPros.push(
        pick(locale, {
          en: `Work area ${area} : confirm your typical job sizes fit the bed`,
          fr: `Surface utile ${area} : validez vos formats de pièces avant achat`,
          de: `Arbeitsfläche ${area}: Prüfen Sie, ob Ihre üblichen Werkstückgrößen auf den Arbeitstisch passen`,
        }),
      );
    }
  }
  if (uniqPros.length < 3) {
    uniqPros.push(
      pick(locale, {
        en: `Software listed on the profile : test your workflow (LightBurn or maker app) on scrap first`,
        fr: `Logiciels listés sur la fiche : testez votre flux (LightBurn ou app constructeur) sur chutes`,
        de: `Im Profil aufgeführte Software: Testen Sie Ihren Workflow (LightBurn oder Hersteller-App) zuerst an Reststücken`,
      }),
    );
  }
  const uniqCons = [...new Set(cons.filter(Boolean))].slice(0, 6);

  const bestFor = [...L.bestFor[role]];

  const compareWord = swappable
    ? pick(locale, {
        en: "other modules via the chips",
        fr: "les autres modules via les pastilles",
        de: "die anderen Module über die Schaltflächen",
      })
    : pick(locale, {
        en: "other power options via the chips",
        fr: "les autres puissances via les pastilles",
        de: "die anderen Leistungsvarianten über die Schaltflächen",
      });

  const beginnerNotes = pick(locale, {
    en: `This profile is the ${wattLabel} SKU on ${shortName}. Read the TL;DR and benchmarks above, then compare ${compareWord} before buying.`,
    fr: `Ce profil décrit le SKU ${wattLabel} de ${shortName}. Lisez le résumé (TL;DR) et les benchmarks ci-dessus, puis comparez ${compareWord} avant d’acheter.`,
    de: `Dieses Profil beschreibt die ${wattLabel}-Variante des ${shortName}. Lesen Sie „Kurz gesagt“ und die Benchmarks oben, und vergleichen Sie dann ${compareWord}, bevor Sie kaufen.`,
  });

  const proTipsFallback = pick(locale, {
    en: "Use the benchmarks on this profile for quotes. Test on scrap before production.",
    fr: "Utilisez les benchmarks de cette fiche pour chiffrer vos devis. Testez sur chutes avant production.",
    de: "Kalkulieren Sie Ihre Angebote mit den Benchmarks dieses Profils. Testen Sie vor der Produktion an Reststücken.",
  });

  const proTips = buildLocalizedProTips(machine, role, locale, proTipsFallback);

  const genericPrimary =
    /^Engraving-focused diode profile|^Flagship high-power diode for cut-heavy|^Versatile hobby and side-business diode —|\d+W module ·/i;
  // French always gets the generated line; English and German keep the profile's own unless generic.
  const primaryUse =
    locale === "fr" || genericPrimary.test(detectionView(machine).primaryUse)
      ? pick(locale, {
          en: `${wattLabel} module · ${shortName}`,
          fr: `Module ${wattLabel} · ${shortName}`,
          de: `${wattLabel}-Modul · ${shortName}`,
        })
      : machine.primaryUse;

  return {
    bestFor,
    pros: dedupeBulletList(uniqPros, 3),
    cons: dedupeBulletList(uniqCons, 2),
    beginnerNotes,
    proTips,
    mainObjective: buildLocalizedMainObjective(machine, role, locale),
    primaryUse,
  };
}

/** Narrative “ideal for / skip if” block for every machine profile */
export function buildEditorialDepth(
  machine: Machine,
  tiers: Machine[],
  locale: Locale = "en",
): MachineEditorialDepth {
  const role = getPowerTierRole(machine);
  const shortName = stripTrailingPower(machine.name);
  const watts = parsePowerWatts(machine);
  const wattLabel = watts != null ? `${watts}W` : machine.specs.power;
  const enclosed = isEnclosed(machine);
  const swappable = hasInterchangeableModule(machine);
  const higher = higherWattHint(machine, tiers, locale);
  const cutMm = cutThicknessHint(machine);

  if (machine.laserType === "fiber") {
    return {
      advantages: noEmDash(
        pick(locale, {
          en: `${shortName} ${wattLabel} fits shops that mark stainless, aluminum, and tools daily without a CO₂ bay. A solid bench option for jewelry, tags, and small batches.`,
          fr: `${shortName} ${wattLabel} convient aux ateliers qui marquent inox, aluminium et outils au quotidien sans atelier CO₂. Bon compromis bureau pour bijoux, plaques et petites séries.`,
          de: `Der ${shortName} ${wattLabel} passt zu Werkstätten, die täglich Edelstahl, Aluminium und Werkzeuge markieren, ohne eigenen CO₂-Bereich. Eine solide Lösung für den Arbeitsplatz bei Schmuck, Anhängern und Kleinserien.`,
        }),
      ),
      limitations: noEmDash(
        pick(locale, {
          en: `Skip if wood, leather, or cast acrylic pay your bills. Deep metal cutting and large industrial panels often need more fiber headroom${higher ? ` (${higher})` : ""} or a different machine class.`,
          fr: `Passez votre chemin si le bois, le cuir ou l’acrylique coulé sont votre chiffre d’affaires. La découpe métal profonde et les gros formats industriels demandent souvent une fibre plus puissante${higher ? ` (${higher})` : ""} ou une autre machine.`,
          de: `Nichts für Sie, wenn Holz, Leder oder gegossenes Acryl Ihr Geschäft tragen. Tiefes Metallschneiden und große Industrieplatten brauchen oft mehr Faserleistung${higher ? ` (${higher})` : ""} oder eine andere Maschinenklasse.`,
        }),
      ),
    };
  }

  if (machine.laserType === "uv") {
    return {
      advantages: noEmDash(
        pick(locale, {
          en: `${shortName} ${wattLabel} targets glass, films, and heat-sensitive plastics : profitable when you already sell those jobs, not for casual UV experiments.`,
          fr: `${shortName} ${wattLabel} cible verre, films et plastiques sensibles à la chaleur : niche rentable quand vous avez déjà des commandes, pas pour “essayer l’UV”.`,
          de: `Der ${shortName} ${wattLabel} zielt auf Glas, Folien und hitzeempfindliche Kunststoffe: rentabel, wenn Sie solche Aufträge bereits verkaufen, nicht für gelegentliche UV-Experimente.`,
        }),
      ),
      limitations: noEmDash(
        pick(locale, {
          en: `Poor first-laser purchase. No wood or metal cutting. Confirm the module material list before buying the chassis.`,
          fr: `Inutile comme première machine. Pas de découpe bois/métal. Vérifiez la liste matériaux du module avant d’investir dans le châssis.`,
          de: `Schlechte Wahl als erster Laser. Kein Schneiden von Holz oder Metall. Prüfen Sie die Materialliste des Moduls, bevor Sie den Rahmen kaufen.`,
        }),
      ),
    };
  }

  if (machine.laserType === "co2") {
    return {
      advantages: noEmDash(
        pick(locale, {
          en: `${shortName} is built for acrylic signage, thick wood, and shop production once exhaust is sorted. ${wattLabel} adds headroom on panels and multi-pass jobs.`,
          fr: `${shortName} est fait pour signalétique acrylique, bois épais et production atelier quand l’évacuation est installée. ${wattLabel} donne de la marge sur les panneaux et les passes multiples.`,
          de: `Der ${shortName} ist für Acrylschilder, dickes Holz und die Produktion in der Werkstatt gebaut, sobald die Abluft geklärt ist. Mit ${wattLabel} haben Sie Reserven bei Platten und Aufträgen mit mehreren Durchgängen.`,
        }),
      ),
      limitations: noEmDash(
        pick(locale, {
          en: `Avoid without ducting, for occasional gifts only, or if budget ignores tube replacement, power, and floor space. Bare metal without an IR accessory stays out of scope.`,
          fr: `À éviter en appartement sans gaine, pour des cadeaux occasionnels, ou si le budget n’inclut pas tube + électricité + place au sol. Le métal nu sans accessoire IR reste hors scope.`,
          de: `Meiden Sie ihn ohne Abluftschlauch, nur für gelegentliche Geschenke oder wenn das Budget Röhrenwechsel, Strom und Stellfläche nicht einrechnet. Blankes Metall bleibt ohne IR-Zubehör außen vor.`,
        }),
      ),
    };
  }

  if (swappable) {
    const moduleLabel = formatPowerTierChipLabel(machine, locale, tiers);
    const lineName = getCatalogDisplayName(machine, tiers.length);
    if (role === "engrave-only" || role === "engrave-first") {
      return {
        advantages: noEmDash(
          pick(locale, {
            en: `The ${moduleLabel} module on ${lineName} is right when you mostly engrave wood, leather, and slate and should not pay for cut watts you will not use weekly. Same chassis, upgrade path later.`,
            fr: `Le module ${moduleLabel} sur ${lineName} est le bon choix si vous gravez surtout bois, cuir et ardoise et n’achetez pas des watts de découpe inutiles. Même châssis, montée possible plus tard.`,
            de: `Das Modul ${moduleLabel} am ${lineName} ist die richtige Wahl, wenn Sie vor allem Holz, Leder und Schiefer gravieren und nicht für Schneidleistung zahlen sollten, die Sie nicht jede Woche nutzen. Gleicher Rahmen, später aufrüstbar.`,
          }),
        ),
        limitations: noEmDash(
          pick(locale, {
            en: `Skip this module if you cut ${cutMm} mm+ stock daily${higher ? ` : open the ${higher} profile` : ""}. Cast acrylic and bare metal without spray stay frustrating on diode.`,
            fr: `Ne prenez pas ce module si vous découpez du ${cutMm} mm+ tous les jours${higher ? ` : ouvrez le profil ${higher}` : ""}. Acrylique coulé et métal sans spray restent frustrants sur diode.`,
            de: `Lassen Sie dieses Modul aus, wenn Sie täglich Material ab ${cutMm} mm schneiden${higher ? `: Öffnen Sie das Profil ${higher}` : ""}. Gegossenes Acryl und blankes Metall ohne Spray bleiben mit einem Diodenlaser frustrierend.`,
          }),
        ),
      };
    }
    if (role === "cut-flagship" || role === "cut-strong") {
      return {
        advantages: noEmDash(
          pick(locale, {
            en: `The ${moduleLabel} module is the most cut-focused head on ${lineName} : thicker basswood and faster fills than entry modules on the same chassis.`,
            fr: `Le module ${moduleLabel} est la tête la plus orientée découpe de ${lineName} : bois plus épais et remplissages plus rapides que les modules d’entrée sur le même châssis.`,
            de: `Das Modul ${moduleLabel} ist der am stärksten aufs Schneiden ausgelegte Kopf am ${lineName}: dickeres Lindenholz und schnellere Flächengravuren als die Einstiegsmodule auf demselben Rahmen.`,
          }),
        ),
        limitations: noEmDash(
          pick(locale, {
            en: `Overkill if you only do fine engraving. Still a diode : clear cast acrylic means CO₂. Plan glasses and exhaust if the chassis is open-frame.`,
            fr: `Surdimensionné si vous ne faites que gravure fine. Toujours une diode : acrylique transparent = CO₂. Prévoyez lunettes et extraction si le châssis est open-frame.`,
            de: `Überdimensioniert, wenn Sie nur fein gravieren. Immer noch ein Diodenlaser: Transparentes gegossenes Acryl heißt CO₂. Planen Sie Laserschutzbrille und Abluft ein, wenn der Rahmen offen ist.`,
          }),
        ),
      };
    }
    return {
      advantages: noEmDash(
        pick(locale, {
          en: `The ${moduleLabel} module balances engraving and light cutting on ${lineName} : the most versatile SKU before stepping up to a stronger head.`,
          fr: `Le module ${moduleLabel} équilibre gravure et découpe légère sur ${lineName} : le SKU le plus polyvalent avant de monter en tête plus puissante.`,
          de: `Das Modul ${moduleLabel} verbindet am ${lineName} Gravur und leichtes Schneiden: die vielseitigste Variante, bevor Sie zu einem stärkeren Kopf wechseln.`,
        }),
      ),
      limitations: noEmDash(
        pick(locale, {
          en: `If thick cutting dominates your week${higher ? `, compare ${higher}` : ""}. Verify which module is in the box : same chassis, different heads.`,
          fr: `Si la découpe épaisse domine votre semaine${higher ? `, comparez ${higher}` : ""}. Vérifiez le module dans la boîte : même châssis, têtes différentes.`,
          de: `Wenn das Schneiden dicker Materialien Ihre Woche bestimmt${higher ? `, vergleichen Sie ${higher}` : ""}. Prüfen Sie, welches Modul im Karton liegt: gleicher Rahmen, unterschiedliche Köpfe.`,
        }),
      ),
    };
  }

  if (role === "engrave-only" || role === "engrave-first") {
    return {
      advantages: noEmDash(
        pick(locale, {
          en: `${shortName} ${wattLabel} suits makers who sell marks, photos, and gifts more than daily panel cutting. ${enclosed ? "Enclosed format is easier to live with at home." : "Reasonable open-frame entry price."}`,
          fr: `${shortName} ${wattLabel} convient aux makers qui vendent surtout des marques, photos et cadeaux, pas des panneaux découpés chaque jour. ${enclosed ? "Format fermé plus rassurant à la maison." : "Prix d’entrée open-frame raisonnable."}`,
          de: `Der ${shortName} ${wattLabel} passt zu Makern, die eher Markierungen, Fotos und Geschenke verkaufen als täglich Platten zuzuschneiden. ${enclosed ? "Mit Gehäuse lässt er sich zu Hause leichter betreiben." : "Vernünftiger Einstiegspreis für einen offenen Rahmen."}`,
        }),
      ),
      limitations: noEmDash(
        pick(locale, {
          en: `Skip if you already quote ${cutMm} mm+ cutting in production${higher ? ` : see ${higher} in the line` : ""}. Not for cast acrylic or bare metal without spray.`,
          fr: `À éviter si vous quotez déjà de la découpe ${cutMm} mm+ en série${higher ? ` : regardez ${higher} dans la gamme` : ""}. Pas pour l’acrylique coulé ni le métal nu sans spray.`,
          de: `Nichts für Sie, wenn Sie bereits Schnitte ab ${cutMm} mm in Serie anbieten${higher ? `: Sehen Sie sich ${higher} in der Reihe an` : ""}. Nicht für gegossenes Acryl oder blankes Metall ohne Spray.`,
        }),
      ),
    };
  }

  if (role === "cut-flagship" || role === "cut-strong") {
    return {
      advantages: noEmDash(
        pick(locale, {
          en: `${shortName} ${wattLabel} targets mixed engraving and wood-cutting weeks : fewer passes on basswood and dark acrylic than weaker SKUs in the same line.`,
          fr: `${shortName} ${wattLabel} vise les semaines mixtes gravure + découpe bois : moins de passes sur tilleul et acrylique foncé que les SKUs faibles de la même gamme.`,
          de: `Der ${shortName} ${wattLabel} zielt auf Wochen, in denen Sie gravieren und Holz schneiden: weniger Durchgänge bei Lindenholz und dunklem Acryl als schwächere Varianten derselben Reihe.`,
        }),
      ),
      limitations: noEmDash(
        pick(locale, {
          en: `Wrong pick if you never engrave and only wanted the lowest price. Ultra-fine photo work can look better on an engraving-first SKU. ${!enclosed ? "Open-frame : safety and smoke are on you." : ""}`,
          fr: `Mauvais choix si vous ne gravez jamais et vouliez le prix le plus bas. Gravure photo ultra-fine : parfois mieux sur un module gravure-first. ${!enclosed ? "Châssis ouvert : sécurité et fumées à votre charge." : ""}`,
          de: `Falsche Wahl, wenn Sie nie gravieren und nur den niedrigsten Preis wollten. Sehr feine Fotoarbeiten können auf einer gravurorientierten Variante besser aussehen. ${!enclosed ? "Offener Rahmen: Sicherheit und Rauch liegen bei Ihnen." : ""}`,
        }),
      ),
    };
  }

  return {
    advantages: noEmDash(
      pick(locale, {
        en: `${shortName} ${wattLabel} is the versatile hobby / side-business SKU : clean engraving and light wood or leather cuts with comparable benchmarks on Maker Atlas.`,
        fr: `${shortName} ${wattLabel} est le SKU polyvalent hobby / petite activité : gravure propre et découpes légères sur bois et cuir, avec benchmarks comparables sur cette fiche.`,
        de: `Der ${shortName} ${wattLabel} ist die vielseitige Variante für Hobby und Nebengewerbe: saubere Gravuren und leichte Schnitte in Holz oder Leder, mit vergleichbaren Benchmarks auf Maker Atlas.`,
      }),
    ),
    limitations: noEmDash(
      pick(locale, {
        en: `${enclosed ? "" : "Open-frame : glasses and exhaust required. "}${higher ? `Upgrade path to ${higher} if cutting takes over. ` : ""}Not a CO₂ replacement for clear acrylic or heavy thick-stock production.`,
        fr: `${enclosed ? "" : "Châssis ouvert : lunettes et extraction obligatoires. "}${higher ? `Montée possible vers ${higher} si la découpe prend le dessus. ` : ""}Pas de remplacement CO₂ pour acrylique transparent ou grosses séries épaisses.`,
        de: `${enclosed ? "" : "Offener Rahmen: Laserschutzbrille und Abluft sind Pflicht. "}${higher ? `Umstieg auf ${higher} möglich, wenn das Schneiden überhandnimmt. ` : ""}Kein CO₂-Ersatz für transparentes Acryl oder Serienfertigung mit dickem Material.`,
      }),
    ),
  };
}

export function hasBoilerplatePros(pros: string[]): boolean {
  const patterns = [
    /^Open-frame layout\s*:/i,
    /^Fully enclosed cabinet\s*:/i,
    /^Swappable laser head on the same chassis/i,
    /^Work area \d/i,
    /^Software:/i,
    /^Reference engrave job/i,
    /^Reference cut job/i,
    /^Balanced engrave and cut\s*:/i,
    /^Mixed engrave and cut module\s*:/i,
  ];
  return pros.some((p) => patterns.some((re) => re.test(p)));
}

/** Single-SKU or standalone profile (no multi-tier line) */
export function buildSingleMachineEditorial(
  machine: Machine,
  locale: Locale = "en",
): TierEditorialCopy {
  const tiers = [machine];
  const derived = buildMachineTierEditorial(machine, tiers, locale);
  const role = getPowerTierRole(machine);
  const L = labels(locale);
  const shortName = stripTrailingPower(machine.name);
  const watts = parsePowerWatts(machine);
  const wattLabel = watts != null ? `${watts}W` : machine.specs.power;

  if (derived) {
    const pros = derived.pros.filter(
      // The German alternative drops the German "Arbeitsfläche …" line exactly like the English one.
      (p) => p !== machine.tagline && !/^Work area \d|^Arbeitsfläche \d/i.test(p) && !/^Software:/i.test(p),
    );
    while (pros.length < 4) {
      pros.push(
        pick(locale, {
          en: `${shortName} : full profile with material limits and benchmarks on Maker Atlas`,
          fr: `${shortName} : limites matériaux, benchmarks et conseils pratiques sur cette fiche`,
          de: `${shortName}: vollständiges Profil mit Materialgrenzen und Benchmarks auf Maker Atlas`,
        }),
      );
    }
    return {
      ...derived,
      pros: [...new Set(pros)].slice(0, 6),
      beginnerNotes: pick(locale, {
        en: `This profile covers ${machine.name}. Read the TL;DR and benchmarks before buying, then compare nearby models on the Compare page.`,
        fr: `Cette fiche décrit ${machine.name}. Lisez le résumé (TL;DR) et les benchmarks avant d’acheter, puis comparez des modèles proches via la page Comparer.`,
        de: `Dieses Profil beschreibt den ${machine.name}. Lesen Sie „Kurz gesagt“ und die Benchmarks vor dem Kauf, und vergleichen Sie dann ähnliche Modelle auf der Vergleichsseite.`,
      }),
      proTips: preserveProTips(
        machine,
        pick(locale, {
          en: "Run scrap tests first. Use this profile’s reference times for quotes, not marketing claims.",
          fr: "Faites des tests sur chutes. Utilisez les temps de référence de cette fiche pour vos devis, pas les promesses marketing.",
          de: "Testen Sie zuerst an Reststücken. Kalkulieren Sie Ihre Angebote mit den Referenzzeiten dieses Profils, nicht mit Werbeversprechen.",
        }),
      ),
      primaryUse:
        machine.primaryUse?.trim() && !/^Engraving-focused diode profile/i.test(detectionView(machine).primaryUse)
          ? machine.primaryUse
          : pick(locale, {
              en: `${wattLabel} profile · ${shortName}`,
              fr: `Profil ${wattLabel} · ${shortName}`,
              de: `${wattLabel}-Profil · ${shortName}`,
            }),
      bestFor: machine.bestFor?.length ? machine.bestFor : [...L.bestFor[role]],
    };
  }

  return {
    bestFor: machine.bestFor?.length ? machine.bestFor : [...L.bestFor.mixed],
    pros: machine.pros?.length ? machine.pros : [machine.tagline].filter(Boolean),
    cons: machine.cons?.length ? machine.cons : [],
    beginnerNotes: machine.beginnerNotes,
    proTips: machine.proTips,
    mainObjective: machine.mainObjective,
    primaryUse: machine.primaryUse,
  };
}

function isInterchangeableModuleLine(tiers: Machine[]): boolean {
  return tiers.some((t) => t.moduleSystem?.style === "interchangeable");
}

function augmentModuleEditorial(
  copy: TierEditorialCopy,
  machine: Machine,
  tiers: Machine[],
  locale: Locale,
): TierEditorialCopy {
  const moduleLabel = formatPowerTierChipLabel(machine, locale, tiers);
  const lineName = getCatalogDisplayName(machine, tiers.length);

  const beginnerNotes = pick(locale, {
    en: `This profile is the ${moduleLabel} module on ${lineName}. Same chassis for other heads : compare via the chips before buying a module.`,
    fr: `Cette fiche décrit le module ${moduleLabel} sur ${lineName}. Même châssis pour les autres têtes : comparez via les pastilles avant d’acheter un module.`,
    de: `Dieses Profil beschreibt das Modul ${moduleLabel} am ${lineName}. Gleicher Rahmen für die anderen Köpfe: Vergleichen Sie sie über die Schaltflächen, bevor Sie ein Modul kaufen.`,
  });

  // copy.primaryUse is the profile's own line here: judged on its English wording.
  const sourcePrimary = machine.sourceCopy ? detectionView(machine).primaryUse : copy.primaryUse;
  const primaryUse =
    sourcePrimary?.includes("module") || sourcePrimary?.includes("Module")
      ? copy.primaryUse
      : pick(locale, {
          en: `${moduleLabel} module · ${lineName}`,
          fr: `Module ${moduleLabel} · ${lineName}`,
          de: `Modul ${moduleLabel} · ${lineName}`,
        });

  return {
    ...copy,
    beginnerNotes: machine.beginnerNotes?.trim() ? copy.beginnerNotes : beginnerNotes,
    primaryUse,
    mainObjective: machine.mainObjective || copy.mainObjective,
  };
}

function machineEditorialSlice(machine: Machine): TierEditorialCopy {
  return {
    bestFor: machine.bestFor,
    pros: machine.pros,
    cons: machine.cons,
    beginnerNotes: machine.beginnerNotes,
    proTips: machine.proTips,
    mainObjective: machine.mainObjective,
    primaryUse: machine.primaryUse,
  };
}
function normalizeEditorial<T extends TierEditorialCopy>(slice: T): T {
  return {
    ...slice,
    pros: slice.pros.map(noEmDash),
    cons: slice.cons.map(noEmDash),
    beginnerNotes: noEmDash(slice.beginnerNotes),
    proTips: noEmDash(slice.proTips),
    mainObjective: noEmDash(slice.mainObjective),
    primaryUse: noEmDash(slice.primaryUse),
  };
}

/**
 * Placeholder copy that says nothing about the machine ("Read the TL;DR…", "compare via the
 * chips…"). Shown on 130 of 191 indexable profiles in Dec 2026: Google reads it as boilerplate.
 */
const FILLER_NOTES =
  /TL;DR|via the chips before buying|via les pastilles avant d|„Kurz gesagt“|über die Schaltflächen, bevor Sie/;
const FILLER_PROS =
  /^Software listed on the profile|^Logiciels listés sur la fiche|full profile with material limits|limites matériaux, benchmarks et conseils pratiques|^Im Profil aufgeführte Software|vollständiges Profil mit Materialgrenzen/;

function isFillerNotes(text: string | undefined): boolean {
  return !text?.trim() || FILLER_NOTES.test(text);
}

function finalizeEditorialLists(
  slice: TierEditorialCopy,
  machine: Machine,
): TierEditorialCopy {
  const depth = machine.editorialDepth;
  // The profile's own lines are judged on their English wording (translated pages).
  const source = detectionView(machine);
  const fillerOwnPros = new Set(
    machine.pros.filter((_, i) => FILLER_PROS.test(source.pros[i] ?? "")).map(noEmDash),
  );
  const pros = slice.pros.filter((p) => !FILLER_PROS.test(p) && !fillerOwnPros.has(p));
  const ownNotesAreFiller = isFillerNotes(source.beginnerNotes);
  const sliceNotesAreFiller =
    slice.beginnerNotes === noEmDash(machine.beginnerNotes ?? "")
      ? ownNotesAreFiller
      : isFillerNotes(slice.beginnerNotes);
  // A real note written in the profile beats a generated placeholder; no note at all beats both.
  const beginnerNotes = !sliceNotesAreFiller
    ? slice.beginnerNotes
    : !ownNotesAreFiller
      ? noEmDash(machine.beginnerNotes)
      : "";
  return {
    ...slice,
    beginnerNotes,
    pros: filterBulletsAgainstDepth(pros.length ? pros : slice.pros, depth, "pro"),
    cons: filterBulletsAgainstDepth(slice.cons, depth, "con"),
  };
}

/**
 * Multi-power SKU lines without swappable heads: derived watt-role copy when JSON allows.
 * Interchangeable module lines: always use each tier's JSON (specs, materials, benchmarks).
 */
export function resolveMachineEditorial(
  machine: Machine,
  tiers: Machine[],
  locale: Locale,
): Pick<
  Machine,
  "bestFor" | "pros" | "cons" | "beginnerNotes" | "proTips" | "mainObjective" | "primaryUse"
> {
  const useTierJson =
    machine.tierEditorialOverride ||
    (tiers.length > 1 && isInterchangeableModuleLine(tiers));

  if (useTierJson) {
    const base = finalizeEditorialLists(
      normalizeEditorial(machineEditorialSlice(machine)),
      machine,
    );
    if (isInterchangeableModuleLine(tiers)) {
      return finalizeEditorialLists(
        normalizeEditorial(augmentModuleEditorial(base, machine, tiers, locale)),
        machine,
      );
    }
    return base;
  }

  const derived = buildMachineTierEditorial(machine, tiers, locale);
  if (!derived) {
    return finalizeEditorialLists(normalizeEditorial(machineEditorialSlice(machine)), machine);
  }
  return finalizeEditorialLists(normalizeEditorial(derived), machine);
}
