# Button reuse audit

letbe-ds v1.25.3, 2026-12-01. Report only: nothing in the components was
changed. Every swap below waits for the owner's go-ahead.

## Summary

- **23 component parts draw their own button** instead of using
  `.lb-btn` or `.lb-icon-btn`: 17 icon-only parts and 6 text buttons.
  9 of them are built by JavaScript, the rest are documented markup
  that consumers copy.
- **3 more are forks of other components**, not buttons: the colour
  picker's format switch (a copy of `.lb-segmented`), the composer tool
  toggles (a copy of `.lb-chip`) and the composer model menu (a copy of
  `.lb-menu`).
- **A straight swap keeps contrast on every toast and banner tint**, in
  light and dark. No on-tint variant and **no new token is needed**.
  The closest call is the secondary button's 1px border, 3.09 to 3.42
  against a 3:1 minimum (measured, section 4).
- **2 live bugs were found and confirmed in a browser** (section 2).
  4 more are likely but were not rendered.
- **4 tiny parts (14 to 24px) have no button size to swap to.** The
  smallest `.lb-icon-btn` is 32px. They either stay as parts or the DS
  gets an extra-small icon-button size first.
- **The base buttons have gaps** that every swap inherits: no pressed
  colours and no toggle state on `.lb-icon-btn` (section 3).

## 1. Method

3 sweeps, cross-checked:

1. Every button that `js/lb.js` and `js/components/*.js` build (66
   sites read). The candidates at lb.js ~6510, ~6869, ~7319, ~8291 and
   lb-media.js ~1060 are comment lines, not buttons.
2. Every rule in `components/components.css` that gives a part its own
   fill, border, radius, size, hover, pressed, focus or disabled style.
3. The documented markup in the demo pages and `components/meta.json`,
   plus contrast measured in headless Chrome: real buttons inserted
   into each toast and banner variant, light and dark, transparent
   colours composited onto the surface.

Not audited: `js/theme-editor.js` and `js/gallery-layout.js` (docs-site
tooling, not components). Hover, pressed and focus contrast were not
measured, only rest.

## 2. Bugs found on the way

Confirmed in a browser:

| Bug | Where | What happens |
|---|---|---|
| Composer stop button never hides | `[data-lb-composer-stop]` markup on dock, chat and ai-chat pages; CSS 7719-7752 | The button carries `hidden` but no `lb-` class, so the global `[class*="lb-"][hidden] { display: none }` rule misses it and its own `display: inline-flex` wins. Send and Stop both show at rest (measured: stop 32px wide, visible, next to send). Swapping to `lb-icon-btn` classes fixes it |
| Video buttons go dark on hover in the light theme | `.lb-media--video .lb-icon-btn:hover` (0,3,0) loses to `.lb-icon-btn--ghost:hover:not():not()` (0,4,0) | Hovering the video's mute button in the light theme turns its icon `#13110e` on a scrim that is at least 70% `#13110e`, so it nearly disappears (measured). The video's own 20% light hover chip is replaced by a 4% dark one |

Likely, from the cascade, not rendered:

- Video card now-actions and the phone play disc: on hover the icon
  colour falls to `fg-default` the same way.
- `.lb-media-card__actions .lb-icon-btn`: the opaque fill over the image
  turns see-through on hover.
- Composer popover Send and Stop (lb-chat-composer-popover.js 101-102)
  carry `lb-btn--ghost`, so they rest as primary / secondary and flip to
  ghost on hover.
- `lb-chat-artifact.js` 150, 168-170 and the popover write
  `lb-icon-btn lb-icon-btn--small lb-btn--ghost`, mixing the 2 button
  families. The canonical class is `lb-icon-btn--ghost`.

Other notes:

- `.lb-toast__action`: `action.label` goes into `innerHTML` unescaped
  (lb.js 7030). A consumer passing user text could inject markup.
- `.lb-toast__close` has no `type="button"`.
- Code block Save: aria-label "Download as file" does not contain the
  visible "Save" (WCAG 2.5.3, label in name).
- `.lb-thread__jump-pill` can still be reached with Tab while hidden.
- `.lb-conv__kebab` focus ring uses `border-default`, not `border-focus`.
- Composer model picker adds a new document click listener on every
  render, so they pile up.
- `meta.json` chat usage tells people to load
  `js/components/lb-chat-workspace.js`, which is not in the repo.

## 3. What the base buttons give, and their gaps

`.lb-btn` (453-541) and `.lb-icon-btn` (552-611) share: `radius-full`,
a transparent `border-width-action` border, colour transitions on
`animation-dur-fast`, the `border-focus` ring, a generic disabled style
and `scale: 0.97` on press (476-479, reduced motion off). Icon sizes:
`.lb-icon-btn` small 32px box with a 16px icon, medium 40/24, large
48/32.

Gaps that shape every swap:

- `.lb-icon-btn` has no pressed colours for any variant, only the scale.
- `.lb-icon-btn` has no toggle (`aria-pressed`) state. The player and
  playbar add one locally (10698-10702).
- No size below 32px.
- Non-ghost disabled uses generic L2 tokens, not the L3
  `action-*-disabled` tokens that exist.
- Secondary hover never applies `action-border-secondary-hover`.
- Every variant hover is (0,4,0), so a scoped override with fewer parts
  loses on hover (the video bug above).

## 4. Contrast on tinted surfaces

Measured at rest, default theme. Text needs 4.5:1, a button's boundary
3:1 (WCAG 1.4.11). A ghost button has no boundary, which is allowed when
its label passes.

| Surface (light / dark) | secondary small: text · border | ghost small: text | primary small: text · fill | icon-btn ghost small: glyph |
|---|---|---|---|---|
| toast info | 17.31 · 3.35 / 17.09 · 3.41 | 17.24 / 17.11 | 7.06 · 7.03 / 7.06 · 2.65 | 17.24 / 17.11 |
| toast success | 17.31 · 3.38 / 17.09 · 3.40 | 17.40 / 17.09 | 7.06 · 7.10 / 7.06 · 2.65 | 17.40 / 17.09 |
| toast warning | 17.31 · 3.32 / 17.09 · 3.36 | 17.06 / 16.85 | 7.06 · 6.96 / 7.06 · 2.61 | 17.06 / 16.85 |
| toast danger | 17.31 · 3.34 / 17.09 · 3.42 | 17.20 / 17.16 | 7.06 · 7.02 / 7.06 · 2.66 | 17.20 / 17.16 |
| toast neutral | 17.31 · 3.09 / 17.09 · 3.17 | 15.91 / 15.91 | 7.06 · 6.49 / 7.06 · 2.47 | 15.91 / 15.91 |
| banner info, success, warning, danger | same as the matching toast | | | |

- **Every label passes everywhere.** Secondary borders pass, closest on
  the neutral toast (3.09 light).
- **Primary fill in dark is 2.47 to 2.66.** That is not caused by the
  tints: the same violet measures 2.65 on the plain dark page. The
  label carries the meaning at 7.06, so it is a system-wide note, not a
  reason to block these swaps.
- Today's controls pass too: toast action label 10.53 to 12.37, border
  3.54 to 4.84; toast close 5.05 to 8.84; banner close 6.74 to 8.38.
- Swap size changes: toast and banner close 24 to 32px (glyph 24 to
  16px), toast action 57 × 26 to 58 × 32.

## 5. Inventory

Lines are components.css unless a file is named. "Swap" says whether
the plain class swap works: **yes** (no visible change), **size**
(works, visibly bigger or smaller), **owner** (a recorded design
decision is reversed), **no fit** (no size exists).

### Icon-only parts

| ID | Part | Code | Should be | How it differs | Swap |
|---|---|---|---|---|---|
| A1 | `.lb-modal__close:not(.lb-icon-btn)` | 2926-2930 | ghost medium | Legacy fallback for bare markup. Docs and lightbox already use `lb-icon-btn--ghost--medium`. Missing border, scale, disabled | keep as fallback (removing it breaks bare markup) |
| A2 | `.lb-sheet__close` | 3047-3049; sheet/index.html 38, table/index.html 650 | ghost medium (parity with modal close) | 32px box, 4px radius, `fg-muted` rest, icon set inline | size (+8px) |
| A3 | `.lb-toast__close` | 4625-4627; lb.js 7031 (inline SVG, no `type`) | ghost small | 24px, no box, colour-only hover, ring `radius-2` | size (24 to 32px, glyph 24 to 16px) |
| A4 | `.lb-banner__close` | 1527-1531; banner/index.html 33, 52, 76; ai-chat 93 | ghost small | opacity 0.7 dimming, `currentColor` ring, content-sized | size |
| A5 | `.lb-chip__remove` | 938-941; lb.js 8302 | none fits | 16px inside a 26px chip, hover does nothing | no fit |
| A6 | `.lb-composer-chip__remove` | 7868-7888 | none fits | 14px, no focus ring, `bg-bolder` hover | no fit |
| A7 | `.lb-uploader__remove` | 2180-2196; lb.js 8553 | ghost small | 28px, `fg-muted` rest | size (28 to 32px) |
| A8 | `.lb-input-wrap__action` (clear, password eye) | 1786-1790 | none fits | 24px inside the field, glyph 24px, tabindex -1 | no fit |
| A9 | `.lb-dropdown-wrap__clear` | 3108-3110; lb.js 951 | none fits | 20px, raw `999px` radius, a text "×" not the `x` icon | no fit |
| A10 | `.lb-datepicker__nav-btn` | 4441-4443; lb.js 5656, 5695, 5821, 5842 | ghost small | Same 32px geometry, raw `50%` radius. Calendar already uses `lb-icon-btn--ghost--small` for the same job. Wrap the bare SVG in `.lb-icon-btn__icon` | yes |
| A11 | `[data-lb-composer-attach]` | 7891-7912 | ghost small | icon 20 to 16px, `fg-muted` rest, no focus ring | size (icon) |
| A12 | `[data-lb-composer-mic]` | 7915-7936 | ghost small | copy of A11 | size (icon) |
| A13 | `[data-lb-composer-send]` | 7719-7744 | primary small | size and icon match. No border token, pressed, scale or focus ring | yes |
| A14 | `[data-lb-composer-stop]` | 7719-7752 | secondary small | near exact. Fixes the hidden bug | yes |
| A15 | `.lb-thread__jump-pill` | 7612-7648; lb-chat.js 385 | secondary small, keep shadow and show/hide motion | thin border, ghost hover turns the opaque pill see-through over messages | size (none visible), merge transitions |
| A16 | `.lb-conv__kebab` | 8396-8422; lb-chat.js 1872 | ghost small (as the board card kebab) | 20px, off-system focus ring, raw px icon | size (20 to 32px, row grows) |
| A17 | `.lb-color-picker__eyedropper` | 6285-6302; lb.js 4484 | secondary small | field radius and field border so it sits flush with the hex input | owner (radius may be on purpose) |

### Text buttons

| ID | Part | Code | Should be | How it differs | Swap |
|---|---|---|---|---|---|
| B1 | `.lb-toast__action` | 4654-4674; lb.js 7030 | secondary small (as banner actions on the same tints) | `currentColor` 16% fill and 42% border, `currentColor` ring. Reads as a grey chip next to sites' outlined secondary buttons (Heartshuffle finding toast-action-filled) and cannot follow the button tokens or a theme | owner: the comment at 4649-4653 says "deliberately not .lb-btn" |
| B2 | `.lb-media__speed` | 3475-3477, video 3698-3699 | ghost small, with a scoped inverse colour on video | 4px radius, body-s type, `size-2x` padding. Keep min-width and tabular numbers | size |
| B3 | `.lb-code-block__action` (+ `--primary`) | 6486-6528; lb.js 5018-5029 | ghost small, Apply primary small, icon in `.lb-btn__icon` | about 22px high in a compact header and a floating toolbar, 14px icon | owner (22 to 32px, the biggest visual change) |
| B4 | `.lb-code-block__copy` (legacy) | 6534-6557 | as B3 | duplicate of B3 for old markup | with B3 |
| B5 | `.lb-composer-model` | 7996-8014 | `.lb-menu__trigger` + `lb-btn--ghost--small` and a real `.lb-menu` | own trigger and own menu, no focus ring | size |
| B6 | `.lb-calendar__more` "+N more" | 6908-6920; lb.js 3673 | `.lb-link--subtle` on a button, not `lb-btn` | link-like text in a month cell, no focus ring | owner (a button is too tall for the cell) |

### Forks of other components

| Part | Code | Copies | Target |
|---|---|---|---|
| Colour picker format HEX / RGB / HSL | 6311-6342; lb.js 4508-4510 | `.lb-segmented` (and a `radiogroup` with `aria-pressed` buttons, which don't match) | `.lb-segmented--sm` |
| `.lb-composer-tool` | 7964-7993 | `.lb-chip` toggle | `.lb-chip` + `--selected` |
| Composer model and slash menus | 8015-8080 | `.lb-menu` / `.lb-list__item` | `.lb-menu` |

### Already right

Modal close and footer, `LB.alert`, banner actions, popover triggers,
header toggle, drawer close and actions, lightbox close and arrows,
carousel arrows, calendar prev / Today / next, table row expand, board
card kebab, playlist toggle, media player transport, chat bubble and
tool-call actions, empty state, card kebab and footer, playbar,
app-shell, auth, dock, show-more.

## 6. Excluded, their own components by design

- Segmented items: a joined control with a shared track, not separate buttons.
- Tabs: selection state and an underline, part of the tab list.
- List rows and menu items: full-width rows with list states.
- Accordion triggers: full-width disclosure headers.
- Select, dropdown, phone and date field triggers: they are the field.
- Pagination items: a numbered set with an active page.
- Calendar and date-picker day and month cells, events and rows: grid cells.
- Number field steps: joined segments of the field frame, already on ghost tokens.
- Chip body: the chip is the button pattern itself.
- Stepper steps, tree rows, playlist rows, conversation rows, nav and shell items, header and footer links: rows and navigation.
- Slider thumbs, timeline handles, resize handles, drag grips: drag targets.
- Rating stars, swatches, media-card check, choice rows: their own controls.
- Peek-sheet bar, tool-call head and tabs, table sort: row-wide headers or tabs.

## 7. Plan

Each step is its own slice: commit, push, sweep, demo check in light and
dark at desktop and phone.

### Patch (bug fixes, no intentional visual change)

1. Composer send and stop to `lb-icon-btn--primary--small` and
   `--secondary--small` in markup and docs (A13, A14). Stop hides again.
2. Video scrim hover: raise the scoped hover rules to beat the ghost
   hover (video, card now-actions, play disc, media-card actions).
3. Chat artifact and composer popover: `lb-btn--ghost` to
   `lb-icon-btn--ghost`.
4. Date picker nav to `lb-icon-btn--ghost--small` (A10), same geometry.
5. Toast: escape the action label, add `type="button"` to the close.
6. Code block Save: aria-label that contains "Save".

### Minor (visible swaps and base additions, no new tokens)

7. `.lb-icon-btn` gains pressed colours (the `action-*-pressed` tokens
   `.lb-btn` already uses) and an `aria-pressed` toggle state (the
   `action-*-selected` tokens the player already uses).
8. Toast close, banner close, sheet close, uploader remove to
   `lb-icon-btn--ghost` (A2 to A4, A7). The old hook classes stay as
   legacy fallbacks, as the modal close does, so bare markup keeps
   working.
9. Composer attach and mic, jump pill, conversation kebab, media speed
   (A11, A12, A15, A16, B2).
10. Toast action to `lb-btn--secondary--small` (B1), if the owner agrees
    to reverse the "never a filled button" rule. Contrast passes on all
    5 toasts in both themes.
11. Composer model picker onto `.lb-menu__trigger` + `.lb-menu` (B5), and
    the colour picker format switch onto `.lb-segmented--sm`.
12. Owner calls: code block actions (B3, B4), eyedropper (A17),
    calendar "+N more" as `.lb-link--subtle` (B6).

### Needs a decision first

13. Extra-small icon button: for the 4 parts with no fit (A5, A6, A8,
    A9) the DS could add `.lb-icon-btn--xs` (24px box, 16px icon) built
    from existing size tokens. That is a new variant, not a new token.
    Or keep them as parts and only fix their focus rings and hover.

### Keep as deliberate exceptions

- The modal close fallback (A1), for bare markup.
- The video player's scoped inverse overrides: they are needed on the
  scrim, they only need the hover fix in step 2.
- The play disc and art-play disc: a dark disc over pictures, not a
  plain ghost button.
- All excluded parts in section 6.

### Tokens

None needed. The tint contrast passes with today's tokens. The dark
primary fill (2.47 to 2.66 against the page) is a system-wide note for
a separate token review, not part of this work.

## 8. Figma library parts that need the same change

From the library knowledge base (`letbe/figma-library-knowledge`,
component registry):

- Toast: the action is a custom chip (node-opacity fill and border
  layers). It becomes a secondary S button instance if step 10 goes
  ahead. Check the toast close too.
- Banner close and sheet close, to ghost icon-button instances.
- File uploader: remove is a custom 28px frame ("not icon-btn"), to a
  ghost S icon-button.
- Composer: attach and mic circles, send and stop circles, to icon-button
  instances (ghost, primary, secondary S). The model picker, if step 11
  goes ahead.
- Colour picker: the 32px eyedropper box and the baked format toggle
  (to segmented S).
- Code block actions, conversation kebab, jump pill, media speed pill,
  date picker arrows, if their steps go ahead.
- Icon button: pressed and toggle states (step 7), and an xs size if
  step 13 goes ahead.

The library's carousel arrows and modal close already use icon-button
instances. Each step that ships gets a PLUGIN-HANDOFF item for the
library.
