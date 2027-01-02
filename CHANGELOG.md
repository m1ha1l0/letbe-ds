# Changelog

All notable changes to letbe-ds. Follows [Semantic Versioning](https://semver.org/)
— see "What counts as breaking" in the README before relying on an update.

## [Unreleased]

- **Side panels open above a sticky header.** A sticky or floating header
  covered the title and the close button of an open sheet, from the
  right, the left or the top, and stayed bright while the page was
  dimmed. The sheet now covers the header. It still sits under the
  header's phone menu, menus, dialogs and toasts. A docked sheet
  (`.lb-sheet--peek`) covers the header only while it is open. If you
  gave your sheet its own `z-index` for this, you can remove it.
- **Docs:** the sheet page said that Tab can leave an open sheet. It
  stays inside, as in a dialog.
- **Calendar: past days can be read.** Events and day names on past days
  and events outside the month were faded to half, down to a contrast of
  1.6. They now use muted text on a paler version of the event's colour,
  at 4.5 or more in both themes, and take their full colour back on
  hover. Also darker: the time on week events and booking slots, and the
  date on today's row in the list view.
- **Calendar: more room for a finger.** Events in the month view, and the
  "+N more" under them, are 24px apart (were 22 to 23). A week row with
  two events is 2px taller.
- **Calendar: the "+N more" list stays at its button.** In a page with its
  own scroll area it hung on the screen while the calendar scrolled away.
  It now moves with its button and closes when the button is out of
  sight. It also closes on Esc (a side panel or dialog around the
  calendar stays open), and when the calendar shows another view or new
  events. It no longer runs off the window: it opens above the button or
  moves sideways when needed, and a long day scrolls inside it. From the
  keyboard, focus goes into the list and back to the button. Clicking an
  event now closes the list before `lb-calendar-event-click` fires.
- **High contrast mode works on every component.** With a Windows contrast
  theme on, the browser replaces all colours and drops backgrounds, so
  the slider, the progress bar, the switch knob, dividers, badge dots and
  the trim handles of the timeline were invisible, and a selected button,
  segment, chip, tab, row, card, day or page looked like its neighbours.
  They now use the colours the person picked. Chart legends, event dots
  and colour swatches keep their real colours. Also in this mode: a
  spinner shows that it turns, a tooltip has an edge, disabled items are
  greyed, and the slider and the message field show keyboard focus. Only
  the media player had this before. Nothing changes when the setting is
  off, and there is nothing to switch on. It was tested with the
  browsers' own simulation of the mode, not on a Windows computer.
- **Tooltips open where there is room.** A tooltip with no room on its
  side ran off the window. It now opens on the opposite side, and a left
  or right one goes below or above when neither side fits, as on a phone.
  The arrow turns with it, and the class in your markup stays as you
  wrote it. In a browser without the Popover API, a tooltip inside a
  scroll area also looks at the edges of that area.
- **Conversation list: the row menu stays at its button.** It hung on the
  screen while the list scrolled. It now moves with its button and closes
  when the button is out of sight, or on a second click. It shows above a
  side panel or dialog around the list, Esc closes only the menu, Tab
  goes on from the button, and when the list gets new data the menu stays
  at its row.
- **Composer popover: stays at its button or selection and inside the
  window.** It follows its `anchor` as the page or an area scrolls: an
  element, or a rect, which moves with the element it lies on. It opens
  on the side with room and grows away from the button as lines are
  typed. It used to hang on the screen, cover the button, or run off the
  bottom of the window. When the anchor scrolls out of sight an empty
  popover closes, and one with text waits at the edge. `reposition()` is
  only needed when a canvas or an editor pans by itself. Also: quotes in
  `placeholder` showed as `&quot;`, Esc in the command list closed the
  whole popover, and it was wider than a 320px phone.
- **New: `LB.floating`.** The three helpers behind these fixes, for a
  panel of your own: `place`, `follow` and `clipRect`. See
  `js/components/README.md`.
- **App pages print in full.** An app shell is as tall as the window and
  scrolls inside, so the printer got one sheet with the visible part. The
  page now flows over as many sheets as it needs, without the sidebar,
  the top bar, the panel and open popups. It prints in the light theme
  even when the app is dark, and switches back afterwards. Areas that
  scroll on screen print in full. Cards, board lanes, calendars and table
  rows stay on one sheet when they fit, and a week calendar shrinks to
  one sheet. Nothing changes on screen.
- **New: `data-lb-print`** on a button opens the print window.
  **`data-lb-print-all`** on a tab set prints every tab under its own
  name. **`data-lb-print-hide`** keeps an element off the paper. If you
  have your own print styles for the shell, check if you still need them.
- **Docs:** every page prints in full, and the app shell page has an
  example app page to print.
- **Suggestion chips are plain buttons.** A chip in
  `.lb-dock__suggestions` turned into a switch: a click gave it a check
  and a selected look, and screen readers announced it as on or off. It
  now only fires `click`, so your app can put its text in the message
  box. All other chips work as before. If you cloned the chips or set
  `_lbChipInit` to avoid this, you can remove that.
- **Calendar: an event can end at midnight.** An event from 23:00 to
  00:00 moved to the all-day row in the week view and showed on both days
  in the month and list views. It now sits at its hour, on its own day.
  Events marked `allDay`, and events that also start at 00:00, are whole
  days and keep their last day as before.

## [1.30.0] — 2027-01-01

Every word the scripts put on a page can now be in your language, buttons
and code blocks can wrap long text, and toasts have six positions.
Tooltips and popovers are never cut off by a card or a scroll area. Plus
21 smaller fixes, and a check of every page in Firefox. No new tokens, and
nothing to change in your markup.

- **New: toast positions.** `new LB.ToastManager({ position })` takes
  `top-left`, `top-center`, `top-right`, `bottom-left`, `bottom-center`
  or `bottom-right` (the default, as before). The option existed but did
  nothing, so a page that already passes it sees its toasts move there.
  The newest toast sits next to the screen edge and slides in from it,
  and each position has its own stack.
- **New: `--lb-toast-offset`.** The distance of the toasts from the top
  or bottom edge (16px without it). A page with its own bottom bar sets
  it on `:root` to lift its toasts above the bar.
- **Toasts on small phones** were cut off on the left: by 8px on a 360px
  screen and by 16px on 320px. They now keep 16px on both sides.
- **Tooltips are no longer cut off** by a card, a side panel or a scroll
  area. The open bubble is drawn above everything on the page, at the
  same place as before, and follows its trigger when that moves. It
  closes when the trigger is hidden or scrolls out of sight. In a card or
  another column it now points at the button, not at the middle of the
  column. Browsers without the Popover API keep the old behaviour.
- **Popovers are no longer cut off** by a card or a scroll area either.
  The open panel goes where your CSS puts it, as before, and is drawn
  above everything. With no room on its side it opens on the other one
  (below or above), a panel taller than the room scrolls inside, and it
  closes when its trigger scrolls out of sight. In a card it now centres
  on the button, not on the card. Esc gives focus back to the trigger
  when it was inside the panel.
- **Tooltip around a hidden button:** the wrap of a `hidden` trigger no
  longer leaves an empty gap in a row.
- **Tooltips in a Pill theme** stop at the surface radius (8px) instead of
  becoming half circles, and so do the labels of a collapsed sidebar. The
  side arrows join the bubble without a notch. Other themes keep their
  corners.
- **Chart tooltips stay inside the plot** (Bar Chart and Line Chart): a
  card no longer cuts off the first and last values, and the box no longer
  covers the axis labels or the legend. With no room above the pointer it
  goes under it, or beside it when there is no room there either. Your own
  element with the `.lb-chart-tooltip` class is placed as before.
- **No page jump when an overlay closes.** Modal, Sheet, the command
  palette, the header's phone menu and the shell's sidebar and panel give
  focus back without scrolling the page to that element.
- **No sideways shift with `scrollbar-gutter: stable`.** A page that
  keeps the scrollbar's room itself no longer gets 10px of padding on top
  while a modal, sheet or menu is open.
- **No slit under an auto-hiding header** on screens scaled to 125% or
  150%. `--lb-header-visible` and the `height` in `lb-header-autohide`
  now carry the exact height, so they can hold a fraction (56.667px).
- **Checkbox and radio line up with the edge.** The browser's own margin
  stayed on the input, so the box sat 4px (radio: 5px) to the right of
  the text above it, and its label 11px away instead of 8px. Both are
  gone: the box moves 4 or 5px to the left and its label 7 or 8px.
- **The active menu item keeps its accent background** while the mouse is
  over it, in Navigation and in the app shell's sidebar. It turned to the
  plain hover grey.
- **A ghost icon button that is on** (`aria-pressed="true"`, such as
  shuffle or repeat) has a thin accent border and always shows its icon
  in the accent colour. Before, in a theme that sets the selected text to
  the plain text colour, only a very faint fill told on from off. The
  button keeps its size. The border is `--lb-action-border-selected`, as
  on selected chips and outlined icon buttons.
- **List starts at the selected row.** The first row was highlighted too
  when a later one was selected, and the arrow keys started from the top.
- **Full-screen phone menu:** 40px instead of 16px between the buttons and
  the row of icons under them.
- **Bar Chart labels no longer touch or overlap.** When the category
  labels under the bars don't fit, every second one is drawn, or fewer.
  The tooltip still names every bar.
- **Icons in long lists:** an icon used by many rows is requested once
  instead of once per row. With hundreds of rows the browser refused most
  of the requests and those rows stayed without an icon. An icon that
  failed for lack of a network is tried again on the next `LB.init()`.
- **Media Player playlist:** the ⋮ button of the inline row menu could stay
  empty. It now always gets its icon.
- **Date field in a narrow place:** a long date range stays on one line and
  ends with "…", as in Select. It broke onto a second line and ran out of
  the field.
- **Select without `.lb-select-wrap` in its markup** gets the wrap from the
  script, so its arrow sits in the field and not somewhere else on the
  page.
- **Description List:** a row with the `hidden` attribute is hidden.
- **`LB.init(element)` also starts the element itself,** not only what is
  inside it. A page that redraws one component, such as the header, no
  longer has to create it by hand.
- **Small banner with actions:** when text and buttons don't fit on one
  line, the buttons go under the text. The text used to shrink instead,
  down to a few letters per line in a narrow panel.
- **New: `lb-btn--selected`.** Marks the button that is open or switched
  on, on every variant, with the colours of a selected chip. It is a class
  on purpose: `aria-current` or `aria-pressed` alone changes nothing.
- **New: `lb-btn--wrap`.** A long label breaks onto more lines and the
  button is never wider than its container. Short labels look the same.
- **New: `data-lb-wrap` on a code block.** Long lines break instead of
  scrolling sideways, for prompts and long commands that people read. The
  first lines keep clear of the floating Copy and Save bar.
- **New: `lb-input--fill`.** A multiline field stops at 45rem so lines stay
  readable. With `--fill` it is as wide as its panel, for editors.
- **New: `setValue(value, { silent: true })` on Segmented.** Shows a value
  that changed somewhere else without moving the focus or firing
  `lb-segmented-change`. In toggle mode it takes an array with the whole
  set. Without `silent` it acts like a click, as before. Items without
  `data-lb-value` can now be set by their text.
- **New: other languages (`LB.labels`).** Every word the scripts put on a
  page (button names, placeholders, messages, month names, what a screen
  reader says) can now be set in one place: `LB.labels({ cancel: 'Annulla',
  remove: 'Rimuovi {name}' })`, right after `lb.js` and before the
  components start. A value can be a function for plurals, and the country
  list of the phone field is sorted in the page's language. Words left out
  stay English, and attributes or options on a component still come first.
  Without the call nothing changes. The new Languages page has all 228
  words to copy.
- **Small fixes found on the way.** The hidden label of the Calendar's month
  view follows `data-lb-locale` (it was always English). The resize handle
  of a table column without a name says "Resize column 2", not "Resize
  column 2 column". A board card without a title is read as "Card", not
  "undefined". A quote in a Donut label no longer breaks its markup.

## [1.29.0] — 2026-12-31

Charts get axis limits and value labels. Phones and touch screens get 5
fixes, and themes with pill buttons keep the right shape in 7 parts. The
fonts and icons now ship their license files. No new tokens, and nothing
to change in your markup.

- **New: chart axis options `min`, `max` and `integer`.** Line Chart:
  `"min"` and `"max"` set the y range, so a rating from 1 to 10 no
  longer starts at 0. Ticks land on both ends when a round step allows
  (1 to 10 shows every whole number, 0 to 100 steps by 20). Bar Chart:
  `"max"` fixes the top of the value axis (`"max": 100` for
  percentages). Bars always start at 0, so there is no `min` on bars.
  Both charts: `"integer": true` keeps ticks on whole numbers, so counts
  from 0 to 3 show 0, 1, 2, 3 instead of 0.5 steps. A value past either
  end widens the axis, so no mark is cut off, and on a short chart every
  other label (or fewer) is dropped so they never crowd. `setData()`
  takes the same keys. Charts without them render exactly as before.
  New demos on the Line Chart and Bar Chart pages.
  (finding 5, a consumer chart)
- **New: value labels on Bar Chart, `"labels": true`.** Each value
  prints at the end of its bar (above a vertical bar, right of a
  horizontal one), so the chart reads without hovering. Grouped bars get
  one label per bar, a stacked bar one label with its total. The value
  prints as given in the data, like the tooltip; an empty value gets no
  label and 0 prints "0". Labels use the axis label type in `fg/default`
  so values stand out from the muted axis, and the chart makes room for
  the longest one so a label is never clipped. New class
  `.lb-bar-chart__value-label`, no new tokens. `setData()` takes
  `labels`. New demo on the Bar Chart page.
  (finding 6)

- **Fixed: license files for the bundled fonts.** `assets/fonts/` now
  ships `OFL-Inter.txt` and `OFL-RobotoMono.txt`, the SIL Open Font
  License 1.1 with each font's copyright line, as the license asks for
  every copy. THIRD-PARTY-LICENSES.md lists both fonts, and NOTICE and
  the README no longer count them under MIT. If you vendor
  `assets/fonts/`, copy the two new files with it.
- **Fixed: license notices for the bundled icons.**
  `assets/icons/LICENSE.txt` now has the MIT notice for the icons Lucide
  derived from Feather (`chevron-down`, `plus`, `trash-2` and others) and
  the full MIT text for the three Bootstrap Icons logos (`slack`,
  `linkedin`, `twitter`). It is complete on its own, so a project that
  copies only `assets/icons/` ships every notice. THIRD-PARTY-LICENSES.md
  lists Feather, and Lucide's copyright line matches its 1.72.0 release.
  The README packing list and NOTICE now name the license files to copy:
  LICENSE, NOTICE and THIRD-PARTY-LICENSES.md, plus the LICENSE.txt or
  OFL file in each asset folder. No icon changed.
- **Fixed: the letbe logo icon is named as brand.** NOTICE and
  `assets/icons/LICENSE.txt` now say that `assets/icons/letbe.svg` is the
  letbe.design logo and not under MIT or the icon licenses, like the files
  in `assets/brand/`.

- **Fixed: Line Chart labels no longer run into each other on a narrow
  chart.** The labels under the chart were thinned by the number of
  points only, so 30 days on a phone drew 11 dates on top of each other.
  The chart now also measures them and keeps 8px between neighbours. The
  first and last labels stay, and the one before the last goes when the
  2 would touch. Charts with room keep the same labels as before.

- **Fixed: 5 phone and touch bugs.** Nothing changes with a mouse.
  - App Shell with `--mobile-bar`: long content now scrolls. It used to
    push the bottom bar off the screen and could not be scrolled.
  - App Shell bottom bar: a label that wraps to 2 lines is centred under
    its icon.
  - Hover fills on the bottom bar, sidebar items, Navigation, header
    links, List, Menu and playlist rows apply only where a mouse can
    hover. On a touch screen the last tapped row stayed lit and looked
    like a second selected one.
  - Small fields (Input, Number Input, Select, Dropdown, Multi-Select and
    Date Picker) show 16px text on phones, either way up, so iPhone no
    longer zooms the page on focus. Their height stays 32px.
  - Media Player playlist: the drag handles and row actions always show
    on touch screens, where they were invisible and could not be used.
    The actions stand beside the title, and the duration stays while
    there is room (over 480px).

- **Fixed: Checkbox and Media Player cover in a theme with pill
  buttons.** Both took `--lb-radius-interactive`, which the Pill radius
  sets to 9999px, so a checkbox turned into a circle that looked like a
  radio button, and a cover turned into a disc. The checkbox corner now
  stops at `--lb-radius-4` and the cover corner at `--lb-radius-media`
  (8px). Square, Soft and Rounded themes look exactly as before. No new
  tokens.
- **Fixed: 5 tall parts in a theme with pill buttons.** The Color Picker
  area, the Calendar week event and booking slot, the code block in a
  chat tool call and the open Media Player playlist row (with the menu
  list in it) bent into an oval or an arch that cut into their content.
  Their corner now stops at `--lb-radius-surface` (8px). Other themes
  are unchanged.

## [1.28.1] — 2026-12-15

Patch: one theme editor fix. Themes saved before v1.28.0 now get the
soft accent border from their own brand instead of the factory violet.
No token, engine or component change.

- **Fixed: older themes get the soft accent border from their own
  brand.** A theme exported, shared or saved in the browser before
  v1.28.0 has no `border/accent-muted` (nor its accent-2 and accent-3
  twins). Merged over the factory tokens, a custom-brand theme kept the
  factory violet outline, so an accent badge or tip banner showed a
  violet border on, say, a teal theme. The theme editor now derives each
  missing outline on import, from a share link, and from a theme saved
  in the browser: halfway between the theme's own accent line and wash,
  the same rule as a live brand. A filled accent-2 or accent-3 slot uses
  its own colours, a dormant one follows accent. A theme that already
  has the tokens is left alone, and raw hex or mixed ramps keep the
  factory value. No token or engine change.

## [1.28.0] — 2026-12-15

Minor: block 3a of the consumer findings. 3 new tokens,
`--lb-border-accent-muted` and its accent-2 and accent-3 twins, the soft
outline for accent-tinted surfaces, with slot engine 1.2.0 so a custom
accent gets a matching one. New: accent and info Badge tones, neutral
and accent (tip) Banners, labels beside the collapsed icon rail,
`data-lb-sort-first="desc"` on Table sort buttons, a read-only Board
(`data-lb-board-readonly`) and a fixed Bar List scale (`data-lb-max`).
Also documented: foot text on the rail. No renames, no removals, and
every new behaviour is opt-in.

- **New tokens: `--lb-border-accent-muted`, `--lb-border-accent-2-muted`
  and `--lb-border-accent-3-muted`.** The accent twin of the status
  `-muted` borders: a soft outline for accent-tinted surfaces, such as
  an accent badge on `--lb-bg-accent-subtle`. Factory values are violet
  300 in light and violet 700 in dark, the same steps as the success,
  warning, danger and info borders. Accent-2 and accent-3 match accent
  until their slot is set in the theme editor. Not for selected states:
  that line stays `--lb-border-accent`. (finding F14)
- **Slot engine 1.2.0.** New `computeAccentBorderMutedStep(lineStep,
  washStep)` returns the ramp step halfway between the accent line and
  the subtle wash, a half step rounding toward the line. The theme
  editor uses it for every accent slot, so a custom accent gets a
  matching outline. Factory violet gives the shipped 300 and 700. No
  other engine output changes.
- **New: accent and info Badge tones.** `lb-badge--accent` is a label
  that wears the brand colour without being a status (New, Featured, a
  stage coloured like the product). `lb-badge--info` is the
  informational status (Scheduled, Beta, In review). Both are the same
  soft pill as success, warning and danger: `bg/<tone>-subtle` fill,
  `fg/<tone>` text and `border/<tone>-muted` border, with the dot, icon
  and small size. Text on fill is 7.03:1 (accent) and 6.63:1 (info) in
  light, 8.5:1 and 8.78:1 in dark. (finding F14)
- **New: labels on the collapsed icon rail.** With
  `data-lb-shell-collapse="icon"` collapsed, every `.lb-shell__item`
  (nav, rail shortcuts, foot and user items) shows its
  `.lb-shell__item-label`, or its `aria-label`, in a tooltip beside the
  rail. Mouse hover shows it after the tooltip delay
  (`LB.interaction.tooltipDelay`, 300ms) and the next item at once while
  one is showing. Keyboard focus shows it at once. Esc, a press, a scroll
  or leaving the item hides it. It is the Tooltip's own bubble, placed in
  the top layer so the sidebar can't clip it, and `aria-hidden` because
  the label is already the item's accessible name. Not on the phone
  drawer or with `--peek`, which both show the labels.
  (finding F12)
- **Documented: foot text on the rail.** Plain text in
  `.lb-shell__sidebar-foot` (a version line, a build date) wrapped in the
  narrow rail. The existing `data-lb-shell-expanded-only` hook removes it
  on the rail and brings it back when the sidebar opens or peeks. The App
  Shell demo and docs now show it. (finding F11)
- **New: neutral and accent Banners.** Two note variants beside the 4
  status ones. `lb-banner--neutral` (grey fill `bg/strong`,
  `border/default`, `fg/muted` icon) is for a note that is not a status,
  such as "saved only in this browser". `lb-banner--accent`
  (`bg/accent-subtle`, `border/accent-muted`, `fg/accent` icon) is for
  advice: with the `lightbulb` icon it is the tip banner, so a tip no
  longer borrows success green. Notes on the page from the start need
  no `role`. Text stays `fg/default` (15.8:1 on neutral, 17.2:1 on
  accent in light). (findings 2 and 16)
- **New: `data-lb-sort-first="desc"` on Table sort buttons.** A
  sortable column cycles ascending, descending, original order. With
  `data-lb-sort-first="desc"` on the `[data-lb-sort]` button (or its
  `<th>`) the first click sorts descending, then ascending, then back,
  so number and date columns show the biggest or newest first. The
  `lb-table-sort` event and the indicator icons follow the same order.
  Columns without the attribute keep the ascending first click. The
  Amount column in the Table demo uses it. (finding F7)
- **New: read-only Board, `data-lb-board-readonly`.** For a board that
  shows data kept somewhere else (a file, another app), where a move
  could not be saved. Pointer drag, the keyboard grab and the "Move to"
  menu items are off, and no `lb-board-move` fires. Cards stay
  focusable and clickable: a click, or Enter or Space on a focused card,
  fires the card's `click`, so one handler opens a card for mouse and
  keyboard. A card menu keeps the page's own items, and a menu left
  empty is hidden. The title row keeps the kebab's height, so read-only
  cards line up with editable ones. Toggle the attribute, then call
  `refresh()`. New demo on the Kanban page. (finding F6b)
- **New: `data-lb-max` on Bar List.** By default the largest value
  fills the row, which suits a ranking. `data-lb-max="100"` on the list
  sets a fixed scale instead, so percentages read true: 92 fills 92% of
  the row. Any positive max works (`data-lb-max="5"` for ratings), a
  value past it fills the row, and a missing or invalid max keeps the
  old scale. A row with its own inline `--bar-width` is still left
  alone. New side-by-side demo on the Bar List page.
  (finding 10b)

## [1.27.0] — 2026-12-15

Minor: block 2 of the consumer findings. Every button inside a component
is now a real Button or Icon Button, so hover, pressed, focus and
disabled look the same everywhere. New: `.lb-icon-btn--xs`,
`.lb-icon-btn--glyph-large`, toggle icon buttons with `aria-pressed`,
toast `icon` and `lines` options, and a shell panel toggle and API. Also
3 bug fixes from a consumer project: side sheets fit a phone, bar
charts drawn while hidden log no errors, and Bar List keeps widths the
page set. Intentional visual changes. No new tokens and no renames.

Block 2 of the consumer findings: every button inside a component is a
real `.lb-btn` or `.lb-icon-btn` (finding 82, report in
`audits/button-reuse-2026-12-01.md`). No new tokens.

- **Composer Send and Stop are icon buttons.** The demo markup and the
  composer popover now write Send as `lb-icon-btn lb-icon-btn--primary
  lb-icon-btn--small` and Stop as `lb-icon-btn lb-icon-btn--secondary
  lb-icon-btn--small`, so the icon button owns their look. The
  composer's own `[data-lb-composer-send|stop]` rules now apply only to
  bare markup (`:not(.lb-icon-btn)`), so pages with the old markup look
  the same as before. At rest both measure the same as before in light
  and dark. Disabled Send (shown while a message is sending) takes the
  icon button's disabled look: the arrow is readable instead of nearly
  invisible. In the composer popover, hovering Send or Stop no longer
  turns them see-through: they carried `lb-btn--ghost`, whose hover won.
- **Artifact toolbar buttons use `lb-icon-btn--ghost`.** Close, Copy,
  Download and Share mixed the text button's `lb-btn--ghost` into the
  icon button. No visible change.
- **Date picker arrows are small ghost icon buttons,** the same as the
  calendar's. Size, colour and the 16px arrow are unchanged in light and
  dark. `.lb-datepicker__nav-btn` stays on them as a hook with no
  styling of its own.
- **Toast action label is text.** `action.label` went into the toast as
  HTML, so a label built from user text could inject markup. It is now
  escaped. The toast close button has `type="button"`.
- **Code block Save says "Save".** Screen readers announced the Save
  button as "Download as file", a name without the visible word (WCAG
  2.5.3). It is now "Save as file".
- **Icon buttons get pressed colours.** `.lb-icon-btn` had only the
  press scale. Each variant now takes its `action-*-pressed` colours
  under the pointer, the same as `.lb-btn` (ghost: the stronger
  see-through wash; primary, secondary, danger: the darker step). Rest
  and hover are unchanged.
- **Secondary buttons darken their border on hover and press.**
  `.lb-btn--secondary` and `.lb-icon-btn--secondary` never used
  `action-border-secondary-hover` / `-pressed`. They do now. In the
  default theme this shows in dark mode (the border lightens one step);
  in light mode both tokens resolve to the same grey.
- **New: toggle icon buttons with `aria-pressed`.** An icon button with
  `aria-pressed="true"` takes the `action-*-selected` colours (accent
  tint, accent icon) and keeps them on hover and press, like a selected
  chip. Ghost stays borderless, outlined variants show the selected
  border. The media player's and playbar's own on-state rule is gone:
  shuffle, repeat, like, captions and picture-in-picture use the base
  rule and look the same at rest. Fixes: hovering an "on" shuffle or
  repeat in the audio player made it look off.
- **New: `.lb-icon-btn--xs`.** A 24px box with a 16px icon (`size-6x`,
  `size-4x`), for a remove or clear control inside a chip or a field.
  24px is the WCAG 2.2 minimum target size. The icon keeps 16px whether
  it sits in `.lb-icon-btn__icon` or `[data-lb-icon]`: the wrapper now
  has `flex: none`, so the browser's button padding can't squeeze it.
- **New: `.lb-icon-btn--glyph-large`.** The next icon size up in the
  same box: a small button shows the 24px icon, a medium one the 32px
  icon. For an icon that must read at a glance without a bigger target
  (finding icon-btn-big-glyph).
- **Toast close is a small ghost icon button.** `LB.ToastManager` writes
  the close as `lb-icon-btn lb-icon-btn--ghost lb-icon-btn--small`: a
  32px target with a 16px ✕ (was a 24px ✕ with no target around it),
  the icon button's hover, pressed and focus ring, and the default text
  colour at rest (was muted). A negative `size-1x` margin keeps it in
  the toast's 24px row, so toast heights do not change and the ✕ stays
  centred on the status icon.
- **Toast action is a small secondary button.** The action was a chip
  drawn from `currentColor` (16% fill, 42% border) that read as a grey
  filled chip next to sites' outlined buttons (finding
  toast-action-filled). It is now `lb-btn lb-btn--secondary
  lb-btn--small`: outlined, 32px high, the button's own hover, pressed
  and focus. Contrast passes on all 5 toast colours in both themes.
  `.lb-toast__close` and `.lb-toast__action` stay as hooks; bare
  markup without the button classes keeps the old look.
- **New: toast icon by name.** `show({ icon: 'lock' })` draws the DS
  icon at the full 24px slot in the variant's colour
  (finding 61). Before, only SVG markup worked, and a
  `<span data-lb-icon>` inside the slot drew a 14px glyph. SVG markup
  still works.
- **New: toast `lines` option.** `show({ lines: 2 })` or
  `new LB.ToastManager({ lines: 2 })` ends a longer message with "…"
  after that many lines. A cut message gets a "Show more" button under
  it (a small subtle link, `.lb-toast__more`) that opens the whole
  message and turns into "Show less"; with an action, it sits on the
  left of the action's row. Hover, focus and taps do not open the toast
  (owner review: opening on hover is not a common pattern, and it moved
  the toast under the pointer). Off by default, so existing toasts do
  not change. Screen readers always hear the whole message (finding
  83). The message now sits in `.lb-toast__message`.
- **Neutral toast on the overlay surface.** The neutral toast was the
  only floating component on the elevated surface
  (`--lb-surface-bg-elevated`, the grey one step darker than the page).
  It now uses the
  overlay surface and border that menus, popovers, modals and sheets use
  (`--lb-surface-bg-overlay`, `--lb-surface-border-overlay`), still 94%
  opaque with the blur. Light theme: a lighter fill and a darker border,
  so the edge is crisp and the shadow reads as depth (owner review).
  Dark theme: the fill is the page colour, separated by its border, like
  the menus. No new tokens.
- **Banner close, sheet close and uploader remove are icon buttons
  (slice 4).** The banner close is a small ghost icon button (32px box,
  16px glyph; was a 24px glyph at 70% opacity), the xs size on a small
  banner. The sheet close is a medium ghost icon button like the modal
  close (40px round, 24px glyph; was a 32px square, muted at rest). The
  uploader remove is a small ghost icon button (32px; was 28px, muted
  at rest). Each keeps its hook class, so lb.js and older bare markup
  keep working, and a negative margin keeps the banner, sheet header and
  file row heights and the glyph centres where they were. The "Small —
  close only" banner demo now has its close.
- **Banner close fires `lb-banner-dismiss` once.** The close got a new
  click listener every time `LB.init()` ran (the docs pages run it
  twice, and `LB.observe` re-runs it), so the event fired twice. It is
  now wired once, like chips.
- **`.lb-link` works on a `<button>`.** The browser's button box
  (background, border, padding) goes, so a control that changes the page
  in place ("Show more") can look like a link.
- **Toast close sits top right in every variant; the action moves under
  a longer message.** The neutral toast centred its close and action
  vertically while the status toasts kept the close at the top, so a
  wrapping message put the ✕ in two different places (owner review).
  Now the icon, the first text line, the action and the close share one
  24px top row in every variant, and the close stays in the top right
  corner however long the message is (as in Carbon, Atlassian, Spectrum,
  Ant Design, Fluent and Primer). The message and the action sit in a
  new `.lb-toast__content` wrapping row: the action stays beside a
  message that fits on one line next to it and moves under the message,
  aligned right, when the message needs the width (the Spectrum toast
  pattern). A long path now wraps across the full width instead of a
  narrow column. Toasts with an action and a longer message are taller.
- **Toast action under the message lines up with the close.** When the
  action moved under the message it stopped at the text column, 36px
  short of the ✕, and sat 8px under the text with 9px below it (owner
  review). Now lb.js marks that toast `.lb-toast--stacked` once it is
  shown (and again when web fonts load): the action gets its own row,
  its right edge on the toast's content edge under the ✕, 12px above it
  and the toast's full padding below.
- **Chat attach, mic, jump to bottom and the conversation ⋯ are icon
  buttons (slice 5).** Attach and mic are small ghost icon buttons in
  the chat, AI chat and dock composers: 32px box, 16px glyph in the
  default text colour (were 20px muted glyphs). The jump to bottom
  button is a small secondary icon button with the dropdown shadow:
  same 32px round box and fill, the border takes the button's width,
  and its hover stays opaque over the messages. The conversation list
  ⋯ is an xs ghost icon button (24px round box, 16px glyph, default
  text colour; was a 20px square, muted at rest), and a negative margin
  keeps rows 36px high. Bare attach, mic and jump markup without the
  button classes keeps the old look.
- **Composer tool toggles are chips.** `addTool()` and `setTools()`
  write each tool as a `.lb-chip` (`lb-composer-tool` stays as a hook),
  so tools take the chip's border, hover, selected colours and
  `aria-pressed`. While a tool is on, the chip's ✓ replaces its icon (a
  new chip rule: a chip with an icon and the ✓ shows only the ✓).
  `toggleTool(id)` clicks the chip, and `lb-composer-tool-toggle` still
  fires once per toggle with `{ id, active }`. The `.lb-composer-tool*`
  CSS is gone.
- **Composer model picker is a Menu.** The picker is a small ghost
  button with a chevron (`.lb-menu__trigger lb-btn lb-btn--ghost
  lb-btn--small`) that opens a radio `.lb-menu`, aligned to the
  trigger's right edge, with a ✓ on the current model. Keyboard, focus
  return, outside click and the top layer come from `LB.Menu`.
  `setModel()`, `setModels()` and `lb-composer-model-change` work as
  before. The `.lb-composer-model*` dropdown CSS is gone, and changing
  the model list no longer leaves the old picker's document listeners
  behind.
- **Composer footer fixes.** `setTools()` emptied the whole tools row,
  attach and mic included. It now removes only the tools it added. The
  model picker and Send sat 2px lower than attach, mic and the tools:
  the footer now holds the 4px top padding, so every footer control
  shares one centre and the card composers keep their height. The
  composer popover is 10px taller (80px to 90px with tools and models):
  its footer row was the 22px custom tools and picker, and the model
  picker is now a 32px small button.
- **Shell drawer covers the chat dock.** On screens 768px wide or
  less, the open sidebar drawer and its scrim sat under the chat dock:
  the banner and message box showed on top of the drawer, stayed
  clickable and typeable while the drawer was open, and hid the
  drawer's account row (owner review). The dock is `z-index: 50` so it
  stays above the messages, and nothing kept that inside the main
  column. `.lb-shell__main` now has `isolation: isolate`, so the drawer
  and scrim cover the whole column. On desktop this also keeps a
  peeking icon rail above the dock. Table sticky cells and the dock
  tray are unchanged.
- **Composer footer keeps attach and mic on one row.** The footer's
  right group never shrinks, so with a context budget bar in it (AI
  chat) the attach and mic buttons wrapped onto 2 rows when the
  composer was narrow (owner review). The footer is now a named
  container (`lb-composer-footer`), and under 340px the compact budget
  bar hides its token count ("38k / 200k") and keeps its bar. Screen
  readers get the value from the progressbar either way. The popover
  composer is not a container and does not change.
- **Shell right panel no longer squeezes the content.**
  `.lb-shell__panel` stayed 288px wide at every size, so on a narrow
  shell the content column shrank to almost nothing: 87px on a 375px
  phone, 225px at 769px with the sidebar open, and 0 to 41px in the
  docs demos between 769px and 900px (owner review). With lb-shell.js,
  a shell under 64rem (1024px at the default text size) now opens the
  panel over the content from the right. It starts closed, and when
  open it has the drawer's scrim and `shadow/modal`, the rest of the
  shell is `inert`, focus is trapped in it, the page scroll is locked,
  and Esc, its close button or the scrim close it and return focus to
  the opener. At 64rem and wider it sits next to the content as before,
  and with the sidebar open the content column never drops below
  480px. The check reads the shell's own width, so a shell inside a
  narrower page behaves like an app of that width. The docs demos are
  under 1024px, so their panels start closed. Crossing the width does
  not animate. Without lb-shell.js nothing changes. This also ends the
  squeezed column's text printing over the panel, which started with
  the `isolation` fix above.
- **New: panel toggle, close button and API.** Buttons with
  `data-lb-shell-panel-toggle` open and close the panel (with
  `aria-expanded` and `aria-controls`). A `data-lb-shell-panel-close`
  button inside the panel closes it at any width. `el._lbShell` gains
  `openPanel()`, `closePanel()`, `togglePanel()`, `isPanelOpen()` and
  `isPanelOverlay()`, and the shell fires `lb-shell-panel-open` and
  `lb-shell-panel-close` with `{overlay}`. Opening moves focus into the
  panel and closing returns it to the opener. On a wide shell, closing
  hides the panel and the content takes the room. A panel with `hidden`
  in the markup starts closed.
- **Changed: under 1024px a shell panel starts closed.** A shell that
  has a panel but no toggle, and never calls `openPanel()`, no longer
  shows the panel under 64rem. Add a `data-lb-shell-panel-toggle`
  button to keep it reachable.
- **Opening the panel or a right-side drawer no longer jumps the
  content.** Both move focus into themselves while they are still off
  the right edge, so the browser scrolled sideways to show the focused
  button: the content jumped 288px left and slid back as the panel
  arrived (owner review). A right-side shell's phone drawer scrolled the
  whole page 288px. Focus now moves in with `preventScroll`. Focus still
  lands on the first control.
- **Sidebar icons no longer bounce when the rail closes.** The icon
  rail centred its logo and icons straight away, while the sidebar was
  still 256px wide, so they jumped to the middle (logo 12 to 112px,
  icons 16 to 118px) and slid back as it narrowed (owner review). Rail
  items and the head now stay left-aligned, and their left padding puts
  the icon, the user row's avatar and the logo on the rail's centre
  line, easing with the sidebar width (`--lb-animation-dur-normal`). They
  glide 12 to 8px and 16 to 14px when closing and back when opening,
  where opening used to snap 2 to 4px. The finished rail is the same
  within 1px. The hover peek opens them after its short delay, with the
  width. Offcanvas collapse is unchanged. Every icon-rail shell gets it:
  App Shell, AI Chat and Data Table.
- **A hidden sidebar can't be reached with Tab.** The closed phone
  drawer sat off-screen but its links still took keyboard focus, so
  focus landed on links nobody could see. The same happened with a
  desktop sidebar collapsed with `offcanvas` (0px wide). Both now take
  `visibility: hidden` once they have closed, so they leave the tab
  order and the accessibility tree. The switch waits for the slide or
  the width, so closing still animates, and opening shows them at once.
  The icon rail stays reachable.
- **A right-side shell no longer scrolls sideways on phones.** With the
  sidebar on the right (`lb-shell--right`), the closed phone drawer sat
  past the right edge of the page and made it 288px wider, so a phone
  user could swipe sideways onto it (375px screen, 653px page).
  `.lb-shell` is now `position: relative`, so it contains its drawer,
  panel and scrim and clips what is parked off its edge. Nothing moves
  on a full-page shell.
- **The phone drawer always shows the full sidebar.** A sidebar
  collapsed to the icon rail on a wide screen stayed collapsed when the
  window got narrow (a tablet turning to portrait), so the 288px drawer
  opened with icons only and no labels, and AI Chat's drawer had no
  conversation list. Collapse is now a desktop state: the rail and
  offcanvas rules apply from 769px up, so the drawer shows labels, the
  conversation list and nested groups. The collapsed state is kept and
  comes back when the window is wide again.
- **The inset shell's phone drawer is solid.** In the inset style the
  sidebar has no background of its own and shows the shell's
  `bg/strong`. As the phone drawer it lies over the content, so the
  content showed through it (owner review, there since v1.0.0). Under
  769px the inset drawer now takes `bg/strong` itself, the same colour
  the inset sidebar shows on a wide screen. Standard and floating
  drawers already had a background.
- **Panel demos.** AI Chat, App Shell and Data Table put an Inspector
  head with a close button in their panels. AI Chat and App Shell have
  a toggle at the right of the top bar (icons `layers` and `info`, as
  the set has no right-panel icon). In Data Table a row click opens the
  peek.
- **Media player speed is a ghost small button.** Write it as
  `lb-btn lb-btn--ghost lb-btn--small lb-media__speed`. It takes the
  button's hover, pressed and focus ring and a round shape (corners were
  4px). The label is 12px (was 14px), and the height stays 32px.
  `.lb-media__speed` keeps a 48px minimum and equal-width digits. The
  video quality trigger ("720p") takes the same classes. On a video both
  match the icon buttons beside them: light text, no fill at rest (was a
  16% light fill) and the 20% light hover. Bare markup with only
  `.lb-media__speed` keeps the old look. In the phone layout the top bar
  is about 16px wider, so like and dislike leave the picture on a page
  narrower than 320px (before: 304px).
- **Text buttons that open a menu keep their padding.** The
  `.lb-menu__trigger` reset (no padding, no border, no background) came
  after `.lb-btn--small` and `--medium` in the stylesheet and removed
  their side padding, so the hover fill touched the label. It now applies
  only to a bare trigger. Text-button triggers get 16px (medium) or 12px
  (small) back: the Menu page demos, the chat model picker and the video
  quality trigger. Icon-button triggers and bare triggers do not change.
  The model picker is 27px wider (for the phone footer see "Chat
  composer footer wraps in 2 rows" below).
- **Chat composer: 4px above the footer.** The space between the text
  box and the footer buttons is 4px (was 12px: an 8px gap plus 4px
  footer padding). The composer gap is `size-1x` and the footer has no
  top padding. The attachment row gets 8px bottom padding, so it keeps
  its 12px above the text box. Every composer with a footer is 8px
  shorter. The popover composer keeps its own spacing.
- **Chat composer footer wraps in 2 rows.** On a narrow composer the
  tools (attach, mic, tool chips) fill the first row and the model
  picker and send stay last, at the right of the bottom row. Before, the
  tools wrapped in their own column and the model and send floated
  between the rows. The chat demo footer is 2 rows from 320 to 430px
  (it was 3 rows at 320 and 375px). The tools group no longer draws a
  box of its own (`display: contents`), so its items and the end
  cluster wrap as one line with 4px between items. A footer with only
  the end cluster now sits on the right. Desktop, the Dock page and the
  popover composer do not change.
- **Color Picker format switch is a small Segmented Control.** HEX, RGB
  and HSL are now `lb-segmented lb-segmented--sm` with
  `lb-segmented__item` buttons in radio mode: a pill track with a pill
  thumb and the selected ring, 28px high (was a 25px box with the field
  radius). The switch is 1 Tab stop and the arrow keys change the
  format, Home and End jump to HEX and HSL (before, each format was its
  own Tab stop and arrows did nothing). Each format is a `radio` with
  `aria-checked`. Before, the group said `radiogroup` but the buttons
  carried `aria-pressed`. The picker is 3px taller.
  `.lb-color-picker__format`, `.lb-color-picker__format-btn` and
  `data-fmt` stay as hooks. The `--active` modifier is gone: the
  selected format is the one with `aria-checked="true"`.
- **Color Picker eyedropper is a secondary small icon button.** It is
  now `lb-icon-btn lb-icon-btn--secondary lb-icon-btn--small`: round,
  32px, with the secondary fill, border, hover, pressed and focus ring
  (was a square box with the field radius and a muted icon). The 16px
  pipette icon is unchanged. `.lb-color-picker__eyedropper` stays as a
  hook with no styling of its own.
- **Code Block actions are small DS buttons.** Copy, Save and Open are
  `lb-btn lb-btn--ghost lb-btn--small`, Apply `lb-btn lb-btn--primary
  lb-btn--small`, with the icon in `.lb-btn__icon`: 32px pills with the
  button hover, pressed and focus (were 19px boxes with the field radius,
  a 14px icon and muted 12px text). The label is now medium weight in
  the default text colour and the icon 20px. The header strip grows from
  33 to 41px (4px around the buttons). Headers narrower than 480px, as on
  phones, show round 32px icon buttons with the label hidden (the
  `aria-label` still names them). This fixes Apply being cut off at
  375px and Open and Apply at 320px. The floating bar (no header) always
  shows round icon buttons in a pill, 4px from the top and right.
  "Copied" stays green under the pointer too. A long filename now ends
  with "…" so the buttons never leave the strip. Hooks
  `.lb-code-block__action`, `__copy`, `__save`, `__open`, `__apply` and
  `--primary` are kept with no look of their own. A bare
  `.lb-code-block__copy` without `.lb-btn` keeps its old look.
- **Calendar "+N more" is a subtle small link.** The button is now
  `lb-link lb-link--subtle lb-link--small`: same 12px muted text, medium
  weight, a permanent underline, the default text colour on hover (was
  accent) and the DS focus ring (was the browser's own). It hugs its text
  (was the full cell width). Month cells narrower than 64px, as on
  phones, show only "+N" on 1 line (was "+N" and "more" on 2 lines,
  with "more" running past the cell at 320px), so those rows are 14px
  shorter. " more" stays in the button for screen readers.
  `.lb-calendar__more` keeps only the spacing.
- **Calendar "+N more" says when its popover is open.** It carries
  `aria-haspopup="dialog"`, `aria-expanded` and `aria-controls`, the
  popover is a dialog named by its date, and pressing "+N more" again
  closes it (it used to reopen). Every close path resets the state.
- **Calendar without week numbers lays out 7 columns.** With
  `data-lb-no-week-numbers` the month grid kept the 32px week column, so
  Monday was squeezed into it and an empty column sat on the right. The
  CSS keyed on `.lb-calendar--no-weeknum` since v1.0.0 but lb.js never
  set it. It does now.
- **Chip remove ✕ is an xs ghost icon button.** Multi-Select pills
  write it as `lb-icon-btn lb-icon-btn--ghost lb-icon-btn--xs
  lb-chip__remove`: the same 16px ✕ in a 24px target (was the bare
  glyph with no hover), with the icon button's hover wash and focus
  ring. The ✕ keeps the chip's own colour at rest, on hover and on
  press. A negative `size-1x` margin keeps pills 26px high, and each
  pill is 4px wider. The Data Table and Table filter chip demos use the
  same markup (their ✕ grows from 13 to 16px, so those chips are 7px
  wider). Bare `.lb-chip__remove` without `.lb-icon-btn` keeps its
  old look.
- **Composer chip remove ✕ is an xs ghost icon button.** `LB.Composer`
  writes `lb-icon-btn lb-icon-btn--ghost lb-icon-btn--xs
  lb-composer-chip__remove`: a 16px ✕ in a 24px target (was a 12px ✕),
  the default text colour (was muted), the icon button's hover and its
  focus ring (it had none). Chips stay 23px high and are 6px wider. Bare
  markup keeps the old look.
- **Input clear and password eye are xs ghost icon buttons.**
  `ClearableInput` and `PasswordInput` write `lb-icon-btn
  lb-icon-btn--ghost lb-icon-btn--xs lb-input-wrap__action`. The box
  stays 24px. The icon is 16px (was 24px) in the default text colour
  (was muted), with the icon button's hover and focus ring.
  `.lb-input-wrap__action` keeps only the position.
- **Changed: the password eye is a tab stop.** It had `tabindex="-1"`,
  so a keyboard user could not show the password (WCAG 2.1.1). Tab from
  the field now lands on "Show password". The clear button stays out of
  the tab order.
- **Dropdown clear is an xs ghost icon button with the `x` icon.**
  `data-lb-clearable` wrote a 20px button holding a text "×" with a raw
  `999px` radius. It is now `lb-icon-btn lb-icon-btn--ghost
  lb-icon-btn--xs lb-dropdown-wrap__clear` with the DS `x` icon at 16px,
  the default text colour (was muted) and the icon button's hover and
  pressed colours. `aria-label="Clear"` and `tabindex="-1"` are
  unchanged. The button now sits right beside the 24px chevron box
  (36px from the edge). It used to overlap the chevron box by 4px, so
  its hover circle touched the chevron. The field's right padding grows
  from 56 to 64px (`size-16x`) so the text stops 4px before the ✕. Bare
  markup keeps the old look.

Bug fixes from the consumer findings. No new tokens.

- **Side sheets fit a phone.** `.lb-sheet--right` and `.lb-sheet--left`
  were 400px wide with no limit, so on a 375px screen the sheet started
  25px past the left edge and the first letters of every line were cut
  off. They now carry `max-width: 100%`: 400px on wider screens, the
  full screen width on a phone. (finding 9)
- **Bar chart draws no negative bars.** A grouped bar chart started
  while hidden or before its box had a width fell back to an 80px view
  box, where the gaps between the bars of a group took more room than
  the group had. Every bar got a negative width and corner radius (for
  example `width="-0.24"`), and the browser logged an error for each.
  The bar width now stops at 0. Nothing changes on screen: the chart
  redraws at its real width as soon as it has one. (findings 7
  and 15)
- **Bar List keeps a bar width the page set.** The initialiser wrote
  `--bar-width` on every row, so a page that set its own widths (for
  example percentages where 100 fills the row) had them replaced by
  widths scaled to the largest value. A row that already has
  `--bar-width` inline now keeps it, as the code comment always said.
  Rows without one are computed as before. (finding 10)

## [1.26.0] — 2026-12-06

Minor: block 1 of the consumer findings. Long words wrap or end with "…"
everywhere instead of breaking out of their box, Esc closes only the top
layer, open lists float above cards, a click on a kanban card stays a
click, overlays no longer shift the page, the alert dialog is red only
when destructive, and the selected segment shows in dark mode. New:
`.lb-chip__label` and the read-only `LB.interaction` table. Intentional
visual changes. No new tokens and no renames.

- **Composer Stop hides at rest.** The Stop button showed beside Send
  while nothing was streaming (finding 82). The composer
  buttons carry only `data-lb-composer-*` attributes, so their own
  `display` beat the browser's `[hidden]` rule and the script's
  `hidden` toggle did nothing. `[data-lb-composer-send|stop|attach|mic][hidden]`
  now hides them, so Stop shows only while streaming and Send only
  when idle or sending. Consumers can hide attach and mic the same way.
- **Video buttons keep a light icon on hover in the light theme.** The
  video player's scoped hover (light icon, 20% light chip) had fewer
  selector parts than `.lb-icon-btn--ghost:hover`, so in the light theme
  a hovered button over the scrim turned its icon `#13110e` with a 4%
  dark chip and nearly disappeared (finding 82). The same
  happened to the video card's now-actions and the phone play disc, and
  the media card's solid action buttons went see-through on hover. The
  scoped hovers now carry the same `:not(:disabled)` guard as the
  variant, so they win. The media card actions keep their solid fill
  with the ghost hover tint on top. The dark theme was not affected.
- **Toast wraps long words.** A message with a word that has no break
  points, such as a file path, a URL or a hash, made the toast body grow
  past the toast and pushed the close (and the action) out of it, about
  250px at the 22rem width (findings 7 and
  83). `.lb-toast__body` had `flex: 1` with the default
  `min-width: auto`; it now has `min-width: 0` and
  `overflow-wrap: anywhere`, so the text wraps inside and the close stays
  in place in every variant. The toast demo has a long-path toast and a
  long path with an action. Chrome breaks at hyphens, so a hyphenated
  path could hide the bug.
- **Long words stay inside banners, accordions, kanban, breadcrumbs and
  sheets.** The same bug as the toast (finding 83). Messages
  and headings now wrap a word with no break points: the banner body,
  the accordion trigger label, the kanban card title and the sheet
  header title. Single-line names next to a control end with "…" and
  keep their full text in the page for screen readers: the kanban lane
  name, each breadcrumb item (so the app shell top bar keeps its
  actions) and the peek sheet's bar title. The sheet close no longer
  shrinks from 32px to 24px next to a long title.
- **Long words wrap in chat, lists, cards and links.** User text with a
  word that has no break points ran past its box (finding
  83, group B). These now wrap it with `overflow-wrap: anywhere`, which
  leaves normal text unchanged: the chat bubble body, the description
  list term and value, the list subtext, `.lb-link` (a raw URL as the
  link text), the card title and description (they were cut by the
  card's edge) and the media player's artist line. The tool call's
  name line ends with "…" like its verb line.
- **Chip label.** A chip now stops at its container's width. A new
  optional `.lb-chip__label` wrapper makes a long label end with "…"
  while the check or remove stays in the chip; `LB.Dropdown`
  multi-select chips use it. The chip demo shows a long label.
- **Card player actions sit on the card.** In `.lb-media--card` the
  share and ⋯ cluster is placed top right with `position: absolute`,
  but the card had no positioned box, so the cluster sat at the corner
  of the page (or of the nearest positioned parent) instead of on the
  cover. `.lb-media--card` is now `position: relative`. Found while
  testing the long-text fixes; not in a findings log.
- **Long words wrap in modal titles, popovers and tooltips.** The
  overlays the finding 83 sweep had not opened. A long modal title ran
  across the close and out of the modal; it now wraps (the lightbox
  title already did). Popovers and tooltips wrap a long word inside
  their 320px and 15rem caps. Dropdown options were already fine (the
  list label ends with "…").
- **Esc closes only the top layer.** Esc in an open menu inside a sheet
  closed the menu and the sheet with one press (finding
  menu-esc-bubbles). Every control that closes on Esc now stops the key
  once it has closed itself: `LB.Menu`, `LB.Popover`, `LB.Select`,
  `LB.Dropdown`, the multi-select, the date picker (its calendar and its
  month and year lists), the colour picker and the phone field's
  country list. The colour picker listens in the capture phase, so it
  wins over a sheet or modal around it. With nothing open, Esc still
  reaches the sheet or modal and closes it.
- **Tooltip: quiet on scripted focus, Esc closes it, no scroll when
  closed.** 3 consumer findings. `LB.Tooltip` opened on every
  `focus`, so a page handing focus back to a trigger after a click
  popped the tooltip up (tooltip-focus-programmatic); it now opens on
  focus only when the trigger matches `:focus-visible`, so keyboard
  users still get it. Esc closes an open tooltip without moving focus
  (WCAG 1.4.13) and stops there. A closed bubble sat at full width in
  the layout, so one near the edge of a scrolling panel made the panel
  scroll sideways (tooltip-closed-overflow); it is now `hidden` while
  closed and leaves the layout after its fade-out.
- **The page no longer jumps when an overlay locks scrolling.**
  `LB.lockScroll()` hides the page's overflow, which also hid a classic
  scrollbar, so the page got about 10px wider while a modal, sheet or
  drawer was open and text rewrapped (finding
  scroll-lock-gutter). The lock now measures the scroller's width before
  and after, pads that side by the difference and removes the padding
  on unlock. It is 0 with overlay scrollbars or `scrollbar-gutter:
  stable`. The width is also set as `--lb-scroll-lock-gap` on `<html>`
  while locked, for fixed bars of your own. A measured value, not a
  token.
- **Open lists escape cards.** A Select inside `.lb-card` opened its
  list inside the card, and the card's `overflow: hidden` cut it off
  (finding card-clips-dropdown). The open list of Select,
  Dropdown and MultiSelect, the Phone country list and the Date Picker
  popover now sit in the top layer (Popover API, as `LB.Menu` already
  did), placed under or over the field, so no card, scroll area or
  z-index context can cut them off. The lists keep the field's width,
  the date picker keeps its own. They follow the field on scroll and
  resize and close when the field scrolls out of its box. They stay in
  place in the DOM, so listeners and CSS that target them keep working.
  Browsers without the Popover API keep the in-flow drop.
- **Phone field builds without an input in the markup.** `new
  LB.PhoneInput(el)` on a `.lb-phone` with no `<input>` inside threw
  `opts is not defined`, because the build step read the constructor's
  options out of scope. It now builds its own input and takes the
  `placeholder` option (found while testing the fix above).
- **The collapsed peek sheet shows its whole bar.** The peek offset
  counted the bar's height but not the sheet's 1px top border, so the
  collapsed sheet sat 1px low and the bar's bottom pixel was off screen
  (finding sheet-peek-border). The offset now also takes
  `--lb-border-width-thin`, the token the border uses.
  `--lb-sheet-bar-h` still holds the bar's own height.
- **Kanban card menu: no longer stuck on after a click, shown on narrow
  screens.** The kebab showed on `:focus-within`, so a click that left
  focus in the card kept it on after the pointer moved on
  (finding board-kebab-focus). It now shows on hover, on keyboard focus
  (`:focus-visible`) and while its menu is open. It hid until hover on
  any screen with a mouse, so a narrow window got the touch layout with
  a hidden control (board-kebab-narrow). Below the 768px breakpoint it
  now always shows.
- **Kanban: a click on a card is a click, not a move.** The board's
  pointer drag captured the pointer on every press, so the `click` went
  to the board instead of the card, and every release fired
  `lb-board-move`, even with the card still in place (job finding F6).
  The drag now begins after 5px of travel: a still press stays a normal
  click on the card, so a page can open a card's details on click. A
  drag that ends where it began fires no `lb-board-move` and no
  announcement. The lifted look starts with the drag, not on press.
  `LB.pointerDrag` gained an internal `threshold` option for this, off
  by default, so the other drags (resizable, timeline, playlist, colour
  picker) are unchanged. The read-only board from the same finding is a
  new option and waits for its own plan.
- **Alert dialog: red only when it is destructive.** `.lb-modal--alert`
  painted the title and icon in `--lb-fg-danger` every time, so a
  friendly question from `LB.alert()` without `danger: true` read like
  an error (finding alert-neutral). The title and icon are
  now red only when the footer holds a `.lb-btn--danger`, which
  `danger: true` sets and hand-written destructive alerts already use.
  Otherwise the title keeps the default ink. The non-destructive
  example on the Modal page now carries `.lb-modal--alert`, as its text
  always said.
- **The icon in `LB.alert()` shows.** The alert icon slot had no size,
  so the icon `LB.alert()` builds (`danger: true` or `icon`) rendered at
  0×0 and never showed, since v1.0.0 (found while fixing the colour
  above). The slot is now `--lb-size-6x` square with the icon filling
  it, the size the hand-written example already used.
- **Multiline input stays a box in pill themes.** `.lb-input--multiline`
  took `--lb-radius-field`, which the Pill radius preset sets to 9999px,
  so a textarea became an ellipse and its corners cut the text
  (finding input-multiline-radius). Its radius is now the
  field radius capped at `--lb-radius-overlay`: no change in the Square,
  Soft and Rounded presets, 12px in Pill. No new token.
- **Media player keeps the written length with `preload="none"`.**
  `LB.Media` wrote the media's length into `[data-lb-media-duration]`
  on start, and before any data that length is unknown, so a length
  written in the markup ("2:19") turned into 0:00 until Play
  (finding 80). The label now keeps the written length
  until the media reports its own. In a playlist it shows the playing
  row's `.lb-media__track-dur`, also right after a track switch, which
  before kept the previous track's length with `preload="none"`.
- **Phone field builds its country list on first open.** Every
  `data-lb-phone` field built all 172 country rows with their flag
  images at page load, about 700 hidden elements and 172 images per
  field, which audits flag as DOM size and image count
  (finding 11). The rows and the List behaviour now mount on the first
  open: before that the field holds 1 flag. Each open marks the current
  country, also after `setCountry()` from code, which before left the
  old row marked. Flag images carry `width`/`height` (20, their CSS
  box) and `decoding="async"`; list flags stay `loading="lazy"`.
- **README: the theming example works on devices in dark mode.** The
  example set its dark accent only under `[data-theme="dark"]`. theme.css
  also sets dark values under `@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) }`, which outranks a plain `:root`, so
  on a device in dark mode the brand accent fell back to the letbe-ds
  violet, dark switch or not (finding 3a). The example now
  sets its dark values in both blocks, and a short note explains why.
- **Interaction values in one place.** The numbers that decide how
  input is read (how far a press moves before it is a drag, how long a
  press is held before it is a long press, the swipe distances, the hold
  repeat of the number stepper, the scroll edges, the tooltip delay, the
  media controls' idle time) were written separately in 7 scripts. They
  now live in one frozen table in lb.js, read by every component and
  exported as `LB.interaction` (read-only) for site scripts that want to
  match them. Every value is unchanged. They are behaviour constants,
  not design tokens: they are not in theme.css, the plugin does not
  register them and Figma has nothing to bind. Animation timing stays in
  the motion tokens.
- **Segmented: the selected segment shows in dark mode.** The selected
  segment was marked only by the surface fill and `--lb-shadow-1`. In
  dark mode the fill sits next to the track at about 1.1:1 and the
  shadow does not show, so the selected item was hard to find
  (finding 5). It now also carries a thin inset `--lb-border-strong`
  ring, about 3:1 against the track in light and dark (WCAG 1.4.11),
  paired with the shadow the way the interactive card pairs them on
  hover. The light theme gains the same thin grey ring. No new token.
- **A console warning names the retired textarea classes.**
  `.lb-textarea` and `.lb-textarea-field` were folded into
  `.lb-input--multiline` and `.lb-field` in May and have no CSS left, so
  a page still using them showed a bare browser textarea with no error
  (finding 2b). At window load lb.js now warns once for each
  retired class it finds and names the replacement, next to the
  existing "controller is not loaded" warning. No CSS alias comes back.

## [1.25.3] — 2026-12-01

Patch: a single-item lightbox has no footer and gives its height to the
photo or video.

- **A single-item lightbox has no footer.** A group of 1 (a lone photo
  or video) showed a footer with only "1 of 1" (finding
  81). `LB.Lightbox` now hides the whole footer for a group of 1 and
  reserves only the chrome that shows, so the photo or video takes the
  footer's 4.5rem too: a tall single photo grows from 676px to 748px
  high on a 900px desktop screen, and from 358 × 636 to 375 × 667 on a
  375px phone. The arrow keys do nothing on a single item (they
  re-showed the same picture). Groups of 2 or more are unchanged
  (counter, arrows, swipe, keys), and the footer comes back when a
  group opens after a single item. The demo's "Single item" section
  shows a lone photo and a lone video.

## [1.25.2] — 2026-12-01

Patch: the video loading ring stays round in square themes.

- **Video loading ring stays round in square themes.** The ring that
  turns around the play button while a video waits for data took its
  corners from `--lb-radius-full`, so a theme on the square preset
  (`--lb-radius-full` set to `--lb-radius-0`) drew a square whose
  coloured top edge spun as a straight line over the button
  (finding 77). It now uses a fixed `border-radius: 50%`,
  as `.lb-spinner` does, because a loading ring is a shape, not a corner
  style. The play button under it still follows the theme. The other
  37 `--lb-radius-full` uses only restyle when square (buttons, chips,
  pills, dots, markers, thumbs) and are unchanged.

## [1.25.1] — 2026-11-25

Patch: the phone video player's play disc sits at the picture's centre.

- **Phone video play disc sits at the picture's centre.** The disc was
  centred in the space above the band, so on a player without a top
  bar it sat high (on a 312px, 16:9 player 40px above the middle). It
  now takes the picture's true centre and moves up only as far as it
  must to stay 4px clear of the band (and down to clear a top bar's
  controls), so a square or tall picture shows it exactly in the
  middle and a short 16:9 one as low as the band allows.

## [1.25.0] — 2026-11-25

Minor: a compact video player on phones (1 band of 80px with the time as
1 label, play as a centre disc, a progress line while the controls
hide), touch taps that show the controls, a spoken seek time and other
media player accessibility fixes, icons drawn at their documented size,
and 5 new icons (286). Intentional visual changes. No new tokens and no
renames.

- **5 new icons (286 in the set, was 281).** Outlined `rocket` from
  Lucide 1.72.0, unchanged (finding 70). Brand glyphs
  `claude`, `suno`, `kdenlive` and `linux` from Simple Icons 16.38.1,
  in the set's single-path `fill: currentColor` format (finding 71).
  Google Flow (Veo) has no free square glyph in either source, so it is
  not in the set. Brand logos stay subject to each brand's guidelines
  (Kdenlive publishes trademark rules at kdenlive.org/trademark-logo).

- **Icon buttons draw their icon at the documented size.** When
  `data-lb-icon` sits on the `.lb-icon-btn` itself (the media player,
  chat and timeline markup), the SVG stretched to the button: 26px in a
  medium button, 34px in the media player's 48px touch button, 18px in
  a small one. It is now 24px, 16px and 32px (large), the same as the
  `.lb-icon-btn__icon` form. Intentional visual change.
- **Video controls read on light frames.** The scrim behind the video
  controls and the top bar is at least 70% overlay wherever controls
  and time sit (the time was 2:1 on a light poster, now over 6.5:1 on
  white) and fades out only across the top padding. The scrubber strip
  is 24px tall for every player (WCAG 2.5.8, was 20px). On video the
  rail is 4px and the thumb is a plain light dot, 12px at rest and
  16px while held: it always sits on the scrim (over 6:1 there), so it
  no longer depends on the theme's accent. Reduced motion drops the controls' fade, and a
  keyboard-focused control is never hidden.
- **Media player speaks the time and has a name.** The seek slider's
  `aria-valuetext` is the time in words: "1 minute 5 seconds of 2
  minutes 19 seconds" on focus, only the new position while it moves,
  and no rewrite on each playback tick while it has focus (it was a
  bare percentage). The focusable player root gets `role="group"` and a
  name: the page's own `aria-label` / `aria-labelledby` wins, else the
  now-playing title, else "Video player" / "Audio player". On video,
  keyboard focus wakes the hidden controls, and they stay up while
  focus is inside, a menu is open or the scrubber is held.
- **Video on touch screens.** A touch tap on a playing video now shows
  the controls, or hides them when they are showing, instead of
  pausing, so a phone user no longer has to pause to reach them. A tap
  on a paused video still plays it, and a mouse click still plays or
  pauses. A touch lifting off no longer hides the controls at once
  (touch fires `pointerleave` on lift), and after a touch they hide 3s
  after the last activity (2.5s for a mouse). Hold-to-skip keeps
  working, its short tap following the same rules.
- **Video controls are 1 band on phones, with play in the middle.**
  On a video player 480px wide or less, the 2 control rows (116px on
  touch, two thirds of a phone's picture) become 1 band of 80px (72px
  with a mouse): the time as 1 label, "0:12 / 2:19", on the left, the
  other buttons on the right, and the scrubber on its own full-width
  line along the bottom. The "/" is hidden from screen readers. Play
  moves to a 48px disc with a dark backing, centred in the picture
  above the band (clear of a top bar when there is room); it is the
  same button, so there is no second play control. While the controls
  are hidden during playback, a thin progress line stays along the
  bottom edge (`--lb-media-progress`, kept by LB.Media). When a crowded
  row would wrap, LB.Media drops the total time (`.lb-media--tight-1`),
  then both times (`.lb-media--tight-2`). Wider players and audio
  players keep their layouts. Intentional visual change.
- **Video top bar on phones, menu-button hover.** In the phone band
  the optional top bar stays 1 row of 32px buttons with 20px icons and
  slimmer pills (2 wrapped rows of 40px buttons took 116px of a 190px
  16:9 picture and the play disc landed on them). When that row still
  overflows, LB.Media hides its left group (`.lb-media--top-tight`;
  like / dislike in the demo), as YouTube's phone player does. When the
  picture is too short for the disc between the top bar and the band,
  play goes back to the start of the band's row (`.lb-media--no-disc`),
  and a thumbnail-size row that still wraps drops mute
  (`.lb-media--tight-3`). On every video player the menu buttons
  (captions picker, ⋮) take the round, see-through hover of the other
  video buttons instead of the page's grey menu chip.
- **Video loading ring, captions clear of the controls, forced
  colours.** While a video waits for data, a ring turns around the play
  button (the centre disc on phones) and the controls stay up
  (`.lb-media--waiting`; slower under reduced motion, as `.lb-spinner`).
  While the controls show, each showing caption without a position of
  its own sits just above them, and drops back to the bottom when they
  hide; cues the captions file positions itself are left alone. In
  forced-colours mode the bars get a plain Canvas ground, the phone band
  sits at the bottom with play back in its row, and the scrubber, thumb
  and progress line take system colours (they had vanished). The
  media-player demo video now has `crossorigin="anonymous"`, without
  which its English and Spanish subtitle files never loaded.
- **Fullscreen on iPhone.** iPhone Safari cannot put a page element
  into fullscreen, so the fullscreen button now opens the phone's own
  video player there (`webkitEnterFullscreen`). Older Safari uses the
  prefixed fullscreen API.

## [1.24.0] — 2026-11-13

Minor: under Theme Editor presets the accent line (selected tab, active
nav, selected card, "today") now holds 3:1 against the page, tab labels
keep one text colour and the tab underline slides. Intentional visual
changes. Slot engine 1.1.0. No new tokens and no renames.

- **Accent line holds 3:1 in generated themes.** Under a Theme Editor
  preset or a custom brand colour, `--lb-border-accent` (the selected
  tab underline, active nav bar, selected card and media card, "today"
  marker, drag-over borders) was the pale 200 wash in light mode
  (1.3:1 against the page) and walked toward the page in dark mode. It
  now takes the filled accent's step and steps toward more contrast
  until it clears 3:1 against the page, in both modes and in the second
  and third accent slots. The default theme is unchanged. The slot
  engine is now 1.1.0 with a new `computeAccentBorderStep`, and the
  contrast audit checks "selected indicator on page" (at least 3:1).
- **Tab labels keep one text colour.** The selected tab's label and
  icon no longer take the accent colour. They use the default text
  colour like the other tabs, and the underline alone marks the
  selected tab.
- **Tab underline slides.** On each change `LB.Tabs` slides the
  underline from the previous tab to the new one (transform only,
  `--lb-animation-dur-gentle`, picking up mid-slide on quick clicks).
  Reduced motion and `data-lb-motion="off"` move it at once. The line
  is now the selected tab's `::after`, drawn over the same reserved
  bottom border, so tab sizes don't change and it still shows without
  `lb.js` and in forced-colors mode.

## [1.23.0] — 2026-11-12

Minor: 17 new outlined icons from Lucide 1.72.0 (281 in the set, was
264). Nothing removed, no new tokens and no renames.

- **3 new outlined icons: `lightbulb`, `trophy`, `bone`.** From Lucide
  1.72.0, unchanged, in the set's format (267 icons, was 264).
- **14 more outlined icons.** `award`, `medal`, `graduation-cap`,
  `book-open`, `quote`, `handshake`, `route`, `milestone`, `wrench`,
  `pen-tool`, `gamepad-2`, `wallet`, `shopping-bag` and
  `building-complex`, also from Lucide 1.72.0 (281 icons). Lucide
  renamed `building-2` to `building-complex`, so the set ships the new
  name and the loader resolves `building-2` to it, as it does for the
  circle family.

## [1.22.0] — 2026-11-06

Minor: disabled controls keep the normal pointer (a visible change) and
every `lb-*` event now bubbles (a change to event behaviour); popovers
size to their content and tab sets can nest. No new tokens and no
renames.

- **Disabled controls keep the normal pointer.** The 35 disabled-state
  rules in components.css showed `cursor: not-allowed`, a prohibition
  sign that reads as an error; they now set `cursor: default`, as
  disabled controls do in the operating system. The disabled look is
  unchanged. A blocked week-view calendar slot also lost its hover
  tint: the `[disabled]:hover` reset repainted it with the bookable
  slot's colour. The slot's hover now skips disabled slots and both
  reset rules are gone.
- **A popover on a small trigger is no longer stuck at 200px.** The
  panel sat inside its trigger's host, so it shrank to the host and
  stopped at `min-width: 200px`: behind an icon button a 3-sentence
  note became a tall, narrow box. `.lb-popover` now has
  `width: max-content`, so the panel takes its content's width up to
  the existing 320px cap (200 × 126 became 320 × 86). Content laid out
  in a row is measured as one line, so the gallery's button menus now
  stack in `.lb-stack` and keep their size. `LB.Popover`'s edge shift
  also keeps the panel inside the nearest clipping ancestor, not only
  the screen; the data-table filter and the composer trays at phone
  width were cut by 9 to 24px before. The popover page has a new
  info-note example.
- **Tab sets can nest.** `LB.Tabs` took every `.lb-tab` and
  `.lb-tab-panel` under its root, nested sets included: the outer
  set's 2nd tab pointed at the inner set's 1st panel, and clicking an
  inner tab cleared the outer selection and showed the wrong panel.
  Each set now takes only its own tabs, tab list and panels (paired by
  order, as before), so a set inside another set's panel runs on its
  own. No markup change. The tabs page has a nested example.
- **Every `lb-*` event now bubbles.** 24 events, dispatched from 32
  places in lb.js, did not bubble, so 1 delegated listener could not
  serve components rebuilt on each data load (a pager redrawn with
  every table page). They now bubble like `lb-select-change` and the
  browser's `change`: `lb-accordion-change`, `lb-tab-change`,
  `lb-modal-open`/`-close`, `lb-sheet-open`/`-close`,
  `lb-dropdown-change`, `lb-menu-select`, `lb-slider-change`,
  `lb-page-change`, `lb-datepicker-change`, `lb-banner-dismiss`,
  `lb-number-change`, `lb-file-error`/`-added`/`-removed`,
  `lb-cmdk-select`/`-open`/`-close`, `lb-segmented-change`,
  `lb-list-active-change`, `lb-table-select`/`-sort`/`-expand`.
  Listeners on the component itself and capture listeners fire once,
  as before. A listener on an outer component now also hears a nested
  one of the same kind, so compare `e.target`.

## [1.21.1] — 2026-11-06

Patch: wide content in an open accordion panel is no longer cut off.
No new tokens and no renames.

- **Wide accordion content is no longer cut off.** Since v1.18.0 an
  open panel is a grid, for its height motion, and content that cannot
  shrink widened the grid's column past the panel. A row with a long
  label and 4 badges in a 260px panel took 486px, and a code block with
  a long line took 725px; the panel's `overflow: hidden` cut both, and
  the code block could not scroll. `.lb-accordion__panel-inner` now has
  `min-width: 0` in the motion rule, so the content takes the panel's
  width, as it always did with reduced motion.

## [1.21.0] — 2026-11-06

Minor: the header's hide on scroll no longer restyles the whole page on
every frame, and companion bars follow it through a new attribute,
`data-lb-header-follow`. No new tokens and no renames.

- **Header hide on scroll no longer restyles the whole page every frame.**
  `lb-header--autohide` wrote `--lb-header-visible` on `<html>` on every
  frame the bar moved, and a value on the root restyles every element:
  on a phone (CPU slowed 4x) a consumer site's home page had 44 to 54 slow
  frames per scroll run, now 0. A companion sticky bar now follows when
  marked `data-lb-header-follow` (with `top: var(--lb-header-visible,
  0px)`): it gets the value on itself every frame and eases with the
  bar's settle. `<html>` gets the value only once the bar is at rest. A
  bar that read it from `<html>` while scrolling needs the attribute.
  The bar's height is measured on resize, no longer read every frame.

## [1.20.1] — 2026-11-06

Patch: count-up no longer flashes a number's final value before it
counts. No new tokens and no renames.

- **Count-up no longer shows the final number first.** A number kept
  its written value until 40% of it was in view, then dropped to 0 and
  counted, so a number low in a tall block (a card's points) scrolled
  in showing "584" and fell to 0 a moment later. It now shows its start
  (0, in its format) when it comes within a quarter screen of the
  viewport, above or below, and still counts at 40% in view. A number
  the page never scrolls near keeps its written value, so find in page
  still works.

## [1.20.0] — 2026-11-06

Minor: count-up keeps a number's format, the accordion chevron turns
with its panel (a visual retune, 100ms was a bug), and 2 new timing
settings (`--lb-count-up-dur`, `--lb-card-zoom-dur/-ease`). No new
tokens and no renames.

- **Count-up keeps a number's format.** `data-lb-count-up` counted
  every run of digits on its own, so "2,000+" read "1,0+" while it
  counted, "+4.5%" counted the 4 and the 5 apart, and a year counted up
  from 0. A number with thousands marks or decimals now counts as 1
  value and keeps its format at every step; the marks follow the page
  `lang` (2,000 and 4.5 in English, 2 000 and 4,5 in Swedish). A year
  (1900–2099 in 4 plain digits) stays as written, and so does anything
  inside `data-lb-count-up="off"`. A number inside a sentence holds its
  final width while it counts, so the line no longer moves. New:
  `--lb-count-up-dur` on the number or a container sets the pace
  (default 1100ms), not a token.

- **Reveal: `--lb-reveal-step` reads a `calc()` value.** lb.js read
  the step as plain text, so a step written on the tokens
  (`calc(var(--lb-duration-50) * 2)`) fell back to 50ms. The CSS engine
  now resolves it, and the new `--lb-count-up-dur` the same way.

- **Accordion: the chevron turns with its panel** (visual retune,
  review before bumping). Its own rule (200ms) never applied, because
  the generic disclosure chevron rule outranked it, so it turned in
  100ms, and a site rule on `.lb-accordion__chevron` lost the same way.
  It now runs on the panel's timing (300ms open, 200ms close) and its
  hooks: `--lb-accordion-dur`, `--lb-accordion-dur-close` and
  `--lb-accordion-ease` slow the chevron too. Instant under reduced
  motion and `data-lb-motion="off"`. Other disclosure chevrons keep
  100ms.

- **Card media zoom: a pace of its own.** `.lb-card--media-zoom` ran on
  the expressive tokens it shares with the full-screen menu and modal,
  so a site that wanted a slower zoom had to write its own rule. New:
  `--lb-card-zoom-dur` and `--lb-card-zoom-ease` on the card, a section
  or `:root` (default 700ms on the expressive curve, unchanged), the
  same kind of setting as the reveal and accordion ones, not tokens.
  `data-lb-motion="off"` still wins over them.

## [1.19.0] — 2026-11-05

Minor: a visual retune of the accordion (20px under an open answer, was
32px) and a 160px floor for the media player's progress bar on one row
(`--lb-media-bar-min`). No new tokens and no renames.

- **Accordion: 20px under an open answer, was 32px** (visual retune,
  review before bumping). With 8px between question and answer, 32px
  under it read as an empty gap after short answers; both consumer sites
  had cut it to 20px. Sites that set `.lb-accordion__panel-inner
  { padding-bottom: var(--lb-size-5x) }` can delete that rule. The close
  motion still runs the padding to 0.

- **Media player: the progress bar keeps at least 160px on one row.**
  v1.18.1 switched a player to 2 rows only when one row overflowed, so
  a full playlist player still showed a 64px to 160px bar just above
  that point (on one site: window 650px to 745px, controls 568px to
  663px with a mouse). `LB.Media` now measures the row with the bar at
  a 160px floor and stacks when that row would not fit. Move the floor
  with `--lb-media-bar-min` on the player or a parent.

## [1.18.1] — 2026-11-05

Patch: the media player no longer overflows a player 481px to 615px
wide, and the last 2 raw easing curves now read their token. No new
tokens and no renames.

- **Media player: no more overflow between 481px and 615px.** The
  2-row narrow layout started at a fixed 480px, but how wide 1 row must
  be depends on the controls a page includes and on the button size.
  Previous, play, next, shuffle, repeat, mute and volume need 616px with
  48px touch buttons (568px with a mouse), so such a player overflowed
  its box by up to 135px on small tablets, split windows and narrow
  columns. `LB.Media` now measures the row and adds `.lb-media--stacked`
  when it would overflow, which gives the same 2 rows as a phone. Players
  that fit keep their single row; `--compact` and `--card` are unchanged.
- **Toast and command palette entry easing** now read
  `--lb-animation-ease-expressive-in` instead of a raw `cubic-bezier`,
  so a theme that changes the token changes them too. Same curve by
  default, no visible change.

## [1.18.0] — 2026-11-05

Minor: motion control. `data-lb-motion="off"` and `"custom"` at any
scope with `LB.motion(el)`, scroll reveal and accordion timing hooks,
accordion motion, and reduced-motion fixes (skeleton, toast, 2 smooth
scrolls). No new tokens and no renames.

- **Accordion motion** (new): a panel opens and closes by its height
  (a grid row from 0fr to 1fr) while its content fades in and settles a
  few px, 300ms open and 200ms close; reopening mid-close reverses. The
  close waits for the motion before the panel takes `[hidden]`, so a
  closed panel still leaves the tab order and the accessibility tree.
  Instant under reduced motion and `data-lb-motion="off"`. Timing of its
  own with `--lb-accordion-dur`, `--lb-accordion-dur-close` and
  `--lb-accordion-ease`. The Theme Editor and the calendar list use it
  too (finding 49).

- **Scroll reveal timing** (new): `--lb-reveal-dur`, `--lb-reveal-ease`
  and `--lb-reveal-step` on `:root`, a section or one block give the
  reveal its own pace, falling back to the expressive tokens and the L2
  stagger, so a site can slow the reveal without slowing the full-screen
  menu and modal that share those tokens. lb.js now reads the stagger at
  the block, not only on `<html>`, and a 0ms step is honoured (it fell
  back to 50ms). `data-lb-motion="off"` still wins (finding
  48).

- **Custom overlay motion** (new): `data-lb-motion="custom"` on an
  overlay, or around it, stops the built-in entry and exit of modals,
  sheets, drawers, menus and lists, popovers, toasts and the command
  palette, and nothing else. The leaving classes are still added and the
  close still waits for whatever animation the site puts on them, so a
  site's own curtain or rise needs no `animation: none` overrides. Each
  of those 35 animations reads its name through one private property the
  attribute switches. Documented with an example on the Animation page
  (finding 47).

- **Motion off switch** (new): `data-lb-motion="off"` on `<html>`, a
  section or one component makes every letbe-ds motion inside it
  instant. CSS points the L2 durations and the stagger at
  `--lb-duration-0`; lb.js skips its exit waits, the lightbox glide, the
  scroll reveal and count-up, the media title marquee and smooth
  scrolls. Overlays still open, close and return focus, and overlays the
  script moves under `<body>` (lightbox, colour picker, calendar
  popover, chat menus) take the mode of the element that opened them.
  Repeating indicators follow their reduced-motion rules (the spinner
  turns slowly; shimmer, pulse and the streaming caret stop). The
  user's `prefers-reduced-motion` always applies. New Motion control
  section with a live demo on the Animation page.
- **`LB.motion(el)`** (new API): `'off'`, `'reduce'` or `'full'` for the
  motion at `el`, so a site's own scripts can follow the same switch;
  `LB.inheritMotion(overlay, opener)` for overlays a script moves under
  `<body>`.
- **Reduced motion** (fix): the skeleton shimmer now stops under
  `prefers-reduced-motion` (it had no rule); the form's scroll to the
  first error and Show more's scroll back on collapse no longer scroll
  smoothly when motion is reduced; a dismissed toast now leaves through
  `.lb-toast--leaving` on the motion tokens (it ran a hard-coded 200ms
  slide in script, even under reduced motion).
- **Motion tokens everywhere** (fix): the media player's transitions and
  3 chat transitions moved from L1 values and raw milliseconds onto the
  L2 motion tokens (same speeds), so theme retiming and the off switch
  reach them.

## [1.17.0] — 2026-11-05

Minor: danger and no-entry icons (`skull`, `ban` and their filled
pairs) and the `llms-full.txt` reference. No new tokens and no renames.

- **Danger and no-entry icons** (new): `skull` and `ban` (a circle with a
  diagonal bar), Lucide originals like the rest of the outlined set, and
  solid `skull-filled` and `ban-filled` beside the other filled status
  glyphs. 264 icons (15 filled).
- **llms-full.txt** (docs): a companion to `llms.txt` with every
  component's usage notes in full (markup, class combos, modifiers,
  events, API), so AI tools find the complete reference by the name
  they look for. Generated by `scripts/build-llms.js` from
  `components/meta.json` in the same run as `llms.txt`, so the two
  can't disagree; `llms.txt` points to it.

## [1.16.0] — 2026-11-05

Minor: links inside sentences, a 2-line narrow media player, volume
hidden on touch screens, card linked pictures and a plain footer, a
drawer tools slot, content text in the default ink and a value-first
stat (from the consumer findings). No new tokens and
no renames.

- **Link in running text** (new): `lb-link lb-link--inline` is a plain
  inline link for use inside a sentence. It wraps word by word (the sized
  link is one unbreakable box that drops whole to the next line, leaving
  a short line and lone punctuation behind) and takes the sentence's
  font, size, weight and line height, so it fits a lead, a heading or a
  caption. `--subtle` stacks. Write its icon straight after the last
  word: the icon keeps a gap, stays out of the underline and can't wrap
  onto a line of its own. New "In running text" section on the Link page
  (finding 45).
- **Link icon nudge** (fix): the arrow nudge moves the icon's SVG instead
  of the slot, so it also runs in `--inline`. No visible change for sized
  links.
- **Icons** (fix): `LB.initIcons()` trims the loaded SVG, so a file's
  trailing newline no longer lands in the slot as a text node.
- **Media Player, narrow layout** (visual): at 480px of player width or
  less the times move onto the scrubber's line (current · scrubber ·
  duration, the Playbar shape) and the line below holds only the
  buttons, transport left and the rest pushed right. With the times on
  the button line, Shuffle, Repeat, Speed or the volume wrapped onto a
  third line on a 390px phone (worse with 48px touch buttons). No markup
  change; `--compact` and `--card` keep their layouts.
- **Media Player, no volume on touch screens** (new):
  `lb-media--no-volume-touch` drops mute and the volume slider only where
  the primary pointer is touch (`pointer: coarse`), in CSS. A site no
  longer toggles `--no-volume` from a `matchMedia` script, so a slow
  phone never paints the controls first.
- **Card, linked picture** (fix + docs): the media box may hold a link
  around the picture (`.lb-card__media > a > img`). The link fills the
  box and draws its focus ring inside (the box clips), and
  `--media-zoom` now zooms a linked picture too, and also while a link
  inside the card has keyboard focus. New demo on the Card page
  (finding 43).
- **Card, plain footer** (new): `.lb-card__footer--plain` drops the rule
  and the top padding, so a single action sits under the content
  (finding 51).
- **Header, drawer tools** (new): `.lb-header__drawer-tools` holds a
  control beside the close in a drawer head (a theme switch, a language
  picker) together with the close, spaced like the bar's actions. Both
  two consumer sites already wrote this class themselves; it is
  now part of the design system. Shown in the full-screen menu demo
  (finding 52).
- **Content text in the default ink** (visual): the accordion panel
  (`.lb-accordion__panel-inner`), the sheet body (`.lb-sheet__body`) and
  the popover body (`.lb-popover__body`) hold the component's content, so
  they now use `--lb-fg-default` instead of `--lb-fg-muted` (the sheet
  body turned everything inside it grey). Labels and meta stay muted by
  design: card description, stat label, footer link, breadcrumb,
  description list term (finding 46, in part).
- **Stat, value first** (new): `.lb-stat--value-first` leads with the
  number and sets the label under it as a sentence-case line in the
  body type, the big-number form for landing and portfolio pages. Write
  the value first in the markup; label-first markup still shows the
  number first. Stacks with `--compact`. New section on the Stat page
  (finding 50).

## [1.15.0] — 2026-11-05

Minor: floating toolbar, 6 icons, counts on app shell items, File
Uploader without a list, React docs, and the disabled button counter fix
(from the consumer findings and the library review). No new tokens and
no renames.

- **Using letbe-ds with React** (docs): README and llms.txt say how to
  load and start lb.js in a framework that renders the DOM, which parts
  lb.js owns after init, and how to read and drive them (finding F6).
- **Floating toolbar** (new): `.lb-toolbar--floating` puts the toolbar on
  the overlay surface as a compact bar over a canvas, map or image
  preview (zoom, fit, tools). Pure CSS: the page positions it and owns
  what the buttons do; `role="group"` + `aria-label`, clusters split with
  `.lb-divider--vertical`. Demo on the Library page (finding F1).
- **File Uploader without a file list** (new): `.lb-uploader__files` is
  optional. Leave it out for an "open a file" flow: no rows render and
  `lb-file-added` still carries the `File` (it used to stop initialising).
  New demo "Open a file — no list" (finding F2).
- **File Uploader input after the dropzone** (docs): the documented
  markup puts `.lb-uploader__input` after the dropzone, where the
  runtime used to move it, so frameworks that render the DOM aren't
  surprised. An input inside the dropzone is still moved out. The page
  states the boundary: the dropzone is the drop target; dropping
  anywhere in the window is app code.
- **Counts on app shell items** (new): a trailing `.lb-counter` inside
  `.lb-shell__item` (`--subtle` for a neutral count) now hides on the
  collapsed icon rail and comes back while peeking, like Navigation's
  collapsed badge. No new class (finding F4).
- **6 icons for viewer and editor UIs** (new): `zoom-in`, `zoom-out`,
  `hand`, `frame`, `layers`, `folder-open`, Lucide originals like the rest
  of the outlined set (finding F3). 260 icons.
- **Button counter dims with a disabled button** (fix). The per-type
  counter colours won on `:disabled`, so a disabled primary showed a
  white pill with a violet digit on a grey button. On a disabled (or
  `aria-disabled`) button the pill now takes the button's disabled ink
  and the digit its fill: `fg-muted` on `bg-disabled` for filled types,
  `action-fg-ghost-disabled` with `fg-inverse` for neutral, subtle and
  ghost. No new tokens.

## [1.14.1] — 2026-11-04

Patch: Sheet focus trap and three Color Picker fixes. No API, token or
markup changes.

- **Sheet keeps focus inside while open** (fix). The regular `LB.Sheet`
  (not peek) locked scroll and focused its close button but never
  trapped focus, so Tab walked out of the `aria-modal` sheet to the page
  behind the scrim. `open()` now uses the shared focus trap, like Modal
  and the peek sheet. It holds until the exit has played, survives a
  re-open mid-exit, and focus returns to the opener on close.
- **Color Picker redraws on presets and the eyedropper** (fix, since
  v1.0.0). A preset click or an eyedropper pick changed the value and
  fired `lb-color-change`, but the surface, sliders, fields and active
  preset kept showing the old colour (typing a hex only looked right
  because leaving the field redraws). Every value change now redraws
  before it emits.
- **Color Picker emits the colour it shows** (fix). `lb-color-change`
  and `getValue()` truncated the RGB channels, so some colours came out
  one step off (`#22c55e` emitted as `#21c55e`). They round now, and the
  RGB fields match the hex field.
- **Popover Color Picker shows its eyedropper icon** (fix). The popover
  panel is built off-page, so its eyedropper button rendered as an empty
  box. The picker now loads its own icons.

## [1.14.0] — 2026-11-04

Minor: the peek bottom sheet (value-deck sheet-peek). No new tokens.

- **Peek sheet** (new): `.lb-sheet--peek` on a `.lb-sheet--bottom` makes
  a sheet that never leaves. Collapsed, only its `.lb-sheet__bar` shows,
  docked at the bottom (a button holding a title, an optional
  `.lb-sheet__bar-meta` and a `.lb-sheet__bar-icon` chevron), and the
  page stays fully usable: no scrim, no focus trap, no scroll lock, the
  body is inert. The bar or `open()` expands it as a modal dialog (scrim,
  focus kept inside, page locked, `role="dialog"` + `aria-modal` only
  while open); Esc, the scrim or the bar collapses it and focus returns
  to the bar. `--lb-sheet-peek-height` sets the open height (default:
  the full screen, with square top corners there). Same `lb-sheet-open`
  / `lb-sheet-close` events and `open()` / `close()` / `isOpen()`.

## [1.13.0] — 2026-11-04

Minor: the value-deck findings. Ghost controls work on any surface
(5 L1 + 3 L2 alpha colour tokens, owner-approved), menus can't be
clipped, the board gains a stacked layout and page menu items, plus a
large button and edge-aware tooltips. Visual changes: disabled ghost
buttons lose their grey box, menus sit 4px below their trigger,
tooltips keep to one line. No consumer markup has to change. Plugin
registration pending (PLUGIN-HANDOFF 39, a blocking alpha fix first).

- **Ghost controls work on any surface** (new tokens, owner-approved).
  The ghost background pointed at the page colour, so on a tinted
  surface (board lanes, the vertical nav, raised panels) every ghost
  button, icon button, nav item and pagination button showed a box, and
  its hover vanished. New L1 `--lb-transparent` and 4 see-through
  neutral washes (`--lb-neutral-alpha-900-4` / `-900-11` for light,
  `--lb-neutral-alpha-50-5` / `-50-13` for dark); new L2
  `--lb-bg-transparent`, `--lb-bg-translucent`,
  `--lb-bg-translucent-strong`. Ghost rest is now transparent, hover
  and pressed are see-through: identical on the page ground, visible on
  any tint. Every hover that shares the ghost hover token (list rows,
  dropdown options, tree rows, nav items, calendar days) gains the same.
  Plugin registration pending (PLUGIN-HANDOFF 39, blocking alpha fix).
- **Disabled ghost buttons have no fill** (visual change): a clear
  button with disabled text, instead of the grey box every disabled
  variant shared. Uses the existing `action-bg/fg-ghost-disabled`.
- **Counter on ghost / neutral / subtle buttons**: the digit now uses
  `--lb-fg-inverse` (no change in light, a step lighter in dark) — the
  old binding would have gone invisible with the transparent ghost.
- Removed the media player's local "transparent ghost" override; the
  tokens cover it now.
- **Menu is never clipped** (fix, value-deck board-menu-clip). `LB.Menu`
  opened the panel `position: absolute` under the trigger, so a card
  (`overflow: hidden`) or a scroll area (a board lane, a table wrap) cut
  it off and its last items couldn't be reached. The panel now opens in
  the browser's top layer (Popover API; older browsers keep the old
  drop), stays in place in the DOM, sits 4px below the trigger (was
  0px, the Select list's gap), flips above when there's more room,
  stays inside the viewport, and closes quietly when its trigger
  scrolls out of sight.
- **Menu alignment option**: `data-lb-menu-align="end"` on the wrapper
  (or `--lb-menu-align: end` from CSS) lines the panel up with the
  trigger's right edge. Replaces the five `left: auto !important;
  right: 0 !important` overrides in the media player and the board.
- **Menu items added after init now work** (fix). Item clicks are
  delegated and roles are re-applied on every open, so rebuilt items
  (the board's "Move to" list after a move, the media player's quality
  and caption lists) select and close like authored ones. Before, after
  the first board move every card menu lost its menu roles and stayed
  open after choosing "Move to". Rows get `role="none"`, separators
  `role="separator"`.
- The Color Picker's floating panel and Menu share one placement helper.
- **Board: move icons** (fix, value-deck board-move-icon). The "Move to"
  items asked for `corner-down-right`, which the icon set doesn't ship
  (a 404 on every card menu). They now show where the card goes:
  `arrow-left` / `arrow-right` by column order, `arrow-up` /
  `arrow-down` on a stacked board.
- **Board: page items in the card menu** (new behaviour, value-deck
  board-menu-extend). The board rebuilt the whole card menu on every
  refresh, wiping anything a page added. It now owns only its "Move to"
  group (`data-lb-board-own`); items a page puts in the same menu, in
  the card markup or appended later, stay after a separator and fire
  `lb-menu-select` on the kebab wrapper.
- **Board: no drag from form fields** (fix, value-deck board-field-drag).
  A pointer down in a `textarea`, `select`, `label` or editable text on
  a card no longer starts a drag (was only `button, a, input`).
- **Board: card menu visible on touch** (fix, value-deck
  board-kebab-touch). The kebab, the non-drag move path, was hidden
  until hover on every device. It now hides only where a mouse can
  hover (`(hover: hover) and (pointer: fine)`); touch screens always
  show it.
- **Large button** (new, value-deck btn-large): `.lb-btn--large`, 48px
  (`--lb-size-12x`) with the action-l type role, for a screen's main
  thumb action. Pairs with `.lb-icon-btn--large`.
- **Tooltips fit near edges** (new behaviour, value-deck tooltip-end).
  A bubble centred on a trigger near a panel or screen edge ran past it.
  As it opens, `LB.Tooltip` now slides the bubble inside the nearest
  clipping container or the viewport (`--lb-tooltip-shift`) and the
  arrow stays on the trigger. Automatic, so no `--start` / `--end`
  classes and no markup change.
- **Tooltips keep to one line** (fix, visual): the bubble sits in a
  trigger-sized wrap, so it wrapped word by word ("Tooltip / on / top").
  It now takes `width: max-content` up to the existing 15rem cap.
- **Stacked board** (new, value-deck board-stacked): `.lb-board--stacked`
  puts the lanes in a column at full width, for side panels and phones.
  Lanes grow instead of scrolling; drag auto-scroll follows the nearest
  scrolling parent (`LB.edgeAutoScroll` now treats the page scroller's
  edges as the viewport's); keyboard ↑↓ carry a grabbed card into the
  lane above or below; move arrows point up/down. The move group is
  rebuilt as a card menu opens, so switching the class at runtime needs
  no `refresh()`.
- Board lanes without a footer get a bottom inset (was 4px).

## [1.12.0] — 2026-11-04

Minor: the Kbd keycap component, and a keyboard layer on the gallery
(⌘K command palette, single-key shortcuts with an off switch, Esc to
close the theme editor). No new tokens.

- **Gallery keyboard layer (letbe.design).** ⌘K / Ctrl+K opens a command
  palette built on `LB.CommandPalette`: recent pages, actions (theme
  editor, dark or light, copy a theme link, export / copy / import theme
  tokens, GitHub, shortcuts), the current page's sections and every page.
  Single keys outside text fields: `/` search, `E` theme editor, `D` dark
  or light, `[` `]` previous / next page, `?` the shortcuts dialog (with a
  switch to turn single keys off, WCAG 2.1.4). Esc closes the theme
  editor (`LetbeThemeEditor.isOpen()` added). Hints: a ⌘K keycap in the
  sidebar search, `E` in the Theme Editor button's tooltip,
  `aria-keyshortcuts` on the controls; nothing shows on touch screens.
- **Kbd** (new, pure CSS): `<kbd class="lb-kbd">` — a mono keycap on
  the strong neutral fill for shortcut hints. The command palette footer
  now shares its recipe (no visual change).
## [1.11.0] — 2026-11-04

Minor: completes the expressive motion tier with an exit curve and a
stagger step (1 L1 + 2 L2 tokens, owner-approved). Motion change: the
full-screen menu and modal close on the expressive exit; cascades step
by 50ms. Plugin registration pending (PLUGIN-HANDOFF 37).

- **Expressive tier completed** (new tokens, owner-approved). L1
  `--lb-ease-emphasized-accelerate` (0.3, 0, 0.8, 0.15) and L2
  `--lb-animation-ease-expressive-out`, the exit that pairs with
  `ease-expressive-in`; L2 `--lb-animation-dur-stagger` (→ 50ms), the
  gap between items in a cascade.
- **Motion change:** the full-screen menu and full-screen modal now
  close on the expressive exit (300ms, `dur-slow`; the modal's backdrop
  fades over the same time so it no longer cuts the exit short). The
  menu-link cascade and scroll reveal both step by `dur-stagger` (scroll
  reveal was 100ms apart, now 50ms).
## [1.10.0] — 2026-11-04

Minor: the expressive motion tier (3 L1 + 3 L2 tokens, owner-approved)
and the motions it now drives. Motion change: the full-screen menu and
modal, scroll reveal and card media zoom run at 700ms on the emphasized
curves (was 300ms). Plugin registration pending (PLUGIN-HANDOFF 37).

- **Expressive motion tier** (new tokens, owner-approved). L1
  `--lb-duration-700`, `--lb-ease-emphasized` (0.83, 0, 0.17, 1) and
  `--lb-ease-emphasized-decelerate` (0.16, 1, 0.3, 1); L2
  `--lb-animation-dur-expressive`, `--lb-animation-ease-expressive` and
  `--lb-animation-ease-expressive-in`. For large surfaces and content
  arriving, never for UI feedback (`duration.500` stays the longest UI
  duration).
- **Motion change:** the full-screen phone menu (fade + link stagger),
  the full-screen modal entry, scroll reveal and card media zoom now run
  on the expressive tier (700ms) instead of `dur-slow` (300ms). Theme
  them by re-pointing the L2 aliases.
## [1.9.0] — 2026-11-04

Minor: new components and motion from the consumer
findings — Carousel, Description List, Icon List, scroll reveal and
count-up, button press / media zoom / arrow nudge, list exit motion.
Motion change: buttons now give a little under the pointer (off under
reduced motion). No new tokens.

- **Icon List** (new, pure CSS): a short content list where each line
  starts with an icon (plan features, product features, pros and cons). The
  icon sits on the first line at the text's size and takes the text ink
  or a status ink (`__icon--success|warning|danger|muted`); sizes follow
  the type scale (default body-m, `--large` body-l, `--xlarge`
  heading-xl).
- **Description List** (new, pure CSS): label and value rows on a native
  `<dl>` — terms in the label role (muted), values in body ink; stacked,
  `--inline` (term column beside the values, stacks on phones) or
  `--grid` (div-grouped pairs side by side), `--large` values in
  heading-m, `--ruled` rules above and below.
- **Motion polish** (all off under reduced motion). Buttons and icon
  buttons give a little under the pointer (`scale: 0.97` on the
  individual property, so it composes with any transform; the DS owns
  the transition list). `.lb-card--media-zoom` (opt-in) eases a card's
  picture in 3% on hover or focus. Direction arrows in `.lb-link__icon`
  (`arrow-up-right`, `arrow-right`) nudge 2px the way they point.
- **Select, Multi-Select and Phone lists close with motion** (they open
  with it already): the list lifts and fades out before it goes, through
  `LB.playExit`; re-opening mid-exit is safe. The list entries now honour
  reduced motion too.
- **Scroll reveal** (`data-lb-reveal`, core runtime): a block rises a
  little and fades in the first time it scrolls into view; blocks that
  arrive together are staggered. Hidden only when motion is welcome and
  lb.js (or your head script) has set `html.lb-reveal-on`; opacity and
  `translate` only, as a keyframe animation so the element keeps its own
  transitions; focus shows a block at once; print shows everything.
  `data-lb-count-up` counts a number up on view (the final value is what
  assistive tech reads). `LB.Reveal.show(el, instant)`. Carousel loop
  jumps show their twins without a second reveal.
- **Carousel** (`LB.Carousel`, core runtime, new gallery page). A row
  that pages one item per click on native scroll-snap (swipes and
  trackpads simply scroll it), with an optional endless loop
  (`data-lb-carousel-loop`, inert aria-hidden clones folded back to the
  middle set) and a `--cards` row where the next card peeks in. A row
  that fits stays still and hides its controls; without loop the arrows
  disable at the ends. APG carousel semantics, a polite "n of N" status,
  ←/→ while focus is inside, no glide under reduced motion. Emits
  `lb-carousel-change`; `next()`, `prev()`, `goTo(i)`, `refresh()`.

## [1.8.0] — 2026-11-04

Minor: header, media and content additions from the
consumer findings. No new tokens.

- **Header fill hook** `--lb-header-bg` (unset by default, like
  `--lb-header-max`): set it on `.lb-header` to change the bar's fill at
  rest and scrolled, e.g. a `color-mix()` with transparent for a bar a
  page background shows through.
- **Hide-on-scroll header** (`.lb-header--autohide`, with `--sticky` or
  `--floating`): the bar follows the window scroll up as you read down,
  comes back on the way up, settles shown or hidden at rest, and is
  always back for the drawer, for Tab (before focus moves) and near the
  top. It moves the sticky `top`, not a transform, so the fixed drawer
  inside keeps working. Companion sticky bars follow through
  `--lb-header-visible` on `<html>` or the `lb-header-autohide` event.
- **Media player shuffle and repeat buttons.** `[data-lb-media-shuffle]`
  makes Next and auto-advance pick a random track not yet played this
  round (repeat on: a new round starts; off: playback stops), Previous
  walks back through what was played; `[data-lb-media-loop-toggle]` flips
  repeat-all. Both use `aria-pressed` with the Playbar's accent styling;
  `setShuffle()` / `getShuffle()` on the instance.
- **Table `<caption>` and text tables.** A `<caption>` inside `.lb-table`
  is styled (start-aligned above the table, caption-m in the default
  ink, lined up with the first column); `.lb-table--text` top-aligns
  every cell for reading tables with multi-line cells.
- **Previous / next card pair.** `.lb-card__nav-icon--start` (a leading
  chevron, content padded on the left, nudges left on hover) and
  `.lb-card--media-right` (the mirror of `--media-left`) make the
  "previous" card the mirror of the "next" one; the Card page shows the
  pair in a labelled `<nav>`.
- **Avatar `--xlarge`** (64px, `--lb-size-16x`, heading-m initials) for a
  profile header or a portrait beside a large heading.
- **`lb-media--no-volume`** drops mute and the volume slider (touch
  screens, where iOS ignores a page's volume).

## [1.7.0] — 2026-11-04

Minor: forms, icons and flags from the consumer findings, plus a fix
for a 1.5.0 regression (sticky headers behind an open overlay). Visual
change: brand icons that were still outlined are now filled logos. No
new tokens.

- **Fix: sticky headers stay put while an overlay is open.** The 1.5.0
  scroll lock also hid `<body>` overflow, which turns the body into a
  scroll container and threw a sticky header off screen behind a modal or
  drawer. The lock now hides only `<html>` (the viewport) and adds the
  body only on sites where the body itself is the scroller.
- **Brand icons are all filled logos** (visual change). `instagram`,
  `facebook`, `youtube` and `github` now ship the filled Simple Icons
  glyphs, `linkedin` and `twitter` the filled Bootstrap Icons ones (Simple
  Icons no longer carries them); they were the old outlined Lucide
  shapes, so a social row mixed outlines and solid logos. Names unchanged.
- **Flags: the full ISO 3166-1 set.** 78 flags added (250 in all: every
  ISO 3166-1 alpha-2 code plus XK), so territories such as FO, AX, GL,
  GI, VA and XK no longer render blank in Flag, Bar List or a country
  list. Same circle-flags source and shape; `scripts/fetch-flags.js`
  now vendors the full ISO list.
- **Icons and flags on Select and Multi-Select options.** An option may
  carry `"flag": "se"` (ISO code, DS flag set) or `"icon": "name"`; it
  shows before the label in the popup row, on the Select trigger and in
  the Multi-Select pill (`.lb-select__icon`, `.lb-chip__icon`).
- **Phone is form-native.** `data-lb-name` renders a hidden input that
  submits the full number in E.164 (`+46701234567`, empty while no
  number is typed); `data-lb-required` is announced; `data-lb-country`
  sets the starting country; `setError(msg)` / `clearError()` drive the
  error skin and message (typing clears it, LB.Form uses the same
  element); a form reset returns to the starting country. `getValue()`
  and `lb-phone-change` gain `e164`.
- **`LB.observe(root)`** (opt-in): initialises markup added after load
  automatically (MutationObserver, idempotent init per added subtree,
  icon injections ignored); returns a stop function. README and llms.txt
  now say that later markup needs `LB.init(container)` or this.
- **Public `open()`, `close()` and `isOpen()`** on Select and
  Multi-Select instances (was only the private `_show()`).

## [1.6.0] — 2026-11-04

Minor: overlays and motion, from the consumer
findings. Modal, Sheet and the header drawer animate in and out on
existing motion tokens, with the leaving classes as hooks; a full-screen
modal and a full-screen phone menu; the lightbox gains open/close motion,
a size glide between images, swipe and video. Motion change: dialogs now
stay on screen for their exit (about 150ms) after `close()`; listen for
`lb-modal-close` / `lb-sheet-close` instead of reading styles right after
the call. No new tokens.

- **Overlays animate in and out** (motion change). Modal: the backdrop
  fades and the dialog rises in on every open; `close()` adds
  `.lb-modal-backdrop--leaving`, waits for its exit (fade plus a short
  drop), then hides and fires `lb-modal-close`. Sheet slides back out
  (`.lb-sheet-root--leaving`), the header drawer slides out with its scrim
  fading (`.lb-header--drawer-leaving`). Each leaving class is a hook:
  style it and the close waits for your animation. The helper is public
  as `LB.playExit(el, leavingClass, done)`. Reduced motion: no entry or
  exit, closes stay instant (Sheet's entry slide now honours it too).
  `isOpen()` on Modal and Sheet; re-opening mid-exit cancels the exit.
  `LB.alert` dialogs leave the DOM on every close path (Esc included).
- **Full-screen modal** (`.lb-modal--fullscreen`): the dialog takes the
  whole screen on every size, with no card chrome on the page surface.
  Its header row is the site header's row (it reads `--lb-header-pad-y`,
  `--lb-header-pad-x`, `--lb-header-max`), so the title sits on the brand
  and the close on the menu toggle.
- **Declarative modal opener**: `data-lb-modal-open="#id"` on any link or
  button opens that modal, no page script; it gets
  `aria-haspopup="dialog"`, focus returns to it on close, and modifier
  clicks on links still open a new tab.
- **Full-screen phone menu** (`.lb-header__drawer--full`): the drawer
  covers the screen with its head on the bar's row (brand on the brand,
  close on the menu button), the page names large and centred, actions
  at the foot with the primary first. Fades in with a short link
  stagger, fades out on close; reduced motion skips both.
- **Drawer footer slot** (`.lb-header__drawer-footer`): a row at the foot
  of either drawer for social links or legal lines.
- **Large icon button** (`.lb-icon-btn--large`, 48px with a 32px icon) for
  a social row that carries the weight of the text beside it.
- **Lightbox motion and swipe.** Opening: the backdrop fades in while
  the frame waits unseen for the photo (at most 4s), then rises in at its
  final size and the photo fades in. Between images the frame glides to
  the new size while the image, caption and count fade (it no longer
  jumps). Closing plays the Modal exit. Swipe steps on touch screens (50px
  or a quick flick; the image follows the finger) with
  `touch-action: pan-y pinch-zoom`, ignoring edge gestures, second
  fingers and a zoomed page. Linked images prefetch on hover, touch or
  focus. Reduced motion: all instant, swipe still steps.
- **Video in the lightbox.** A video link (`.mp4`, `.webm`, `.ogv`, `.mov`,
  `.m4v`, or `data-lb-type="video"`) opens in the same viewer as a muted,
  looping `<video controls playsinline>` sized like an image, playing
  while shown (not under reduced motion), paused on step and close. The
  thumbnail is the poster unless `data-lb-poster` is set; mixed image and
  video groups navigate as one; swipes leave the video's control bar alone.
- **Fix:** pages with lightbox links no longer log a false "controller is
  not loaded" warning when `lb-lightbox.js` is loaded.

## [1.5.0] — 2026-11-04

Minor: fixes from the consumer findings, plus two
small API additions they needed (`LB.lockScroll`/`LB.unlockScroll`, the
`--lb-header-pad-y`/`-x` properties) and one visual change (the 40px
modal close). No new tokens. Deletable consumer workarounds are named
per item in each site's letbe-ds-findings.md.

- **Fix: ticks visible in list checkboxes.** A selected Multi-Select row
  painted its tick in the row's text colour, which equals the primary
  fill in themes whose primary action is the default ink; the tick now
  takes the checkbox's own ink (`--lb-action-fg-primary-default`).
- **Fix: `lb-multi-select-change` bubbles**, like `lb-select-change` and
  `lb-chip-toggle`, so one container listener hears every field.
- **Fix: LB.Form focuses the first error in page order**, not in check
  order (inputs, then phone, then pickers).
- **Fix: the selected tab scrolls into a sideways-scrolled tab list**
  (phones, arrow keys, deep links). Only the list scrolls, never the page.
- **Fix: the header drawer head sits exactly over the bar.** The bar and
  the drawer now share `--lb-header-pad-y` / `--lb-header-pad-x` (unset
  by default, like `--lb-header-max`), so the brand and close button no
  longer jump when the phone menu opens; shrink-on-scroll moves both.
  Set the properties on `.lb-header` to change the bar padding.
- **Fix: the header drawer never flashes open before the script runs.**
  The canonical markup now carries `hidden`, and an uninitialised drawer
  stays closed in CSS.
- **Fix: modal scroll lock holds when `html` has an overflow.** Modal,
  Sheet and Command palette locked only `<body>`, which does nothing once
  a site sets any overflow on `<html>` (e.g. `overflow-x: clip`). Every
  overlay, the header and shell drawers included, now shares one lock on
  `<html>` and `<body>`, kept until the last overlay closes. Public as
  `LB.lockScroll(owner)` / `LB.unlockScroll(owner)` for your own overlays.
- **Fix: a preselected playlist track is the current track.** The player
  now reads the track the markup marks (`aria-current`, `--active`, or the
  one whose `data-src` the media already loads), so Next, Previous and
  auto-advance work before the first click.
- **Fix: the narrow media layout keeps its right-hand controls right**
  when a page hides mute and volume: the push now sits after the duration
  instead of on the mute button.
- **Fix: the phone lightbox fills the screen once the address bar hides**
  (`100dvh`, with a `100vh` fallback line; was `100svh`).
- **Modal close is a 40px icon button** (visual change). Canonical markup
  is now `<button class="lb-icon-btn lb-icon-btn--ghost lb-icon-btn--medium
  lb-modal__close">`, so the close matches the dialog's other icon
  controls; the lightbox renders it that way, which brings its 21px X up
  to the size and ink of its arrows. A bare `.lb-modal__close` from older
  markup gets the same 40px ghost look, so no dialog close stays under
  the 24px WCAG 2.2 minimum target.

## [1.4.0] — 2026-09-15

Minor: two new pieces both consumer sites had to build at site
level, one stepper variant, and two small fixes. No new tokens.

- **Lightbox** (`LB.Lightbox`, opt-in `js/components/lb-lightbox.js`).
  Any `<a href="image" data-lb-lightbox>` opens in an image viewer
  composed over the canonical modal anatomy: a dialog that hugs the
  image, caption headline + subline (`data-lb-caption`/`-sub` →
  figcaption → alt), 1-of-N counter, prev/next + arrow keys wrapping
  through the group, cross-fade (off under prefers-reduced-motion),
  blurred backdrop, full screen on phones. Group by a shared attribute
  value or a `[data-lb-gallery]` container. Modal owns focus trap,
  scroll lock, Esc, backdrop-click; modifier clicks and no-JS keep the
  plain link. No loader or zoom bundled.
- **Show More** (`LB.ShowMore`, core runtime). `data-lb-show-more="N"`
  collapses a grid to N rows of its rendered column count and reveals
  the rest via your own button (`data-lb-show-more-for`), wired with
  aria-expanded/controls and a swapped label; phone row override,
  scroll-back on collapse, ResizeObserver recompute, consumer-hidden
  tiles respected. Ships a `[data-lb-show-more] > [hidden]` rule so a
  tile's own display (inline styles included) never beats the collapse.
- **Stepper dots** (`.lb-stepper--dots`): 12px content-free track —
  filled complete/active, outlined upcoming, caption labels; the dot
  corner binds `radius.interactive`, so dots follow the theme's
  square/round preset.
- **Fix: focus trap ignores untabbable elements** (shared by Modal,
  Sheet and the new Lightbox) — hidden controls can no longer become
  trap edges that let Tab walk out of a dialog.
- **Fix:** `bar-chart-3` icon name aliases to the shipped `bar-chart`;
  the chat context-budget meter no longer throws on `getRatio()`.

## [1.3.0] — 2026-09-15

Minor: forms become a first-class surface — the custom pickers submit
like native controls and the DS ships the validation behaviour its
error skin always implied. No new tokens. Deletable consumer
workarounds: hidden-input mirroring, hand-rolled required checks and
validators around DS selects/datepickers.

- **Select is form-native.** `data-lb-name` renders a hidden input that
  submits with the form; `data-lb-required` announces the state;
  `getValue()` and side-effect-free `setValue(v)` land on the instance
  (the legacy `.value` setter routes there — it no longer fires change
  events or steals focus); `setError(msg)`/`clearError()` drive the
  existing error skin plus a `.lb-field__error` message with the
  standard alert icon and aria wiring; errors clear on selection and
  the field follows its form's reset. `lb-select-change` now bubbles.
- **DatePicker (input variant) is form-native.** `data-lb-name` renders
  hidden mirror(s) — `name-start`/`name-end` in range and week modes;
  `data-lb-format` picks the submitted serialization (`iso` default,
  LOCAL dates — no UTC shift; `epoch`; or a `formatValue(date, mode)`
  option; time mode submits `HH:MM`). Same `getValue`/`setError`/
  `clearError`/required/reset surface as Select; the trigger now also
  returns to its placeholder when a form reset clears the selection.
- **`LB.Form` — validation behaviour, thin by design.** Opt in with
  `data-lb-validate`: on submit it enforces required/email/url on
  native inputs, 6–15 national digits on the phone composition,
  required state on DS selects and datepickers, and — because
  `novalidate` silences the browser — every other native constraint in
  the form via the control's own localized message. Errors render the
  existing skin, the first invalid field is focused and scrolled into
  view, fields clear live as the user types or picks, and reset wipes
  the slate. Validation runs in the document capture phase, so consumer
  submit listeners only ever see submits that passed; `onValid`
  receives them explicitly. Sanitization and sending stay yours.

## [1.2.0] — 2026-09-15

Minor: one new public API (`LB.setFlagBasePath`), a theme-proof active
state on the header, and the library now owns its own box model. No new
tokens. Deletable consumer workarounds: flag-path rescue listeners,
select-trigger truncation rules, and dropdown-list `box-sizing`
patches.

- **Header: the active page is never colour-only.** Themes may map the
  selected ink to the default ink (mono themes do), which used to leave
  the current page indistinguishable. `--active` now draws an underline
  bar in the header bar and the vertical-nav treatment (selected fill +
  left bar) in the drawer — same non-colour signal family as nav and
  tabs.
- **lb-\* owns border-box.** Components always assumed border-box, but
  only the docs shell's reset delivered it — consumer pages without a
  global reset hit content-box overflow (dropdown options painting a
  horizontal scrollbar, select triggers overflowing their wrap). A
  scoped word-boundary reset at the top of components.css fixes every
  case at once; the deliberate content-box spots (grouped avatar,
  switch track, datepicker grids) are unaffected.
- **Select: long option labels truncate** with an ellipsis on the
  one-line trigger instead of wrapping it taller; the full label is
  mirrored into the trigger's `title`.
- **CDN-hosted assets resolve on the CDN.** The icon and flag path
  detectors kept only the script's pathname, so a CDN-hosted `lb.js`
  404'd its flags on the consumer's own domain. Both now use the script
  origin, and `LB.setFlagBasePath` ships as the escape hatch symmetric
  with `setIconBasePath`. (Icons load via `fetch()` — a foreign asset
  host must send CORS headers; jsDelivr does.)
- **tokens/README.md** documents the emitted custom-property names and
  the underscore→hyphen transform (`size.0_5x` → `--lb-size-0-5x`),
  including why a wrong spelling fails silently inside `calc()`.

## [1.1.1] — 2026-09-15

Patch: mobile overflow fixes across the library — no new tokens, no new
APIs, no markup changes required by consumers. Two known site-level
workarounds this release makes deletable: hiding the media player's
volume slider on phones, and any page-level transport-row wrap rules.

- **Media player: phones get a real narrow layout.** The compact
  container query moved from 320px (which real ~340–410px phone players
  never triggered, overflowing the box) to 480px of player width, and
  the reflow keeps the desktop shape: scrubber on its own line, then one
  line — play + times left, mute + volume right, the volume slider
  flexing between 48px and its desktop width as the smallest piece.
  `--video` hides the slider in the narrow layout (its row can't hold
  one on a phone line); the mute button stays as the sound control.
  Touch targets: coarse pointers still grow the transport buttons to
  48px.
- **Table: no more sideways page scroll on phones.** The wrap is now the
  containing block for the absolutely-positioned visually-hidden column
  labels, which used to stretch the page from inside scrolled-out
  columns.
- **Navigation: the horizontal bar scrolls in place** when its items
  can't fit a narrow screen, with the active-page underline and focus
  rings intact (the bottom hairline is now an inset shadow so the
  scroller can't clip it — pixel-identical rendering).
- **Tabs and segmented controls scroll in place** when their labels
  overflow, per the visible-when-overflowing scrollbar policy; the
  segmented focus ring moved inset so the scroller can't cut it.
- **Popover clamps into the viewport on open** — a panel centered on a
  trigger near the screen edge no longer renders half off-screen; its
  max-width also caps at the viewport minus gutters.
- **Inline datepicker scrolls its fixed grid in place** on narrow
  containers (time mode excluded — its dropdowns need the overflow).
- **Fields cap at their containing block**, so the phone input's wide
  country trigger + dial code composition fits small screens.
- **letbe.design defaults to dark mode** (site pages only — nothing a
  library consumer inherits).

## [1.1.0] — 2026-09-02

Minor: two dormant extra-accent slots (new token names, additive), the
two-face typography default (token values changed, no names), and the
shared slot engine. The full slot program is live across all three tools —
letbe.design's theme editor, the letbe tokens Figma plugin (which vendors
`js/slot-engine.js` byte-identical at ENGINE_VERSION 1.0.0), and the
Community library (components bound, dormant violet until themes fill
slots).

- **Shared slot engine.** The brand/accent math (OKLCH ramp, remap,
  measured planner, value-fill pick, pair audit) now lives in a pure,
  DOM-free `js/slot-engine.js` (`window.LetbeSlotEngine`, `ENGINE_VERSION`)
  that the theme editor consumes and the Figma plugin vendors verbatim —
  one engine, two tools, same bytes. Slot "filled" detection is structural
  (accent-N refs actually wearing their own identity) instead of
  presence-based — a hand-made `brand-N` palette without retargets now
  correctly reads dormant, a deliberate hand-retarget reads filled and is
  never overwritten by normalization, and re-filling over an existing
  palette warns before regenerating. Imported themes prefill each slot
  picker from the stored seed (`$extensions["design.letbe"].seeds`), not
  the snapped 500 step.
- **Fix: brand-engine dark picks for light seeds (WCAG).** For seeds whose
  lightness snapped to step ≤400, the dark-mode walk inverted: ink landed on
  the dark side (2.1:1-class text) and washes on the light side — affecting
  the accent slots AND the slot-1 brand knob (latent since the engine
  shipped; every preset snaps ≥500 and is byte-identical after the fix,
  except Ink's two dark washes which move one step darker — strictly more
  contrast). Dark ink is now measured (first stop clearing 4.5 vs the dark
  page and its own wash), washes always walk the dark side with a ≥700/≥900
  floor. Verified across seeds snapping 200–900: all accent manifest pairs
  pass both modes (worst 4.53). The editor now re-runs those pairs live
  after every slot fill/clear AND import, surfacing failures as a toast —
  themes exported by the older engine carry baked bad picks, so re-fill the
  slot from its seed after updating; exports now persist seed hexes in
  `$extensions["design.letbe"].seeds` to make that possible.
- **Second and third accent slots.** `accent-2` and `accent-3` ship as
  pre-provisioned, dormant L2/L3 vocabulary — per slot: 10 semantic roles
  (both themes) mirroring the accent family, 12 `action.*-accent-N-*`
  tokens mirroring primary's shape, and a `.lb-btn--accent-N` variant.
  **Visual delta: none** — dormant slots alias the same stops as accent
  (and the theme editor keeps them mirrored under a branded slot 1), so
  the new variants render identical to primary until a theme fills the
  slot (Theme Editor → Color: one seed color; ramp, roles and button text
  derived and contrast-measured in both themes; ✕ returns the slot to
  dormant). Focus never follows the extra slots. Doctrine: "Accent is a
  signal" gains the "up to two extra signals" amendment (README). 14 new
  WCAG pairs join the generated contrast receipt (78 total).
  Compatibility: older exports import cleanly (dormant slots are
  normalized to mirror the imported accent); a theme exported *with a
  filled slot* needs a letbe-ds build that knows the `brand-2`/`brand-3`
  palettes — this release or later.

- **Typography — two-face default.** `typography.family.display` and
  `.heading` now alias `{font.family.2}` (the headline face);
  `typography.family.action` moves to `{font.family.1}` — buttons share the
  text face, as every shipped preset already assumed. **Visual delta: none**
  — slot 2 ships the same Inter stack as slot 1, so nothing changes until a
  brand picks a headline font. Themes exported earlier carry their own full
  mapping and are unaffected. Slot semantics: 1 = text face, 2 = headline
  face, 3 = mono.
- **Theme editor.** The role→slot map is a first-class section (no longer
  collapsed under "Advanced"), slot captions derive live from the effective
  mapping, and the `code` role joins the map (all 7 L2 family roles
  editable). Presets shed their now-redundant family mappings.
- **Monospace micro-UI follows the code role.** Six spots (datepicker time
  colon, color-picker hex/number inputs, code-block title, calendar times)
  re-bind from the L1 slot to `--lb-typography-family-code` — identical
  rendering by default; remapping the code role now moves them too.
- **Typography page.** Missing specimens added (heading-xs/2xs, overline,
  code s/m/l); the role→slot table gains the code row and an overline note.

## [Unreleased → v1.0.0]

First public release. What ships:

- **Tokens**: 3-tier DTCG architecture (`tokens/source-tokens.json` → generated
  `theme.css`), ~500 tokens, native light/dark, responsive S/M/L typography modes,
  8-group/28-style type ramp (incl. overline + code tiers). Role-prefix doctrine
  is documented and normative — `bg-*` surfaces and fills, `fg-*` ink (text and
  icons), `border-*` boundaries; the prefix names what the pixel *is*, not the CSS
  property that draws it. Accent is a signal, not a skin: neutral at rest, accent
  only for primary action, links, selection, focus and value-display fills — the
  latter via the `bg.*-value` role family, tuned against its track rather than
  against text.
- **Components**: ~60 component families — forms, overlays, navigation, data viz
  (stat/sparkline/bar-list/donut/bar-chart/line-chart), media player, timeline,
  chat, command palette, tree, calendar, data table (density/search/filters/
  column visibility/resize/pinning/expansion/chunked append), kanban board
  (menu-move + pointer drag + keyboard, WCAG 2.5.7-first), toasts (four status
  variants plus a neutral actionable flavor carrying one Undo action).
- **Templates**: header, footer, auth (6 flows), app shell (3 styles + peek rail),
  AI chat, library view, inspector, playbar, composer dock, data-table view,
  dashboard (incl. the Store-overview commerce skeleton).
- **Theme editor**: live token editing across every gallery page — brand colour
  (a measured brand engine plans the whole primary interaction chain in both
  modes), radius, strokes, type slots and role map, viewport preview — with
  eight out-of-the-box presets (Letbe, Mono, Neon, Candy, Terra, Ocean,
  Editorial, Ink), each contrast-verified in both themes. Themes travel four
  ways through one import path: file (Import/Export), clipboard (Copy/Paste),
  link (`#theme=…`), and the Figma plugin round-trip.
- **Accessibility, with receipts**: every meaningful token pairing measured in
  both themes and published in `tokens/CONTRAST.md` (regenerated on every token
  change, exit-code-gated); every gallery page passes axe-core with zero
  violations; every component page carries an "a11y (built in)" paragraph whose
  claims are verified against the source. Interaction models are built to spec:
  dragging alternatives, focus-trapped drawers, live-region announcements,
  labelled comboboxes, reduced-motion opt-outs, undo over confirmation for
  reversible actions.
- **Documentation**: every component, chart and template page carries the same
  triad — intro, a11y, Usage — plus live code samples; `components/meta.json`
  is the machine-readable inventory (name, description, usage for all 80
  entries) that generates the landing page and `llms.txt`; the About page and
  the Token Architecture page carry the reasoning behind the system.
- **Principles**: no build step, zero dependencies, pluggable engines (the DS
  ships chrome/state/events; you bring data layers, virtualizers, AI models,
  streaming engines), accessibility-first interaction models throughout.
- **Media**: demo tracks and the brand film are served from the companion
  `letbe-media` repo via CDN (also MIT); the gallery ships only its own images.
