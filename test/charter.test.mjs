// ha-* charter: no filled button (an outline on a see-through face, the accent on the outline and the icon of the main
// or active one), the area filter as tabs, tiles with a 10 px radius and the popup at the top of the card.
import assert from "node:assert/strict";
import { test } from "node:test";
import { source } from "./source.mjs";

// The declarations of a CSS rule of the cards' styles, by its exact selector.
const rule = (sel) => source.match(new RegExp(`(?:^|[}\\s])${sel.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")} \\{([^}]*)\\}`))?.[1] ?? "";

test("charter: no filled button", () => {
  assert.match(rule(".btn"), /background: transparent/);
  assert.match(rule(".btn"), /border: 1px solid color-mix\(in srgb, var\(--primary-text-color, #212121\) 18%, transparent\)/);
  assert.match(rule(".btn"), /border-radius: 18px/);
  for (const sel of [".btn.primary", ".btn.active", ".mini .btn.round", ".mini .btn.round.on", ".preset", ".preset.on", ".area", ".area.on"]) {
    assert.ok(rule(sel), `${sel} is styled`);
    assert.doesNotMatch(rule(sel).replace(/background: transparent;?/, ""), /background/, sel);
  }
  assert.match(rule(".btn.primary"), /border-color: color-mix\(in srgb, var\(--sc-accent\) 60%, transparent\)/);
  assert.match(rule(".area.on"), /border-bottom-color: var\(--sc-accent\)/);
});

test("charter: tiles with a 10 px radius, the popup at the top of the card", () => {
  assert.match(rule("button.tile"), /border-radius: 10px/);
  assert.match(rule(".tile"), /border-radius: 10px/);
  assert.match(rule(".backdrop"), /align-items: flex-start/);
});
