import assert from "node:assert/strict";
import test, { describe } from "node:test";
import { readFileSync } from "node:fs";
import { getDeliveryCatalog, resetDeliveryCatalogCache } from "../app/lib/deliveryCatalog.ts";

const STORE = "KR";

function product(id: string) {
  return {
    publicProductId: id,
    name: `Strain ${id}`,
    tier: "Exotics",
    category: "Hybrid",
    strain: "Hybrid",
    thc: "",
    effects: [],
    description: null,
    images: [],
    priceOptions: [{ key: "weight_28g", label: "28g", price: 100 }],
  };
}

function catalog(count: number, extra: Record<string, unknown> = {}) {
  return {
    ok: true,
    storeId: STORE,
    importedAt: "2026-11-25T00:00:13.239Z",
    versionId: "fl-20261125000032-203af103",
    products: Array.from({ length: count }, (_, index) => product(`prd_${index + 1}`)),
    ...extra,
  };
}

function mockFetch(body: unknown, status = 200) {
  return async () => new Response(typeof body === "string" ? body : JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });
}

describe("KR delivery catalog", { concurrency: 1 }, () => {
  test("a 49-product catalog is the live menu", async () => {
    resetDeliveryCatalogCache();
    const original = globalThis.fetch;
    globalThis.fetch = mockFetch(catalog(49)) as typeof fetch;
    try {
      const state = await getDeliveryCatalog();
      assert.equal(state.state, "live");
      if (state.state !== "live") return;
      assert.equal(state.products.length, 49);
      assert.equal(state.importedAt, "2026-11-25T00:00:13.239Z");
      assert.equal(state.products[0]?.publicProductId, "prd_1");
    } finally {
      globalThis.fetch = original;
      resetDeliveryCatalogCache();
    }
  });

  test("a failed fetch keeps the last good menu, or the shipped snapshot when none is stored", async () => {
    resetDeliveryCatalogCache();
    const original = globalThis.fetch;
    try {
      globalThis.fetch = mockFetch(catalog(49)) as typeof fetch;
      const live = await getDeliveryCatalog();
      assert.equal(live.state, "live");
      globalThis.fetch = (async () => {
        throw new Error("network down");
      }) as typeof fetch;
      const kept = await getDeliveryCatalog();
      assert.equal(kept.state, "live");
      if (kept.state !== "live" || live.state !== "live") return;
      assert.equal(kept.products.length, 49);
      assert.equal(kept.products[0]?.publicProductId, "prd_1");
      assert.equal(kept.importedAt, live.importedAt);

      resetDeliveryCatalogCache();
      const shipped = await getDeliveryCatalog();
      assert.equal(shipped.state, "live");
      if (shipped.state !== "live") return;
      assert.equal(shipped.products.length, 63);
      assert.equal(shipped.products[0]?.name, "PURPLE SKUNK(EXOTIC)");
      assert.notEqual(shipped.products[0]?.publicProductId, "prd_1");
    } finally {
      globalThis.fetch = original;
      resetDeliveryCatalogCache();
    }
  });

  test("another store, an empty list, or bad JSON does not replace the last menu", async () => {
    resetDeliveryCatalogCache();
    const original = globalThis.fetch;
    try {
      globalThis.fetch = mockFetch(catalog(49)) as typeof fetch;
      await getDeliveryCatalog();
      globalThis.fetch = mockFetch(catalog(4, { storeId: "OTHER", importedAt: "2099-01-01T00:00:00.000Z" })) as typeof fetch;
      const wrongStore = await getDeliveryCatalog();
      assert.equal(wrongStore.state, "live");
      if (wrongStore.state !== "live") return;
      assert.equal(wrongStore.products.length, 49);
      assert.equal(wrongStore.importedAt, "2026-11-25T00:00:13.239Z");

      globalThis.fetch = mockFetch(catalog(0)) as typeof fetch;
      const empty = await getDeliveryCatalog();
      assert.equal(empty.state, "live");
      if (empty.state !== "live") return;
      assert.equal(empty.products.length, 49);

      globalThis.fetch = mockFetch("{not json", 200) as typeof fetch;
      const broken = await getDeliveryCatalog();
      assert.equal(broken.state, "live");
      if (broken.state !== "live") return;
      assert.equal(broken.products.length, 49);
    } finally {
      globalThis.fetch = original;
      resetDeliveryCatalogCache();
    }
  });

  test("the delivery page loader no longer requires 50 products", () => {
    const source = readFileSync(new URL("../app/delivery/DeliveryCatalog.tsx", import.meta.url), "utf8");
    assert.match(source, /parseCatalogPayload/);
    assert.doesNotMatch(source, /length >= 50/);
    assert.doesNotMatch(readFileSync(new URL("../app/lib/deliveryCatalogParse.ts", import.meta.url), "utf8"), /MIN_PRODUCTS|length >= 50/);
    assert.doesNotMatch(readFileSync(new URL("../app/lib/deliveryCatalog.ts", import.meta.url), "utf8"), /MIN_PRODUCTS|length >= 50/);
  });
});
