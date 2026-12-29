import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import {
  HIDDEN_SIX_RED_LEAF_BANNER_CONFIG,
  parseSixRedLeafBannerConfig,
  SRL_STORE_IDS,
} from "../app/components/useSixRedLeafBannerConfig.ts";

const banner = fs.readFileSync("app/components/SixRedLeafTopBanner.tsx", "utf8");
const hook = fs.readFileSync("app/components/useSixRedLeafBannerConfig.ts", "utf8");
const navbar = fs.readFileSync("app/components/Navbar.tsx", "utf8");
const delivery = fs.readFileSync("app/delivery/DeliveryCatalog.tsx", "utf8");
const landing = fs.readFileSync("app/weed-dispensary-toronto/page.tsx", "utf8");

test("defaults the SRL banner to hidden before the config fetch", () => {
  assert.equal(HIDDEN_SIX_RED_LEAF_BANNER_CONFIG.visible, false);
  assert.match(hook, /useState<SixRedLeafBannerConfig>\(HIDDEN_SIX_RED_LEAF_BANNER_CONFIG\)/);
  assert.match(banner, /if \(isTvBoardPath\(pathname\) \|\| !srl\.visible\) return null;/);
});

test("shows the banner only when the config explicitly enables this store", () => {
  const shown = parseSixRedLeafBannerConfig(
    [{ enabled: true, disabled_stores: [], href: "https://example.com/srl", desktop_image: "https://cdn.example/d.webp", mobile_image: "https://cdn.example/m.webp" }],
    SRL_STORE_IDS,
  );
  assert.equal(shown.visible, true);
  assert.equal(shown.href, "https://example.com/srl");
  assert.equal(shown.desktopImage, "https://cdn.example/d.webp");
  assert.equal(shown.mobileImage, "https://cdn.example/m.webp");
});

test("keeps the banner hidden when the switch is off, missing, or malformed", () => {
  const hiddenCases: unknown[] = [
    null,
    [],
    [{}],
    [{ enabled: false, disabled_stores: [] }],
    [{ enabled: "true", disabled_stores: [] }],
    [{ disabled_stores: [] }],
    [{ enabled: true, disabled_stores: "KR" }],
    [{ enabled: true, disabled_stores: ["KR01"] }],
    [{ enabled: true, disabled_stores: ["king-rock"] }],
  ];
  for (const rows of hiddenCases) {
    assert.equal(parseSixRedLeafBannerConfig(rows, SRL_STORE_IDS).visible, false, JSON.stringify(rows));
  }
});

test("falls back to the existing href and local images when overrides are empty", () => {
  const shown = parseSixRedLeafBannerConfig(
    [{ enabled: true, disabled_stores: ["OTHER"], href: "  ", desktop_image: "", mobile_image: null }],
    SRL_STORE_IDS,
  );
  assert.equal(shown.visible, true);
  assert.equal(shown.href, "https://sixredleaf.com/delivery");
  assert.equal(shown.desktopImage, null);
  assert.equal(shown.mobileImage, null);
});

test("covers every SRL banner placement in this repo", () => {
  assert.match(navbar, /<SixRedLeafTopBanner \/>/);
  assert.match(delivery, /<SixRedLeafTopBanner \/>/);
  assert.match(landing, /<SixRedLeafTopBanner \/>/);
});
