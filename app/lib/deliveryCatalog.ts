import snapshotMenu from "../delivery/delivery-menu.json" with { type: "json" };
import {
  deliveryCatalogOrLastGood,
  parseCatalogPayload,
  validDeliveryProducts,
  type DeliveryState,
  type LiveDeliveryCatalog,
} from "./deliveryCatalogParse.ts";

export type { DeliveryState, LiveDeliveryCatalog };
export { parseCatalogPayload, validDeliveryProducts };

/** Catalog store id for KR01. The menu payload declares this id. */
export const DELIVERY_STORE_ID = "KR";

const CATALOG_URL = `https://milestone-1-demo.vercel.app/api/catalog?store=${encodeURIComponent(DELIVERY_STORE_ID)}`;

const memory = globalThis as typeof globalThis & { __krDeliveryLastGood?: LiveDeliveryCatalog };

export function resetDeliveryCatalogCache(): void {
  memory.__krDeliveryLastGood = undefined;
}

function shippedSnapshot(): LiveDeliveryCatalog | null {
  if (snapshotMenu.store?.id !== DELIVERY_STORE_ID) return null;
  const products = validDeliveryProducts(snapshotMenu.products);
  if (products.length === 0) return null;
  return { state: "live", products, importedAt: "" };
}

function remember(menu: LiveDeliveryCatalog): LiveDeliveryCatalog {
  memory.__krDeliveryLastGood = menu;
  return menu;
}

/**
 * Server loader. A usable same-store catalog is the menu.
 * A failed fetch, a bad payload, or another store keeps the last good menu
 * in this process, then the shipped snapshot. It does not throw.
 */
export async function getDeliveryCatalog(): Promise<DeliveryState> {
  const saved = memory.__krDeliveryLastGood ?? null;
  const snapshot = shippedSnapshot();
  try {
    const res = await fetch(CATALOG_URL, { next: { revalidate: 300 }, signal: AbortSignal.timeout(15000) });
    const text = await res.text();
    let data: Record<string, unknown> | null = null;
    try { data = JSON.parse(text) as Record<string, unknown>; } catch { data = null; }
    const decided = deliveryCatalogOrLastGood(parseCatalogPayload(res.status, data, DELIVERY_STORE_ID), saved, snapshot);
    if (decided.state === "live" && decided !== saved && decided !== snapshot) return remember(decided);
    return decided;
  } catch {
    return deliveryCatalogOrLastGood({ state: "unavailable" }, saved, snapshot);
  }
}
