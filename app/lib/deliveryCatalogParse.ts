export type DeliveryPriceOption = { key: string; label: string; price: number };

export type DeliveryProduct = {
  publicProductId: string;
  name: string;
  tier: string;
  category: string;
  strain: string;
  thc: string;
  effects: string[];
  description: string | null;
  images: string[];
  priceOptions: DeliveryPriceOption[];
  offers?: {
    kind: string;
    title?: string;
    quantity?: number;
    price?: number;
    weight?: string;
    bonus?: string;
    perUnitPrice?: number;
    totalPrice?: number;
    label: string;
  }[];
};

export type LiveDeliveryCatalog = { state: "live"; products: DeliveryProduct[]; importedAt: string };

export type DeliveryState = LiveDeliveryCatalog | { state: "unavailable" };

/**
 * Same-store menu rule. Version and import time are not store signals.
 * Any non-empty list of priced products for this store is the menu.
 * A count floor of 50 rejected the live 49-product catalog.
 */
export function validDeliveryProducts(raw: unknown): DeliveryProduct[] {
  if (!Array.isArray(raw)) return [];
  const products: DeliveryProduct[] = [];
  for (const entry of raw) {
    if (!entry || typeof entry !== "object") continue;
    const product = entry as DeliveryProduct;
    if (typeof product.publicProductId !== "string" || product.publicProductId.length === 0) continue;
    if (typeof product.name !== "string" || product.name.trim().length === 0) continue;
    if (typeof product.tier !== "string" || product.tier.length === 0) continue;
    if (typeof product.category !== "string" || product.category.length === 0) continue;
    if (!Array.isArray(product.images)) continue;
    if (!Array.isArray(product.priceOptions) || product.priceOptions.length === 0) continue;
    products.push({
      ...product,
      strain: typeof product.strain === "string" ? product.strain : product.category,
      thc: typeof product.thc === "string" ? product.thc : "",
      effects: Array.isArray(product.effects) ? product.effects : [],
      description: typeof product.description === "string" ? product.description : null,
    });
  }
  return products;
}

export function parseCatalogPayload(status: number, data: Record<string, unknown> | null, storeId: string): DeliveryState {
  if (!data || data.code === "STORE_NOT_FOUND" || status < 200 || status >= 300 || data.ok === false) return { state: "unavailable" };
  if (data.storeId !== storeId) return { state: "unavailable" };
  const products = validDeliveryProducts(data.products);
  if (products.length === 0) return { state: "unavailable" };
  return { state: "live", products, importedAt: String(data.importedAt || "") };
}

/** A rejected read keeps the previous live menu, then the shipped snapshot. */
export function deliveryCatalogOrLastGood(
  parsed: DeliveryState,
  previous: LiveDeliveryCatalog | null,
  snapshot: LiveDeliveryCatalog | null,
): DeliveryState {
  if (parsed.state === "live") return parsed;
  if (previous && previous.products.length > 0) return previous;
  if (snapshot && snapshot.products.length > 0) return snapshot;
  return parsed;
}
