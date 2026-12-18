export type LaserType = "diode" | "co2" | "fiber" | "uv" | "hybrid";

/** How laser power / source is configured on the machine */
export type ModuleSystemStyle = "fixed" | "interchangeable" | "dual-laser";

export interface ModuleSystemOption {
  power: string;
  /** Primary laser type for this head (infrared = 1064 nm accessory, not fiber galvo) */
  laserKind: LaserType | "infrared";
  label: string;
  /** Link to a power-tier profile when we list it */
  tierSlug?: string;
}

/** Explains swappable heads vs hybrid dual-source : shown on detail pages */
export interface ModuleSystem {
  style: ModuleSystemStyle;
  headline: string;
  description: string;
  options: ModuleSystemOption[];
}

export type MachineCategory = "laser-engraver";

export type ContentStatus = "draft" | "published" | "archived";

export interface PriceRange {
  min: number;
  max: number;
  currency: "USD";
  note?: string;
}

/** Plain-language job example : easy to understand */
export interface JobExample {
  description: string;
  size: string;
  time: string;
}

/** Pro-level speed & beam specs : shown in technical section only */
export interface MachineTechnical {
  spotSize: string;
  maxSpeed: string;
  avgEngraveSpeed: string;
  avgCutSpeed: string;
}

export interface MachinePerformance {
  /** Repositioning accuracy : shown prominently */
  precision: string;
  /** Real-world engrave job example */
  engraveExample: JobExample;
  /** Real-world cut job example */
  cutExample: JobExample;
  /** Technical details for pros */
  technical: MachineTechnical;
}

export interface MachineSpecs {
  power: string;
  workArea: string;
  performance: MachinePerformance;
  dimensions?: string;
  weight?: string;
  software?: string[];
  connectivity?: string[];
}

export interface MachineMaterials {
  engrave: string[];
  cut: string[];
  cannot: string[];
}

export interface MachineRating {
  overall: number;
  value: number;
  easeOfUse: number;
  capability: number;
  buildQuality: number;
}

export interface MachineFaq {
  question: string;
  answer: string;
}

/** Buyer-facing highlight : manual JSON or auto-detected on detail pages */
export interface MachineStandoutFeature {
  id: string;
  title: string;
  body: string;
}

/** Long-form verdict context (in addition to bullet pros/cons) */
export interface MachineEditorialDepth {
  advantages: string;
  limitations: string;
}

/** How an accessory relates to this machine (editorial, not live stock). */
export type AccessoryAvailability = "included" | "optional" | "recommended" | "not_applicable";

export interface MachineAccessory {
  /** Stable id : labels live in i18n (`accessories.items.*`). */
  id: string;
  availability: AccessoryAvailability;
  /** Machine-specific detail (English in JSON; FR via translation overlay). */
  note?: string;
}

/** One photo in a machine gallery (manufacturer product shots). */
export interface MachinePhoto {
  src: string;
  alt: string;
  caption?: string;
}

export interface Machine {
  id: string;
  slug: string;
  name: string;
  /** Product family for grouping variants (e.g. sculpfun-s30-ultra) */
  modelLine?: string;
  /** Single optical power tier when this profile is one SKU */
  powerRating?: string;
  /** Shown in /lasers grid as the family card (flagship SKU) */
  catalogPrimary?: boolean;
  /** Detail page only : omit from browse grid (e.g. generic family slug) */
  catalogHidden?: boolean;
  /** Swappable laser heads or dual-source layout (see ModuleSystemNotice on detail page) */
  moduleSystem?: ModuleSystem;
  /** Laser types this machine can use : for hybrid / multi-source browse filters */
  laserCapabilities?: LaserType[];
  /** Short tags for card labels, e.g. diode + fiber or diode + blade */
  capabilityTags?: Array<LaserType | "blade" | "infrared">;
  brand: string;
  category: MachineCategory;
  laserType: LaserType;
  /** Primary thumbnail : first gallery image */
  image: string;
  /** Multiple product photos for detail page */
  images?: MachinePhoto[];
  tagline: string;
  tldr: string;
  mainObjective: string;
  bestFor: string[];
  priceRange: PriceRange;
  specs: MachineSpecs;
  materials: MachineMaterials;
  pros: string[];
  cons: string[];
  beginnerNotes: string;
  proTips: string;
  primaryUse: string;
  rating: MachineRating;
  similarModels?: string[];
  faq?: MachineFaq[];
  /** Optional hand-written highlights; otherwise inferred from specs/copy */
  standoutFeatures?: MachineStandoutFeature[];
  /** Optional narrative under the verdict; otherwise generated */
  editorialDepth?: MachineEditorialDepth;
  /** Overrides or adds to inferred accessory list for this profile */
  accessories?: MachineAccessory[];
  /** If true, keep JSON pros/cons on multi-power pages (skip auto tier editorial) */
  tierEditorialOverride?: boolean;
  affiliateUrl?: string;
  status: ContentStatus;
  lastUpdated: string;
  /** First retail availability : YYYY-MM or YYYY-MM-DD */
  releaseDate?: string;
  /** Factory enclosure. Overrides the text-based guess, which misreads copy like "safer than an open frame". */
  enclosed?: boolean;
  /** Announced or on preorder, not shipping yet: no score shown, kept out of rankings */
  announced?: {
    /** YYYY-MM when the brand says it will ship or go on sale */
    expected?: string;
  };
  /** No longer sold new by the brand; the profile stays online for used buyers */
  discontinued?: {
    /** YYYY-MM when we noticed it left the official store */
    since?: string;
    /** Slug of the replacement profile, when we have one */
    successor?: string;
  };
  /**
   * English wording of a translated profile (German pages only). The keyword heuristics
   * (enclosure, camera, work focus…) read it through `detectionView()`, so a translated page
   * decides exactly like the English one. Absent on English and French pages.
   */
  sourceCopy?: MachineSourceCopy;
}

/** English text fields of a profile, as `detectionView()` needs them. */
export interface MachineSourceCopy {
  tagline: string;
  tldr: string;
  mainObjective: string;
  primaryUse: string;
  beginnerNotes: string;
  proTips: string;
  bestFor: string[];
  pros: string[];
  cons: string[];
  materials: MachineMaterials;
  power: string;
  powerRating?: string;
  priceNote?: string;
  moduleSystem?: { headline: string; description: string };
  /** Same order as `accessories`; "" where the English profile has no note. */
  accessoryNotes?: string[];
  engraveTime: string;
  cutTime: string;
  /** Spec strings that get German wording (work area, precision, speeds, spot size…). */
  specText: {
    workArea: string;
    dimensions?: string;
    weight?: string;
    precision: string;
    connectivity?: string[];
    technical: MachineTechnical;
  };
}

export interface GuideMeta {
  slug: string;
  title: string;
  description: string;
  category: "laser-types" | "buying-guide" | "safety" | "setup" | "specialty" | "general";
  readTime: string;
  lastUpdated: string;
  status: ContentStatus;
}

export interface Guide extends GuideMeta {
  content: string;
}
