/**
 * Affiliate programs, one entry per official store.
 *
 * A store link stays a plain link until its program is approved and its ID is filled in here.
 * Filling one ID turns every "See at <brand>" button for that store into an affiliate link,
 * with the "affiliate link" label next to it (required in France).
 */

type StoreProgram =
  /** Awin: one publisher ID for the site, then one approval per brand. */
  | { network: "awin"; merchantId: number; approved: boolean }
  /**
   * Impact: the "Regular" tracking link the brand gives once approved, e.g. https://xtool.pxf.io/c/1234567/1234567/12345,
   * and the media property it was created for (partnerpropertyid).
   */
  | { network: "impact"; trackingLink: string; propertyId?: string }
  /** GoAffPro and similar: a referral code added as ?ref=CODE */
  | { network: "ref"; code: string; param?: string };

/** Maker Atlas publisher ID on Awin (account approved 15 Dec 2026). Each brand below still needs its own approval. */
const AWIN_PUBLISHER_ID = "3188974";

// Approved 16 Dec 2026 (Makeblock contract). Checked 18 Dec: www.xtool.com, eu.xtool.com (now www.xtool.eu)
// and fr.xtool.com all receive the irclickid from this link.
const XTOOL: StoreProgram = {
  network: "impact",
  trackingLink: "https://xtool.pxf.io/c/8458142/1830359/21846",
  propertyId: "9322820",
};
// Approved 16 Dec 2026. Both stores run Awin's Shopify app for advertiser 48841, so the EU store is tracked too.
const SCULPFUN: StoreProgram = { network: "awin", merchantId: 48841, approved: true };
// Approved 18 Dec 2026. www. and eu.atomstack.com both redirect to atomstack.com, which runs Awin's Shopify app for 42586.
const ATOMSTACK: StoreProgram = { network: "awin", merchantId: 42586, approved: true };
const LASERPECKER: StoreProgram = { network: "awin", merchantId: 59557, approved: false };
// Joined 16 Dec 2026 (status checked 18 Dec). The EU store runs Awin's Shopify app for 97837; the programme is registered on www.
const TWOTREES: StoreProgram = { network: "awin", merchantId: 97837, approved: true };
const CREALITY: StoreProgram = { network: "awin", merchantId: 69964, approved: false };
// AlgoLaser's Awin link status was "Offline" when we applied (15 Dec 2026): check it is back online before approving.
const ALGOLASER: StoreProgram = { network: "awin", merchantId: 108286, approved: false };

// Awin programmes are registered on the brand's main (US) store. The EU stores are mapped to the same
// programme: before setting approved: true, check in Awin's link builder that the EU domain is accepted.

const STORE_PROGRAMS: Record<string, StoreProgram> = {
  "www.xtool.com": XTOOL,
  "eu.xtool.com": XTOOL,
  "fr.xtool.com": XTOOL,
  "www.sculpfun.com": SCULPFUN,
  "eu.sculpfun.com": SCULPFUN,
  "www.longer.net": { network: "awin", merchantId: 75738, approved: false },
  "www.atomstack.com": ATOMSTACK,
  "eu.atomstack.com": ATOMSTACK,
  "www.crealityfalcon.com": CREALITY,
  "eu.crealityfalcon.com": CREALITY,
  "monportlaser.de": { network: "awin", merchantId: 83577, approved: false },
  "us.laserpecker.net": LASERPECKER,
  "eu.laserpecker.net": LASERPECKER,
  "www.twotrees3d.com": TWOTREES,
  "eu.twotrees3d.com": TWOTREES,
  "ortur.net": { network: "ref", code: "iaxnqsex" },
  "store.commarker.com": { network: "ref", code: "" },
  "eu.gweikecloud.com": { network: "ref", code: "vqliatch" },
  "www.gweikecloud.com": { network: "awin", merchantId: 97921, approved: false },
  "acmerlaser.com": { network: "awin", merchantId: 101769, approved: false },
  "algolaser.com": ALGOLASER,
};

function isActive(program: StoreProgram): boolean {
  switch (program.network) {
    case "awin":
      return program.approved && AWIN_PUBLISHER_ID.length > 0;
    case "impact":
      return program.trackingLink.length > 0;
    case "ref":
      return program.code.length > 0;
  }
}

export interface ShopLink {
  href: string;
  /** True when the link pays a commission: label it and use rel="sponsored". */
  affiliate: boolean;
  /** Store host shown to the reader, e.g. eu.xtool.com */
  host: string;
}

/** Official store URL → link to print (affiliate when the store's program is active). */
export function shopLink(url: string): ShopLink {
  const host = new URL(url).host;
  const program = STORE_PROGRAMS[host];
  if (!program || !isActive(program)) return { href: url, affiliate: false, host };
  switch (program.network) {
    case "awin":
      return {
        href: `https://www.awin1.com/cread.php?awinmid=${program.merchantId}&awinaffid=${AWIN_PUBLISHER_ID}&ued=${encodeURIComponent(url)}`,
        affiliate: true,
        host,
      };
    case "impact": {
      const property = program.propertyId ? `&partnerpropertyid=${program.propertyId}` : "";
      return { href: `${program.trackingLink}?u=${encodeURIComponent(url)}${property}`, affiliate: true, host };
    }
    case "ref": {
      const u = new URL(url);
      u.searchParams.set(program.param ?? "ref", program.code);
      return { href: u.toString(), affiliate: true, host };
    }
  }
}

/** True once at least one program is live: the transparency page then describes the links. */
export const AFFILIATE_LINKS_ACTIVE = Object.values(STORE_PROGRAMS).some(isActive);
