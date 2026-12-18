import type { Locale } from "@/i18n/config";
import { pick } from "@/i18n/localized";
import { noEmDash } from "@/lib/copy-style";
import { getMachineStandoutFeatures } from "@/lib/machine-standout-features";
import { machineIsEnclosed } from "@/lib/machine-accessories";
import type { Machine, MachineEditorialDepth } from "@/types/machine";

type EditorialSlice = Pick<Machine, "pros" | "cons" | "beginnerNotes">;

function sentenceJoin(parts: string[], locale: Locale): string {
  const clean = parts.map((p) => p.trim().replace(/\s+/g, " ")).filter(Boolean);
  if (clean.length === 0) return "";
  return clean.join(pick(locale, { en: " ", fr: " ", de: " " }));
}

function expandBullet(bullet: string, locale: Locale): string {
  const b = bullet.trim();
  if (b.length >= 120) return b.endsWith(".") ? b : `${b}.`;
  return pick(locale, {
    en: `In practice: ${b.charAt(0).toLowerCase()}${b.slice(1)}${b.endsWith(".") ? "" : "."}`,
    fr: `En pratique : ${b.charAt(0).toLowerCase()}${b.slice(1)}${b.endsWith(".") ? "" : "."}`,
    // German nouns keep their capital letter: the bullet is quoted as written.
    de: `In der Praxis: ${b}${b.endsWith(".") ? "" : "."}`,
  });
}

function buildAdvantages(
  machine: Machine,
  editorial: EditorialSlice,
  locale: Locale,
): string {
  const standouts = getMachineStandoutFeatures(machine, locale);
  const parts: string[] = [];

  if (machine.tldr?.trim()) {
    parts.push(
      pick(locale, {
        en: `${machine.tldr.trim()} Here is what that means day to day.`,
        fr: `${machine.tldr.trim()} Voici ce que cela change concrètement au quotidien.`,
        de: `${machine.tldr.trim()} Hier sehen Sie, was das im Alltag bedeutet.`,
      }),
    );
  }

  for (const feature of standouts.slice(0, 2)) {
    parts.push(feature.body);
  }

  const pros = editorial.pros?.slice(0, 3) ?? [];
  for (const pro of pros) {
    if (parts.some((p) => p.includes(pro.slice(0, 40)))) continue;
    parts.push(expandBullet(pro, locale));
  }

  // The resolved note: placeholders ("Read the TL;DR…") are already blanked there.
  if (parts.length < 2 && editorial.beginnerNotes?.trim()) {
    const note = editorial.beginnerNotes.trim();
    parts.push(note.length > 280 ? `${note.slice(0, 277)}…` : note);
  }

  return sentenceJoin(parts.slice(0, 4), locale);
}

function buildLimitations(
  machine: Machine,
  editorial: EditorialSlice,
  locale: Locale,
): string {
  const parts: string[] = [];
  const enclosed = machineIsEnclosed(machine);

  if (!enclosed && machine.laserType === "diode") {
    parts.push(
      pick(locale, {
        en: "Without a factory enclosure, safety and ventilation are on you: proper glasses, exhaust, and clear rules around the machine.",
        fr: "Sans enceinte d’usine, la sécurité et la ventilation reposent sur vous : lunettes adaptées, extraction, et règles claires autour de la machine.",
        de: "Ohne Gehäuse ab Werk liegen Sicherheit und Belüftung bei Ihnen: eine passende Laserschutzbrille, Abluft und klare Regeln rund um die Maschine.",
      }),
    );
  }

  if (machine.laserType === "co2") {
    parts.push(
      pick(locale, {
        en: "CO₂ needs a real exhaust strategy (often outdoors) and tube maintenance : not a plug-and-forget appliance like a small diode.",
        fr: "Un CO₂ demande une vraie stratégie d’évacuation (souvent vers l’extérieur) et l’entretien du tube : ce n’est pas un appareil « brancher et oublier » comme une petite diode.",
        de: "Ein CO₂-Laser braucht ein echtes Abluftkonzept (oft nach draußen) und Wartung der Laserröhre: kein Gerät zum Einstecken und Vergessen wie ein kleiner Diodenlaser.",
      }),
    );
  }

  const cons = editorial.cons?.slice(0, 4) ?? [];
  for (const con of cons) {
    if (parts.some((p) => p.includes(con.slice(0, 35)))) continue;
    parts.push(expandBullet(con, locale));
  }

  if (parts.length === 0 && editorial.cons?.[0]) {
    parts.push(expandBullet(editorial.cons[0], locale));
  }

  return sentenceJoin(parts.slice(0, 4), locale);
}

export function getMachineEditorialDepth(
  machine: Machine,
  locale: Locale,
  editorial: EditorialSlice,
): MachineEditorialDepth | null {
  if (machine.editorialDepth?.advantages?.trim() && machine.editorialDepth?.limitations?.trim()) {
    return {
      advantages: noEmDash(machine.editorialDepth.advantages),
      limitations: noEmDash(machine.editorialDepth.limitations),
    };
  }

  const advantages = buildAdvantages(machine, editorial, locale);
  const limitations = buildLimitations(machine, editorial, locale);

  if (!advantages.trim() && !limitations.trim()) return null;

  return {
    advantages: noEmDash(advantages.trim()),
    limitations: noEmDash(limitations.trim()),
  };
}
