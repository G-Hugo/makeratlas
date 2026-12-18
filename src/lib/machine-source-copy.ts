import type { Machine, MachineSourceCopy } from "@/types/machine";

/** English wording of a profile, kept on its translated copy (see `Machine.sourceCopy`). */
export function captureSourceCopy(machine: Machine): MachineSourceCopy {
  return {
    tagline: machine.tagline,
    tldr: machine.tldr,
    mainObjective: machine.mainObjective,
    primaryUse: machine.primaryUse,
    beginnerNotes: machine.beginnerNotes,
    proTips: machine.proTips,
    bestFor: machine.bestFor,
    pros: machine.pros,
    cons: machine.cons,
    materials: machine.materials,
    power: machine.specs.power,
    ...(machine.powerRating ? { powerRating: machine.powerRating } : {}),
    ...(machine.priceRange.note ? { priceNote: machine.priceRange.note } : {}),
    ...(machine.moduleSystem
      ? {
          moduleSystem: {
            headline: machine.moduleSystem.headline,
            description: machine.moduleSystem.description,
          },
        }
      : {}),
    ...(machine.accessories?.length
      ? { accessoryNotes: machine.accessories.map((a) => a.note ?? "") }
      : {}),
    engraveTime: machine.specs.performance.engraveExample.time,
    cutTime: machine.specs.performance.cutExample.time,
    specText: {
      workArea: machine.specs.workArea,
      ...(machine.specs.dimensions !== undefined ? { dimensions: machine.specs.dimensions } : {}),
      ...(machine.specs.weight !== undefined ? { weight: machine.specs.weight } : {}),
      precision: machine.specs.performance.precision,
      ...(machine.specs.connectivity ? { connectivity: machine.specs.connectivity } : {}),
      technical: machine.specs.performance.technical,
    },
  };
}

/**
 * The machine as the keyword heuristics must read it (enclosure, camera, work focus, business
 * use…). They are written for the English copy: on a translated profile that carries its English
 * wording they read it, so a German page decides exactly as the English one. Profiles without
 * `sourceCopy` (English and French pages) come back unchanged.
 */
export function detectionView(machine: Machine): Machine {
  const src = machine.sourceCopy;
  if (!src) return machine;
  return {
    ...machine,
    tagline: src.tagline,
    tldr: src.tldr,
    mainObjective: src.mainObjective,
    primaryUse: src.primaryUse,
    beginnerNotes: src.beginnerNotes,
    proTips: src.proTips,
    bestFor: src.bestFor,
    pros: src.pros,
    cons: src.cons,
    materials: src.materials,
    ...(src.powerRating ? { powerRating: src.powerRating } : {}),
    ...(src.priceNote ? { priceRange: { ...machine.priceRange, note: src.priceNote } } : {}),
    ...(machine.moduleSystem && src.moduleSystem
      ? {
          moduleSystem: {
            ...machine.moduleSystem,
            headline: src.moduleSystem.headline,
            description: src.moduleSystem.description,
          },
        }
      : {}),
    ...(machine.accessories && src.accessoryNotes
      ? {
          accessories: machine.accessories.map((a, i) => ({
            ...a,
            note: src.accessoryNotes?.[i] || undefined,
          })),
        }
      : {}),
    specs: {
      ...machine.specs,
      power: src.power,
      workArea: src.specText.workArea,
      ...(src.specText.dimensions !== undefined ? { dimensions: src.specText.dimensions } : {}),
      ...(src.specText.weight !== undefined ? { weight: src.specText.weight } : {}),
      ...(src.specText.connectivity ? { connectivity: src.specText.connectivity } : {}),
      performance: {
        ...machine.specs.performance,
        precision: src.specText.precision,
        technical: src.specText.technical,
        engraveExample: { ...machine.specs.performance.engraveExample, time: src.engraveTime },
        cutExample: { ...machine.specs.performance.cutExample, time: src.cutTime },
      },
    },
  };
}
