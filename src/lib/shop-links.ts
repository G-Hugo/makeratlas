import shopLinks from "../../content/shop-links.json";
import { shopLink, type ShopLink } from "@/lib/affiliate";

/**
 * Official product pages per profile, by store region (content/shop-links.json, built by the weekly pass tools):
 * us = US store, eu = European store, fr = French store when the brand has one.
 */
export type ShopRegion = "us" | "eu" | "fr";
export type ShopOffer = Partial<Record<ShopRegion, ShopLink>>;

/** Stores that sell and ship to Europe from the same site: their page also serves European readers. */
const GLOBAL_STORES = new Set(["ortur.net", "store.commarker.com", "www.longer3d.com", "www.foxalien.com"]);

export function getShopOffer(slug: string): ShopOffer | undefined {
  const urls = (shopLinks as Record<string, Partial<Record<ShopRegion, string>>>)[slug];
  if (!urls) return undefined;
  const offer: ShopOffer = {};
  for (const region of ["us", "eu", "fr"] as const) {
    const url = urls[region];
    if (url) offer[region] = shopLink(url);
  }
  if (!offer.eu && offer.us && GLOBAL_STORES.has(offer.us.host)) offer.eu = offer.us;
  return Object.keys(offer).length ? offer : undefined;
}
