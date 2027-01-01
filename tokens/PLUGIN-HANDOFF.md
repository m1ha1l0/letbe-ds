# Plugin Handoff — Tokens Pending Plugin-Side Registration

**Status (trued up 2026-09-15, owner-confirmed)**: All plugin-side work is DELIVERED through plugin v1.0.3 (live on Community 2026-09-02) and the Figma library is PUBLISHED through the second-accent republish (+16 variants, 2026-09-02) — items 1–30 closed. **Open queue is library-only**: 🔵 items 27 (toast neutral+action), 31 (header active indicator), 32 (segmented inset-ring parity check), 34 (Lightbox set), 36 (stepper dots). 🟢 items 12–14/33/35 are mapping references / code-side only — no action unless a build reveals a gap. **No new colour tokens are planned** — components build entirely from existing L2/L3 (user decision 2026-05-27); new tokens get minted ONLY if a built component looks visually off, and then only via the plugin.

**Plugin check (2026-11-05)**: checked against letbe-ds v1.18.0 (a4a567a): no plugin update needed, plugin v1.0.4 stays current (Community "Version 5", 2026-11-05). None of the files the plugin reads (`tokens/source-tokens.json`, `tokens/google-fonts-catalog.json`, `js/theme-editor.js`, `js/slot-engine.js`) changed since v1.14.1, and v1.18.1 leaves them alone too. All 153 plugin tests pass; library variables need no re-import (tokens match the 2026-11-04 import). The next plugin release comes only with a change to `source-tokens.json` or to `THEME_PRESETS` in `theme-editor.js`: open a new item, the plugin rebakes its presets (`npm run bake-presets`) and publishes, then the library re-imports. **v1.24.0 is such a change** (`slot-engine.js`, `theme-editor.js` and `source-tokens.json`): see item 51.

**Latest update**: 2026-11-25 (item 52 from v1.25.0 and v1.25.1: compact phone video player + 5 icons, library relay only; item 51 from v1.24.0: slot engine 1.1.0 for the plugin, tab label relay for the library; item 50 from v1.23.0, 17 icons, library relay; items 47–49 from v1.20.0–v1.22.0, code-side only; items 39–46 from the v1.13.0–v1.19.0 releases; plugin check above)
**Previous update**: 2026-11-04 (item 37: expressive motion tokens for the plugin; item 38: library relay for the v1.5.0–v1.9.0 visuals)
**First created**: 2026-05-03

---

## What this document is

A complete spec for the next Figma plugin chat session. Everything listed here is **already in `tokens/source-tokens.json`** and **already in use across letbe-ds components**. The plugin is the only side that doesn't know about these tokens yet — it needs them registered so that:

1. Re-exports from the plugin don't strip these tokens
2. The plugin's UI lets the user see/edit them
3. The plugin's variable bindings can reference them in Figma component instances

**Rule**: never modify the Figma plugin from a letbe-ds session. Open a separate chat in the plugin repository (`letbe-tokens-figma`) and point the assistant at this document.

---

## Status legend

- ⬜ **Not started** — plugin chat hasn't picked up the item yet
- ⏳ **In progress** — being worked on in the plugin session
- ✅ **Done** — registered in plugin; subsequent letbe-ds re-exports preserve the token
- 🟢 **No plugin work needed (yet)** — the component set builds from existing tokens. Listed here only as a mapping reference. Flips to ⬜ ONLY if a built component reveals a genuine token gap that can't be served by what exists.

When you finish an item in the plugin chat, change the status here (commit lives in letbe-ds repo) so future sessions know what's left.

| # | Item | Status |
|---|---|---|
| 1 | Two new L1 hue palettes (orange, cyan) | ✅ |
| 2 | New L1 size primitive — `size.theme` | ✅ |
| 3 | New L2 — `border-width.action` | ✅ |
| 4 | New L2 "Extras" sidebar category — `data.1..8` and `code.1..8` | ✅ |
| 5 | Twelve new L3 action tokens — danger button (CORRECTED, see below) | ✅ |
| 6 | New L2 "Stroke" sidebar category — `stroke.icon` | ✅ |
| 7 | L2 status intensity tokens — `bg/border-{success,warning,danger,info}-{muted,subtle}` + `fg-{...}-muted` | ✅ |
| 8 | Four new L2 tokens for tier-clean danger button + field hover — `bg.danger-bold`, `bg.danger-boldest`, `border.emphasis-bold`, `fg.inverse-bold` | ✅ |
| 9 | L2 vocabulary refactor — rename 10 tokens, retire `emphasis`/`bold`/`boldest` suffixes in favour of canonical `strong`/`bolder` intensity scale + introduce `bg.inverse` role; fix dark-mode `border.muted` invisibility (collapse to `neutral.800`, same as `border.default`) | ✅ |
| 10 | Typography refactor — phase 1: per-role family mapping + `font.family.{1,2,3}` numbered slots + `$modes.S/M/L` responsive blocks on all L2 typography tokens. Slot 3 (`Roboto Mono`) now wired into components. JSON shape is plugin-ready for Figma variable modes. | ✅ |
| 11 | Textarea → Input variant merge — fold the standalone Textarea Figma component into the Input component set as a `multiline` variant. letbe-ds side already shipped: `.lb-input--multiline` modifier replaces `.lb-textarea`. | ✅ (library published; owner-confirmed 2026-09-15) |
| 12 | Media Player — **no new colour tokens**; builds from existing L2/L3 (mapping below). One open NON-colour question: 44px mobile touch target. | 🟢 |
| 13 | Timeline — **no new colour tokens**; builds from existing L2/L3 (mapping below). | 🟢 |
| 14 | AI Chat — **no new colour tokens**; bubbles bind directly to existing L2 (mapping below). | 🟢 |
| 16 | Two new L3 surface tokens — cutout/separator rings — `surface.border-cutout`, `surface.border-cutout-elevated` | ✅ 2026-08-05 |

---

## What you're adding to the plugin

### 1. Two new L1 hue palettes

**Path in JSON**: `primitives.orange` and `primitives.cyan`
**Format**: 11 stops each (50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950)
**Same shape** as the existing palettes (red, green, yellow, blue, violet, neutral)

**Why**: filled the two largest gaps in the existing 6-hue wheel (red 15° → yellow 72° → green 152° → blue 255° → violet 295°). Orange (45°) and cyan (205°) complete an 8-hue colour-blind-friendly rotation matching ColorBrewer Set1 conventions. Used by the L2 categorical groups `data` and `code`.

**Hex values currently in `tokens/source-tokens.json`**: derived approximations from the OKLCH descriptions. The plugin's OKLCH solver will produce slightly different hexes for the same `oklch(L C H)` description — let the plugin recalculate and overwrite with the canonical values. The OKLCH descriptions in the JSON are authoritative.

**OKLCH spec**:

| Stop | Orange (45° hue) | Cyan (205° hue) |
|---|---|---|
| 50  | oklch(0.970 0.010 45) | oklch(0.970 0.012 205) |
| 100 | oklch(0.940 0.025 45) | oklch(0.940 0.028 205) |
| 200 | oklch(0.895 0.058 45) | oklch(0.895 0.060 205) |
| 300 | oklch(0.840 0.100 45) | oklch(0.840 0.100 205) |
| 400 | oklch(0.740 0.155 45) | oklch(0.740 0.125 205) |
| 500 | oklch(0.620 0.165 45) — Orange base | oklch(0.620 0.140 205) — Cyan base |
| 600 | oklch(0.500 0.150 45) | oklch(0.500 0.125 205) |
| 700 | oklch(0.380 0.125 45) | oklch(0.380 0.105 205) |
| 800 | oklch(0.265 0.085 45) | oklch(0.265 0.075 205) |
| 900 | oklch(0.178 0.050 45) | oklch(0.178 0.045 205) |
| 950 | oklch(0.115 0.028 45) | oklch(0.115 0.025 205) |

### 2. New L1 size primitive — `size.theme`

**Path**: `primitives.size.theme`
**Value**: `1.6px`
**Type**: dimension

Sits inside the existing `size` group. Theme-tunable interactive stroke width. Read at runtime by the theme editor's interactive-stroke knob; written into the L2 `border-width.action`. **This and #3 below are the historical exceptions you mentioned earlier — they were added in letbe-ds before the plugin knew about them.**

### 3. New L2 — `border-width.action`

**Path**: `semantic.border-width.border-width.action`
**Value reference**: `{size.theme}`
**Type**: dimension

Sits inside the existing `border-width` group alongside `none`, `thin`, `medium`. Interactive stroke width referenced by the L3 action component tokens (`action.border-*-default/hover/etc.`).

**Tier integrity note** — while you're in this group, also re-point the three pre-existing siblings off raw values onto the L1 size primitives (HARD RULE: L2/L3 never hold raw values). Already done in `letbe-ds/tokens/source-tokens.json`:

| Token | Old (raw) | New (reference) |
|---|---|---|
| `border-width.none`   | `0px` | `{size.0}` |
| `border-width.thin`   | `1px` | `{size.hairline}` |
| `border-width.medium` | `2px` | `{size.0_5x}` |

The plugin's own export was the original source of these raw values, so this fix only sticks if you make the same change plugin-side. Same numeric output (0/1/2px), just routed through the L1 primitives.

### 4. New L2 "Extras" sidebar category — `data.1..8` and `code.1..8`

**JSON paths**: `semantic.<theme>.data.<n>` and `semantic.<theme>.code.<n>` for `<theme>` ∈ {light, dark}.

**Sidebar UI**: in the plugin's Theme → Color L2 view, the user currently sees three category headers: Foreground (`fg.*`), Background (`bg.*`), Border (`border.*`). Add a **fourth header called "Extras"** that groups the new `data` and `code` tokens. The Extras name is intentionally generic — covers both data viz and code highlighting today, leaves room for future categorical-color edge cases.

**`data.N`** — categorical chart palette. One token per series, used as fill / color / stroke / background depending on the consumer's need. Single semantic axis (categorical identity), not split into fg/bg.

| Token | Light value | Dark value | Hue |
|---|---|---|---|
| `data.1` | `{violet.500}` | `{violet.400}` | violet (matches brand) |
| `data.2` | `{blue.500}`   | `{blue.400}`   | blue |
| `data.3` | `{green.500}`  | `{green.400}`  | green |
| `data.4` | `{yellow.500}` | `{yellow.400}` | yellow |
| `data.5` | `{red.500}`    | `{red.400}`    | red |
| `data.6` | `{neutral.500}`| `{neutral.400}`| neutral |
| `data.7` | `{orange.500}` | `{orange.400}` | orange (NEW palette) |
| `data.8` | `{cyan.500}`   | `{cyan.400}`   | cyan (NEW palette) |

**`code.N`** — code highlighting palette. Same 8 hues as `data.*` but darker stops because code-on-tinted-bg has different contrast targets. Currently consumed: `code.1` (keyword), `code.2` (number/function), `code.3` (string), `code.4` (attr), `code.5` (tag). `code.6..8` reserved.

| Token | Light value | Dark value | Role |
|---|---|---|---|
| `code.1` | `{violet.600}` | `{violet.300}` | keyword |
| `code.2` | `{blue.600}`   | `{blue.300}`   | number / function |
| `code.3` | `{green.600}`  | `{green.300}`  | string |
| `code.4` | `{yellow.600}` | `{yellow.300}` | attribute |
| `code.5` | `{red.600}`    | `{red.300}`    | tag |
| `code.6` | `{neutral.600}`| `{neutral.300}`| reserved |
| `code.7` | `{orange.600}` | `{orange.300}` | reserved |
| `code.8` | `{cyan.600}`   | `{cyan.300}`   | reserved |

### 5. Twelve new L3 action tokens — danger button

**Path**: `component.action.{bg,fg,border}-danger-{default,hover,pressed,disabled}` (12 tokens total)

**Why**: the `.lb-btn--danger` and `.lb-icon-btn--danger` CSS classes (used by Modal's destructive variant) referenced these tokens but they didn't exist — left over from an earlier "danger button removed" cleanup that wiped the tokens but not the CSS rules. Re-introducing them fully so the destructive button in Modal renders red again.

> ⚠️ **CORRECTED 2026-05-09** — the original spec for this item bound several tokens directly to L1 primitives (`{red.500}`, `{red.600}`, `{red.700}`, `{neutral.50}`), which violates the HARD RULE that L3 tokens NEVER skip L2. The plugin chat caught the violation during Item 5 registration. Bindings below now route through L2 (some via new tokens added in Item 8). Same hex output in light theme; dark theme correctly produces lighter saturated reds on hover/pressed (was a UX regression with the old direct-L1 spec).

| Token | $value |
|---|---|
| `bg-danger-default`      | `{bg.danger}` (= red.500) |
| `bg-danger-hover`        | `{bg.danger-bold}` (NEW L2 — see Item 8) |
| `bg-danger-pressed`      | `{bg.danger-boldest}` (NEW L2 — see Item 8) |
| `bg-danger-disabled`     | `{bg.disabled}` |
| `fg-danger-default`      | `{fg.inverse-bold}` (NEW L2 — see Item 8) |
| `fg-danger-hover`        | `{fg.inverse-bold}` |
| `fg-danger-pressed`      | `{fg.inverse-bold}` |
| `fg-danger-disabled`     | `{fg.inverse-muted}` |
| `border-danger-default`  | `{bg.danger}` (mirrors primary's pattern: border tracks bg) |
| `border-danger-hover`    | `{bg.danger-bold}` |
| `border-danger-pressed`  | `{bg.danger-boldest}` |
| `border-danger-disabled` | `{border.disabled}` |

Same shape as the existing `primary` / `secondary` / `ghost` / `link` groups, but routed through L2 for tier integrity.

### 6. New L2 "Stroke" sidebar category — `stroke.icon`

**JSON path**: `semantic.stroke.stroke.icon`

**Sidebar UI**: in the plugin's Theme → Size L2 view, the user currently sees three category headers under Size: **Radius**, **Component size**, **Border**. Add a **fourth header called "Stroke"** that holds the new `stroke.icon` token. Same shape as the existing Border (= border-width) group: a single L2 group whose values reference L1 size primitives.

**Why**: `--lb-icon-stroke-width` was previously a one-off CSS variable defined in `components.css` outside the token tree. The Theme editor's Stroke Icon knob mutated it inline but it had no JSON home, so the value never round-tripped. Renaming to `--lb-stroke-icon` and giving it a proper L2 home (`stroke.icon`) puts it inside the same architecture as the other size knobs (Stroke Action via `border-width.action`, Stroke Decorative via `border-width.thin`).

| Token | $value |
|---|---|
| `stroke.icon` | `{size.theme}` |

Default points at `size.theme` so icons follow the brand's Action stroke thickness (the "Brand" preset in the editor). Tunable by the editor: picking Thin / Brand / Bold relinks the L2 token to `size.hairline` / `size.theme` / `size.0_5x` respectively. Same relink pattern as `border-width.thin`.

### 7. L2 status intensity tokens — `bg/border` × {success,warning,danger,info} × {default, -muted, -subtle}

**JSON paths**: `semantic.{light,dark}.{bg,border,fg}.{success,warning,danger,info}{,-muted,-subtle}`

**Sidebar UI**: existing status colours under the Color L2 view stay in their current slots (fg / bg / border categories). For each status (success / warning / danger / info) and for each axis (bg + border), there are now THREE intensity tiers visible to the user:

- `bg.success` (saturated default, e.g. green.500)
- `bg.success-muted` (mid tint, e.g. green.200 light / green.800 dark)
- `bg.success-subtle` (soft tint, e.g. green.50 light / green.950 dark — this was the OLD `bg.success` value)

For `fg`, only TWO tiers exist (default + muted); `fg-X-subtle` was deliberately NOT added because text colour at the 3rd intensity step would fail WCAG AA against neutral page bg. (Decision documented in expert-ds knowledge and `feedback_l2_vs_l3_decision.md`.)

**Why**: the previous one-tier-per-status model meant components like Banner, Toast, and Badge all consumed the same soft-tint `bg.success` value. There was no way to express a "saturated success bg" (for filled status bars, saturated badges, or attention-grabbing toast variants) without inventing a new token at the L1 level — which would violate the L1-NEVER-from-L3 rule. Extending L2 with intensity tiers gives every consumer the correct semantic name for what they actually want.

| Property | Light values | Dark values |
|---|---|---|
| `bg.success`           | `{green.500}`  | `{green.500}` |
| `bg.success-muted`     | `{green.200}`  | `{green.800}` |
| `bg.success-subtle`    | `{green.50}`   | `{green.950}` |
| `fg.success`           | `{green.600}` (unchanged) | `{green.400}` (unchanged) |
| `fg.success-muted`     | `{green.500}`  | `{green.500}` |
| `border.success`       | `{green.500}`  | `{green.500}` |
| `border.success-muted` | `{green.300}`  | `{green.700}` |
| `border.success-subtle`| `{green.200}`  | `{green.800}` |

(Same shape × warning, danger, info — see `tokens/source-tokens.json` for full set.)

**Migration note for plugin authors**: the OLD value of `bg.success` (`{green.50}`) is now `bg.success-subtle`. The OLD value of `border.success` (`{green.300}`) is now `border.success-muted`. The default-suffix tokens (`bg.success`, `border.success`) now hold the saturated `green.500`. All Banner/Toast/Badge consumers in letbe-ds were migrated to the `-subtle` / `-muted` variants in the same commit. The plugin's existing `bg.success` token entry needs its value updated AND the new `-muted` / `-subtle` keys added.

### 8. Four new L2 tokens for tier-clean danger button + field hover

Added to letbe-ds in commit `b36545c` (2026-05-09) as part of fixing the L3→L1 violations in Item 5. The plugin needs these registered so future re-exports preserve them.

**JSON paths**:
- `semantic.{light,dark}.bg.danger-bold`
- `semantic.{light,dark}.bg.danger-boldest`
- `semantic.{light,dark}.border.emphasis-bold`
- `semantic.{light,dark}.fg.inverse-bold`

**Sidebar UI**: each new token sits inside its existing parent category (Color L2 view → bg / border / fg). No new sidebar headers needed.

**Values**:

| Token | Light value | Dark value | Why |
|---|---|---|---|
| `bg.danger-bold`     | `{red.600}` | `{red.400}` | Hover state for filled danger button. Mirrors `bg.accent-bold` shift pattern: light theme goes darker, dark theme goes lighter (more luminous against dark page bg). |
| `bg.danger-boldest`  | `{red.700}` | `{red.300}` | Pressed state. Same pattern, one step further. |
| `border.emphasis-bold` | `{neutral.500}` | `{neutral.500}` | Field hover border. Theme-stable mid-step that gives a clear contrast bump from resting (`border.emphasis` = neutral.400 light / neutral.700 dark; both move toward neutral.500 on hover). |
| `fg.inverse-bold`    | `{neutral.50}` | `{neutral.50}` | Theme-stable light fg for use on saturated/bold colored backgrounds. **This token does NOT theme-flip** — distinct from its siblings `fg.inverse` (theme-flipping for inverted-luminance surfaces like the tooltip) and `fg.inverse-muted` (theme-flipping muted variant for disabled-on-neutral states). |

**Why `fg.inverse-bold` (theme-stable) and not just bind to `fg.inverse` (theme-flipping)?**

`fg.inverse` is correctly theme-flipping for tooltip-style inverted-luminance surfaces — light text on dark island in light mode, dark text on light island in dark mode. But for **saturated colored bgs** (red.500, violet.500, etc.) the bg is theme-stable (same hex in both themes), so the text on it must also be theme-stable (always light). Binding the danger button to `fg.inverse` produced black text on saturated red in dark mode — both poor contrast and aesthetically wrong. `fg.inverse-bold` solves this cleanly while staying inside the established `fg.inverse-*` naming family.

**Document the family behavior in plugin descriptions**:
- `fg.inverse` — theme-flips for inverted surfaces
- `fg.inverse-muted` — theme-flips, muted variant
- `fg.inverse-bold` — **theme-stable** (neutral.50 both themes), for saturated/bold colored bg

**Future follow-up tracked in letbe-ds (separate session)**: migrate `action.fg-primary-*`, `.lb-card__badge`, `.lb-tab__badge`, and the `.lb-card--media-bg` `#fff` hardcode to use `{fg.inverse-bold}` too. Fixes the latent dark-mode contrast issues on the primary button and removes the existing `#fff` workaround in `components.css`.

---

## Why no fg / bg axis on `data` and `code`

The user's first instinct was `fg-data-N` + `bg-data-N` (16 tokens). After analysis we landed on flat `data.N` (8 tokens):

- A bar chart `<rect fill="…">` is neither `fg` nor `bg` in CSS terms — it's `fill`. Forcing it into the role-on-surface axis (which `fg.*`/`bg.*`/`border.*` represent) is a category error.
- Categorical palettes are conventionally named flat (`chart-1`, `categorical-color-1`) and are not prefixed with fg/bg.
- `data.N` is its own semantic axis (categorical identity), not part of the role-on-surface axis. Treating it as such keeps both axes clean.

For shading variants (lighter/darker shade of the same series), the plan is to use opacity for transient effects (hover, area fills) and add explicit per-hue stops (`data.1-emphasis`, `data.1-muted`) IF a real component asks. Don't pre-build.

---

## Verification after plugin update

After registering the new tokens in the plugin and re-exporting:

1. **Diff the new export against current `tokens/source-tokens.json`** — only differences should be:
   - Plugin metadata (variable IDs, library refs, etc. — expected)
   - OKLCH solver's hex value refinements for orange/cyan stops (use the plugin values; the in-JSON hexes are derived approximations)
   - Optional `$description` text edits if the plugin has nicer descriptions

2. **Re-import the export to letbe-ds**, then run:
   ```
   node scripts/build-tokens.js
   ```
   `tokens/theme.css` should regenerate with all 57 expected lines (22 orange + cyan stops, 1 size.theme, 1 border-width.action, 8 data × 2 themes, 8 code × 2 themes, 1 stroke.icon).

3. **Open `http://localhost:8080/colors/`** and verify Orange + Cyan palettes display correctly with both light and dark theme.

4. **Open `http://localhost:8080/charts/`** and verify the 8-token data palette swatch grid renders. Switch to dark theme — colors should bump one stop lighter.

5. **Open `http://localhost:8080/code-block/`** and verify syntax highlighting works (keyword/string/number colors visible). Toggle dark theme — colors should switch.

6. **Test export** from the theme editor (cog icon → Export tokens). Diff the downloaded JSON against the current `source-tokens.json` — only difference should be metadata. The new tokens (`data.1`, `code.1`, `orange.500`, `cyan.500`, `size.theme`, `border-width.action`, `stroke.icon`) must all appear in the export output.

---

## Outstanding (separate decisions)

These exist in letbe-ds but were NEVER in the Figma plugin and are NOT part of this handoff. Worth deciding on in the plugin session:

- **`brand.*` L1 palette** — runtime-generated by the theme editor when the user picks a brand color. Currently the plugin has no concept of this palette. Options:
  - Leave as-is: brand exists only in user exports, plugin source stays palette-free for `brand`.
  - Add a default `brand` palette to plugin source (e.g. = violet), so the namespace exists in the plugin's variable model.
  - Recommended: leave as-is. The runtime-only model has worked fine; baking a default into plugin source adds confusion without payoff.

---

## Files modified in letbe-ds (for context)

- **`tokens/source-tokens.json`** — primitives.orange, primitives.cyan, primitives.size.theme, semantic.border-width.border-width.action, semantic.{light,dark}.data.1-8, semantic.{light,dark}.code.1-8, **semantic.stroke.stroke.icon (new — item 6)**, twelve `component.action.{bg,fg,border}-danger-*` (item 5) added.
- **`tokens/theme.css`** — regenerated. Do not edit manually.
- **`scripts/build-tokens.js`** — extended `COLOR_HUE_PALETTES` (+ optional `brand`), and emits the new `L2 — Stroke semantic` block (`semantic.stroke.stroke.*`).
- **`js/token-applier.js`** — extended palette list (orange + cyan + optional brand); L2 fg/bg/border loop also iterates `data` + `code`; `semGroups` includes `stroke.stroke` so `--lb-stroke-icon` is emitted; **import sweeps ALL inline `--lb-*` so the imported file IS the new "zero overrides" state**.
- **`js/token-exporter.js`** — extended `L1_GROUPS`, `L2_ROLE_GROUPS`, `SEMANTIC_NAMED_GROUPS` (+ stroke); typography `--lb-t-*` composites now round-trip via a `__composite__` path marker in `setAtPath`; new public `clearImport()` API.
- **`js/theme-editor.js`** — Factory reset uses `location.reload()` for guaranteed canonical state; **Save as baseline** button (folds inline overrides into the imported stylesheet); aria-hidden / inert kept in sync with `.theme-editor--open`; help accordion above the knobs; `--lb-icon-stroke-width` → `--lb-stroke-icon` rename.
- **`js/gallery-layout.js`** — fires `lb-tokens-imported` event after a successful import so the editor resets knob state + UI.
- **`components/components.css`** — replaced 24 invented tokens with system-token references; `--lb-icon-stroke-width` → `--lb-stroke-icon` (now sourced from `semantic.stroke.stroke.icon` via theme.css instead of the orphan `:root` declaration).
- **`components/theme-editor.css`** — help-accordion styles + `.theme-editor__help`.
- **`components/meta.json`**, **`icons/index.html`** — `--lb-icon-stroke-width` → `--lb-stroke-icon` (docs).
- **`js/lb.js`** — `SHARED_DATA_PALETTE_VARS` updated to use `--lb-data-1..8`; `_dataGap()` reads `--lb-size-0-5x` instead of the deleted `--lb-data-gap`.
- **`colors/index.html`** — Orange + Cyan palette sections added.
- **HTML demo pages** (sparkline, donut, dashboard, bar-list, bar-chart, charts) — `--lb-data-series-N` → `--lb-data-N`.

All commits push to the `m1ha1l0/letbe-ds` GitHub repo. The plugin session can clone this repo to inspect what consuming code expects.

---

## 9. L2 vocabulary refactor (2026-05-11)

Foundational naming change. Output of a multi-turn audit triggered by dark-mode visibility bugs that revealed inconsistent suffix semantics across the L2 layer.

### The new L2 vocabulary

**Intensity scale (single axis, signed):**

| Suffix | Position | Meaning |
|---|---|---|
| `subtle` | -2 | Least present (softest tint, faintest border) |
| `muted` | -1 | Less present than default |
| (none) | 0 | Baseline for the role |
| `strong` | +1 | More present than default |
| `bolder` | +2 | Most present (saturated, highest contrast) |

**Same suffix means the same direction across every axis.** `muted` always = -1. `strong` always = +1.

**HARD RULE — L2 NEVER carries state vocabulary.** State suffixes (`-hover`, `-pressed`, `-focus`, `-active`, `-disabled`, `-selected`, `-error`) are FORBIDDEN at L2. They only appear at L3. The plugin must enforce this when listing or editing L2 tokens. (Documented in `ds-knowledge/token-do-and-dont.md`.)

### Rename table

10 token renames + 1 dark-theme value fix. All changes are **name only** — hex output unchanged in light theme; dark `border.muted` value bumped.

**bg axis:**

| Old name | New name | Reason |
|---|---|---|
| `bg.subtle` | `bg.strong` | Was +1 going UP, mis-named with DOWN-suffix |
| `bg.muted` | `bg.bolder` | Was +2 going UP, mis-named with DOWN-suffix |
| `bg.emphasis` | `bg.inverse` | Role rename — pairs with `fg.inverse` (tooltip surface) |
| `bg.accent` | `bg.accent-subtle` | Old soft accent moves to the -2 position |
| `bg.accent-emphasis` | `bg.accent` | Saturated default IS the accent |
| `bg.accent-bold` | `bg.accent-strong` | Intensity-named, not state-named |
| `bg.accent-boldest` | `bg.accent-bolder` | Intensity-named, not state-named |
| `bg.danger-bold` | `bg.danger-strong` | Same pattern |
| `bg.danger-boldest` | `bg.danger-bolder` | Same pattern |

**fg axis:**

| Old name | New name |
|---|---|
| `fg.inverse-bold` | `fg.inverse-strong` |

**border axis:**

| Old name | New name | Reason |
|---|---|---|
| `border.emphasis` | `border.strong` | Asymmetric noun → adjective |
| `border.emphasis-bold` | `border.bolder` | Drop the `bold` collision with `font-weight` |

### Dark-theme value fix (NOT a rename; an actual value change)

| Token | Light dark-theme value (old) | Light dark-theme value (new) | Reason |
|---|---|---|---|
| `border.muted` | `{neutral.900}` | `{neutral.800}` | Old value was invisible at 1px against `bg.default` (neutral.950, only one stop away). New value collapses to same L1 as `border.default` in dark theme. |

### Sidebar UI impact

- The plugin's L2 sidebar should list `subtle / muted / default / strong / bolder` in this order under each axis (bg / fg / border).
- `bg.inverse` sits alongside other neutral bg tokens (NOT as a `strong/bolder` variant — it's a role token, theme-flipping, paired with `fg.inverse`).
- `bg.accent-subtle / accent-muted / accent / accent-strong / accent-bolder` lay out as a 5-step intensity ladder.
- `bg.danger / -muted / -subtle / -strong / -bolder` same shape (status row with both directions).

### Files modified in letbe-ds

- `tokens/source-tokens.json` — 10 L2 keys renamed × 2 themes = 20 entries renamed; 1 dark-theme value bump; L3 alias targets updated to point at new L2 names.
- `tokens/theme.css` — regenerated.
- `scripts/build-tokens.js` — header comment updated to use new names.
- `components/components.css` — all consumer CSS bindings updated (~50 bindings, mostly bg-subtle/bg-muted family).
- `components/gallery.css` + `components/theme-editor.css` — bindings updated.
- `js/theme-editor.js` — brand-derivation map keys + `bgHexFor()` calls + comments updated.
- HTML demo pages — animation, charts, command-palette, dashboard, donut, modal, opacity bindings updated.

### Migration note for plugin authors

Find/replace must be **whole-token-name** (word boundary), not substring. `bg-subtle` is now `bg-strong`, but `fg-subtle` and `bg-success-subtle` STAY (those were correctly named DOWN-direction). Same for `muted`: `bg-muted` → `bg-bolder`, but `fg-muted`, `border-muted`, `bg-success-muted` all STAY.

The collision case to handle carefully: `bg-accent` (soft) → `bg-accent-subtle`, AND `bg-accent-emphasis` (saturated) → `bg-accent`. Atomic swap; the old `bg-accent` name has TWO different meanings in pre/post state. Use a placeholder during migration or rename in two passes.

### Slicing in letbe-ds

The refactor shipped as 8 atomic commits (one per rename group):
- `0e4750f` — Slice 1: dark border-muted value fix
- `0076986` — Slice 2a: bg-emphasis → bg-inverse
- `36aa690` — Slice 2b: bg-subtle/bg-muted → bg-strong/bg-bolder
- `fcbb228` — Slice 2c: bg-accent atomic swap
- `da529d0` — Slice 2d: bg-accent-bold/boldest → bg-accent-strong/bolder
- `cd2925f` — Slice 2e: bg-danger-bold/boldest → bg-danger-strong/bolder
- `3b85871` — Slice 2f: fg-inverse-bold → fg-inverse-strong
- `e69d5ce` — Slice 2g: border-emphasis/emphasis-bold → border-strong/bolder

Plugin chat can replicate the same slicing or do it as one big rename — same end state.

---

## 10. Typography refactor — phase 1 (2026-05-13)

**Phase 1 = JSON shape only. Sizes unchanged.** The Figma plugin needs to mirror the new vocabulary so future re-exports preserve it AND so designers can use Figma variable modes for responsive typography.

This is intentionally a SMALLER refactor than originally scoped. A prior plan (DS-Expert spec) proposed rebuilding L1 with computed `base × ratio^n` step aliases replacing the 13 hand-tuned sizes. That attempt broke component rendering in dense UI and was reverted. The current phase keeps the hand-tuned sizes intact and just adds the architectural plumbing for per-role family swap and responsive modes. The "editor-controlled scale formula" goal remains future work.

### What changed in letbe-ds (3 atomic commits)

| Commit | Change |
|---|---|
| `3b888d8` | F1 — Per-role family mapping: every L2 composite token's `fontFamily` now references `{typography.family.<role>}` instead of `{font.family.sans}` |
| `e7c43d8` | F2 — Wire `--lb-font-family-mono` consumers to the new slot 3 (Roboto Mono) |
| `23b0312` | F4 — `$modes.S/M/L` on all 22 L2 typography tokens; legacy `$modes.mobile` renamed to `$modes.S`; M and L default to empty (inherit base) |

Also live (from earlier scaffolding commits `ed2ce4f` + `af9596f`, before the revert): the L1 primitives `font.family.{1,2,3}`, `font.base.{S,M,L}`, `font.scale-ratio.{S,M,L}`, and the L2 `semantic.typography.family.{role}` aliases. These are now ACTIVELY USED by the composite tokens.

### L1 typography primitives (final shape)

```
primitives.font.family.sans   — DEPRECATED, still present as shim. Same value as font.family.1.
primitives.font.family.1      — Primary family slot. Default: Inter.
primitives.font.family.2      — Secondary family slot. Default: Inter (= same as slot 1).
                                Reserved for action role when brand wants typographic distinction.
primitives.font.family.3      — Monospace family slot. Default: Roboto Mono.

primitives.font.base.S        — Mobile base font size. Default: 16px.
primitives.font.base.M        — Tablet base. Default: 16px.
primitives.font.base.L        — Desktop base. Default: 16px.

primitives.font.scale-ratio.S — Mobile type-scale ratio. Default: 1.25.
primitives.font.scale-ratio.M — Tablet. Default: 1.25.
primitives.font.scale-ratio.L — Desktop. Default: 1.25.

primitives.font.line-height-method  — Internal enum, default "4px-grid".
```

**NOTE on `base` and `scale-ratio`**: these primitives EXIST in the JSON and the build script emits step aliases (`--lb-font-size-step-{n2..8}`) derived from them. But L2 composite tokens currently DO NOT reference the step aliases — they still reference the hand-tuned `font.size.{xs..8xl}` chain. The step aliases are inert today; reserved for a future editor-controlled formula-driven typography option (phase 2, not in scope for plugin Item 10).

Plugin should register `font.family.{1,2,3}`, `font.base.{S,M,L}`, `font.scale-ratio.{S,M,L}`, and `font.line-height-method` as variables, but the values are display-only for now (until phase 2 wires them).

The deprecated `font.family.sans` shim will be removed when phase 2 lands; until then, it stays.

### L2 family aliases (the per-role mapping layer)

New L2 tokens under `semantic.typography.family.<role>`:

| Token | Default value | Used by |
|---|---|---|
| `typography.family.display` | `{font.family.1}` | display.{xs,s,m,l,xl} |
| `typography.family.heading` | `{font.family.1}` | heading.{s,m,l,xl} |
| `typography.family.body` | `{font.family.1}` | body.{xs,s,m,l,xl} |
| `typography.family.action` | `{font.family.2}` | action.{s,m,l} |
| `typography.family.label` | `{font.family.1}` | label.{s,m,l} |
| `typography.family.caption` | `{font.family.1}` | caption.{s,m} |

These aliases are the KNOB. Changing `typography.family.action.$value` from `{font.family.2}` to `{font.family.3}` instantly swaps every button/tab/link label to monospace. Composite tokens reference the alias, not the slot directly.

Plugin should register these as 6 fontFamily-type variables, each aliased to one of the family.N variables.

### $modes shape — S / M / L

Every L2 composite typography token now has the shape:

```json
"body": {
  "m": {
    "$type": "typography",
    "$value": {
      "fontFamily": "{typography.family.body}",
      "fontSize": "{font.size.m}",
      "fontWeight": "{font.weight.regular}",
      "lineHeight": "{font.line-height.m}",
      "letterSpacing": "{font.letter-spacing.normal}"
    },
    "$modes": {
      "S": {},
      "M": {},
      "L": {}
    }
  }
}
```

Rules:
- **Every L2 token has all three modes declared**, even if the override is empty `{}`.
- Empty `{}` means "inherit from `$value`". CSS skips emission for empty modes (no wasteful `@media :root {}` blocks).
- Properties override individually — a mode can override `fontSize` but inherit `fontFamily` from `$value`.

Currently populated overrides (8 tokens):
- `display.{xs,s,m,l,xl}.$modes.S` — shrinks each display size on mobile (was the legacy `$modes.mobile` block; renamed to S)
- `heading.{m,l,xl}.$modes.S` — shrinks each heading size on mobile

All other 14 tokens have all 3 modes empty (= same size at every viewport).

**Plugin needs to create 3 Figma variable modes — `S`, `M`, `L`** — on every L2 typography variable (or just the ones with non-empty overrides; depends on whether the plugin always declares all modes or only populated ones). Recommendation: always declare all three so the variable model is uniform; designers can override M or L from inside Figma without touching JSON.

### CSS breakpoints (for designer reference)

```
S: max-width 600px      (mobile)
M: 601px to 1023px      (tablet)
L: min-width 1024px     (desktop, default)
```

These match the design-system T-shirt sizing vocabulary used by spacing, radius, icon, etc.

### Sidebar UI impact

- **Family slots** (`font.family.{1,2,3}`): plugin sidebar should expose these as 3 pickers. The L1 vocabulary should not use the legacy `sans` name; that's the deprecated shim.
- **Family aliases** (`typography.family.<role>`): plugin sidebar should show 6 dropdowns (one per role), each picking which slot the role uses. UI label: "Display uses → Slot 1 / Slot 2 / Slot 3".
- **Mode picker**: typography section in Theme Studio should let the designer preview each variable mode (S/M/L).

### What is NOT in scope for plugin Item 10

These remain future work in letbe-ds (separate phase 2):

- Editor UI in letbe-ds for Google Fonts lazy-load picker
- Editor UI for live base/ratio mutation
- L2 composite tokens repointed to formula-derived `step` aliases (the `base × ratio^n` chain)
- Removal of the deprecated `font.family.sans` shim
- Removal of the hand-tuned `font.size.{xs..8xl}` primitives

When phase 2 lands, the plugin will receive a follow-up item documenting those changes.

### Files modified in letbe-ds (phase 1)

- `tokens/source-tokens.json` — 22 L2 composite `fontFamily` refs repointed; `$modes.S/M/L` shape added to all 22; legacy `$modes.mobile` renamed to `$modes.S` on 8 tokens.
- `scripts/build-tokens.js` — `MODE_BREAKPOINTS` extended with S/M/L mappings; empty `$modes` blocks now skipped at CSS emission; deprecation warning for legacy `mobile` mode usage.
- `tokens/theme.css` — regenerated.
- `components/components.css` + `gallery.css` — 2 direct `--lb-font-family-sans` refs renamed to `--lb-font-family-1`.
- `components/components.css` + `gallery.css` + `theme-editor.css` — 16 `--lb-font-family-mono` refs renamed to `--lb-font-family-3`.
- 9 HTML demo pages — `--lb-font-family-mono` → `--lb-font-family-3` (calendar, color-picker, command-palette, input, layout, list, modal, segmented, select).

### Migration note for plugin authors

This phase is ADDITIVE in spirit. The plugin's current handling of `font.family.sans` continues to work because the shim still resolves; the new `font.family.{1,2,3}` slots just join it. Same for `$modes.mobile` — the build script still accepts it as an alias of `$modes.S` with a deprecation warning.

Practically the plugin should:
1. Register the new L1 primitives (`font.family.{1,2,3}`, `font.base.{S,M,L}`, `font.scale-ratio.{S,M,L}`, `font.line-height-method`)
2. Register the new L2 family aliases (`typography.family.<role>` × 6)
3. Add 3 Figma variable modes (`S`, `M`, `L`) to the typography variable collection
4. Read `$modes.S/M/L` overrides on each L2 composite and write them as the per-mode values of the Figma variable
5. Treat the legacy `font.family.sans` as the same source as `font.family.1` during import to avoid drift (or just don't register `sans` at all and rely on the shim staying in JSON)

### Slicing in letbe-ds

3 atomic commits:
- `3b888d8` — F1: 22 L2 composite fontFamily refs repointed to `{typography.family.<role>}` aliases. Zero visual change.
- `e7c43d8` — F2: `--lb-font-family-mono` → `--lb-font-family-3` (25 refs across 12 files). Visible: monospace text now actually renders in Roboto Mono instead of browser-default.
- `23b0312` — F4: `$modes.S/M/L` shape uniform across all 22 L2 typography tokens. Build script S/M/L breakpoint mappings. Zero visual change.

Plugin chat can pick these up as one batch or three — same end state.

---

### 11. Textarea → Input variant merge (plugin-side component consolidation) ✅ DONE (library published; owner-confirmed 2026-09-15)

**Scope is Figma-component-only — no token / JSON changes.** Textarea was always 95% the same as Input (same fill / border / radius / focus / disabled tokens). letbe-ds-side has been consolidated: there is no more `.lb-textarea` class. A `<textarea>` element now uses `<textarea class="lb-input lb-input--multiline">`, sharing every token and state with `<input class="lb-input">`.

**What the plugin should do:**

1. Open the Input component set in Figma (the one with variants for size × state × icon slots).
2. Add a new **boolean variant property** named `multiline` (default `false`).
3. When `multiline = true`, the component should:
   - Use a `<textarea>` (or Figma's frame equivalent) instead of a single-line input
   - Min-height ~80px (matches `min-height: 5rem` in letbe-ds)
   - Vertical padding matches `var(--lb-size-2x)` (top + bottom) instead of single-line baseline
   - Resize behaviour: vertical-only handle visible
   - All other variant axes (size, state, error/success border, disabled) still apply on top
4. Delete the standalone Textarea Figma component once Input's `multiline=true` variant is bound to every existing Textarea consumer (page / instance) in Figma.

**Token bindings to verify on the new variant:**
- `bg`: `field-bg-default` / `field-bg-disabled` (already used by Input)
- `border`: `field-border-default` / `-focus` / `-error` / `-success` / `-disabled` (already used by Input)
- `fg`: `field-fg-default` / `-placeholder` / `-disabled` (already used by Input)
- `radius`: `radius-field`
- `border-width`: `border-width-action`
- Typography: `t-body-m` (default) or `t-body-s` (when combined with `size=small`)

**Why this is plugin-only:**

No new tokens were invented — the multiline variant consumes exactly the same field tokens Input already uses. The plugin's variable bindings carry over verbatim. The only change is a structural Figma one: one component instead of two.

**Files modified in letbe-ds (Item 11):**

- `components/components.css` — added `.lb-input--multiline` modifier; removed `.lb-textarea` + `.lb-textarea-field` rules (was 9 selectors)
- `textarea/index.html` — gallery page rewritten to use new variant pattern; sections mirror Input (Default / Sizes / States)
- `components/meta.json` — Textarea entry description updated to reflect Input-variant status

**Memory references:**

- `project_textarea_to_input_consolidation.md` — the parked work that drove this
- `feedback_letbe_ds_check_lb_js_first.md` — extend, don't fork

---

## 🟢 New component sets — existing-token mapping (Items 12–14)

These came out of the 2026-05-27 modern-UX component-set evaluation (Media Player / Timeline / AI Chat). **User decision (2026-05-27): build all three from the colour tokens that already exist — do NOT mint new colour tokens up front.** If a built component looks visually off, we revisit and mint a token THEN, via the plugin. Binding components directly to existing L2/L3 (rather than adding `media.*` / `timeline.*` / `bubble.*` L3 aliases) is also what `feedback_l2_vs_l3_decision.md` mandates — no 1:1 L3 aliases; bind to L2.

The tables below are the **build reference**: which existing token each need consumes. No registration work for the plugin here unless a 🟢 flips to ⬜.

### 12. Media Player — existing-token map

| Need | Existing token to use |
|---|---|
| Player chrome surface | `--lb-surface-bg-elevated` (via Card) |
| Scrim over media | `linear-gradient(transparent, var(--lb-bg-overlay))` — gradient is a CSS construct, the colour is the existing `bg-overlay`. No token needed. |
| Control surface (over video) | `--lb-bg-inverse` or reuse icon-btn ghost `--lb-action-bg-ghost-*` |
| Control glyph fg | `--lb-fg-inverse-strong` |
| Scrubber played fill | `--lb-bg-accent` (matches Slider) |
| Scrubber buffered fill | `--lb-bg-bolder` |
| Scrubber track | reuse Slider's existing track token |
| `::cue` subtitle bg / fg | `--lb-bg-inverse` / `--lb-fg-inverse-strong` |
| Now-playing badge | reuse Badge (existing) |
| Error / empty | reuse Banner / Empty-state (existing) |

**Open NON-colour question (not a colour token):** 44px mobile touch target. `icon-btn--medium` is 40px. Decide during build whether to add a `size` primitive / `icon-btn--large-touch`, or just set `min-height/min-width` on the media transport buttons in CSS. Revisit at build time.

### 13. Timeline — existing-token map

| Need | Existing token to use |
|---|---|
| Track lane bg | `--lb-surface-bg-default` |
| Waveform fill (active region) | `--lb-bg-accent` |
| Waveform dim (outside region) | `--lb-bg-bolder` |
| Playhead | `--lb-bg-danger` (warm-red convention) OR `--lb-bg-accent` (on-brand). Pick at build; both exist. |
| Trim handle bg / grabber | `--lb-bg-accent` / `--lb-border-strong` |
| Region scrim (trimmed-out) | `--lb-bg-overlay` via `color-mix` for alpha, or `--lb-bg-disabled` |
| Ruler tick major / minor | `--lb-border-strong` / `--lb-border-muted` |
| Ruler label | `--lb-fg-muted` |

### 14. AI Chat — existing-token map

| Need | Existing token to use |
|---|---|
| User bubble bg | `--lb-bg-accent-muted` |
| Assistant bubble bg | `--lb-surface-bg-elevated` |
| System bubble bg | `--lb-bg-strong` |
| Tool-call sub-bubble bg | `--lb-bg-info-subtle` |
| Streaming cursor | `--lb-fg-accent` |
| Hover-actions toolbar surface | `--lb-surface-bg-overlay` |
| Code block in bubble | reuse code-block + `--lb-code-1..8` |
| Citation pill | reuse Badge (info) |

### 15. Add `--lb-size-3-5x = 14px` L1 primitive + sweep 8 component sites ✅ DONE 2026-06-01

**Final status 2026-06-01.** Three-step close-out:

1. **letbe-tokens upstream (NOW DELETED):** `3_5x = 14px` was originally pushed to `letbe-tokens@main` commit `1524004` (plugin chat) as a forward-looking baseline entry. Later the same day, the `letbe-tokens` repo (`m1ha1l0/letbe`) was deleted — letbe-ds had drifted 132 tokens ahead and was already the canonical source-of-truth, making the upstream redundant. The plugin-chat commit is preserved in a local clone but no longer has a remote.
2. **letbe-ds source-tokens.json:** `3_5x` added directly to the factory-reset baseline as a documented exception to the "never hand-edit" policy (`letbe-ds@d82a00c`). Verified round-trip-safe via Theme Editor → Figma plugin → export → import cycle: `3_5x` survived both directions byte-perfectly; only intended brand-colour change diffed (proves plugin's generic L1 reader handles the new primitive without code changes).
3. **letbe-ds components sweep:** all 8 `0.875rem` raw-value hits swapped to `var(--lb-size-3-5x)`. TODO comments dropped. Zero visual delta (14px = 14px).

**Why.** The 2026-06-01 HYGIENE audit of `components/components.css` found 8 hits of the raw value `0.875rem` (14px) across 7 component families, all on the same semantic pattern: a small glyph slot used as an icon-at-field-label or compact indicator. Affected components:

- `.lb-flag--rect.lb-flag--small .lb-flag__img` (short edge of rect flag)
- `.lb-card__stat-delta svg` (stat-delta indicator)
- `.lb-field__success > [data-lb-icon]` (input field success hint icon)
- `.lb-segmented--sm .lb-segmented__icon` (small segmented icon)
- `.lb-switch::after` (switch thumb)
- `.lb-dropdown-field__hint--success > [data-lb-icon]` (dropdown field success hint icon)
- `.lb-datepicker-field__hint--success > [data-lb-icon]` (datepicker field success hint icon)
- `.lb-code-block__copy [data-lb-icon]` (code-block copy button icon)

The 14px value sits cleanly between the existing `--lb-size-3x` (12px) and `--lb-size-4x` (16px). Fits the geometric scale.

**Naming.** Per the existing L1 size scale (`--lb-size-Nx`), this slot uses the `3-5x` segment naming for half-step intermediate values between integer steps. Confirms with the existing `--lb-size-0-5x` precedent (the only current half-step in the scale).

**Prerequisite (CORRECTED 2026-06-01).** Earlier draft of this item stated "plugin must gain dynamic L1 size-token registration" and pointed at Milestone U. **That was a misdiagnosis** caught by the plugin chat on 2026-06-01. The actual architecture:

- The Figma plugin does NOT carry a fixed L1 size-primitive schema. It reads `size/*` keys generically via a prefix match in plugin `main.js` (`if (varName.indexOf('size/') === 0) return ['WIDTH_HEIGHT','GAP','CORNER_RADIUS','STROKE_FLOAT']`). Any new `size/*` entry in whatever JSON source the plugin is configured against flows through to Figma as a variable with no plugin code change required.
- Milestone U (Path 3 — "dynamic L2/L3 creation") is about an **in-Figma UI** for adding tokens without editing JSON. It is a UX nicety, NOT a prerequisite for new L1 tokens existing.
- The actual minimal path used 2026-06-01 was: edit the source-tokens JSON directly (today, that's `letbe-ds/tokens/source-tokens.json` since letbe-tokens upstream is deleted) → rebuild via the consumer's build script → commit. Plugin code untouched.

**Workflow.** Plugin work always happens in a separate session from letbe-ds work. Going forward, future L1 size primitive additions follow the same minimal path inside letbe-ds — no Milestone U dependency, no plugin code change. The Theme Editor → Figma plugin → export → `scripts/import-tokens.js` round-trip is the canonical sync surface.

**Remaining letbe-ds work.** All 8 hits are currently raw `0.875rem` with inline TODO comments:

```
/* TODO: var(--lb-size-3-5x) once plugin supports size-token registration (PLUGIN-HANDOFF item 15) */
```

The TODO text is also misleading (it implies plugin work was needed). On the sweep slice, both swap the value and drop the misleading clause:

```
width: var(--lb-size-3-5x); height: var(--lb-size-3-5x);
```

Sweep gates on the next Figma plugin export round-trip into letbe-ds (`scripts/import-tokens.js`) emitting `--lb-size-3-5x: 14px;` in `theme.css`. Zero visual delta (14px = 14px).

### 16. Two new L3 surface tokens — cutout / separator rings ✅ DONE 2026-08-05 (heading trued 2026-09-15; the summary table already said ✅)

**Added to letbe-ds 2026-07-20** (`tokens/source-tokens.json` `component.surface`, rebuilt into `theme.css`, in use across 3 components). Plugin needs them registered so re-exports round-trip without stripping them.

**The two tokens (Figma slash-paths → L2 alias):**

| Figma path | CSS var | `$value` | `$type` |
|---|---|---|---|
| `surface/border/cutout` | `--lb-surface-border-cutout` | `{bg.default}` | color |
| `surface/border/cutout-elevated` | `--lb-surface-border-cutout-elevated` | `{bg.strong}` | color |

Register them in the same `surface` L3 group as `surface/border/{default,elevated,overlay}`, right after `border-overlay`.

**Why they alias a `bg` token (this is intentional, not a tier error):** a cutout ring must *equal the surface behind it*, so overlapping/floating elements read as separated. Same structural move `action/border/primary-default → {bg.accent}` already makes (a filled button's edge equals its own fill). The rule that separates this from a genuine violation: **a border that must EQUAL a fill/surface aliases a bg token; a border that is a separator/outline aliases a border token.** These are the "equal a surface" case.

**Consumers already migrated (letbe-ds side):**
- `.lb-avatar-group > .lb-avatar` — ring → `surface-border-cutout` (base page)
- `.lb-slider` thumb (webkit + moz) → `surface-border-cutout` (base page)
- `.lb-media__range` thumb (webkit + moz) → `surface-border-cutout-elevated` (media chrome bg = `surface-bg-elevated`; the old `surface-bg-default` was one step too light — this fixes a latent mismatch)

Border taxonomy gaps surfaced during this work are consolidated below (see "Known deliberate absences"). **Nothing there is mintable now — the two cutout tokens are the only active item.**

### 17. Style-minting wishlist — RETIRED 2026-08-05, absorbed into item 22 ✅→22

Every wishlist row is now either MINTED into the ramp (item 22: heading/xs absorbs title-semibold-on-body, t-overline absorbs group-label, t-code-s absorbs kbd-mono, counter digits ride t-code-s/heading-xs contexts), explicitly DROPPED as a decision (badge/pill + counter lh-1: the +4px line-box growth was accepted as correct hug-driven theming — do not re-litigate; tooltip-2xs: t-caption-s covers it), or deliberately RAW forever (footer giant 160px = brand decoration, not typography). Effect styles (shadow-1, focus ring) remain plugin-side work — carried into item 22's notes. Historical wishlist below for reference:

**Text styles:**
| Proposed style | Used by | Note |
|---|---|---|
| badge/pill | `.lb-badge`, chips | line-height 1 |
| title-semibold-on-body | card/list titles set in body size + semibold | |
| counter digits | `.lb-counter` | |
| group-label | `.lb-nav__group-label` AND `.lb-shell__group-label` — one voice since aa4f64c (fg-muted, t-label-l family, t-body-xs, medium, 0.04em). Mint ONCE, apply to both. | uppercase micro-label |
| kbd-mono | `kbd` keycaps | mono at caption size |
| tooltip-2xs | `.lb-tooltip` | smallest text role |

**Effect styles:** `shadow-1` and the focus ring.

Code side needs nothing — these already render correctly from tokens in CSS; this is Figma-fidelity work only.

### Known deliberate absences — border taxonomy (flagged, NOT minted)

Audited 2026-07-20 (full `components.css` sweep + 28-agent adversarial verification of every candidate ring/border). The border axis has three intentional gaps. Each is **documented, not an oversight** — the rule is mint-on-first-real-consumer, and none has a consumer today. Listed so a reviewer (or future you) sees the reasoning, and so the trigger for each is recorded.

| Gap (proposed name, tier) | Why it's absent | Mint when… (first real consumer) |
|---|---|---|
| **`border-inverse`** (L2) | Border axis has no inverse partner though `bg-inverse` + `fg-inverse*` exist. Verified: `bg-inverse` currently has **zero consumers**, and the only dark surface (tooltip) has **no border** — it reads via contrast + shadow and inverts correctly. So nothing needs it yet. | A dark surface first gains a stroke: a hairline outline on the tooltip / a dark menu / dark toast-snackbar; a dark chip or `kbd` keycap; a divider inside an inverse surface; or the first component that paints `bg-inverse` and needs an outline. |
| **selection/focus *offset-gap*** (own role, likely L3) | `.lb-color-picker__preset--active` (L5283) draws `0 0 0 2px {bg.default}, 0 0 0 4px {border.accent}` — the inner `bg.default` stop is a surface-colored *moat* between the swatch and its accent selection ring. This is a **distinct concept from the cutout** (a spacer between an element and its own ring, not a ring behind a floating element). Currently the only such gap in the system. | A second consumer needs a surface-colored offset gap between an element and a selection/focus ring. Then tokenize as its own role (e.g. `surface/border/offset-gap`), **not** as a cutout variant. |
| **`border-accent-muted` / `border-accent-subtle`** (L2) | `bg-accent` and `fg-accent` both carry `-muted` / `-subtle` intensity steps; `border-accent` is a lone full-strength step. Cross-axis asymmetry. No consumer wants a quiet accent outline yet. | A quiet/low-emphasis accent outline first appears — ghost-selected state, a subtle-accent chip, a low-emphasis selected card edge — with nowhere to bind but full-strength `border-accent`. |

Not listed as a gap because it's *deliberately complete*: the neutral border tiers (`border-default` / `-muted` / `-strong` / `-bolder`) fully cover field edges + separators — the absence of more neutral border steps is intentional, not missing.

### Discipline reminder

Use existing tokens. If during a build a component genuinely can't be served by any existing token (and looks wrong as a result), STOP that slice, log the specific gap here (flip 🟢 → ⬜ with proposed L3 name + L2 routing), and queue a plugin session. NEVER add a var to `theme.css` directly (2026-04-30 incident) — new tokens are authored in `source-tokens.json` then rebuilt. Most likely we won't need any — the existing L2/L3 set is rich enough to cover all three sets.


### 18. Re-route `action/fg-selected` + `action/border-selected` → `{fg.accent}` ✅ (plugin 2026-08-05)

**Changed in letbe-ds 2026-07-31** (source-tokens.json, rebuilt into theme.css). Both aliased `{bg.accent}` — a FILL color used as text/indicator. Measured in dark mode: violet-600 on neutral-950 ≈ **2.9:1** (fails 4.5:1 text AND the 3:1 non-text minimum for the underline). `{fg.accent}` is the mode-corrected accent (violet-600 light / violet-400 dark): **8.5:1 dark / 7.3:1 light**. Update both variable aliases in the plugin so re-exports round-trip. Consumers (tabs selected, segmented active, pills) need no changes — alias-level fix.

**Amended by item 19 (2026-08-03):** `action/fg-selected → {fg.accent}` stands; `action/border-selected` has since moved to `{border.accent}` (role-correct, numerically identical). Apply items 18 + 19 together in one plugin sitting.

### 19. Activity-color consolidation — two existing-token value edits ✅ (plugin 2026-08-05)

**Changed in letbe-ds 2026-08-03** (source-tokens.json, rebuilt; expert-ds consult + owner alignment). No new tokens — the plugin only re-reads two changed references:

| Token | Old | New | Why |
|---|---|---|---|
| `bg/accent-subtle` (LIGHT mode only) | `{violet.300}` | `{violet.200}` | Quiet-selected surfaces read "primary" at violet-300 (chroma 0.090); violet-200 halves chroma AND raises fg.accent contrast 4.58→5.54:1. Dark stays `{violet.700}`. |
| `action/border-selected` | `{fg.accent}` | `{border.accent}` | Role integrity: border tokens reference border.* L2, never fg.*. Zero visual change — border.accent ≡ fg.accent numerically in both themes. |

Context: all selected/active component states consolidated onto the `action/*-selected` trio in components.css (nav/shell/header active, table row selected, composer tool active, media track active, tree row selected — previously five divergent token paths). Component-side only; no further plugin work. The accent ramp inversion flagged here was fixed same-day — see item 20.

### 20. GAP-12 — accent bg ramp realignment (supersedes item 19's subtle value) ✅ (plugin 2026-08-05)

**Changed in letbe-ds 2026-08-03** (source-tokens.json, rebuilt; expert-ds two-round consult + owner approval). The accent bg ramp had `muted`/`subtle` inverted versus the status-ramp canon in BOTH themes — the dark side made the consolidated selection states (chips, nav) read as loud active fills (violet-700). Realigned + re-pointed; **all existing tokens, no new registrations**:

| Token | Old | New |
|---|---|---|
| `bg/accent-subtle` light | `{violet.200}` (item 19's interim value) | `{violet.50}` |
| `bg/accent-subtle` dark | `{violet.700}` | `{violet.950}` |
| `bg/accent-muted` light | `{violet.100}` | `{violet.200}` |
| `bg/accent-muted` dark | `{violet.900}` | `{violet.800}` |
| `action/bg-selected` | `{bg.accent-subtle}` | `{bg.accent-muted}` |
| `action/bg-secondary-hover` | `{bg.accent-subtle}` | `{bg.accent-muted}` |

Now `subtle` is genuinely the quietest step (canon: 50/950) and `muted` the visible tint (200/800). Selection resolves to violet-200 light (unchanged look) / violet-800 `#261249` dark (fg.accent 6.91:1; darker + lower-chroma than M3's dark secondary-container). Secondary-button hover re-pointed with it (post-realign subtle is a near-invisible wash — unusable hover); hover and pressed now share the muted fill, press feedback carries via transform. This also un-inverted the old hover-louder-than-pressed pair. `$description` strings updated on all six tokens — carry them into the plugin so re-exports round-trip. Apply items 18 + 19 + 20 in one sitting; net-final values are item 20's — **except the four tokens item 21 re-values again (secondary hover/pressed + others): item 21's values are FINAL.**

### 21. State-based accent model — secondary + ghost groups re-valued to neutral ✅ (plugin 2026-08-05)

**Changed in letbe-ds 2026-08-03** (owner decision superseding Meaning A/Q4; internal audit; recorded in README Design principles + ds-knowledge changelog). "Accent is a signal, not a skin" — violet only for primary, links, state (selected/active/checked/focus), value-display fills, today-markers. Eleven existing-token re-values, **zero new tokens, zero renames — Figma components need NO re-binding**, only variable value updates:

| Token | Old | New |
|---|---|---|
| `action/fg-secondary-default` | `{fg.accent}` | `{fg.default}` |
| `action/fg-secondary-hover` | `{fg.accent}` | `{fg.default}` |
| `action/fg-secondary-pressed` | `{fg.accent}` | `{fg.default}` |
| `action/border-secondary-default` | `{border.accent}` | `{border.strong}` |
| `action/border-secondary-hover` | `{border.accent}` | `{border.bolder}` |
| `action/border-secondary-pressed` | `{border.accent}` | `{border.bolder}` |
| `action/bg-secondary-hover` | `{bg.accent-muted}` (item 20's value) | `{bg.strong}` |
| `action/bg-secondary-pressed` | `{bg.accent-muted}` | `{bg.bolder}` |
| `action/fg-ghost-default` | `{fg.accent}` | `{fg.default}` |
| `action/fg-ghost-hover` | `{fg.accent}` | `{fg.default}` |
| `action/fg-ghost-pressed` | `{fg.accent}` | `{fg.default}` |

Everything else in the action group is untouched: primary (violet CTA), link (violet), danger (red), the `*-selected` trio (quiet violet), all disabled tokens, ghost bg states (already neutral). `$description` strings updated on all 11 tokens — carry into the plugin. Apply after/with items 18–20; where 20 and 21 touch the same token, **21 wins**.

**Component-level re-binds for the FIGMA LIBRARY session** (letbe-ds neutralized these at the component layer, no tokens involved — four Figma components re-bind their fills/text to neutral variables):

| Figma component | Re-bind to |
|---|---|
| Badge — default variant | fill `bg/strong` · text `fg/default` · border `border/default` |
| Table — header cells (+ sticky header) | fill `bg/strong` · text `fg/default` |
| Auth — split brand panel | fill `bg/strong` · text `fg/default` |
| Rating — filled star | `fg/default` (empty star stays `fg/muted`) |

### 22. Typography completion — small-heading tier + overline + code group ✅ (plugin 2026-08-05)

**Changed in letbe-ds 2026-08-05** (spec agreed in the Figma library session; source-tokens.json + build script + components.css all landed). The type system grows 6 groups/22 styles → **8 groups/28 styles**; every library text now sits on a named style with ONE intentional exception (footer giant — brand decoration, raw forever).

**New in source-tokens.json (re-import picks up everything):**
| Addition | Value | Note |
|---|---|---|
| `font.letter-spacing.caps` (L1) | `0.04em` | replaces the raw design-intent tracking comments |
| `font.letter-spacing.spaced` (L1) | `0.45em` | OTP code-slot tracking |
| `typography.family.code` (role) | `{font.family.3}` | NEW family role — plugin must deliver styles PRE-BOUND through it (chain live since da127e8) |
| `text.heading.xs` | 14 semibold / lh 20 / tracking NORMAL | deliberate deviation from heading tight tracking (12–14px legibility) |
| `text.heading.2xs` | 12 semibold / lh 16 / normal | kanban column headers |
| `text.overline` | label family, 12 medium / lh 16 / caps tracking | THE aa4f64c group-label voice as a style. SINGLE-VOICE group: vars emit as `--lb-t-overline-*` (no size tier). Uppercase stays CONTENT/CSS-level unless the style push supports textCase — check in the plugin. |
| `text.code.s` | code family, 11 regular / lh 16 | card IDs, keycaps (kbd is now mono — the kbd-mono wish) |
| `text.code.m` | code family, 14 regular / lh 20 | code-block bodies + inline .lb-code (pinned to current pixels) |
| `text.code.l` | code family, **20** regular / lh 28 / spaced tracking | OTP display. **Deviation from the spec draft (said 18):** shipped OTP computes 20px — zero-visual-change principle won; re-pin to 18 only if the library measured otherwise. |

**NOT minted (decisions):** caption/xs 10px (optional in spec, no consumer — mint-on-first-consumer rule); badge/pill + counter lh-1 (accepted line-box behavior); title-semibold-on-body (superseded by heading/xs); footer giant (raw by design).

**Build-script note:** `scripts/build-tokens.js` TYPO_GROUPS now includes overline + code and supports single-voice groups (group node IS the style → `--lb-t-<group>-*`). The plugin's own typography reader must handle the same two shapes.

**CSS adoption landed (letbe-ds side, for the library chip pass):** t-heading-xs → inspector section titles, choice/media-card/playbar titles, toolbar count, shell brand · t-heading-2xs → board column title · t-overline → nav+shell group labels, stat label, donut center label, inspector label, cmdk group labels, list/menu group labels (the last two consolidated 2026-08-05 — chip them too) · t-code-s → board card ID, cmdk kbd, tooltip kbd · t-code-m → code-block + inline code · t-code-l → auth OTP. **Micro-redesign (the only intended visual changes):** kanban due-date drops its medium weight (state color carries the signal), kbd keycaps go mono, tooltip kbd 10→11px, inline .lb-code fixed 14px (was 0.875em relative).

**After plugin re-import:** ping the library session "typography slice imported" → it runs the chip pass (≈30 composite nodes across 7 clusters), verifies per component, retires the item-17 wishlist, updates registry/conventions. Effect styles: DONE — the focus style exists plugin-side (corrected 2026-08-05; item 17's note was stale).

### 23. surface/bg/subtle — RESOLVED, no new variable needed ✅ (code-side fix 2026-08-05)

Library session (cmdk + code-block builds) reported `.lb-code-block` referencing `surface/bg/subtle`, which never reached Figma. Investigation: **the token never existed anywhere** — not in source-tokens.json, not in theme.css; the CSS referenced a phantom var that silently resolved transparent. Fix landed CODE-side: `.lb-code-block` re-bound to `surface/bg-elevated` (→ `{bg.strong}`, the one tinted surface step — a distinct "recessed" token would be a forbidden 1:1 alias until values diverge). **The Figma file's temporary `surface/bg/elevated` binding is therefore the correct PERMANENT binding — no re-bind, no plugin work, nothing to import.** If a recessed surface ever needs its own value, it gets minted with owner approval then.

## 24. Contrast retune — 13 L2 alias re-points (2026-08-11) ✅ APPLIED (plugin verified all values via re-import, 2026-08-11 — no plugin code needed)

The canonical contrast audit (scripts/audit-contrast.js → tokens/CONTRAST.md,
16 required WCAG failures found) drove a coherent L2 retune. VALUES only —
no new tokens, no renames. Update the plugin's variable aliases:

| token (semantic) | light: old → new | dark: old → new |
|---|---|---|
| bg.accent | violet.500 → **violet.600** | violet.600 (unchanged) |
| bg.accent-strong | violet.600 → **violet.700** | violet.400 → **violet.700** |
| bg.accent-bolder | violet.700 → **violet.800** | violet.300 → **violet.800** |
| bg.danger | red.500 → **red.600** | red.500 → **red.600** |
| bg.danger-strong | red.600 → **red.700** | red.400 → **red.700** |
| bg.danger-bolder | red.700 → **red.800** | red.300 → **red.800** |
| border.strong | neutral.400 → **neutral.500** | neutral.700 → **neutral.600** |

Rationale: dark-mode hover/pressed previously LIGHTENED under permanently
white action text (ratios 1.5–2.3); interaction states now darken in both
themes and the accent/danger fill chains are theme-uniform (600/700/800).
border.strong (field boundaries, secondary outlines, scrollbar thumbs) now
clears 3:1 non-text on both themes.

OPEN (decide before applying): dark value-fills (slider/progress consume
bg.accent) measure 2.45 vs their track — one candidate fix mints an L2
value-fill role; owner decision pending in the letbe-ds session.

## 25. Value-display roles — 8 new L2 variables (2026-08-11) ✅ APPLIED (plugin verified via re-import together with item 24)

Owner-approved mint (naming vetted against Radix accent-indicator/track,
Spectrum accent-visual-color; `data` rejected — collides with the
categorical data.1–8 namespace). Add to the plugin's semantic collection:

| variable | light | dark |
|---|---|---|
| bg/accent-value | violet.600 | violet.400 |
| bg/success-value | green.600 | green.400 |
| bg/warning-value | **yellow.700** | yellow.400 |
| bg/danger-value | red.600 | red.400 |

Semantics: VALUE-DISPLAY fills (slider fill+thumb, progress incl. status
variants, spinner arc, media scrubber, timeline handle) — a role, not an
intensity step: tuned 3:1+ against the neutral track (light measured
3.4–4.9, dark 6.2–9.5), where the accent interaction chain is tuned for
text-on-fill. yellow.700 in light: yellow-600 only reaches 2.09 vs track.
L3 unchanged — components bind these L2 roles directly (value fills are
not actions). Figma component re-binds: any slider/progress/spinner fills
bound to bg/accent or action primary should re-bind to bg/accent-value.

Doctrine reference for the plugin docs: role prefixes name what the pixel
IS, not the CSS property (full write-up: gallery /token-architecture/ page
+ ds-knowledge/token-do-and-dont.md §8).


## 26. WCAG pair-manifest emission + status editor-row fix (2026-08-11) ✅ SHIPPED letbe-ds side

The plugin ships a pair-manifest audit engine (plugin commits ec48cb0 +
59594bd) consuming `$schema.wcag_pairs`. letbe-ds now emits it:

- `scripts/audit-contrast.js` syncs `$schema.wcag_pairs` into
  source-tokens.json on every run, generated from the SAME `PAIRS` array
  that writes tokens/CONTRAST.md — single source of truth, cannot drift.
  63 entries, mode-agnostic, slash token paths (L3 concepts split at the
  first dash: `action/fg-primary-default`; L2 after the group name:
  `bg/accent-value`), `over`/`status`/`min` carried through.
- The 4 stale status editor_rows (bgdanger/bgwarn/bgsucc/bginfo)
  re-pointed `bg/X` → `bg/X-subtle` — the pairing components actually
  render since Item 9; slot names + wcag.against untouched per plugin
  constraint (no token paths in `against`).

Plugin follow-up: `npm run bake-presets` + one re-import switches to
manifest mode (badge counts = CONTRAST.md by construction).

OPEN owner decision: whether solid `bg/X` status fills get their own
editor rows against `fg/inverse-strong` (the audited "text on solid
danger fill" pair) or stay editor-hidden.

### Item 26 addendum (2026-08-11, owner decision resolved)
Solid `bg/danger` gets its own editor row: id `bgdangersolid`, NEW slot
`bgDangerSolid`, `wcag.against` = literal `#f7f5f1` (fg/inverse-strong is
theme-STABLE, so the literal is exact — and slot references can't reach
it since no inverse row exists). Danger only — the other status solids
render no text in any component; rows for unrendered pairings was the
disease the -subtle re-point cured. Plugin: wire the new slot to the
canvas if/where a solid danger swatch is painted, else it simply renders
as an audited row.

## 27. Toast — neutral variant + action slot (2026-08-11) ✅ DONE in library (built 2026-08-11, verified against file 2026-09-15) — no plugin action

> Filed here for the trail only. The PLUGIN needs nothing but an optional
> re-import (one new `$schema.wcag_pairs` row, 63 → 64). All build work below
> belongs to the Figma **library** session.

New Toast variant for the Figma library. **No new tokens** — built entirely
from existing roles:

- `.lb-toast--neutral` — surface `surface/bg-elevated` at 94% (backdrop blur is
  CSS-only progressive enhancement; render Figma at flat `surface/bg-elevated`),
  stroke `surface/border-elevated`, text `fg/default` (inherited), radius
  `radius/overlay`, NO status icon. It FOLLOWS the theme like the status
  variants — an earlier inverse-surface (dark-on-light) treatment was reverted
  because neutral and status toasts share one region and are often on screen
  together, so inverting one read as a different component.
- `.lb-toast__action` — one chip, styled from currentColor: fill = ink at 16%,
  border = ink at 42%, `radius/full`, `t-action-s` semibold. In Figma use
  `fg/default` at those opacities — the chip inherits whatever ink its toast uses,
  so one Figma style serves every variant.
- Measured: `fg/default` on `surface/bg-elevated` = 15.82:1 (in CONTRAST.md).

Variant matrix to add: status ∈ {info, success, warning, danger, **neutral**}
× action ∈ {none, present}. Note neutral+no-action is legal but rare; the
variant exists for the undo pattern.

## 28. Typography two-face default — 3 L2 alias retargets (2026-08-21) ✅ SHIPPED plugin v1.0.1 (2e83200 + 56a13eb, live on Community 2026-08-22) — incl. the Role-map UI in the slots section

Canonical role→slot mapping now matches every shipped preset and the
industry two-face model (headline face + text face; buttons follow the
text face). **No new tokens, no renames** — three `$value` edits on
existing L2 aliases in `source-tokens.json`:

| Variable (Figma name) | Was | Now |
|---|---|---|
| `typography/family/display` | `font/family/1` | **`font/family/2`** |
| `typography/family/heading` | `font/family/1` | **`font/family/2`** |
| `typography/family/action`  | `font/family/2` | **`font/family/1`** |

Plugin action: re-import `source-tokens.json`, push. The push should
UPDATE the three variables' alias targets IN PLACE (both modes — families
are unthemed); never delete/recreate, so every ramp alias, style binding
and consumer binding survives. Zero visual delta day-1: `font/family/2`
still holds the same Inter stack as slot 1.

Related, same slice (FYI, no variable changes):
- The editor's role map now exposes all 7 roles — exports may carry a
  `semantic.typography.family.code` remap; import already handles it.
- Slot semantics renamed in descriptions: slot 1 = text face, slot 2 =
  headline face, slot 3 = mono. If the plugin UI labels slots by role
  anywhere, derive the label from the live alias targets rather than
  hardcoding (the web editor now does exactly this).
- The 8 baked preset JSONs need NO rebake: they carry the full mapping
  explicitly and their values coincide with the new canonical.
- Editor role-map UI request (owner-approved, plugin session): mirror the
  Role map control 1:1 — 7 rows (display, heading, body, action, label,
  caption, code → Slot 1/2/3) reading/writing the alias targets of
  `typography/family/<role>`, in place, both modes. PLACEMENT: inside the
  SAME panel/section where the plugin already exposes the three family
  slots — slots first, Role map directly beneath them, exactly like the
  web editor's Typo section (Family slots → Role map → sizes). The slot
  rows' captions should list the roles currently wearing each slot,
  derived live from the alias targets — never hardcoded.

## 29. Second/third accent slots — accent-2 + accent-3 shipped DORMANT (2026-08-31) ✅ DONE — plugin v1.0.3 live 2026-09-02, library republished +16 variants 2026-09-02 (owner-confirmed 2026-09-15)

letbe-ds ships the owner-approved second-accent model (analysis: "The
Second Accent" artifact; O2 fixed slots, hard cap 2). All new vocabulary,
everything L2→L1 / L3→L2, zero raw values:

- **L2 ×2 slots**: `fg/accent-N`, `fg/accent-N-muted`, `fg/accent-N-subtle`,
  `bg/accent-N` + `-subtle/-muted/-strong/-bolder/-value`,
  `border/accent-N` (N = 2, 3) — both themes, DORMANT: aliased to the same
  violet stops as the accent family.
- **L3 ×2 slots**: `action/bg|fg|border-accent-N-{default,hover,pressed,
  disabled}` mirroring primary's shape (fg + disabled alias the shared
  roles). New CSS consumers: `.lb-btn--accent-2`, `.lb-btn--accent-3`
  (render identical to primary while dormant — intended).
- **$schema data**: `wcag_pairing.status_keys` += `accent-2`, `accent-3`;
  `wcag_pairs` 64 → 78 (14 authored pairs, green by construction while
  dormant); `editor_rows` 41 → 45 (fg + button rows per slot).
- **Editor**: Color section is now a slot list (Accent · slot 1 + two
  slot rows with picker/clear/status). A filled slot generates a
  `brand-N.*` runtime ramp (like `brand.*`) and re-points ONLY its
  family, measured; dormant slots mirror accent whenever slot 1 is
  branded, and imports of pre-slot exports are normalized the same way.
  `border-focus` never follows extra slots.

**Plugin action: re-import `source-tokens.json`, push.** 44 new variables
register generically (in-place adds; nothing renamed, nothing re-typed);
the Theme tab gains the accent-2/-3 rows from `editor_rows`; WCAG badges
come from the shipped pairs. No plugin code expected (verified in the
second-accent analysis: shape-only validation, generic sync/explorer/
apply/relink). Exports with a filled slot will carry `brand-2`/`brand-3`
primitives — also generic.

**Figma library (library session, later): +8 button variants per slot
(+16 total)** wearing the new L3 variables — same build recipe as the
danger button. Dormant rendering equals primary, so there is no visual
urgency; variables land with the plugin push and components heal when the
variants are built.

### Item 29 addendum (2026-08-31) — dark-pick engine fix + live pair audit ✅ letbe-ds side

The item-29 follow-up bug (dark ink walked dark, washes walked light, for
seeds snapping ≤400 — provenance confirmed: letbe-ds engine, not plugin) is
FIXED at the shared brand engine, so it covers the accent slots AND the
slot-1 brand knob (same latent bug). Dark ink is now measured (≥4.5 vs the
dark page and its own wash, escalating lighter); washes always walk the
dark side, floored ≥700/≥900. Verified: seeds snapping 200–900 pass every
accent manifest pair in both modes (worst 4.53); the 8 presets are
byte-identical except Ink's two dark washes (600→700, 800→900 — strictly
more contrast).

New behavior the plugin may care about:
- The editor re-runs the family's wcag_pairs live after every slot
  fill/clear AND import — failures surface as a toast (ask 2, incl. the
  import path, so pre-fix baked exports get flagged on arrival).
- Exports now carry `$extensions["design.letbe"].seeds` (the fill hexes) —
  ignored by shape-only consumers, enables re-derivation after engine
  fixes. Themes exported by the pre-fix engine hold baked bad picks:
  re-fill the slot from its seed and re-export.
- No plugin action required; no token names or $schema shapes changed.

## 30. Shared slot engine extracted — js/slot-engine.js (2026-08-31) ✅ DONE — vendored in plugin v1.0.3, live 2026-09-02 (owner-confirmed 2026-09-15)

Per the plugin session's three asks (owner-approved):

1. **`js/slot-engine.js`** — pure, DOM/storage-free, ~340 lines. Exposes
   `window.LetbeSlotEngine`: `ENGINE_VERSION` ('1.0.0') + `CANON` (the
   canonical page/ink/track hexes, overridable per call), STEPS +
   PALETTE_STEPS + step math, OKLCH helpers, `contrastRatio`,
   `generatePalette`, `computeAccentRemap(step, mode, palette?, hexes?)`,
   `planBrandPrimary(palette, step, hexes?)`,
   `computeValueFillStep(palette, mode, hexes?)` (extracted too — needed
   for byte-identical exports), and `auditAccentPairs(wcagPairs,
   mergedJson)` refactored PURE. Vendor the file verbatim and pin against
   ENGINE_VERSION; any output-affecting change bumps it. Regression on
   this side: 10-seed exports byte-identical through the extraction;
   dark-fix matrix (snap 200–900) all pairs pass both modes.
   Load order on pages: slot-engine.js BEFORE theme-editor.js.
2. **Structural fill detection** replaces presence tests: filled ⇔ any
   accent-N ref references `{brand-N.…}`, OR the family diverges from BOTH
   the effective accent refs and the canonical factory positions (a
   deliberate hand-retarget). Hand-made brand-N ramp with zero retargets →
   dormant (ramp preserved, Clear hidden); stale pre-fix exports →
   normalized; hand-retargets → filled + never overwritten. Filling over
   an existing brand-N palette raises a "palette regenerated" warning toast.
3. **Seeds read back**: import prefills each slot picker (and the slot-1
   brand picker) from `$extensions["design.letbe"].seeds` when present.

README venue amendment ("theme editor or the plugin"): SHIPPED — the
README Design-principles sentence already names both venues running the
shared slot engine. Nothing held anymore.

---

### 31. Header active-page indicator ✅ DONE in library 2026-09-15 (bar variant; drawer not modeled) — no plugin action

`.lb-header__link--active` gained a non-colour indicator (two
consumers hit the colour-only state collapsing in mono themes): an
underline bar inside the link box in the header bar (`::after`, height
`border-width.medium`, `action.border-selected`, inset `size.3x` each
side, `radius.full` ends), and in the drawer the vertical-nav treatment
(`action.bg-selected` fill + `::before` left bar, `action.border-selected`,
rounded right edge). No new tokens — everything binds existing
action/* + radius.full.

Library work: the `header / link` set adds the active underline per the
directional-marker convention (bind the bar to the variable
components.css uses: `action/border/selected`; label stays
`action/fg/selected`). The mobile drawer is NOT modeled in the library,
so the drawer half has no Figma counterpart. Plugin: nothing — existing
tokens only.

### 32. Segmented focus ring moved inset — library parity check ✅ DONE 2026-09-15 (library models no focus state — nothing to retune) — no plugin action

Shipped in v1.1.1 (commit 0ff7128): `.lb-segmented__item:focus-visible`
outline-offset flipped from `+size.0-5x` (outside the pill) to
`-size.0-5x` (inset), because the group became a scroll container and an
outside ring would clip. If the `segmented` set models a focus state,
move the ring inset to match code; if no focus variant exists, no work.
Plugin: nothing — no token changes.

### 33. Forms cluster: form-native Select + DatePicker, LB.Form 🟢 code-side only — no plugin or library action (2026-09-15)

Select and the DatePicker input variant gained hidden-input form
mirroring (`data-lb-name`), `data-lb-required`, side-effect-free
setters, and `setError`/`clearError` on the existing error skin;
`LB.Form` (`data-lb-validate`) is the thin validation behaviour over
those APIs. Pure JS — behaviour is never mirrored in the library, and
the error/hint compositions it toggles already exist in Figma via the
shared `field/message` atom (input/dropdown/phone variants). No tokens.

### 34. Lightbox — new component ✅ DONE in library 2026-09-15 (new `lightbox` set, layout=[desktop, mobile], on its own Lightbox page; blur radius even variable-bound to size/3x) — no plugin action

`LB.Lightbox` (js/components/lb-lightbox.js + the .lb-lightbox block in
components.css) — image viewer composed over the canonical lb-modal
anatomy: blurred backdrop, dialog hugging the image, caption headline +
subline in the header, counter + prev/next ghost icon buttons in the
footer, full screen ≤640px. No new tokens (caption/counter type =
caption-m roles; blur radius size-3x; two design-intent dimension caps
commented in CSS).

Library work: new `lightbox` set built per the standard loop — compose
from the existing modal/backdrop pieces + lb-icon-btn ghost instances;
suggest variants: layout=[desktop, mobile-fullscreen] × caption=[head,
head+sub] with nav (show) and a counter text slot. Bind per
components.css (surface/overlay family, radius/overlay on the dialog).
Plugin: nothing — existing tokens only.

### 35. Show More — new behaviour 🟢 code-side only — no plugin or library action (2026-09-15)

`LB.ShowMore` (core lb.js) + one `[data-lb-show-more] > [hidden]` rule.
Pure behaviour over consumer-authored grids and buttons — behaviours
are never mirrored in the library (scroll-area/resizable precedent),
and no tokens are involved.

### 36. Stepper dots variant ✅ DONE in library 2026-09-15 (density=[default, dots] axis minted on both stepper sets; .deprecated masters were already gone — nothing to delete) — no plugin action

`.lb-stepper--dots` — 12px content-free dots (`--lb-stepper-size:
var(--lb-size-3x)`), filled for complete/active via the normal state
cascade, outlined for upcoming, caption-m labels, descriptions hidden.
KEY BINDING DETAIL: the dot corner binds `radius.interactive` (NOT the
raw 50%/9999 exception family) — dots must follow the theme's
square/round preset; a square-corner theme gets square dots (verified
by flipping the token). No new tokens.

Library work: the merged `stepper` set gains a dots value on its
size/density axis — connector model unchanged (keys off
--lb-stepper-size), indicator content hidden, label style caption-m,
corner bound to the radius/interactive variable. Same session can
delete the `.deprecated/*` old stepper masters the registry still
carries. Plugin: nothing.

### 37. Expressive motion tier — 4 new L1 + 5 new L2 tokens (v1.10.0 + v1.11.0) ✅ DONE in plugin v1.0.4 2026-11-05 (babb441: the 4 L1 registered in letbe/Core, all 8 eases import their real curves; animation L2 aliases stay out of Figma) — library: nothing

**Resolved 2026-11-05:** plugin v1.0.4 published and the library file
re-imported from letbe-ds main. `tokenToFigmaValue` keeps
`cubic-bezier(...)` strings as authored (arrays still formatted), so the
8 `ease/*` variables are no longer linear. Plugin commit babb441.

From finding 24 (site motion.css carried its own expressive
eases and 640/820 ms durations). Added to `tokens/source-tokens.json`,
theme.css regenerated by `scripts/build-tokens.js`:

| Tier | Token | Value | Type |
|---|---|---|---|
| L1 | `duration.700` → `--lb-duration-700` | `700ms` | duration |
| L1 | `ease.emphasized` → `--lb-ease-emphasized` | `cubic-bezier(0.83, 0, 0.17, 1)` | cubicBezier |
| L1 | `ease.emphasized-decelerate` → `--lb-ease-emphasized-decelerate` | `cubic-bezier(0.16, 1, 0.3, 1)` | cubicBezier |
| L2 | `animation.dur-expressive` → `--lb-animation-dur-expressive` | `{duration.700}` | duration |
| L2 | `animation.ease-expressive` → `--lb-animation-ease-expressive` | `{ease.emphasized}` | cubicBezier |
| L2 | `animation.ease-expressive-in` → `--lb-animation-ease-expressive-in` | `{ease.emphasized-decelerate}` | cubicBezier |

**Addendum (v1.11.0, same day, owner-approved):** 1 more L1 and 2 more
L2 complete the tier — `ease.emphasized-accelerate` →
`--lb-ease-emphasized-accelerate` = `cubic-bezier(0.3, 0, 0.8, 0.15)`
(cubicBezier, the expressive exit); `animation.ease-expressive-out` →
`{ease.emphasized-accelerate}`; `animation.dur-stagger` →
`{duration.50}` (the gap between items in a cascade). Same plugin
handling as below: the L1 registers on re-import, the L2 pair stays out
of Figma with the other animation aliases.

Also re-worded `duration.500`'s description (it is no longer "maximum
allowed"; 700 is expressive only, never UI feedback). Bound in
components.css by: the full-screen phone menu (fade + link stagger),
the full-screen modal entry, scroll reveal, card media zoom.

Plugin (checked read-only against letbe-tokens-figma main.js,
2026-11-04):
- **The 3 L1 tokens need no code change.** The plugin writes every
  primitive into letbe/Core (`flattenTokens(primitives)`), so the next
  import/push creates `duration/700`, `ease/emphasized` and
  `ease/emphasized-decelerate` on its own.
- **The 3 L2 tokens are not registered, and that is consistent:**
  `semantic.animation` is not in `$schema.non_themed_groups`, so none of
  the 11 existing `animation/*` aliases are in Figma either. Figma can't
  bind motion to variables, so leave it unless the owner wants them
  listed (then add `animation` to `non_themed_groups` in
  source-tokens.json, a letbe-ds change, and re-import).
- **Pre-existing plugin bug found while checking:** `tokenToFigmaValue`
  converts `cubicBezier` only from an ARRAY (`[x1, y1, x2, y2]`), but
  source-tokens.json stores every ease as a STRING
  (`"cubic-bezier(0.2, 0, 0, 1)"`), so the fallback `[0, 0, 1, 1]`
  writes every `ease/*` variable as linear. Fix in a plugin session:
  keep a string value that already starts with `cubic-bezier(` as is
  (or parse it). Affects the 5 existing eases and the 2 new ones.

Library: nothing (Figma prototypes don't bind motion variables).

### 38. v1.5.0–v1.9.0 components and variants — library relay ✅ DONE in library 2026-11-05 (every bullet; ships in the cycle's one publish) — no plugin action, no new tokens

New visuals shipped from the consumer findings, all on
existing tokens. Library work (one component per round, as usual):

- **Modal close** is now a 40px ghost icon button
  (`lb-icon-btn--ghost --medium` + `lb-modal__close`) on every modal and
  the lightbox — swap the close instance in the modal and lightbox sets.
  ✅ DONE in library 2026-11-05 (all 6 modal + 2 lightbox closes on
  icon-button ghost size=M, 40px bound size/10x, 24px icon)
- **`lb-modal--fullscreen`**: no border/radius/shadow, page surface,
  header row on the site header's padding — new modal variant.
  ✅ DONE in library 2026-11-05 (`type=default, size=fullscreen`, 1440×900;
  header/body/footer capped at 1200 and centred like the header set, so the
  inset matches `max(6x, (100% − 75rem)/2 + 6x)` at any width; default type
  only, alert stays a small dialog)
- **`lb-header__drawer--full`** (full-screen phone menu: head on the
  bar's row, heading-l centred links, actions at the foot primary-first)
  + **`lb-header__drawer-footer`** (social row) — header drawer variant.
  ✅ DONE in library 2026-11-05 (new `header/drawer` component on the
  Header page, 390×844 phone: head on the bar's row (logo + wordmark,
  ghost M close), heading-l centred header/link rows with the active
  underline, spacers for the auto margins, actions primary-first full
  width, footer row of ghost L social icon buttons; props logo (swap),
  nav-4/nav-5 (show), actions (show), footer (show); Light + Dark
  verified. The side drawer was never in the library and stays out)
- **`lb-icon-btn--large`**: 48px box (size/12x), 32px icon (size/8x) —
  new size on the icon-button set.
  ✅ DONE in library 2026-11-05 (`size=L` × 4 types × 3 states = 12
  variants cloned from M inside the set, w/h bound size/12x, 32px icon,
  swap refs restored; size order S, M, L; Light + Dark verified)
- **`lb-avatar--xlarge`**: 64px (size/16x), heading-m initials — new
  size on the avatar set.
  ✅ DONE in library 2026-11-05 (`size=XL` for initials, image and count,
  w/h bound size/16x; initials on the heading/m style, count a composite
  at heading-m size + medium weight, as the CSS count is medium)
- **Brand icons**: instagram, facebook, youtube, github (Simple Icons)
  and linkedin, twitter (Bootstrap Icons) are now filled logos — refresh
  those six in the icon library.
  ✅ DONE in library 2026-11-05 (geometry swapped IN PLACE on the
  existing layers, so placed instances and their colours survive — the
  footer's GitHub/YouTube checked: full-box filled logos on `icon-fill`,
  `icon` emptied; Instagram was two-tone, now a filled logo)
- **Flags**: the set is the full ISO 3166-1 list + XK (250, was 172) —
  add the 78 new circle flags if the library carries flags.
  ✅ DONE in library 2026-11-05 (78 `flags/<iso>-<name>` components built
  like the existing 172 from assets/flags/, English CLDR names, keywords +
  docs link; Flags page re-sorted A–Z, 250 total)
- **Select / Multi-Select options** may carry a flag or an icon before
  the label (row, trigger, pill) — optional slot in the option row.
  ✅ DONE in library 2026-11-05 (row: list/item already had icon (show)
  + icon (swap) — a flags/* component swaps in; trigger: the dropdown's
  existing leading icon slot (shared with the date picker, so it stays
  20px; description notes the code's 16px on S); pill: chip gained
  icon (show) + icon (swap), 16px before the label in all 6 states,
  inked like the label. Descriptions on all three say how)
- **Table**: a styled `<caption>` (caption-m, default ink, start-aligned
  above the table) and `lb-table--text` (top-aligned cells).
  ✅ DONE in library 2026-11-05 (table set: `caption (show)` off by
  default + `caption` text, caption/m in fg/default with the cells' 3x/4x
  padding; new `type` axis default/text — text variants are in-set clones
  with every table/cell instance top-aligned (instance alignment
  override), 73 prop refs restored per clone)
- **Card**: `lb-card--media-right` (mirror of media-left) and
  `lb-card__nav-icon--start` (leading chevron) for a previous/next pair.
  ✅ DONE in library 2026-11-05 (card set gained `nav-icon-start (show)`,
  a leading chevron-left at the start of the body in all 15 variants,
  off by default; hover variants now ink both arrows fg/default as the
  CSS does. Media-right stays a design-time composition like media-left,
  which the library never modeled — the description says so)
- **Media player**: shuffle and repeat toggle buttons (pressed = accent,
  same as Playbar) and `lb-media--no-volume`.
  ✅ DONE in library 2026-11-05 (media set: `shuffle (show)` +
  `repeat (show)` ghost S toggles after the duration in bar and bar-art
  (card already had them), off by default; `volume (show)` on bar,
  bar-art and video, off = --no-volume; description gives the pressed
  recipe bg/accent-muted + fg/accent; Light + Dark verified)
- **New components**: Carousel (viewport + track + secondary icon-button
  controls, optional status), Description List (stacked / inline /
  grid, `--large` heading-m values, `--ruled`), Icon List (icon bullet
  rows, body-m / body-l / heading-xl, status inks), and Kbd (v1.12.0:
  mono code-s keycap on bg/strong, radius/interactive — the command
  palette footer keycaps already use the same recipe).
  - Kbd ✅ DONE in library 2026-11-05 (public `kbd` component on a new
    Kbd page: hug, size/1_5x side padding, 18 min, radius/interactive,
    bg/strong, code/s fg/default, `key` text prop; the command palette's
    8 footer keys now are kbd instances and the duplicate hidden
    `.cmdk/kbd` footer variant is gone — only its Esc hint remains)
  - Description List ✅ DONE in library 2026-11-05 (new Description List
    page: `description-list/item` layout stacked|inline × size M|L —
    label-m muted term, body-m value, heading-m on L, inline term column
    min 128 baseline-aligned — and `description-list` layout
    stacked|inline|grid × size M|L with 4 exposed items (gaps 4x / 3x /
    6x), ruled (show) hairlines with 6x padding, item-3/4 (show))
  - Icon List ✅ DONE in library 2026-11-05 (new Icon List page:
    `icon-list/item` size M|L|XL (body-m / body-l / heading-xl) × tone
    default|success|warning|danger|muted, icon 1.1em centred on the first
    line, icon (swap) + text props; `icon-list` size M|L|XL with 2x / 3x
    / 4x line gaps, 4 exposed items, item-4 (show) off; Light + Dark)
  - Carousel ✅ DONE in library 2026-11-05 (new Carousel page:
    `carousel` layout single (576) | cards (720, 320 cards so the next
    peeks), a clipped `content` SLOT with a 4x gap prefilled with card
    instances, controls row gap 2x with status (caption-m muted,
    `status (show)` off) and Previous / Next secondary M icon buttons,
    `controls (show)` off = --static)

Code-only (behaviour, never mirrored in the library): overlay
entry/exit motion and `LB.playExit`, the shared scroll lock, the
declarative modal opener, lightbox motion/swipe/video, hide-on-scroll
header, `--lb-header-bg` / `--lb-header-pad-*` hooks, form-native
Phone, `LB.observe`, scroll reveal and count-up, button press motion.

### 39. Ghost on any surface — 5 new L1 + 3 new L2 alpha colour tokens (v1.13.0) ✅ PLUGIN DONE in v1.0.4 2026-11-05 (babb441 alpha import, cd96164 see-through rows fixed) — ✅ LIBRARY DONE 2026-11-05 (see "Library" below)

**Resolved in the plugin 2026-11-05:** plugin v1.0.4 published and the
library file re-imported from letbe-ds main. `hexToFigmaRGB` reads the
alpha digits, so `transparent` lands at 0% and the four `neutral-alpha`
washes at 4 / 11 / 5 / 13% (babb441). The 3 see-through `bg/*` rows and
their L1s are fixed in the plugin: no relink, no contrast of their own,
Auto-fix skips them (cd96164, plugin ADR-007). They are not on the Theme
tab because `$schema.editor_rows` doesn't list them, which is intended.
The library rebinds below can start now.

From value-deck finding ghost-on-tint. `action/bg-ghost-default` pointed
at `bg/default`, so every ghost control painted a page-coloured box on a
tinted surface (board lanes, the vertical nav, raised panels), and the
ghost hover (`bg/strong`) vanished on those same surfaces. The ghost
family now uses see-through colours:

| Tier | Token | Value |
|---|---|---|
| L1 | `transparent` → `--lb-transparent` | `#00000000` |
| L1 | `neutral-alpha.900-4` → `--lb-neutral-alpha-900-4` | `#13110e0b` (neutral.900 at 4%) |
| L1 | `neutral-alpha.900-11` → `--lb-neutral-alpha-900-11` | `#13110e1c` (neutral.900 at 11%) |
| L1 | `neutral-alpha.50-5` → `--lb-neutral-alpha-50-5` | `#f7f5f10d` (neutral.50 at 5%) |
| L1 | `neutral-alpha.50-13` → `--lb-neutral-alpha-50-13` | `#f7f5f122` (neutral.50 at 13%) |
| L2 | `bg/transparent` | light + dark → `{transparent}` |
| L2 | `bg/translucent` | light → `{neutral-alpha.900-4}`, dark → `{neutral-alpha.50-5}` |
| L2 | `bg/translucent-strong` | light → `{neutral-alpha.900-11}`, dark → `{neutral-alpha.50-13}` |

L3 re-pointed (no renames): `action/bg-ghost-default` and
`action/bg-ghost-disabled` → `bg/transparent`; `action/bg-ghost-hover` →
`bg/translucent`; `action/bg-ghost-pressed` → `bg/translucent-strong`.
The washes are tuned so that over `bg/default` they reproduce today's
`bg/strong` / `bg/bolder` within 1–2 RGB steps (CONTRAST.md: ghost
hover 15.83 vs 15.82, pressed 13.76 vs 13.78 light) — the page ground
looks the same, tinted surfaces now get a visible hover.

Plugin (checked read-only against letbe-tokens-figma, 2026-11-04):
- **BLOCKING — fix before any re-import:** `hexToFigmaRGB` (main.js)
  reads 6 hex digits and always returns `a: 1`. With it,
  `#00000000` imports as opaque BLACK and every ghost button in the
  library turns black. Read the 7th–8th digits into `a` when the hex has
  8 digits (`parseInt(h.slice(6, 8), 16) / 255`). Check any other place
  that converts a token hex to a Figma colour for the same 6-digit
  assumption.
- **No other code change needed for registration:** the 5 L1 land in
  letbe/Core through `flattenTokens(primitives)`; the 3 L2 are in the
  themed `bg` group and register in letbe/Semantic with Light/Dark.
- **Contrast is already handled:** `wcagClassifyValue` knows
  `#RRGGBBAA` and `transparent`, and the 3 ghost pairs in
  `$schema.wcag_pairs` already carry `"over": "bg/default"`.
- **Theme tab (judgement call for the plugin session):** the 3 new
  `bg/*` rows hold see-through colours. Measuring them alone gives
  nonsense contrast, and relinking them to an opaque L1 would bring the
  box back. Show them as fixed rows (or leave them out of the relink /
  explore grids).

Library (after the plugin fix and re-import):
- Ghost button and ghost icon-button fills stay bound to
  `action/bg-ghost-*` and turn clear / see-through on their own.
- Disabled ghost: no fill, `action/fg-ghost-disabled` text. If the
  library's disabled ghost variants bind the generic `bg/disabled` +
  `border/disabled`, rebind them to `action/bg-ghost-disabled` (clear,
  no border).
- Counter on ghost / neutral / subtle buttons: the digit is now
  `fg/inverse` (was `action/bg-ghost-default`, which would be invisible)
  — rebind the counter text in those variants.

**Library done 2026-11-05:** ghost fills were already on `action/bg-ghost-*`
and went see-through with the re-import (rest 0%, hover 4%, pressed 11%).
The 4 disabled ghost variants (button M/S, icon-button M/S) now bind
`action/bg-ghost-disabled` with no stroke, label and icons on
`action/fg-ghost-disabled` (was `bg/disabled` + `border/disabled` +
`fg/muted`). The counter digit in all 8 ghost button variants is on
`fg/inverse` — it had been invisible since the re-import. File-wide sweep:
no text left on a transparent token.

### 40. v1.13.0 variants and behaviour — library relay ✅ DONE in library 2026-11-05 (every bullet + the peek-sheet addendum; ships in the cycle's one publish) — no plugin action beyond item 39

From the value-deck findings. Library work, one component per round:

- **Ghost family** ✅ done 2026-11-05 — see item 39 (clear rest, see-through hover and
  pressed, clear disabled, counter digit on `fg/inverse`).
- **`lb-btn--large`**: 48px high (size/12x), 24px side padding
  (size/6x), the action-l text style — new size on the button set,
  pairs with `lb-icon-btn--large`.
  ✅ DONE in library 2026-11-05 (`size=L` × 6 types × 4 states = 24
  variants cloned from M in-set: height size/12x, padding size/6x, label
  action/l, 144 prop refs restored; size order S, M, L; Light + Dark)
- **Menu panel**: sits 4px (size/1x) below its trigger (was touching);
  a trailing kebab's panel lines up with the trigger's right edge
  (`data-lb-menu-align="end"`).
  ✅ DONE in library 2026-11-05 (no library composition shows a menu
  open under its trigger — the menu is a standalone panel — so this is
  placement guidance in the menu description: 4px / size/1x below, start
  aligned, end-aligned under a trailing kebab)
- **Board**: "Move to" rows use arrow-left / arrow-right (arrow-up /
  arrow-down on a stacked board) instead of corner-down-right; card
  menus may carry page items after a separator; new
  `lb-board--stacked` layout (lanes stacked at full width); a lane
  without a footer has a 12px bottom inset.
  ✅ DONE in library 2026-11-05 (board is now a set `layout=columns |
  stacked` — stacked = 360 wide, lanes full width, no bottom padding;
  board/column gained `footer (show)` and moved the 12px into the cards
  area (cards pad-bottom 3x, footer pad-top 0: same look with a footer,
  12px inset without), mirrored in the board's two frame lanes. Move-to
  arrows and page items live in card/lane menus, which the library does
  not draw open — code behaviour, noted in the description)
- **Tooltip**: the bubble keeps to one line up to 15rem (was wrapping
  word by word); near an edge the bubble slides and the arrow stays on
  the trigger — model an end-aligned bubble with its arrow under the
  trigger if the library shows edge placements.
  ✅ DONE in library 2026-11-05 (the tooltip text already hugged one
  line up to its cap: M 224 = 15rem border-box minus 8px padding each
  side; S corrected to 228 for its 6px padding; the library shows only
  centred placements, so no edge variant — the description says how code
  slides the bubble)

Code-only (never mirrored): top-layer menu placement and flip, delegated
menu items, tooltip fitting, drag skipping form fields, kebab
visibility on touch, stacked drag auto-scroll and keyboard.

**Addendum (v1.14.0, same day):** **Peek sheet** — `lb-sheet--peek` on
the bottom sheet: collapsed state = only the bar (title heading-s,
optional muted body-s meta, chevron-up icon 20px, 16px padding) docked
at the bottom with the modal shadow; expanded state = full-height sheet
with square top corners, the bar on top with a hairline under it and
the chevron turned down, scrim behind. New variant on the sheet set
(state=[collapsed, expanded]). Behaviour (inert body, focus trap, scroll
lock) is code-only.
✅ DONE in library 2026-11-05 (sheet set gained `state` = default |
collapsed | expanded; the 4 sides are state=default; side=bottom
collapsed = the bar only, 390 wide (title heading-s, `meta (show)` +
`meta` body-s muted, chevron-up 20, padding 4x, gap 3x) with the top
border, overlay radius and modal shadow; expanded = 390×844, square top
corners, bar + hairline + body (paragraph, custom slot), chevron down;
scrim note in the description)

### 41. Button counter on disabled buttons — library relay ✅ DONE in library 2026-11-05 (12 disabled button variants rebound, Light + Dark verified) — no plugin action, no new tokens

From the library session's review: on a disabled button the counter kept
its variant's colours (a disabled primary showed a white pill with a
violet digit on a grey button), because the per-type counter rules won on
`:disabled`. The counter now follows the disabled ink with the same rule
as every variant (pill = the button's text colour, digit = the button's
fill):

| Disabled host | Pill (background) | Digit (text) | Contrast light / dark |
|---|---|---|---|
| primary, secondary, accent-2, accent-3, danger | `fg/muted` | `bg/disabled` | 5.02 / 6.61 |
| neutral, subtle, ghost | `action/fg-ghost-disabled` | `fg/inverse` | 5.49 / 8.15 |

Applies to `:disabled` and `[aria-disabled="true"]`. Library: rebind the
counter pill and digit in the 12 disabled button variants.

### 42. Consumer findings — library relay ✅ DONE in library 2026-11-05 (icons, app shell item count, floating toolbar; ships in the cycle's one publish) — no plugin action, no new tokens

From the consumer findings (a local viewer for design files).
Library work, one component per round:

- **Icons (F3):** 6 new outlined Lucide icons — `zoom-in`, `zoom-out`,
  `hand`, `frame`, `layers`, `folder-open` (260 in the set, was 254). Add
  them to the icon library like the rest of the outlined set.
  ✅ DONE in library 2026-11-05 (6 `icons/*` components on the Icons page,
  stroke recipe: one `icon` vector, ink `field/fg/default`, weight
  `size/theme`, SCALE constraints, keywords + docs link; name-diff vs
  `assets/icons/` = 0 missing, 260 in the set)
- **App shell item count (F4):** an optional trailing `.lb-counter`
  (subtle tone in the demo, "Inbox 12") at the end of a shell item row,
  after the label. Hidden in the icon-rail state. If the library's shell
  item has slots, add an optional counter slot (show toggle, off by
  default) reusing the counter component.
  ✅ DONE in library 2026-11-05 (`app-shell/item` has no slots, so it
  follows the button's counter pattern: nested `counter` instance, tone
  subtle, size M, count "12", exposed, after the label and before the
  chevron, behind `counter (show)` off by default, all 3 states; Light +
  Dark verified; description says to leave it off on the icon rail)
- **Floating toolbar (F1):** `.lb-toolbar--floating` — a hugging bar on
  `surface/bg/overlay` + thin `surface/border/overlay`, `radius/overlay`,
  the dropdown shadow, 4px (size/1x) padding and 4px gaps, holding small
  ghost icon buttons (32px), an optional small ghost text button for a
  readout ("100%") and a 16px vertical divider between clusters. New
  variant on the toolbar row set (or a small set of its own if the row
  set can't hug).
  ✅ DONE in library 2026-11-05 (`toolbar` set gained `mode=floating`, a
  hugging variant 179×42 = CSS: fill `surface/bg/overlay`, stroke
  `surface/border/overlay` at `border-width/thin`, `radius/overlay`,
  `letbe/shadow/dropdown`, padding + gap `size/1x`; zoom-out · "100%"
  readout (ghost S button, `readout (show)` on by default) · zoom-in ·
  vertical divider 16 · fit (maximize), icon buttons ghost S 32px, all
  exposed; Light + Dark verified)
- **Name check:** no real name or email address anywhere in the
  library. The Menu component's email default used another
  project's domain → `jane@letbe.design`, matching the Menu
  demo. File-wide: 0 left.

### 43. v1.16.0 consumer findings — library relay ✅ DONE in library 2026-11-05 (4 changes + the player check; ships in the cycle's one publish) — no plugin action, no new tokens

From the consumer findings after their v1.15.0 update.
Library work, one component per round:

- **Content text in the default ink (finding 46, in part):** the
  accordion panel paragraph, the sheet body text and the popover body
  text rebind from `fg/muted` to `fg/default` (they are the component's
  content; muted stays for labels and meta). Light + Dark.
  ✅ DONE in library 2026-11-05 (9 text fills rebound to `fg/default`:
  `accordion/item` panel `content` in all 3 states incl. disabled (CSS
  greys only the trigger), the `sheet` body `paragraph` on all 4 sides +
  the expanded peek sheet, the `popover` body `paragraph`; the sheet bar
  `meta` stays muted; 0 instance overrides left on the old ink; Light +
  Dark verified)
- **Stat, value first (finding 50):** a new value-first form on the
  `stat` set (a `variant=value-first` beside default/compact/row, or the
  library's equivalent): the value (display-s) on top, the label under it
  in body/m, sentence case with no overline caps and the body letter
  spacing, ink `fg/muted` like the other labels, gap `size/1x`. Demo text:
  "12 / Countries served".
  ✅ DONE in library 2026-11-05 (`stat` set gained `layout=value-first`
  280w: value `display/s` fg/default on top, then the label row (icon
  toggle kept) with the label on `letbe/text/body/m`, no caps, body
  letter spacing, fg/muted, wrapping instead of truncating, gap `size/1x`;
  no delta/caption row, like the demo, so those toggles don't show on it;
  value/label/icon refs match the other variants. The text props are
  shared across the set, so the master shows the set default and "12 /
  Countries served" is an instance override (tested with the 3 demo
  stats, icon on, Light + Dark). Set frame now fits every variant)
- **Card, plain footer (finding 51):** a card footer without the top rule
  and with no top padding (`.lb-card__footer--plain`, the action sits
  under the content). If the card footer is a nested instance or a
  variant, add the plain form; a `rule (show)` toggle, on by default,
  also works.
  ✅ DONE in library 2026-11-05 (`card` footer was a plain frame, so all
  15 variants now hold `footer` = a vertical wrapper (gap = the footer's
  top padding token, size/3x S, size/4x M + L) with a 1px `rule`
  (height `border-width/thin`, `surface/border/default`) over the
  `actions` row (side + bottom padding kept, top 0). New `rule (show)`,
  on by default: off = no rule and no top padding, the action sits under
  the content. Cards grew 1px, as the CSS border-top does (the old
  inside stroke was painted in the padding). 8 carousel instances have
  the footer off, untouched; Light + Dark verified)
- **Header drawer tools (finding 52):** in `header/drawer` (the full phone
  menu from item 38) the head can hold a control beside the close:
  brand · [ghost M icon button `sun` "Switch theme" · close], gap
  `size/2x`, the close staying on the bar's menu button. Optional, behind
  a `tools (show)` toggle, off by default.
  ✅ DONE in library 2026-11-05 (`header/drawer` head = brand ↔ `tools`
  row, gap `size/2x`: exposed `theme` (icon-button ghost M, icon `sun`,
  swappable) behind the new `tools (show)`, off by default, then the
  exposed `close`, still on the far right where the menu button sits;
  no drawer instances in the file; Light + Dark verified)
- **Media player, narrow layout:** only if the library has a
  phone-width player (a template or a narrow example): at 480px of player
  width or less the times sit on the scrubber's line (current · scrubber ·
  duration) and the line below holds only buttons, transport left, the
  rest pushed right. The 5 layouts at desktop width don't change.
  ✅ CHECKED in library 2026-11-05, nothing to change: no phone-width
  player. `media` content boxes are bar / bar-art / compact 528, video
  640 (all over 480), and the 320w `card` keeps its own sub-rows, which
  the CSS defends from the narrow query; no `media` instances or
  templates anywhere in the file
- **Code only, nothing to do:** `lb-link--inline` (a link inside a
  sentence; in Figma that is a styled text range, not a component),
  `lb-media--no-volume-touch` (a pointer media query), and the card's
  linked picture (an inset focus ring and the zoom, states the library
  doesn't model).

### 44. Danger and no-entry icons — library relay ✅ DONE in library 2026-11-06 (4 icons; ships in the cycle's one publish) — no plugin action, no new tokens

Library work:

- **Icons:** 2 new outlined Lucide icons, `skull` and `ban` (a circle
  with a diagonal bar), and 2 new filled glyphs, `skull-filled` and
  `ban-filled` (264 in the set, was 260; 15 filled, was 13). Add the
  outlined pair to the icon library like the rest of the outlined set and
  the filled pair beside `x-circle-filled` / `alert-triangle-filled`.
  ✅ DONE in library 2026-11-06 (`icons/skull` + `icons/ban` at the end
  of the outlined rows, `icons/skull-filled` + `icons/ban-filled` at the
  end of the filled row; same 2-layer recipe as every icon: real shape on
  `icon` (outlined, stroke weight `size/theme`) or `icon-fill` (filled,
  eye, nose and bar cut out) plus the empty partner, ink
  `field/fg/default`, keywords + Docs link; 264 icons, 15 filled; Light +
  Dark verified)

### 45. Motion control (v1.18.0) 🟢 code-side only — no plugin or library action (2026-11-05)

`data-lb-motion="off"` / `"custom"`, `LB.motion(el)`, the reveal timing
hooks (`--lb-reveal-dur/-ease/-step`) and the accordion motion with its
hooks (`--lb-accordion-dur/-dur-close/-ease`). No new tokens: "off" points
the existing L2 durations at the existing L1 `--lb-duration-0` inside the
attribute, and the hooks are component custom properties that fall back
to existing L2 tokens. The library models no motion, so nothing to mirror.

### 46. Accordion answer spacing (v1.19.0) — library relay ✅ DONE in library 2026-11-06 (accordion padding + media bar widths; ships in the cycle's one publish) — no plugin action, no new tokens

Library work:

- **Accordion:** the open panel's bottom padding drops from 32px to 20px
  (`size-8x` → `size-5x`). Rebind the bottom padding of the panel content
  in every expanded accordion variant to `size-5x`; top and side padding
  stay 0. Reason: with 8px between question and answer, 32px under a
  short answer read as an empty gap, and both consumer sites had cut it
  to 20px.
  ✅ DONE in library 2026-11-06 (`accordion/item` panel bottom padding
  bound `size/5x` in all 3 expanded states incl. disabled, top + sides
  stay 0; open item 120 → 108, the `accordion` demo 240 → 228; the
  description says size/5x; no instance overrides)

- **Media player check (bar-art):** code now keeps a player on 1 row
  only while its progress bar keeps 160px (`--lb-media-bar-min`) and
  stacks it into the narrow 2-row layout below that. With a mouse, the
  gallery's `bar` player (6 controls) keeps 1 row at 528px with a
  216px bar, but the `bar-art` player (play, 2 times, scrubber, 3 icon
  buttons, volume) needs 568px of content box: at 528 its bar is about
  120px, so code shows it on 2 rows there. Widen the library's
  `bar-art` content box to 568px or more (1 row, bar 160px or more), or
  check what its instance holds if the controls differ. `compact`
  (528) and video (640) are unaffected.
  ✅ DONE in library 2026-11-06, the controls differ: the library's
  `bar` AND `bar-art` both hold skip back, play, skip forward (48 touch
  buttons), 2 times, scrubber, mute (32), volume (96) and speed (48), so
  at 528 their bar was 48px. Both widened 560 → 672 (content box 640,
  bar 160); playlist now FILL (640 when shown), set re-gridded. With
  shuffle + repeat on the bar drops to 80, so the description says to
  widen the instance to 752 then

### 47. Count-up format, accordion chevron, card zoom pace (v1.20.0) 🟢 code-side only — no plugin or library action (2026-11-06)

`data-lb-count-up` keeps a number's format while it counts (thousands
marks and decimals from the page `lang`, years stay as written, opt-out
`data-lb-count-up="off"`, pace `--lb-count-up-dur`); the accordion
chevron turns with its panel on `--lb-accordion-dur/-dur-close/-ease`
(was 100ms by mistake); `.lb-card--media-zoom` takes
`--lb-card-zoom-dur/-ease`. No new tokens: the hooks are component
custom properties that fall back to existing L2 tokens. The library
models no motion, so nothing to mirror.

### 48. Count-up start, header autohide followers, accordion width (v1.20.1, v1.21.0, v1.21.1) 🟢 code-side only — no plugin or library action (2026-11-06)

v1.20.1: `data-lb-count-up` shows its start (0) just before a number
scrolls in. v1.21.0: `lb-header--autohide` no longer writes
`--lb-header-visible` on `<html>` every frame; companion sticky bars
marked `data-lb-header-follow` get it on themselves (new attribute,
hence minor), `<html>` at rest. v1.21.1: an open accordion panel's
content keeps the panel's width (`min-width: 0` on the grid item), so
wide content is no longer cut (a CSS layout fix). No tokens, no visual
change in a static frame, so nothing to mirror.

### 49. Disabled pointer, popover width, nested tabs, bubbling events (v1.22.0) 🟢 code-side only — no plugin or library action (2026-11-06)

Disabled controls keep the normal pointer (`cursor: default`, was
`not-allowed`) and a blocked calendar slot lost a hover tint; Figma has
no cursor and the library models no hover on blocked slots. A popover
now sizes to its content from 200px up to 320px instead of sticking at
200px behind a small trigger; the library's popover is a fixed 280px
example, already inside that range. Tab sets can nest and every `lb-*`
event bubbles: JS behaviour only. No tokens, so nothing to mirror.

### 50. 17 new outlined icons (v1.23.0) — library relay — no plugin action, no new tokens

Library work:

- **Icons:** 17 new outlined Lucide icons (1.72.0, unchanged), 281 in
  the set, was 264; filled stays 15. Add them to the icon library like
  the rest of the outlined set (same 2-layer recipe, stroke weight
  `size/theme`, ink `field/fg/default`, keywords + Docs link):
  `lightbulb`, `trophy`, `bone` (a consumer site uses these 3 now), then
  `award`, `medal`, `graduation-cap`, `book-open`, `quote`,
  `handshake`, `route`, `milestone`, `wrench`, `pen-tool`, `gamepad-2`,
  `wallet`, `shopping-bag`, `building-complex`. Lucide renamed
  `building-2` to `building-complex`; code resolves the old name, the
  library needs only `icons/building-complex` (put `building-2` in its
  keywords). Verify Light + Dark.

### 51. Accent line held at 3:1, neutral tab label, sliding tab underline (v1.24.0) ✅ PLUGIN DONE in v1.0.5 2026-11-13 (f6632dd engine 1.1.0 + presets, adc3a6c release; built, the owner publishes) — library relay open — no new tokens

**Resolved in the plugin 2026-11-13:** plugin v1.0.5 is built and tested,
not yet published (the owner publishes on Figma Community; the library
part below starts after that). `slot-engine.js` is vendored byte-identical
(engine 1.1.0). The plugin's slot fill (`computeSlotFill`, accent-2 and
accent-3) sets `border-accent` from `computeAccentBorderStep` right after
the `bg-accent` plan overrides, the same order as `theme-editor.js`; slot 1
reaches the plugin through the baked presets. The fixture moved only in
`engineVersion` and 13 `border-accent` steps. Presets rebaked; `border.accent`
light/dark: Mono 600/400, Neon 600/400, Candy 500/500, Terra 500/500,
Ocean 600/400, Editorial 600/400, Ink 700/300, and dormant accent-2/-3
still mirror it. The factory preset changes only in the two reworded
descriptions. The 79-pair manifest is read from the JSON, so the new
`border/accent` pair needed no plugin code. 156 tests on both bundles.

Plugin work (do this first):

- **Slot engine 1.1.0.** Vendor `js/slot-engine.js` verbatim
  (`ENGINE_VERSION` 1.0.0 to 1.1.0). `computeAccentRemap` now returns
  the filled accent's step for `border-accent` (light: the emphasis
  step, was the 200 wash; dark: the dark emphasis step, was 2 steps
  away from it, toward the page for most seeds). New `computeAccentBorderStep(palette, startStep,
  themeMode, hexes?)` starts at the planned `bg-accent` step and walks
  toward more contrast until it clears 3:1 against the page (light
  `CANON.inkLight`, dark `CANON.pageDark`). `js/theme-editor.js` calls
  it right after the `bg-accent` plan overrides, for slot 1 and for
  filled slots 2 and 3 (next to `computeValueFillStep`). Mirror that in
  the plugin's caller; dormant slots copy accent as before.
- **Expected `border-accent` steps (light / dark):** Mono 600/400, Neon
  600/400, Candy 500/500, Terra 500/500, Ocean 600/400, Editorial
  600/400, Ink 700/300, all between 3.95:1 and 10.78:1 against the
  page. Every other engine output stays byte-identical, so regenerate
  only what these steps touch in the fixture.
- **WCAG manifest:** `$schema.wcag_pairs` gains `border/accent` on
  `bg/default`, "selected indicator on page (tab, nav, card, today)",
  min 3 (79 entries). The factory theme passes at 7.06 / 8.48.
- **Descriptions:** `border.accent` light and dark `$description` are
  reworded (role: the accent line for selected and active states).
- Rebake presets (`npm run bake-presets`), run the tests, release. The
  owner publishes.

Library work (after the plugin release):

- **Tabs:** the selected tab's label and icon now use the same text
  colour as the unselected tabs (it was `action/fg/selected`). The
  underline stays `action/border/selected`, 2px, and alone marks the
  selected tab.
- **Presets:** if the library carries preset values imported from the
  plugin, re-import them after the plugin release, as after v1.0.4. The
  factory theme's values don't change.
- The sliding underline is code-only; nothing to build.
- Verify Light + Dark.

### 52. Compact phone video player, video scrubber and scrims, 5 icons (v1.25.0) ✅ DONE in library 2026-12-15, published 2026-12-16 (library v1.28) — no plugin action, no new tokens

Released in letbe-ds v1.25.0 (2026-11-25), live on
letbe.design/media-player. Every value below is an existing token.
Source: CHANGELOG [1.25.0],
`components/components.css` (MEDIA PLAYER block) and the research report
the owner approved (Option C; the poster before play shows the full band).

Library work:

- **Video scrims (existing `video` layout, top and bottom).** The bottom
  scrim is `bg/overlay` at 85% at the bottom edge, 70% at the inner
  edge of the controls' 24px top padding (`size/6x`), then fades to 0
  across that padding (it was an even 88% to 0). The top bar's scrim
  mirrors it: 85% at the top, 70% at the inner edge of its 24px bottom
  padding, 0 at its outer edge (it was 80% to 0). Raw gradient stops as
  before (stops cannot bind variables).
- **Scrubber (`media/scrubber`).** The strip (hit area) is 24 tall
  (`size/6x`, was 20 / `size/5x`) in both tones. Inverse tone (video
  only): the rail is 4 (`size/1x`, was `border-width/action`), the thumb
  is a plain 12 dot (`size/3x`, was 16) filled `fg/inverse-strong`, no
  ring and no accent. The played fill stays `bg/accent-value`; rail and
  buffered keep their 30% / 45% inverse layers. Default tone (audio)
  keeps its rail and its 16 accent thumb.
- **New layout `video-phone` (360 wide, 16:9 stage 360 × 203).** What
  every video player 480 wide or less now shows:
  - Band at the bottom, 80 tall: an 8 gap (`size/2x`), a 48 row
    (`size/12x` buttons), then the 24 scrubber strip flush with the
    bottom, 12 side padding (`size/3x`).
  - Row: the time as 1 label "0:12 / 2:19" on the left (`body/s`,
    `fg/inverse-strong`, the "/" joins the 2 times), mute and fullscreen
    icon-btn M (48) on the right, 8 apart. No volume slider.
  - Scrubber: inverse tone as above, full width inside the padding.
  - Scrim: `bg/overlay` 85% at the bottom, 70% at the band's row top,
    0 at 24 above the band.
  - Play: a 48 round disc (`radius/full`) with `bg/overlay` at 70%
    (node-opacity idiom), the inverse play icon at 24, at the picture's
    centre, moved up only as far as it must to stay 4 clear of the band
    (v1.25.1). On the 360 × 203 stage its centre sits at y 95, its bottom
    12 above the button row.
  - Variant `controls=shown / hidden`: shown = band + disc (also the
    poster state before play); hidden = no band, no disc, a 4 line
    (`size/1x`, `bg/accent-value`) along the bottom edge as progress
    (draw it at about 40%).
  - Optional top bar (show, default off): 1 row, buttons 32
    (`size/8x`) with 20 icons (`size/5x`), speed and quality pills
    min-width 32, padding 8 top / 12 sides / 24 bottom.
- **Icons (5 new, 286 in the set, was 281).** Outlined `rocket` (Lucide
  1.72.0, the 2-layer recipe of items 42 and 50). Brand `claude`,
  `suno`, `kdenlive`, `linux` (Simple Icons 16.38.1, filled single path,
  the existing brand recipe). Keywords: rocket "launch, live, ship,
  start"; claude "anthropic, ai, assistant"; suno "ai, music"; kdenlive
  "video, editor"; linux "tux, os, open source".
- **Check only:** icon buttons that carry the icon themselves now draw
  it at 24 / 16 / 32 in code (they stretched to the button). The
  library's icon-button sets should already be 24 / 16 / 32; confirm,
  no change expected.
- Verify Light + Dark. The library label can move to v1.25 (letbe-ds
  v1.25.0 is tagged).

Code-only, nothing to build: the touch tap (shows / hides the
controls), hide timing, the spoken seek time, focus waking the
controls, the player's role and name, the loading ring, captions
moving above the controls, forced colours, the crowded-row steps
(`--tight-1/2/3`, `--top-tight`, `--no-disc`), the iPhone fullscreen
fallback and the round hover on video menu buttons.

### 53. Block 1 bug fixes (v1.26.0) ✅ DONE in library 2026-12-15, published 2026-12-16 (library v1.28) — no plugin action, no new tokens

Fixes from the combined findings plan (blocks 1–7, agreed 2026-12-04).
Every fix reuses existing tokens. One entry per component, added as each
fix lands; the owner hands the whole list to a library session at the
end. "Check" = confirm the library already matches, no change expected.
"Change" = the library must be updated.

- **Composer (AI chat).** Code bug only: at rest the Stop button showed
  beside Send. Check: the composer's rest state shows Send alone, the
  streaming state shows Stop alone (secondary, `action/*-secondary`),
  never both. No change expected.
- **Media player and media card (hover).** Code bug only: in the light
  theme a hovered video button took the page's ghost hover (dark icon,
  4% dark chip) on the dark scrim, and the media card's solid action
  buttons went see-through on hover. Check: wherever the library shows
  a hover state for a button over a video scrim (top bar, band, card
  now-actions, phone play disc), the icon stays `fg/inverse-strong` and
  the chip is `fg/inverse-strong` at 20% (the disc: `bg/overlay` 70% at
  rest, 85% on hover). Media card actions on hover: the solid
  `surface/bg-overlay` fill stays, with the `action/bg-ghost-hover` tint
  over it. No change expected unless a hover variant copies the page's
  ghost hover.
- **Toast (long text, finding 83).** Code bug: a long word with no break
  points (a path, a URL, a hash) pushed the close and the action out of
  the toast. It now wraps inside. Check: in every toast variant the
  title and message text layers fill the space between the icon and the
  action or close (fill container, height hug, wrap on), so a long
  message adds lines and the close stays pinned top right. Try the
  message "Saved as /home/user/Documents/exports/quarterly_report_final_2026_12_02_v3_approved.pdf"
  at the toast's 352 width. Change only if a text layer is fixed width
  or auto width.
- **Banner, accordion, kanban, breadcrumb, sheet (long text, finding
  83).** Code bug: a long word with no break points pushed the close,
  the actions, the chevron or the ⋯ out of the box. Two rules now, the
  same in Figma:
  - Text that is a message or a heading wraps: the banner title and
    message, the accordion trigger label, the kanban card title, the
    sheet header title. Check each text layer fills its row (fill
    container, height hug, wrap on) and the button next to it is fixed
    size. The sheet close stays 32 (`size/8x`).
  - A 1-line name next to a control ends with "…": the kanban lane
    name (next to the count and the menu), each breadcrumb item, the
    sheet's peek bar title (next to the meta and the chevron). Change:
    set these text layers to truncate (1 line, ellipsis, fill
    container) if they are auto width.
- **Chat, tool call, description list, list, chip, link, card, media
  player (long text, finding 83).** Code bug: user text with a word
  that has no break points ran past the edge. Messages and values now
  wrap; the tool call's second line and chip labels end with "…".
  - Check: the bubble body, the description list term and value, the
    list subtext, the link text, the card title and description and
    the media player's artist line wrap inside their box (fill
    container, wrap on). No change expected.
  - Check: the tool call name line truncates with "…" like the verb
    line above it.
  - Change (chip): the chip's label text layer truncates with "…"
    (1 line) when the chip is narrower than its label, and the check
    and the remove keep their 16 size. The chip never grows wider than
    its container.
- **Media player, card layout (found while testing).** Code bug: the
  card player's share and ⋯ cluster had no positioned parent, so it sat
  at the page's top right corner, not on the card. Check: the library's
  card layout shows the cluster 8 from the card's top and right edges
  (`size/2x`), on the cover, in its scrim pill. No change expected.
- **Modal, popover, tooltip (long text, finding 83, the overlays the
  sweep had not opened).** Code bug: a long word in a modal title ran
  across the close and out of the modal; in a popover or tooltip it ran
  past the 320 / 240 cap. All 3 wrap now. Check: the modal title text
  layer fills the space left of the close (fill container, wrap on),
  the close stays 40; the popover and tooltip text layers wrap inside
  their max width. No change expected. Dropdown options already end
  with "…" (the list label).
- **Menu, popover, select, dropdown, multi-select, date picker, colour
  picker, phone field (Esc).** Code only: Esc closes just the top
  layer. Nothing to check in the library.
- **Tooltip.** Code only: opens on keyboard focus only, Esc closes it,
  a closed bubble leaves the layout. Nothing to check in the library.
- **Scroll lock (modal, sheet, drawers).** Code only: the page no
  longer jumps by the scrollbar's width when an overlay opens.
  `--lb-scroll-lock-gap` is a measured runtime value set on `<html>`
  while locked (like `--lb-sheet-bar-h`), not a token: the plugin must
  not register it. Nothing to check in the library.
- **Select, dropdown, multi-select, phone field, date picker (lists in
  a card).** Code only: the open list now floats above cards and scroll
  areas instead of being cut off. Nothing to check in the library.
- **Phone field (built from script).** Code only: the field no longer
  throws when its markup has no input. Nothing to check in the library.
- **Sheet, peek (collapsed).** Code bug: the collapsed sheet hid the
  bar's bottom 1px. Check: the collapsed peek frame shows the sheet's
  top border (`border-width/thin`) and the full bar under it, nothing
  cut at the bottom. No change expected.
- **Kanban card menu (kebab).** Code only: when the kebab shows (hover,
  keyboard focus, open menu, always on touch and below 768px). Nothing
  to check in the library.
- **Kanban (click vs drag).** Code only: a still press is a click, a
  drag begins after 5px. Nothing to check in the library.
- **Modal, alert dialog (finding alert-neutral).** Change: the
  alert's title and icon use `fg/danger` only in the destructive alert
  (danger confirm button). A non-destructive alert (primary confirm)
  has its title in `fg/default` and, if it shows an icon, the icon in
  `fg/default` too. If the library has a single alert component with a
  red title, add or fix the non-destructive variant so its title binds
  `fg/default`.
- **Modal, alert icon (found while testing).** Code bug: the icon built
  by `LB.alert()` had no size and never showed. Check: the alert's icon
  is 24 (`size/6x`) square, centred on the title line, 8 (`size/2x`)
  before the title. No change expected.
- **Input, multiline (finding input-multiline-radius).** Code:
  the multiline corner radius is `min(radius/field, radius/overlay)`.
  Default theme: 4 either way, nothing changes. Figma has no min(), so
  a multiline frame bound to `radius/field` shows 9999 when a Pill
  theme is applied, while code shows 12. Decide in the library session:
  keep `radius/field` and note the cap on the component, or bind the
  multiline frame to `radius/overlay` (right for Pill, but 12 instead of
  4 in the default theme). No plugin action, no new token.
- **Media player (length label, finding 80).** Code only: the
  length label keeps the written length until the media knows its own.
  Nothing to check in the library.
- **Phone field (country list on first open, finding 11).** Code only.
  Nothing to check in the library.
- **Interaction values (`LB.interaction`).** Code only: the drag
  start, long press, swipe, hold repeat, scroll edge, tooltip delay and
  idle times now sit in one table in lb.js, values unchanged. They are
  behaviour, not tokens: the plugin must not register them. Nothing to
  check in the library.
- **Segmented (selected segment, finding 5).** Change: the selected
  (checked or pressed) segment gets a 1 inside stroke bound to
  `border/strong` (`border-width/thin`), on top of its surface fill and
  `shadow/1`, in light and dark. Check: every selected variant of the
  segmented component (each size, with and without icon, full width)
  has the stroke, inside, following the pill radius; resting and hover
  segments have none.
- **Retired textarea classes (finding 2b).** Code only: a console
  warning when a page still uses `.lb-textarea`. Nothing to check in
  the library.

### 54. Block 2 button rebuild (v1.27.0) ✅ DONE in library 2026-12-15, published 2026-12-16 (library v1.28) — no plugin action, no new tokens

Every button-like part inside a component becomes a real button or
icon button instance (finding 82, report in
`audits/button-reuse-2026-12-01.md`, section 8 lists the library parts).
Every change reuses existing tokens. One entry per slice, added as each
slice lands; the owner hands the whole list to a library session at the
end. "Check" = confirm the library already matches, no change expected.
"Change" = the library must be updated.

- **Composer Send and Stop (slice 1).** Code: Send is a small primary
  icon button, Stop a small secondary icon button, same 32 box and 16
  icon as before. Change if the library draws them as custom circles:
  swap Send for an icon button instance (primary, S, icon `send`) and
  Stop for one (secondary, S, icon `square-rounded`), in the chat, AI
  chat and dock composers and the composer popover.
- **Artifact panel toolbar (slice 1).** Code only: Close, Copy,
  Download and Share were already icon buttons, their class is
  cleaned up. Check: they are ghost S icon button instances. No change
  expected.
- **Date picker arrows (slice 1).** Code: the prev and next arrows are
  small ghost icon buttons, same 32 circle and 16 arrow as before.
  Change if the library draws them as custom frames: swap for ghost S
  icon button instances (icons `arrow-left`, `arrow-right`), in the day
  view and the month view header.
- **Toast close and action, code block Save (slice 1).** Code only:
  the action label is escaped, the close has `type="button"`, Save is
  announced "Save as file". Nothing to check in the library.
- **Icon button: pressed state (slice 2).** Change: every icon button
  variant gets a pressed state, bound like the text button's pressed
  state: primary `action/bg-primary-pressed`, `action/border-primary-pressed`,
  `action/fg-primary-pressed`; secondary `action/*-secondary-pressed`;
  danger `action/*-danger-pressed`; ghost `action/bg-ghost-pressed`,
  `action/fg-ghost-pressed`, no border. Each size (S, M, L, and XS
  below).
- **Button and icon button: secondary hover and pressed border (slice
  2).** Change: the secondary hover state's stroke binds
  `action/border-secondary-hover` (was left on the default border), the
  pressed state's `action/border-secondary-pressed`. In the default
  theme only dark mode looks different.
- **Icon button: on state for toggles (slice 2).** Change: add an "on"
  (selected) state for icon buttons used as toggles: fill
  `action/bg-selected`, icon `action/fg-selected`; ghost has no stroke,
  secondary's stroke binds `action/border-selected`. Hover and pressed
  on an "on" button keep the same colours. Check: the media player's
  and playbar's shuffle and repeat "on" variants use these bindings
  (they already look this way: accent tint, accent icon).
- **Icon button: XS size (slice 2).** Change: new size XS, 24 x 24 box
  (`size/6x`), 16 icon (`size/4x`), pill radius, every variant and
  state. Used from slice 10 for the chip remove, composer chip remove,
  field clear and password eye, dropdown clear.
- **Icon button: large glyph (slice 2).** Change: a boolean or variant
  "large glyph" on S (icon 24, `size/6x`) and M (icon 32, `size/8x`),
  same box size.
- **Toast close (slice 3).** Change: the close becomes a ghost S icon
  button instance (32 box, 16 icon `x`, `action/fg-ghost-default`, was
  a 24 `fg/muted` glyph). In code it has a -4 margin (`size/1x`) on
  every side so it takes 24 in the layout: in Figma, keep the row
  height and place the 32 instance so the icon's centre lines up with
  the status icon's centre (absolute position or negative spacing),
  right edge 4 into the right padding. Every variant (info, success,
  warning, danger, neutral).
- **Toast action (slice 3).** Change: the action becomes a secondary S
  button instance (32 high, `action/bg-secondary-default`,
  `action/border-secondary-default`, label `action/fg-secondary-default`),
  replacing the custom chip with node-opacity fill and border layers.
  Same -4 top and bottom margin idea as the close: the toast keeps its
  height. Every variant that shows an action.
- **Toast message line limit (slice 3).** Change if the library wants
  to show it: an optional "2 lines" toast example whose message text
  layer has max lines 2 with ellipsis (Figma: truncate text, max lines
  2), and a "Show more" text button under it: the Link component, small,
  subtle (`fg/muted`, underlined), 12 (`size/3x`) under the message. With
  an action, "Show more" sits on the left of the action's row and the
  action on the right. An open state shows the whole message and "Show
  less". Off by default in code, so the default toast is unchanged.
- **Toast icon by name (slice 3).** Code only: any DS icon can sit in
  the 24 icon slot, in the variant's `fg/*` colour. Check: the icon slot
  is a 24 instance swap that accepts any `icons/*` component. No change
  expected unless the slot only takes the 4 status glyphs.
- **Toast layout: close top right, action under a longer message
  (slice 3 follow-up, owner review).** Change: in every variant
  (neutral included, which centred its content before), the icon, the
  first text line, the action and the close share the top row, and the
  close stays top right (auto layout: top alignment, the close pinned
  to the top). The message and the action go in one wrapping
  horizontal auto layout (wrap on, gap 12 = `size/3x`): the action stays
  beside a message that fits on one line next to it, and drops under
  the message, aligned right, when it does not. Show both: "Low disk
  space" with Review in the row, and "3 rows deleted" plus its message
  with Undo under the text, aligned right.
- **Neutral toast surface (slice 3 follow-up, owner review).** Change:
  the neutral toast's fill binds `surface/bg-overlay` (was
  `surface/bg-elevated`) and its stroke `surface/border-overlay` (was
  `surface/border-elevated`), the same pair as Menu, Popover and Modal.
  Keep the 94% fill opacity and the 12 background blur. Check light and
  dark: light is a lighter fill with a darker stroke, dark is the page
  colour with the stroke. Status toasts do not change.
- **Banner close (slice 4).** Change: the close becomes a ghost S icon
  button instance (32 box, 16 glyph, `action/fg-ghost-default`; was a
  24 glyph at 70% opacity). Small banner: the xs icon button (24 box,
  16 glyph). The box sits 4 outside the banner's top, bottom and right
  padding edges (2 top and bottom on the small banner), so the banner
  keeps its height and the glyph's centre stays where it was. Check
  every variant (info, success, warning, danger) and size (S, M, L).
- **Sheet close (slice 4).** Change: the close becomes a ghost M icon
  button instance, as the modal close (40 round box, 24 glyph,
  `action/fg-ghost-default`; was a 32 square box with radius
  `radius/interactive` and `fg/muted` at rest). The box sits 4 outside
  the header's top, bottom and right padding edges, so the header keeps
  its height. Check all 4 sides and the peek sheet header.
- **File uploader remove (slice 4).** Change: the custom 28 remove frame
  becomes a ghost S icon button instance (32 box, 16 glyph,
  `action/fg-ghost-default`; was `fg/muted` at rest). The file row keeps
  its height.
- **Toast action row under the message (slice 3 follow-up 2, owner
  review).** Change: when the action drops under the message it takes
  the full width of the toast's content, so its right edge lines up
  with the close's right edge (no gap under the ✕). Spacing: 12
  (`size/3x`) between the message and the action, and the toast's
  normal bottom padding under the action (no negative margin on the
  action in this case). Check "3 rows deleted" and "Moved “Q3 roadmap”
  to Archive": Undo bottom right, right edge under the ✕.
- **Composer attach and mic (slice 5).** Change: both become ghost S
  icon button instances (32 box, 16 glyph, `action/fg-ghost-default`;
  were 20 glyphs in `fg/muted`), icons `plus` and `mic`. Chat, AI chat
  and dock composers.
- **Thread jump to bottom (slice 5).** Change: the custom round frame
  becomes a secondary S icon button instance (32 round box, 16 glyph
  `chevron-down`) with the `shadow/dropdown` effect. The stroke takes
  the button's action width (was thin).
- **Conversation list ⋯ (slice 5).** Change: the custom 20 square
  frame becomes a ghost XS icon button instance (24 round box, 16 glyph
  `more-horizontal`, `action/fg-ghost-default`; was `fg/muted`). It sits
  2 outside the row's top, bottom and right padding edges so the row
  stays 36 high. Shown on hover, focus, the active row and while its
  menu is open.
- **Composer tool toggles (slice 5).** Change: each tool (Web, Code,
  Image) becomes a Chip instance, label and leading icon. Selected
  state: the chip's selected variant, with the ✓ in place of the tool's
  icon (no icon and ✓ side by side). Chip size as the Chip component
  (12 label, 26.7 high in code).
- **Composer model picker (slice 5).** Change: the picker becomes a
  ghost S Button instance with a trailing `chevron-down` (label = model
  name). Its open state is a Menu instance in radio mode: one item per
  model, ✓ on the current one, right edge on the trigger's right edge.
- **Composer footer alignment (slice 5).** Change if the library
  copied the old offset: attach, mic, tools, the model picker and Send
  share one vertical centre (the model picker and Send were 2 lower).
  The footer has 4 (`size/1x`) top padding, in the composer popover
  too (under its divider). The popover's footer row grows from 22 to
  32 (the model picker is a 32 S button), so the popover is 10 taller.
- **App Shell right panel (between slices 5 and 6, owner review).**
  Change: on a shell under 1024 wide the right panel no longer sits
  beside the content. It is an overlay on the right edge: 288 wide
  (`--lb-shell-panel-w`), full shell height, `shadow/modal`, over the
  same scrim as the mobile drawer, closed until opened. At 1024 and
  wider it stays beside the content as before. Check whether the
  library's App Shell, AI Chat or Data Table frames show the panel; if
  a frame is under 1024 wide, it needs the overlay version (panel over
  the content and scrim) or the panel closed. New in those panels: an
  Inspector head (label overline, title heading S, ghost S close icon
  button `x`). New in the AI Chat and App Shell top bars: a ghost M
  icon button that toggles the panel, icons `layers` (AI Chat) and
  `info` (App Shell). No new icon: the set has no right-panel icon.
  Data Table has no toggle, a row opens the panel.
- **App Shell icon rail (between slices 5 and 6, owner review).** No
  change to how the rail looks: logo 8 from the rail's left edge, icons
  14, user avatar 8 (centred in the 48 rail). What changed is how code
  gets there: items and the head are left-aligned with left padding
  (items 6, user row 0, head 8) instead of centred. Check only if the
  library has a Smart Animate prototype between the open sidebar and
  the rail: with centred auto layout the icons slide to the middle and
  back. Left alignment with those paddings makes them glide 12→8 and
  16→14 instead.
- **App Shell inset style, phone drawer (owner review).** Change: the
  inset drawer fills with `bg/strong` (it was transparent and the
  content showed through). Check only if the library has an inset
  mobile drawer frame: its sidebar fill is `bg/strong`, not empty.
- **Media Player speed and quality (slice 6).** Change: the speed
  label ("1×") and the video quality trigger ("720p") become ghost S
  Button instances: 32 high, pill radius, 12 label (action/S, was 14
  body/S), 12 side padding, min width 48. On the video frame both take
  the light icon colour (`fg/inverse-strong`) with no fill at rest (the
  16% light fill goes) and a 20% light hover, like the round icon
  buttons beside them. Check the library's Media Player audio and video
  frames and the phone video top bar (there the speed min width is 32).
- **Menu trigger padding (slice 6).** Change if the library copied the
  code: a Menu trigger built from a text Button keeps the Button's side
  padding (M 16, S 12). Code removed it since v1.0.0, so the hover chip
  touched the label. Check the Menu component's text trigger examples
  ("Actions", the user menu) and the chat composer model picker (S, 12
  each side). Icon-button triggers do not change.
- **Chat composer spacing (owner review).** Change: the space between
  the text box and the footer row is 4 (was 8 gap plus 4 footer top
  padding). Composer item spacing 4, footer top padding 0, attachment
  row bottom padding 8 (so attachments keep 12 above the text box).
  Check the library's Composer: its vertical auto layout spacing and
  the footer's top padding. The popover composer frame does not change.
- **Chat composer footer on phones (owner review).** Change: the footer
  is 1 wrapping row: attach, mic, the tool chips, then the model and
  send group last, pushed to the right (4 between items, the group has
  4 left padding). On a narrow frame the tools fill row 1 and the model
  and send sit at the right of row 2. Check the library's Composer: if
  it has a phone frame, its footer is a wrap auto layout with the tools
  as direct children (no nested tools frame), not 2 side-by-side groups
  with the model and send centred between rows. Desktop frames and the
  popover composer do not change.
- **Color Picker format switch (slice 7).** Change: HEX / RGB / HSL is
  a small Segmented Control instance (S: 24 high items, 8 side padding,
  pill track `bg/strong` with 2 padding, selected item `surface/bg-default`
  with the thin `border/strong` ring and shadow 1). It was a custom
  frame with the field radius and a 25 high track. Check the library's
  Color Picker: swap the format row for a Segmented Control S instance
  (3 items) and keep it hug width, left aligned. The picker grows 3.
- **Color Picker eyedropper (slice 7).** Change: the eyedropper is a
  secondary S Icon Button instance (32, pill radius, secondary fill and
  border, 16 pipette icon). It was a 32 square with the field radius,
  no fill, `surface/border-default` border and a muted icon. Check the
  library's Color Picker frames (inline, alpha, popover): the button
  beside the hue rail is an Icon Button instance, not a custom box.
- **Code Block actions (slice 8).** Change: in the header, Copy, Save
  and Open are ghost S Button instances with a 20 icon and the label
  (32 high, pill radius), Apply a primary S Button instance. They were
  custom frames about 19 high with the field radius, a 14 icon and
  `fg/muted` 12 text. The header is 41 high: padding 4 top, bottom and
  right, 12 left. Narrow frames (header under 480, phones) use ghost S
  Icon Button instances (32 round, 16 icon) instead, Apply a primary S
  Icon Button. The floating bar (no header) always uses ghost S Icon
  Button instances in a pill frame (`bg/default` fill, thin
  `surface/border-default` border, 2 padding, 2 gap) placed 4 from the
  top and right. The filename truncates with an ellipsis. Check the
  library's Code Block: every action is a Button or Icon Button
  instance, not a custom frame, and a phone frame shows the round form.
- **Calendar "+N more" (slice 9).** Change: a subtle S Link instance
  (12 medium, `fg/muted`, underline), hugging its text, 4 in from the
  cell's left so it lines up with the event dots, 2 above. It was plain
  12 regular muted text as wide as the cell. Narrow month cells (under
  64, phones) show only "+N". Check the library's Calendar month frames:
  the overflow line is a Link instance, not a text layer, and a phone
  frame shows "+N" only.
- **Remove and clear buttons (slice 10).** Change: every small ✕ or eye
  inside a chip or field is an xs ghost Icon Button instance (24 round
  box, 16 icon, ghost hover fill). Check these in the library:
  - Chip (removable, the Multi-Select pill): the ✕ is an xs ghost Icon
    Button with the 16 `x` icon whose colour follows the chip's text
    (accent on a selected pill), not the button's default text colour.
    It sits 4 past the chip's right padding and 4 into its top and
    bottom, so the pill stays 26 high and grows 4 wide.
  - Composer chip: the ✕ is an xs ghost Icon Button, 16 `x` icon in
    `fg/default` (was a 12 muted glyph). The chip stays 23 high and
    grows 6 wide.
  - Input clearable and password: the clear ✕ and the eye are xs ghost
    Icon Buttons, 16 icon in `fg/default` (was a 24 muted glyph in a
    24 box), 8 from the field's right edge.
  - Dropdown clearable: the clear is an xs ghost Icon Button with the 16
    `x` icon in `fg/default` (was a 20 box with a text "×"). Its box
    sits right beside the 24 chevron box with no gap or overlap (36 from
    the field's right edge). The field's right padding is 64 (was 56).
- **Side sheet on phones (bug fix after slice 10).** Code: left and
  right sheets are 400 wide but never wider than the screen, so on a
  375 phone they fill the width. Check: the Sheet component stays 400
  wide, and any phone frame that shows a left or right sheet draws it
  full width (375), not 400 hanging off the left edge.
- **Bar chart while hidden (bug fix after slice 10).** Code only: no
  more negative bar widths in the console. No library check.
- **Bar List with set widths (bug fix after slice 10).** Code only: a
  row's bar width set by the page is kept. No library check.

### 55. Muted accent borders, 3 new tokens, slot engine 1.2.0 (v1.28.0, tagged 2026-12-15) ✅ PLUGIN DONE in v1.0.6, live 2026-12-16 (05b41de engine 1.2.0 + presets, c512c73 older JSON on import) ✅ DONE in library, published 2026-12-16 (library v1.28)

Owner approved 2026-12-15 (finding F14: an accent badge
built like the status badges needs a soft accent border). Three new L2
tokens in `tokens/source-tokens.json`, light and dark, all L1 aliases:

| Token | Light | Dark |
|---|---|---|
| `border/accent-muted` | `{violet.300}` | `{violet.700}` |
| `border/accent-2-muted` | `{violet.300}` | `{violet.700}` |
| `border/accent-3-muted` | `{violet.300}` | `{violet.700}` |

They follow the status pattern (`border/success-muted` is green 300 /
700). Accent-2 and accent-3 are DORMANT like their other tokens: same
L1 stops as accent until their slot is filled. L2 border tokens per mode
go from 21 to 24. No WCAG pair (borders skip pairing, the badge text
carries the meaning), so `$schema.wcag_pairs` is unchanged. No canvas
slot. Not a state token: selected lines stay `border/accent`.

Plugin work (do this first):

- **Register the 3 variables** in the Border group, light and dark,
  with their `$description`s. Dormant accent-2 and accent-3 alias the
  same stops as accent.
- **Slot engine 1.2.0.** Vendor `js/slot-engine.js` verbatim
  (`ENGINE_VERSION` 1.1.0 to 1.2.0). New pure helper
  `computeAccentBorderMutedStep(lineStep, washStep)`: the ramp step
  halfway between the accent line and the subtle wash, a half step
  rounding toward the line. Every existing function's output is
  byte-identical, so the fixture moves only in `engineVersion` plus the
  new key.
- **Caller.** `js/theme-editor.js` sets
  `remap['border-accent-muted'] = computeAccentBorderMutedStep(remap['border-accent'], remap['bg-accent-subtle'])`
  right after the `border-accent` line, for slot 1 and for filled slots
  2 and 3. Mirror that in the plugin's slot fill. Dormant slots copy
  accent as before (the `accent(-[a-z]+)*` family copy already picks up
  `accent-muted`).
- **Export.** The plugin's JSON export carries all 3 tokens in light
  and dark, so a plugin export and a theme editor export of the same
  theme match key for key.
- **Older JSON on import.** A JSON made before these tokens existed
  (plugin v1.0.5 and earlier exports, older theme links) has no
  `border.accent(-2|-3)-muted`. Do not leave the factory violet there
  under a custom brand. Derive it: for each mode, if
  `border.accent-muted` is missing and `border.accent` and
  `bg.accent-subtle` point at steps of the same ramp, set it to
  `computeAccentBorderMutedStep(lineStep, washStep)` on that ramp. Same
  for a filled slot 2 or 3 with its own line and wash. A dormant slot
  mirrors accent. Anything else (raw hex, mixed ramps) keeps the
  canonical value. Check: a teal theme exported without the 3 keys
  imports as `{brand.400}` light and `{brand.600}` dark, not violet.
  The theme editor does this since v1.28.1: `_backfillAccentMuted()` in
  `js/theme-editor.js` is the reference.
- **Expected `border.accent-muted` steps (light / dark):** factory 300 /
  700, Mono 400/500, Neon 400/500, Candy 400/600, Terra 400/600, Ocean
  400/500, Editorial 400/500, Ink 500/500.
- Rebake presets (`npm run bake-presets`), run the tests, release. The
  owner publishes.

Library work (after the plugin release):

- **Variables:** `border/accent-muted`, `border/accent-2-muted` and
  `border/accent-3-muted` exist in Light and Dark, aliased to
  `violet/300` and `violet/700`. Re-import presets if the library
  carries them.
- **Badge:** the Accent variant that uses this border is item 56.
- Verify Light + Dark.

### 56. Block 3a additions (v1.28.0, tagged 2026-12-15) ✅ DONE in library 2026-12-15, published 2026-12-16 (library v1.28) — no plugin action

Small additions from the consumer findings,
built on existing tokens (the accent Badge uses item 55's new border).
One entry per slice, added as each slice lands. "Check" = confirm the
library already matches. "Change" = the library must be updated.

- **Badge accent and info tones.** Change: add 2 variants to the Badge
  component set, built exactly like Success, Warning and Danger (same
  padding, radius, 1px border, 22 high at medium, dot and icon slots,
  small size):
  - Accent: fill `bg/accent-subtle`, text and icon `fg/accent`, border
    `border/accent-muted` (item 55, needs the plugin release first).
  - Info: fill `bg/info-subtle`, text and icon `fg/info`, border
    `border/info-muted`.
  Verify Light + Dark. The order on the demo page is Default, Accent,
  Success, Warning, Danger, Info.
- **App Shell rail labels (slice 2).** Check: the collapsed icon rail
  frame. Change only if the library documents rail states: add a hover
  example where an item shows a Tooltip instance (right side, arrow
  left) whose arrow touches the rail's right edge (6 gap from the rail
  border to the bubble), vertically centred on the item, text = the
  item's label. Check the foot: plain text in the sidebar foot (for
  example a version line) is hidden on the rail and shown when expanded,
  so a rail frame shows only the user avatar in the foot.
- **Banner neutral and accent (slice 3).** Change: add 2 variants to
  the Banner component set, at every size (S, M, L), built exactly like
  Info, Success, Warning and Danger (same padding, radius, 1px border,
  icon slot, actions, close):
  - Neutral: fill `bg/strong`, border `border/default`, icon `fg/muted`,
    text `fg/default`. Demo icon `info`.
  - Accent: fill `bg/accent-subtle`, border `border/accent-muted` (item
    55, needs the plugin release first), icon `fg/accent`, text
    `fg/default`. Demo icon `lightbulb`: this pairing is the documented
    tip banner, so name the example "Tip" in the library.
  Verify Light + Dark.
- **Table sort first direction (slice 4).** Behaviour only: no new
  look, no new state. Nothing to change in the library. Check only that
  the Table header cell keeps its 3 sort indicator states (none
  `chevrons-up-down`, ascending `chevron-up`, descending
  `chevron-down`).
- **Board read-only (slice 5).** Check: the Board card component. A
  read-only board shows cards without the kebab, and the title row
  keeps the kebab's height (32). Change only if the card's kebab can't
  be hidden today: add a boolean property "Show menu" (default on) that
  hides the kebab but keeps the row 32 tall. No new colours, no new
  states.
- **Bar List fixed scale (slice 6).** Behaviour only. Nothing to change
  in the library: bar widths are set per instance there. If the library
  page shows a Bar List example with percentages, check that the bars
  match their values (92% = 92% of the track), not scaled so the
  largest fills the row.

### 57. v1.29.0 additions — library check list — no plugin action

Released 2026-12-31, built on existing tokens. One entry per change.
"Check" = confirm the library already matches. "Change" = the library
must be updated.

- **Chart axis `min`, `max`, `integer` (slice 1).** Behaviour only:
  nothing to change in the library. Axis numbers on the library
  `line-chart` and `bar-chart` are text layers per instance, so a frame
  that shows a rating from 1 to 10 types 1 to 10 on its axis, and a
  count axis types whole numbers.
- **Bar Chart value labels (slice 2).** Change: the library `bar-chart`
  (type single, grouped, stacked, horizontal) gets a boolean "Show
  values" (default off) that shows a text label at the end of each bar,
  4 from the bar end: centred above a vertical bar, left-aligned right
  of a horizontal one and vertically centred on it. Text style
  `body/xs`, colour `fg/default` (the axis labels stay `fg/muted`). The
  stacked type shows one label per stack with its total. With values
  on, the plot leaves room for the label above the tallest bar (or
  right of the longest). Reference: the "Value labels" demo on
  letbe.design/bar-chart/. Verify Light + Dark.
- **Line Chart label thinning.** Behaviour only: nothing to change in
  the library. A narrow `line-chart` frame shows fewer dates, so none
  touch.
- **Phone and touch fixes.** No new tokens. Check: a bottom bar item in
  the library app shell centres its label text, so a 2-line label sits
  under its icon. The rest is behaviour only (hover fills on touch
  screens, 16px text in small fields on phones, playlist handles and
  actions always visible on touch). Library small fields keep `body/s`.
- **Checkbox and media player cover in a Pill theme.** Code: the
  checkbox corner is `min(radius/interactive, radius/4)`, the cover
  corner `min(radius/interactive, radius/media)`. Default theme: 4 for
  both, nothing changes. Figma has no min(), so a layer bound to
  `radius/interactive` shows 9999 when a Pill theme is applied, while
  code shows 4 and 8. Decide in the library session, together with the
  multiline input (same case): keep the binding and note the cap on the
  component, or bind the cover to `radius/media` (right for Pill, but 8
  instead of 4 in the default theme). The checkbox has no semantic
  radius that fits every theme, so a note is the safer choice there. No
  plugin action, no new token.
- **5 tall parts in a Pill theme.** Same case, capped at `radius/surface`
  in code: the color picker area, the calendar week event and booking
  slot (`min(radius/field, radius/surface)`), the tool call code block and
  the open playlist row with its menu list
  (`min(radius/interactive, radius/surface)`). Default theme: 4, nothing
  changes. Decide them together with the cover above.

### 58. v1.30.0 additions — library check list — no plugin action

Released 2027-01-01, built on existing tokens. Same format as item 57.

- **Overlays (slice 4).** Behaviour and placement only: nothing to change
  in the library. Toasts can sit in 6 places (top or bottom, each left,
  center or right), 16 from the edges, 8 between stacked toasts, and the
  toast component itself looks the same. In a frame, place the toast
  instances there by hand. Tooltips, popovers and chart tooltips look the same and
  only stop being cut off (Pill themes: next entry). `--lb-toast-offset` is a setting on the toast,
  not a design token: do not register it.
- **Tooltip corner in a Pill theme.** Same case as the 5 tall parts in
  item 57: code caps the corner at `min(radius/interactive,
  radius/surface)`, so a Pill theme shows 8 instead of a half circle.
  Default theme: 4, nothing changes. Decide it together with those parts.
  The left and right arrows start 1 under the bubble (7 wide, tip in the
  same place): optional in the library, it only shows on round corners.
- **Checkbox and radio spacing.** Code now has no space left of the box
  and 8 (`size/2x`) between box and label. Check that the library has the
  same. Most likely nothing to change.
- **Ghost icon button, On state.** It now has a border, bound to
  `action/border-selected` with the same width as the outlined variants,
  and its icon uses `fg/accent` instead of `action/fg-selected` (same
  colour in the default theme, but themes that set `action/fg-selected` to
  the plain ink need it). In the library: bind the border and the icon of
  the ghost On variant. Both variables exist, the size stays the same.
- **Full-screen phone menu.** The space between the buttons and the icon row
  under them is 40 (`size/10x`), was 16. Update it if the library has this
  menu.
- **Small banner with actions.** When text and buttons don't fit on one line,
  the buttons sit under the text, right aligned. Wide enough: no change. In
  the library: wrap on the small banner with actions, if it is easy to add.
- **New: selected button (`lb-btn--selected`).** Text buttons can now show
  "this one is on", in every variant and size: fill `action/bg-selected`,
  border `action/border-selected`, label and icon `action/fg-selected`,
  the same three variables as the selected chip. In the library: add it as
  one more State on Button. Hover and pressed look the same as selected.
- **New: wrapping button (`lb-btn--wrap`).** The label takes more lines and
  the height hugs it, with the normal height as the minimum (48, 40, 32),
  padding 6 (small: 4) above and below and a corner of half the minimum
  height (24, 20, 16). Optional in the library: a note on Button is enough.
- **New: code block with wrapped lines (`data-lb-wrap`).** Long lines break.
  Nothing to change in the library.
- **New: full-width multiline input (`lb-input--fill`).** Width only.
  Nothing to change in the library.
- **New: other languages (`LB.labels`).** Words set from code. Nothing to
  change in the library.

### 59. v1.31.0 additions — library check list — no plugin action

Not released yet, built on existing tokens. Same format as item 57.

- **Sheet above a sticky header.** Order on the page only: nothing to
  change in the library.
- **Calendar, events that are over or outside the month.** Change, in the
  month, week and list frames: no layer opacity any more. Event text
  `fg/muted`. Event fill = the event's data colour at 8%, border at 20%
  (week view: 30%, with the left edge at 100%). The dot stays at 50%.
  In the week header the past date number is `fg/muted`, like the day name.
  In the list view the past day name and date are `fg/muted` at full
  opacity, and so are the time, title and place of past events.
- **Calendar, time on a coloured block.** Change: the time on week events
  and on free booking slots uses the block's own text colour
  (`fg/default`), was `fg/muted`.
- **Calendar, list view, today.** Change: the date on today's row uses
  `fg/subtle`, was `fg/muted`.
- **Calendar, month event height.** Change: 22, was 21, with the same gap
  of 2. "+N more" sits 6 under the last event, was 4.
