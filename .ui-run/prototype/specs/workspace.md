# Design Spec: Workspace > Overview screen (Module 2)

## Source
- Prototype page: `prototype/Workspace.dc.html` (loads `prototype/workspace-app.jsx`, React in-browser). Scope: the Overview screen only (`OverviewDashboard`, lines ~3909-4883 of workspace-app.jsx) plus the chrome that renders around it on that screen (`TeamStoresHeader`, `NavTabs`, `AccountMenu`, and the condensed `StoreCard`).
- Prototype URL: `http://localhost:5173/Workspace.dc.html?brand=prolook&auth=native-connected`
- Extraction method: coded prototype, rendered in headless Chrome at 1440 (and 768, 375, 1280, 1920 for checks); computed styles and boxes read from the DOM; styles that are literals in the JSX are exact. Every value below is `prototype` (exact) unless marked `estimated`.
- Captures: `.ui-run/prototype/captures/` (`ov-1440-full.png`, `ov-768-fold.png`, `ov-375-fold.png`, `st-*.png` state captures, `dump.txt` full computed dump).
- Prototype read: yes. Handlers read from source and exercised in the browser (scope dropdown, card hover, row hover, sort, chart hover, Day/Month/Year, account menu, empty state via the Tweaks panel).
- Extraction date: 2026-11-27.
- Page frame at 1440 viewport: 1440 x 2919 (the page scrolls; height depends on data).

## Project conventions
Mode is `new`, but the lead's brief asks to inspect the build location. `build/` does not exist yet, so nothing is built and every token and component below is `NEW`. Proposed layout in `build/prototype/` (developer decides final structure within the standard):
- Token file `styles/_variables.scss`, mixins `styles/_mixins.scss`, partials under `components/`, `layouts/`, `pages/`, `responsive/` per standard section 4. Breakpoint mixins: `tablet` (768) and `mobile` (375); the prototype defines none.
- Naming kebab-case. The repo's existing `styles/` and `src/workspace/` (Vue pipeline from other runs) are not the build and are not mapped here.
- Later pages (Landing, Marucci Workspace, Workspace Mobile) share this token set and the shared pieces flagged "shared" in Components.

## Layout
Reading order, desktop 1440:
1. `header` (sticky, top 0, z-index 50), full width, 92px tall (91px content + 1px bottom border), white, padding 0 40px, flex, items stretch. Left: brand link (logo image 46.1x38, 1x28 divider, "TEAM STORES" wordmark). Then `nav` with three tabs. Far right: account menu button.
2. `main` area: flex child filling the rest, background `#fbfbfc`, padding `28px max(32px, calc((100% - 1376px)/2)) 80px`. Content max width 1376px, centered once the viewport exceeds 1440 (at 1920 the content spans x=272 to 1648; at 1440 x=32 to 1408; the row is 1376 wide). Content blocks in order, all full content width:
   1. Page heading row (flex, space-between, align flex-end, margin-bottom 24): title block left; actions right (gap 12): Add Store button, store-scope dropdown, search field.
   2. "Frequently Visited" shelf (margin-bottom 20): label row, then a horizontal row of 300px-wide cards (gap 12), horizontal scroll when they overflow (5 cards = 1548px > 1376, so the 5th is clipped and scrolls; thin scrollbar).
   3. "Performance summary" label row (padding-top 8, margin-bottom 10).
   4. KPI grid: 4 equal columns, gap 16, margin-bottom 16.
   5. Stack of four full-width panels (flex column, gap 16): Revenue & Dealer Profit, Top Performing Stores, Active Ordering Windows, Roster Bank. The Roster Bank panel also has margin-top 16 (so 32px visual gap above it; last gap in the stack is 16 + 16).
3. No footer on this screen.

Screen-level behaviour: no page-in animation (the prototype names `pageIn` but no keyframes exist, so nothing animates). Root min-width is 1280px (see Breakpoints).

## Dimensions
All at 1440 viewport, `prototype`.
| Element | Width | Height | Position or alignment | Size class | Source |
|---|---|---|---|---|---|
| Header | 1440 | 92 (incl. 1px border-bottom) | sticky top | fluid width, fixed height | prototype |
| Brand logo img | 46.1 | 38 | x=40, vertically centered | fixed height, auto width | prototype |
| Brand divider | 1 | 28 | between logo and wordmark | fixed | prototype |
| Wordmark "TEAM STORES" | 148 | 23.8 | | content | prototype |
| Brand link total | 235 | 91 | x=40 | content | prototype |
| Nav | 361.2 | 91 | x=319 (brand link right edge 275 + margin-left 44) | content | prototype |
| Nav tab OVERVIEW / STORES / EARNINGS | 126.5 / 102.8 / 123.9 | 91 each | gap 4 | content, padding 0 18 | prototype |
| Account button | 66 | 52 | right edge 1400, vertical center | content | prototype |
| Avatar circle | 36 | 36 | | fixed | prototype |
| Avatar chevron | 16 | 16 | | fixed | prototype |
| Main area | 1440 | 2827 | x=0,y=92 | fluid | prototype |
| Page heading row | 1376 | 61.2 | y=120 | fluid | prototype |
| h1 "Overview" | 479.3 | 33.6 | | content | prototype |
| Subtitle | 479.3 | 19.6 | | content | prototype |
| Add Store button | 121.1 | 40 | | content | prototype |
| Store-scope button ("All Stores") | 143.4 | 42 | | content | prototype |
| Search field | 240 (min-width 240) | 42 (border-box) | | fixed min | prototype |
| Search input | 238 | 40 | fills field | fluid | prototype |
| Search icon | 16 | 16 | absolute, right 12 | fixed | prototype |
| Frequently Visited shelf | 1376 | 247.1 (label row 16.8 + 10 + card row 220.3) | y=205 | fluid | prototype |
| Condensed store card | 300 | 214.3 | flex 0 0 300 | fixed width | prototype |
| Card media area | 298 | 78 (min-height 78) | | fluid | prototype |
| Card logo circle | 42 | 42 | centered | fixed | prototype |
| Card status tag ("Open"/"Draft") | ~40-42 | 20 | absolute top 9 left 9 | content | prototype |
| Card text block | 298 | 83.3 | | content | prototype |
| Card footer | 298 | 51 | | content | prototype |
| Card "Manage Store" button | 278 | 32 | | fluid | prototype |
| Performance summary label row | 1376 | 24.8 | y=472 | fluid | prototype |
| KPI card | 332 | 159.5 | 4 columns, gap 16 | fluid (1fr) | prototype |
| KPI icon tile | 36 | 36 | right in header row | fixed | prototype |
| KPI icon | 18 | 18 | | fixed | prototype |
| KPI trend icon | 15 | 15 | | fixed | prototype |
| KPI Orders chevron icon | 13 | 13 | after label | fixed | prototype |
| Panel (all four) | 1376 | Revenue 608.1; Top Stores 433.1; Windows 637.9; Roster 413.3 | | fluid, height by content | prototype |
| Panel title row | 1326 | 21.7 (43.1 with subtitle) | | content | prototype |
| Scale toggle | 200.8 | 41 | right of title row | content | prototype |
| Toggle segments Day / Month / Year | 55.6 / 71.5 / 59.7 | 31 | | content | prototype |
| Chart KPI tiles (3) | 200 (min-width 200) | 85.5 | gap 12, wrap | fixed min | prototype |
| Chart legend row | 1326 | 41.5 | right aligned, gap 20 | fluid | prototype |
| Legend dots | 9 | 9 | | fixed | prototype |
| Chart SVG | 1326 (container width, tracks resize) | 380 | | fluid x, fixed y | prototype |
| Chart plot area | x 56 to (width-56), y 16 to 336 | 320 | | fluid | prototype |
| Top Stores table head | 1326 | 28.4 | grid | fluid | prototype |
| Top Stores row | 1326 | 65 | grid, first col min 190 | fluid | prototype |
| Row avatar circle | 32 | 32 | | fixed | prototype |
| Progress bars in table (% of total, completion) | 70% of cell | 4 | right aligned | fluid | prototype |
| Ordering window row | 1326 | 131.2 | | fluid | prototype |
| Window avatar | 32 | 32 | | fixed | prototype |
| Raised pill | content (e.g. 117.9-128.4) | 34.2 | right | content | prototype |
| Window progress track | 1326 | 8 | | fluid | prototype |
| Window footer note | 1326 | 33.5 | padding-top 16 | fluid | prototype |
| Roster row | 1326 | 69.7 | | fluid | prototype |
| Roster avatar | 32 | 32 | | fixed | prototype |
| Proposed pill | content | ~25 | | content | prototype |
| Review button | content | ~30 | | content | prototype |
| Store-scope menu | 280 | 259.8 (list max-height 280, scrolls) | absolute, top calc(100% + 8px), right 0, z 60 | fixed width | prototype |
| Scope checkbox | 16 | 16 | | fixed | prototype |
| Scope row avatar | 24 | 24 | | fixed | prototype |
| Account menu | 252 | content (6 rows x ~50) | absolute top 100%, right 0, margin-top -6, z 80 | fixed width | prototype |
| Chart tooltip | ~166.5 (content) | ~69.4 | positioned above hovered point, top -6 within chart box, centered on point | content | prototype |

## Spacing and padding
| Region or element | Padding (t r b l) | Margin | Gap | Token |
|---|---|---|---|---|
| Header | 0 40 0 40 | 0 | brand link gap 20 | NEW spacing |
| Nav | 0 | margin-left 44 (brand to nav) | 4 | NEW |
| Nav tab | 0 18 | 0 | | NEW |
| Account button | 8 2 8 2 | 0 | 12 | NEW |
| Main area | 28 max(32, (100%-1376)/2) 80 | 0 | | NEW |
| Heading row | 0 | 0 0 24 | actions gap 12 | NEW |
| h1 | 0 | 0 0 8 | | NEW |
| Add Store / Scope button | 12 16 | 0 | 8 | NEW |
| Search field input | 12 40 12 16 | 0 | | NEW |
| Shelf wrapper | 0 | 0 0 20 | label row margin-bottom 10; label gap 10 | NEW |
| Card row | 0 0 6 0 | 0 | 12 | NEW |
| Card media | 12 | 0 | | NEW |
| Card tag | 3 8 | absolute 9/9 | | NEW |
| Card text block | 10 12 9 | 0 | name->type margin-top 3; type->context pill margin-top 7 | NEW |
| Card context pill | 3 9 | 0 | 5 | NEW |
| Card footer | 9 10 | 0 | | NEW |
| Card button | 8 12 | 0 | | NEW |
| Performance summary row | 8 0 0 0 | 0 0 10 | 10 | NEW |
| KPI grid | 0 | 0 0 16 | 16 | NEW |
| KPI card | 20 24 | 0 | 16 (rows) | NEW |
| KPI label | 0 | 0 | 8 (label to chevron) | NEW |
| KPI delta line | 0 | 0 | 8; trend icon gap 4 | NEW |
| Panel | 20 24 | stack gap 16 (Roster Bank margin-top 16 extra) | | NEW |
| Panel head | 0 | 0 0 16 | | NEW |
| Panel subtitle | 0 | 4 0 0 | | NEW |
| Scale toggle | 4 | 0 | 2 | NEW |
| Scale segment | 8 16 | 0 | | NEW |
| Chart KPI tile | 16 | 0 | 3.5 (label to value); value row gap 8 | NEW |
| Chart KPI tiles row | 0 | 0 | 12 | NEW |
| Chart legend row | 14 0 10 | 0 | 20; dot to label 7 | NEW |
| Top table head | 0 0 12 | 0 | 12 (columns) | NEW |
| Top table row | 16 0 | 0 | 12 (columns); store cell gap 12 | NEW |
| Right-aligned numeric cells (Orders, Revenue, Avg. Order Value) and their header buttons | 0 24 0 0 | | | NEW |
| Table sort header button | 0 (Orders/Revenue/AOV: padding-right 24) | 0 | 5 (label to arrow) | NEW |
| Pct / completion cell | 0 | 0 | 4 | NEW |
| Window row | 20 0 | 0 | head row gap 12, margin-bottom 16; footer margin-top 12 | NEW |
| Raised pill | 8 16 | 0 | | NEW |
| Panel footnote row (windows, roster) | 16 0 0 | 0 | 8 | NEW |
| Roster row | 16 0 | 0 | 12 | NEW |
| Proposed pill | 4 10 | 0 | 6 | NEW |
| Review button | 7 14 | 0 | | NEW |
| Scope menu header | 12 16 | 0 | | NEW |
| Scope menu list | 8 0 (max-height 280) | 0 | | NEW |
| Scope menu row | 8 16 | 0 | 12 | NEW |
| Account menu row | 15 20 | 0 | 14 | NEW |
| Chart tooltip | 8 12 | 0 | line gap 2/3 | NEW |
| Empty-state Frequently Visited box | 18 22 | 0 | 16 | NEW |
| Empty-state main area (isEmpty) | 28 32 80 | 0 | | NEW |

Token scale to propose: 2, 3, 3.5, 4, 5, 6, 7, 8, 9, 10, 12, 14, 15, 16, 18, 20, 22, 24, 28, 32, 40, 44, 80 (px; use rem). Developer decides naming; the values are what the prototype uses.

## Colors
Existing tokens: none (build empty). All `NEW`; proposed names, values exact.
| Purpose | Element | Figma value (prototype) | SCSS token |
|---|---|---|---|
| Ink / primary text, dark buttons, active segment, chart bars, scope check fill | text, Add Store bg, dark pills | #0e0e10 | NEW: `$color-ink = #0e0e10` |
| Muted text | subtitles, labels | #6b6b72 | NEW: `$color-muted = #6b6b72` |
| Muted light | small captions, search icon, "(updated automatically)" | #9a9aa1 | NEW: `$color-muted-light = #9a9aa1` |
| Page background | main area, root | #fbfbfc | NEW: `$color-page-bg = #fbfbfc` |
| Surface | cards, panels, header | #ffffff | NEW: `$color-surface = #ffffff` |
| Line (panel border, card border, dividers) | | #ececf0 | NEW: `$color-line = #ececf0` |
| Header bottom border | | #e8e8ec | NEW: `$color-line-header = #e8e8ec` |
| Header vertical divider | | #e4e4e7 | NEW: `$color-divider = #e4e4e7` |
| Row divider (table rows, roster rows) | | #f4f4f6 | NEW: `$color-line-soft = #f4f4f6` |
| Dashed gridlines (HTML-style grid, SVG grid) | | #f1f1f3 | NEW: `$color-grid = #f1f1f3` |
| Accent red (active nav, negative trend, current-month bar, Clear link) | | #e1251b | NEW: `$color-accent = #e1251b` |
| Positive green (trend, completion >= 80) | | #1f9d55 | NEW: `$color-positive = #1f9d55` |
| Link blue ("All stores ->") | | #2563eb | NEW: `$color-link = #2563eb` |
| Nav inactive text | | #3f3f46 | NEW: `$color-nav = #3f3f46` |
| Soft fill (icon tile, toggle track bg, card context pill, scope button open) | | #f5f5f7 | NEW: `$color-fill-soft = #f5f5f7` |
| Soft fill 2 (selected scope button bg) | | #f1f1f3 | reuse `$color-grid` or NEW `$color-fill-soft-2` |
| Card media bg, scope row selected bg | | #fafafb | NEW: `$color-surface-tint = #fafafb` |
| Progress track (windows) | | #ececef | NEW: `$color-track = #ececef` |
| Progress fill (windows) | | #5cb924 | NEW: `$color-progress = #5cb924` |
| Raised pill bg / text | | #dcf6e3 / #1f9d55 | NEW: `$color-positive-soft = #dcf6e3` |
| Status tag Open bg / text | card | #d8f5e3 / #1f7a44 | NEW: `$color-open-bg`, `$color-open-text` |
| Status tag Draft bg / text | card | #ebebed / #6b6b72 | NEW: `$color-draft-bg = #ebebed` |
| Status tag On Hold bg / text (state, not on screen with seed data) | card | #fdeecb / #92670b | NEW |
| Status tag Archived (not reachable here) | | #e4e4e7 / #52525b | not needed on Overview |
| Input border, scope default border | | #d8d8de (search), #d4d4d8 (scope button, chart KPI tile border, hover borders) | NEW: `$color-border-input = #d8d8de`, `$color-border = #d4d4d8` |
| Scope active border | | #c4c4c8 | NEW: `$color-border-strong = #c4c4c8` |
| KPI Orders chevron, KPI card hover border | | #c4c4c8 | `$color-border-strong` |
| Roster proposed pill bg / border / text | | #fdf6e7 / #efdcae / #8a5f10 | NEW: `$color-warn-soft-bg`, `$color-warn-soft-border`, `$color-warn-text` |
| Chart revenue line / dot | | #7c3aed | NEW: `$color-chart-revenue = #7c3aed` |
| Chart profit line / dot | | #d97706 | NEW: `$color-chart-profit = #d97706` |
| Chart right-axis tick text | | #b45309 | NEW: `$color-chart-profit-axis = #b45309` |
| Chart axis tick text (left) | | #a4a4ab | NEW: `$color-axis-text = #a4a4ab` |
| Chart x labels | | #9a9aa1 (current: #0e0e10 bold) | `$color-muted-light` |
| Chart hover crosshair | | #d4d4d8 | `$color-border` |
| Chart axis line | | #ececf0 | `$color-line` |
| Chart KPI tile label | | #71717a | NEW: `$color-muted-2 = #71717a` |
| Tooltip bg / text / sub text | | #0e0e10 / #fff / #a4a4ab | tokens above |
| Tooltip revenue / profit values | | #c4b5fd / #fcd34d | NEW: `$color-tooltip-revenue`, `$color-tooltip-profit` |
| Top table completion bar < 80 | | #e0a92b | NEW: `$color-warning = #e0a92b` |
| Progress track in table | | #f1f1f3 | `$color-grid` |
| Row hover bg | | #fafafb | `$color-surface-tint` |
| Card hover border | | #d4d4d8 | `$color-border` |
| Roster Review hover bg / border | | #fff / #d4d4d8 | tokens above |
| Account menu border / item divider / hover bg | | #e8e8ec / #f1f1f3 / #f7f7f8 | `$color-line-header`, `$color-grid`, NEW `$color-hover-bg = #f7f7f8` |
| Scope menu border / header divider / popup shadow | | #e5e5e9 / #ececf0 | NEW `$color-border-menu = #e5e5e9` |
| Scope Clear link | | #e1251b | `$color-accent` |
| Scope unchecked box border | | #c4c4c8 | `$color-border-strong` |
| Avatar colors per store | data driven | store team color (#7c1d2b Jazz, #ec6c2a Rams, #f5b400 Honey Badgers, #1e3a6e Wasatch, #0f766e Bayshore; fallback #1d3a8a) | dynamic style binding (CSS custom property from data), allowed exception |
| Empty state ghost fills | skeleton blocks | #ebebed, #f1f1f3, #f5f5f7, ghost text #c4c4c8, #d4d4d8, #d8d8dc, hint icon bg #fff0ef | NEW: `$color-ghost-*` (see Interaction states: empty) |

Shadows (NEW tokens): card `0 1px 2px rgba(20,20,30,.03)` (shelf card rest); card hover `0 8px 22px rgba(20,20,30,.09)`; KPI hover `0 6px 18px rgba(20,20,30,.07)`; active segment `0 1px 2px rgba(20,20,30,.10)`; scope menu `0 12px 32px rgba(20,20,30,.14)`; account menu `0 16px 40px rgba(20,20,30,.16)`; tooltip `0 6px 18px rgba(20,20,30,.22)`.
Radii (NEW tokens): 4 (checkbox, ghost blocks), 5 (chart bar), 6 (button small, segment, account button), 7 (empty-state secondary button), 8 (buttons, field, chart KPI tile, tooltip), 9 (toggle track, icon tile), 10 (shelf card, scope menu, account menu), 12 (panel, KPI card), 999 (pills, progress, avatars use 50%).

## Typography
Families (NEW tokens): `$font-body` = Inter, system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; `$font-display` = Archivo, sans-serif; `$font-mono` = "JetBrains Mono", monospace. Loaded from Google Fonts (Archivo 400-800, Inter 400-700, JetBrains Mono 400,500). Root: html/body 14px, line-height 1.4 (computed 19.6px), antialiased; `button {font-family: inherit}`; inputs inherit family.
| Role | Family | Weight | Size | Line height | Letter spacing | Token |
|---|---|---|---|---|---|---|
| Wordmark TEAM STORES | Inter | 800 | 17px | 23.8px | .14em (2.38px) | NEW |
| Nav tab | Inter | 800 | 15px | 21px | .08em (1.2px) | NEW |
| Avatar initials (header) | Inter | 800 | 13px | normal | .02em (0.26px) | NEW |
| Page title h1 | Archivo | 800 | 24px | 33.6px | -0.3px | NEW |
| Subtitle | Inter | 400 | 14px | 19.6px | 0 | NEW |
| Add Store / Scope button | Inter | 700 / 600 | 13.5px | normal | 0 | NEW |
| Search input | Inter | 400 | 13.5px | normal | 0 | NEW |
| Section label (Frequently Visited, Performance summary) | Inter | 700 | 12px uppercase | 16.8px | .07em (0.84px) | NEW |
| Section note | Inter | 400 | 11.5px | 16.1px | 0 | NEW |
| Link button ("All stores ->") | Inter | 600 | 13px | normal | 0 | NEW |
| Card status tag | Inter | 700 | 10px | 14px | 0 | NEW |
| Card logo initials | Archivo | 800 | 13.5px | 18.9px | 0 | NEW |
| Card name | Inter | 800 | 13px | 18.2px | 0 | NEW |
| Card type line | Inter | 400 | 11px | 15.4px | 0 | NEW |
| Card context pill | Inter | 600 | 10.5px | 14.7px | 0 | NEW |
| Card button | Inter | 700 | 11.5px | normal | 0 | NEW |
| KPI label | Inter | 700 | 12px uppercase | 16.8px | .07em | NEW |
| KPI value | Archivo | 800 | 32px | 32px (1) | -.01em (-0.32px) | NEW |
| KPI delta / sub | Inter | 700 (delta) / 400 | 12.5px | 17.5px | 0 | NEW |
| Panel title h3 | Inter | 800 | 15.5px | 21.7px | .01em (0.155px) | NEW |
| Panel subtitle | Inter | 400 | 12px | 17.4px (1.45) | 0 | NEW |
| Scale toggle segment | Inter | 700 | 12.5px | normal | 0 | NEW |
| Chart KPI label | Inter | 700 | 12px | 16px | .03em (0.36px) | NEW |
| Chart KPI value | Inter | 700 | 24px | 32px | -.01em (-0.24px) | NEW |
| Chart KPI delta | Inter | 700 | 14px | 20px | .01em (0.14px) | NEW |
| Chart legend | Inter | 600 (400 for "(left axis)") | 12.5px | 17.5px | 0 | NEW |
| Chart axis ticks | JetBrains Mono | 400 | 11px | n/a (SVG) | 0 | NEW |
| Chart x labels | Inter (SVG default) | 400 (700 for last) | 11px (9.5px when > 12 points, Day view) | n/a | 0 | NEW |
| Tooltip title | Inter | 400 | 11px | | 0 | NEW |
| Tooltip values | JetBrains Mono | 700 | 12.5px ("rev"/"profit" suffix 400) | | 0 | NEW |
| Table head | Inter | 700 | 11px uppercase | 15.4px | .05em (0.55px) | NEW |
| Table store name | Inter | 700 | 13.5px | normal | 0 | NEW |
| Table sport | Inter | 400 | 12px | | 0 | NEW |
| Table created date | JetBrains Mono | 400 | 13px | normal | 0 | NEW |
| Table orders / AOV | JetBrains Mono | 400 | 13.5px | normal | 0 | NEW |
| Table revenue | JetBrains Mono | 700 | 13.5px | normal | 0 | NEW |
| Table pct / completion | JetBrains Mono | 400 | 13px (sub "· 53/58": Inter 11.5px muted) | normal | 0 | NEW |
| Table trend | Inter | 700 | 12.5px | normal | 0 | NEW |
| Row avatar initials | Inter | 800 | 11px | 15.4px | 0 | NEW |
| Window name | Inter | 700 | 13.5px | | 0 | NEW |
| Window "N day window" | Inter | 400 | 12px | | 0 | NEW |
| Raised pill | Inter | 700 | 13px | 18.2px | 0 | NEW |
| Window date labels | Inter | 600 | 12.5px | 17.5px | 0 | NEW |
| Footnote rows | Inter | 400 | 12.5px | 17.5px | 0 | NEW |
| Roster team line | Inter | 400 | 12px | | 0 | NEW |
| Proposed pill | Inter | 800 | 11px | | 0 | NEW |
| Review button | Inter | 700 | 12px | normal | 0 | NEW |
| Scope menu header | Inter | 700 uppercase | 12px | | .04em | NEW |
| Scope menu Clear | Inter | 600 | 12.5px | | 0 | NEW |
| Scope menu row text | Inter | 600 | 13.5px | | 0 | NEW |
| Scope row initials | Inter | 800 | 9.5px | | 0 | NEW |
| Account menu item | Inter | 600 | 15px | | 0 | NEW |
| Empty-state title h1 | Archivo | 800 | 27px | | -.01em | NEW |
| Empty-state sub | Inter | 400 | 14px | | | NEW |

Text overflow: card name/type, table store name, window name, roster lines, scope row names use single-line ellipsis.

## Components
All NEW (build is empty). "Shared" marks patterns later pages must reuse.
| Figma component (prototype function) | Project component | Notes |
|---|---|---|
| TeamStoresHeader + NavTabs + brand link | NEW `header` layout (layouts/_header.scss), shared | sticky; Overview/Stores/Earnings tabs; active tab red with 3px underline |
| AccountMenu | NEW component (account-menu), shared | hover and click open |
| Page heading + actions | NEW page partial | |
| Button dark ("Add Store", empty-state CTAs) | NEW `button` (dark variant), shared | |
| StoreScopeSelector | NEW dropdown component (store-scope), shared | multi-select with checkboxes |
| Search field | NEW `search-field`, shared | |
| FrequentlyVisitedShelf | NEW `frequent-shelf` | shelf of cards + empty box |
| StoreCard (condensed) | NEW `store-card` with `--condensed` modifier, shared (full variant is on the Stores page, out of scope) | whole card clickable and inner button |
| StatCard | NEW `stat-card`, shared | Orders variant is a link-like button |
| Panel | NEW `panel`, shared | title, optional subtitle, optional right slot, optional action link |
| SegmentedControl (RevenueScaleToggle) | NEW `scale-toggle` | the prototype's other `SegmentedPills` is not on this screen |
| RevenueProfitChart | NEW `revenue-chart` | SVG chart, data driven, resize aware |
| TopSortHead + leaderboard rows | NEW `leaderboard-table` | sortable, rows clickable |
| OrderingWindowRow | NEW `window-row` | |
| RosterBankRow | NEW `roster-bank-row` | |
| Avatar circle (monogram) | NEW `avatar` (sizes 24, 32, 36, 42), shared | background from data |
| Pill / tag | NEW `pill` / `status-tag`, shared | |
| Progress bar | NEW `progress`, shared | |
| Toast (shown after Customizer menu item) | NEW `toast`, shared | out of scope visually, only triggered here; see Interactions |
| Empty ghost blocks (isEmpty) | NEW `skeleton` | |

## Assets
| Asset | Type | Size | Decorative or meaningful | Alt text | Export path or source |
|---|---|---|---|---|---|
| Brand logo `assets/qx-logo.png` | image | height 38, auto width (46.1) | meaningful (link to Overview; link title "Overview") | "Team Stores" (prototype alt) | `assets/qx-logo.png` (repo root, shared) |
| Customizer glyph `assets/prolook-mark-ink.png` | image | max 19x17 | decorative (label "Customizer" beside it) | "" | `assets/prolook-mark-ink.png` |
| Account avatar chevron | icon (inline svg path "M6 9l6 6 6-6", stroke 2.2) | 16 | decorative | aria-hidden | inline |
| Add Store plus (IconPlus, stroke 2.4) | icon | 16 | decorative | | inline |
| Scope button store icon (IconStore) + chevron (IconChevron, color #6b6b72) | icon | 16 / 15 | decorative | | inline |
| Search icon (IconSearch, color #9a9aa1) | icon | 16 | decorative | | inline |
| Card context clock (IconClock, stroke 2, #9a9aa1) | icon | 11 | decorative | | inline |
| KPI icons: IconDollar, IconReceipt, IconStore, IconWallet | icon | 18 | decorative | | inline |
| Orders label chevron (IconChevronRight, #c4c4c8) | icon | 13 | decorative | | inline |
| Trend icons IconTrendUp / IconTrendDown | icon | 15 (KPI), 14 (table) | decorative, trend also stated in text | | inline |
| Sort arrow (up/down/both, 12px, stroke 2.5, opacity .45 inactive) | icon | 12 | decorative, state in button title | | inline |
| Clock (IconClock) in windows footnote | icon | 14 | decorative | | inline |
| IconBankInbox (stroke 1.8) in proposed pill (12) and roster footnote (14) | icon | 12 / 14 | decorative | | inline |
| Account menu icons: IconUser, IconBag, IconLayers, IconSettings, IconLogout (19, stroke 1.8) | icon | 19 | decorative | | inline |
| Scope check mark (path "M4 12l5 5L20 6", stroke 3.5 white) | icon | 11 | decorative | | inline |
| Store logos on cards | monogram circle (team logo image only if store has one; none in seed data) | 42 | meaningful via store name next to it; image alt "" | | data |

Icon path data is in workspace-app.jsx lines 551-601 and 13577 (read from there; all `viewBox 0 0 24 24`, stroke currentColor, round caps/joins, default stroke 1.6).

## Breakpoints
The prototype has no responsive behaviour for this screen: at 768 and 375 it renders the desktop layout with a root `min-width: 1280px`, so the page scrolls horizontally (scrollWidth measured 1280 at both). The only `@media` rules in the linked stylesheet belong to another screen. Both extra breakpoints are therefore `derived`.
| Breakpoint | Viewport width | Source | What changes versus desktop |
|---|---|---|---|
| Desktop | 1440 | prototype render at 1440 (also read at 1280 and 1920) | Base. Content width follows `max(32px, (100% - 1376px)/2)` gutters. |
| Tablet | 768 | derived (prototype shows desktop layout with horizontal scrollbar, min-width 1280) | Section 8 defaults only: no horizontal page scroll, flexible flex/grid layouts, header and content reflow. Nothing else is specified by the prototype. |
| Mobile | 375 | derived (same) | Section 8 defaults only, plus layout must reflow at 320 without horizontal scroll (section 10). |

## Breakpoint overrides
Every override is `derived`: the prototype supplies no values. The developer applies only the standard's defaults (reflow without horizontal scroll, flexible layout, targets >= 24px / 44px for primary touch actions) and chooses nothing visual beyond what is needed to remove the 1280px minimum width. Rows record only what must change for that.
| Breakpoint | Element | Property | Desktop value | Value at breakpoint | Source |
|---|---|---|---|---|---|
| Tablet, Mobile | Root container | min-width | 1280px | none (fluid) | derived |
| Tablet, Mobile | Whole page | horizontal scroll | present below 1280 | none | derived |
| Tablet, Mobile | All elements | colors, typography, radii, shadows | desktop tables | unchanged | derived |
| Tablet, Mobile | Layout regions (header, heading row, KPI grid, table, chart, rows) | arrangement | single desktop arrangement | reflow to fit width (developer decision within section 8; not specified) | derived |
Open question below asks for the designer's frame or the other team's mobile screens.

### Derived rules, resolved after responsive-qa pass 1 (all `derived`: standard sections 4, 8, 10 only; the prototype is silent)
- Mixin boundaries: `tablet` = max-width 1023px, `mobile` = max-width 743px (the same pair the repo's own stylesheet uses). The two named viewports (768, 375) fall inside them. From 1024 up the desktop rules apply fluidly with the 1280px min-width simply not built (desktop values unchanged); the prototype's horizontal scroll there is not reproduced. No extra breakpoint beyond the two mixins is required. Inside tablet and mobile, change only what no longer fits and keep every other desktop value (colors, type, radii, shadows, paddings of cards and panels).
- a. Chart (mobile and tablet): the 24px target rule does not apply to the chart columns, because they are hover-only zones, not controls (no click, no focus). The page must not scroll horizontally, so the chart stays fluid with no minimum width, shows all points and both axes (left and right) and the current period, and keeps the 380px height. Allowed to fit: shrink the 56px left/right axis margins, and thin the x labels (every other label, current period always shown). The tooltip keeps desktop values and must stay inside the chart box (clamp horizontally). No horizontal scroll container for the chart.
- b. Primary touch actions that need 44px at tablet and mobile: Add Store, store-scope button, search field, Day/Month/Year segments, Manage Store (shelf card), Review, account button, nav tabs, and the Orders KPI card (already larger). Secondary text actions ("All stores ->", Browse stores, sort headers, scope rows, Clear) need at least 24px. The hit area may grow while the drawn size stays the desktop one (padding with offsetting negative margin, or an enlarged pseudo-element hit area), provided neighbouring hit areas do not overlap and the layout does not move.
- c. Header and heading row: keep desktop header padding (40), nav margin (44) and tab padding (18) until they stop fitting, then reduce in that order (nav margin, tab padding, header side padding) only as far as needed. Mobile: row 1 brand + account button, row 2 the three tabs filling the width with 44px targets (nothing hidden, no scroll). Heading row wraps: title block above, actions below (Add Store, scope, search wrap with desktop 12px gap; search takes the remaining row width, min 240 relaxed below that). KPI grid: 4 columns while a card can hold its label and icon tile without clipping (about 194px per card), which holds from 1024; tablet 2 columns; mobile 1 column. Gap 16 stays. Panels keep padding 20 24 (mobile may reduce to 16 only if the content width requires it).
- d. Leaderboard: below 1024 (tablet and mobile) a stacked row layout is accepted. Each row keeps its button/row identity and click behaviour; store (avatar, name, sport) on the first line full width, the seven metrics as label/value pairs beneath (two columns at tablet, one or two at mobile as it fits), the % of total and completion bars and trend retained. Sorting stays available: the column headings become a sort control (the same 8 sort keys, same title/state semantics, same default Revenue desc), at least 24px targets. At 1024 and above the 8-column grid is kept (it fits: first column 190, other seven about 98 at 1024). Windows, roster rows, shelf and footnotes: windows row, roster row (name/subtext left, pill and Review wrap beneath if needed) and the shelf (cards keep 300px width, row scrolls horizontally inside the shelf exactly as on desktop, which is prototype behaviour) are the only region where horizontal scrolling remains.

### Derived rules, QA pass 2 clarifications (final; these supersede the matching wording above)
- a. Tooltip box: the "box" the tooltip must stay inside is the chart panel (the Panel's border box), not the SVG. The tooltip is an overlay and may overhang the SVG into the panel's padding; it must not be clipped, must not widen the page, and keeps at least 8px from the panel's edges. The build's 8px clamp inside the panel is correct; the 15.8px overhang past the 293px SVG at 375 is accepted.
- b. Chart columns are hover-only, as in the prototype: no click, no focus, no tab stops (on touch, a tap fires the same mouseenter emulation the prototype relies on). Revert the focusable buttons: they add tab stops and focus rings the prototype does not have, and the 24px rule is not applied to them (not controls). Optional, no visible change: expose the plotted values to assistive technology as visually hidden text or a data table, without adding focusable elements.
- c. Literal reading confirmed. At tablet and mobile every desktop value stays where it still fits (header padding 40, brand gap 20, nav margin 44, tab padding 18, page gutter 32, card and panel paddings), and is reduced only by the measured shortfall, in this order for the header: nav margin, tab padding, header side padding, brand gap. Fixed mobile values (header padding 16, gaps 12, tab padding 6, gutter 16) are not allowed unless the content is still short after the preceding values have been reduced to the shortfall. Row 1 at 375 is about 6px short, so with the 8px minimum free space of c2 step 3, side padding is (375 - 235.1 - 66 - 8) / 2 = about 33px per side (40 to about 33), keeping gaps and the 32px gutter. The principle (reduce only as much as needed, including the 8px minimum free space) wins over any example figure. The principle (reduce only by the measured shortfall) wins over any example figure. Row 2 tabs: tab padding 18 shrinks only as much as the 3 tabs need to fit the row width. The page gutter 32 stays at 375 (content 311px) unless a component cannot fit, then reduce only that region.

- c2. Header row 1 reduction order and floors (final, replaces the order in c for row 1): (1) header side padding reduces from 40 down to a floor of 16px per side; (2) only if still short, the brand link's gaps (logo to divider, divider to wordmark; desktop 20 each) reduce together down to a floor of 8px; (3) the free space between the brand link and the account button never goes below 8px. At 375 only step 1 is needed (about 33px per side, brand 235.1 + account 66 + 8px free space). At 320 side padding goes to 16px per side and the brand gaps then reduce to (320 - 32 - 195.1 - 66 - 8) / 2 = about 9.45px each, above their 8px floor, so the wordmark does not touch the avatar and there is at least 8px between them. If a width were still short after the floors, report it as an open question rather than going below them. The nav-margin and tab-padding order in c still applies to row 2 and the desktop-to-tablet header.

## Related frames
Coded prototype: there are no sibling frames. Related screens and overlays reached from the Overview (all out of scope except where noted):
| Node id | Name | Role | Opened by | Extracted |
|---|---|---|---|---|
| n/a | Overview empty state (isEmpty) | state | Tweaks panel toggle "Overview empty state" (and "Zero state usability test"), prototype tooling only | yes (see Interaction states) |
| n/a | Store-scope dropdown | overlay | Scope button click | yes |
| n/a | Account menu | overlay | account button hover/click | yes |
| n/a | Chart tooltip | overlay | hover over a chart column | yes |
| n/a | Stores page | separate screen | "All stores ->" links, STORES tab | no, out of scope |
| n/a | Earnings (reports) page | separate screen | EARNINGS tab | no, out of scope |
| n/a | Orders (cross-store Orders) | separate screen | Orders KPI card, account menu Orders | no, out of scope |
| n/a | Store dashboard (home / roster tab) | separate screen | card click, Manage Store, table row, Review | no, out of scope |
| n/a | Create store flow | separate screen | Add Store | no, out of scope |
| n/a | My Account, Stock Vault, Workspace Settings, Logout modal | separate screen / modal | account menu | no, out of scope |

## Interactions
All `prototype` (read from handlers in workspace-app.jsx). Destinations outside the Overview point to the path they will have in the build; names below are the prototype's `screen` ids (developer maps to build paths, leaving a link or button target).
| Frame | Source control | Trigger | Action and navigation | Destination | Transition | Notes |
|---|---|---|---|---|---|---|
| Overview | Header brand link (logo + TEAM STORES), `title="Overview"` | click | `goOverviewHome`: set tab overview, clear league/group, screen overview, bump `overviewKey` (remounts the dashboard: scope, search, sort, scale reset; shelf re-reads visits) and `scrollTo(0,0)` | Overview (inside) | instant | `href="#"`, default prevented |
| Overview | Nav tab OVERVIEW | click | screen overview (no remount, state kept) | Overview (inside) | color .16s, border-color .16s | active: red text + 3px red underline; inactive hover text #0e0e10 |
| Overview | Nav tab STORES | click | open Stores (list, or the `empty` screen when there are no stores) | Stores (outside) | instant | |
| Overview | Nav tab EARNINGS | click | open reports | Earnings (outside) | instant | |
| Overview | Account button | mouseenter / click | opens the menu; click toggles; mouseleave closes after 120ms then 150ms fade | menu overlay | opacity .14s, translateY(-6px to 0) .14s, chevron rotate 180deg .16s | button mousedown sets opacity .55, mouseup 1 (.1s). Escape closes and refocuses the button; outside mousedown and focus leaving close it. `aria-haspopup="menu"`, `aria-expanded`, `title="Account menu"` in prototype |
| Overview | Menu item My Account | click | screen account | outside | instant | closes menu |
| Overview | Menu item Customizer | click | `window.open("https://customizer.prolook.com/","_blank","noopener")` and toast "Opening the PROLOOK Customizer in a new tab..." | external | toast (component in app, out of scope visuals) | |
| Overview | Menu item Orders | click | open cross-store Orders, origin overview | Orders (outside) | instant | |
| Overview | Menu item Stock Vault | click | screen vault | outside | instant | |
| Overview | Menu item Workspace Settings | click | screen wsettings | outside | instant | |
| Overview | Menu item Logout | click | open the Logout confirm modal (built in this run, see Logout modal below); Cancel/Escape/backdrop close it; "Yes, log out" closes it and navigates to the Team Stores landing page (prototype: `Team Stores Landing.dc.html`; build: the Landing Page's path) | modal, then landing (outside) | backdrop fadeIn .18s, panel popIn .2s cubic-bezier(.16,.9,.3,1); close fadeOut/popOut .16s | |
| Overview | Menu items | hover | bg #f7f7f8 | | .1s | |
| Overview | Add Store button | click | `goCreate` (create-store flow) | outside | instant | no hover style |
| Overview | Store-scope button | click | toggle dropdown | overlay | instant | button bg #f1f1f3 and border #c4c4c8 when anything selected; label "All Stores" / store name (1 selected: teamName or storeTitle) / "N stores" |
| Overview | Scope menu row | click | toggle store in scope set; every KPI, chart, table, windows, roster recomputes over the selected stores; "Performance across N selected store(s)" text | in place | instant | checkbox fills #0e0e10 with white check; row bg #fafafb when on; menu stays open |
| Overview | Scope "Clear" (shown only when scope non-empty) | click | clears selection | in place | instant | |
| Overview | Anywhere outside the dropdown | mousedown | closes it | | instant | no Escape handling in prototype |
| Overview | Search field | input | updates `search` state only; value is not used anywhere (no filtering, no submit) | none | none | placeholder "Search Team Stores"; keep as is |
| Overview | Frequently Visited card | click | `onManageStore(id)`: records visit (localStorage `prolook_store_visits_v1`), opens that store's dashboard home tab | Store dashboard (outside) | instant | `title="Open <store>"`, cursor pointer; hover shadow + border change |
| Overview | Card "Manage Store" button | click | same as card (stopPropagation) | outside | | hover: bg #0e0e10, text #fff (.12s) |
| Overview | "All stores ->" (shelf, only when cards exist) | click | open Stores | outside | instant | |
| Overview | Frequently Visited empty box "Browse stores ->" | click | open Stores | outside | instant | only when no ranked stores |
| Overview | Shelf | window focus | re-read visits and re-rank | in place | instant | ranking: seeded visits (24,19,15,9,6,4 by store index, seeded stores only) + recorded visits; top 5; sort by count desc, then last-visit time desc; label "N visits" or "N visits . today / yesterday / Mon D" |
| Overview | KPI card "Orders" (only this card) | click | open cross-store Orders, origin overview | Orders (outside) | transition box-shadow/border-color/transform .15s | `role="button"`, `title="View all orders"`; hover: border #c4c4c8, shadow, translateY(-1px). Other three KPI cards are not interactive |
| Overview | Revenue scale toggle Day / Month / Year | click | sets `moneyScale`; chart and three chart KPI tiles recompute | in place | background .12s, color .12s | active: white bg, ink text, shadow; inactive muted text; default Month |
| Overview | Chart column hover zone (one per data point, full plot height, width = step) | mouseenter / leave | shows crosshair, hover dots (r4, white fill, 2.5 colored stroke) and tooltip; end dots at last point hidden while hovering | overlay | instant | tooltip top -6 within chart box, centered on the point, `pointer-events:none`; text "<label> . current" on current period |
| Overview | Top table sort header (8 buttons) | click | `toggleTopSort(key)`: same key flips asc/desc, new key starts desc; default Revenue desc | in place | instant | `title`: "Sort by X" or "Sorted ascending/descending"; arrow icon shows direction when active (opacity 1), double arrow at .45 when inactive; active text #0e0e10; sorts: name (localeCompare), created (date), others numeric |
| Overview | Top table row (whole row is one button) | click | `onManageStore(id)` (records visit, opens store dashboard home) | outside | instant | hover bg #fafafb |
| Overview | Panel action "All stores ->" (Top Performing Stores) | click | open Stores | outside | instant | |
| Overview | Roster Bank "Review" | click | `onManageStore(id,"roster")` (records visit, opens store dashboard, roster tab) | outside | instant | hover: bg #fff, border #d4d4d8 (otherwise transparent border) |
| Overview | Window rows, roster footnotes, summary text | none | static | | | |
Controls with no prototype wiring: Add Store has no hover style (still clickable); KPI cards Total Revenue, Active Stores, Avg. Order Value are not interactive; Search field does nothing beyond storing text; chart legend items are static; window rows are static (no click).

### Functionality to keep exactly (data rules)
Inputs: the app's non-archived stores (seed set, below) and leagues.
- Scoped stores: all stores, or the ones selected in the scope menu.
- Total revenue = sum of scoped `revenue`, or 18420 when the sum is 0. Profit = round(revenue x 0.34) (not displayed on the Overview in this variant except via chart margins). Active stores = scoped stores with `live` or status "active" (falls back to scoped count if 0). Orders = max(round(revenue/46), scoped count x 8). AOV = revenue / orders. Formatting: `$` + rounded, en-US thousands separators; orders with thousands separator.
- KPI static text: Total Revenue delta "12.4%" up (green) "vs last month"; Orders "8.1%" up "vs last month" (clickable); Active Stores no delta, sub "N total" (N = all stores); Avg. Order Value "3.2%" down (red) "vs last month".
- Summary note: no scope: "Performance across N stores" plus " and M league(s)" when leagues exist; scope: "Performance across N selected store(s)".
- Revenue series (`buildRevenueSeries(totalRevenue, scale)`): month = 12 trailing months ending current month, weights [0.6,0.8,1.1,0.7,0.9,1.2,1.35,1.5,1.0,1.15,1.3,1.05] normalized to total, labels short month, last is current; day = 14 days, daily = total/30 x (0.55 + 0.9 x |sin((date + month x 3) x 1.3)|), labels M/D; year = 4 years, annual = total x 12 x [0.42,0.61,0.78,1.0], labels years, last is current. Profit per point = round(revenue x (0.3 + 0.08 x (((i x 37) % 10)/10))); margin is that factor. Chart KPI tiles show the last point vs previous point: Revenue, Dealer Profit (percent change, "+"/"-", green when up, red when down), Margin (value %, delta in "pts" with "+" when >= 0). Tile label = "Revenue . <last label>" etc.
- Chart axis: left (revenue) and right (profit) each get `tickStep`: raw = max/5, step in {1,2,2.5,5,10} x power of ten; max = ceil(top/step) x step; ticks from 0; $ labels (`$0` for zero); horizontal dashed gridlines at revenue ticks (excluding 0), stroke #f1f1f3, dash "3 4"; baseline at Y1; curves are smooth cubic Beziers with control x at midpoints, stroke 2.5, round caps; final-point dots at the right edge; x labels at y=364; dense (Day) labels 9.5px.
- Windows: for each scoped store, start = storeOpenStart (seed fallback list 2026-05-20, 05-01, 04-10, 05-25 by index mod 4), end = storeOpenEnd (fallback start + 30/60/90/60 days). "Today" is hard-coded `2026-06-04`. Percent = round(elapsed/total x 100), daysLeft = max(round((end - today)/day),0); sorted by daysLeft ascending, first 4. Row text: name, "N day window" (N = max(round((end-start)/day),1)), pill "$X raised" (store revenue), progress fill = percent, start and end date labels "Mon D, YYYY". Footnote "N window(s) open now"; empty: "No open windows."
- Roster Bank rows: per scoped store; proposed/captures: store profile "teams-only" (Wasatch) uses seeded bulk counts (216 proposed, 272 captures) with team text "18 teams mapped . no rosters yet . <sport>"; profile "unstructured" (Bayshore) uses its seed counts (0) and text "No teams set up . team gear locked"; others proposed = 4 + liveCaps, captures = 6 + liveCaps where liveCaps = length of localStorage array `prolook_bank_captures_v1`; their team text = (league ? "Lone Peak 8U" : team name or "Team Roster") + " . " + sport. Sort by proposed desc, top 4. Row subtext: "<team> . N capture(s)"; pill "N proposed"; footnote "N proposed player(s) across M store(s) - commit them in My Teams"; empty text "No captures waiting - team-gear orders with roster opt-in land here." (dashes are the prototype's em dashes).
- Top table rows: top 5 scoped stores by revenue; orders = round(revenue/44) + 6; roster size [58,55,62,48,40] by rank; ordered % [92,85,78,71,64]; rosterOrdered = round(% x size); created = createdDate or storeOpenStart or seed list; AOV = revenue/orders; % of total = revenue/totalRevenue x 100 (1 decimal); completion bar green when >= 80 else #e0a92b; trend [12.4, 8.1, -3.2, 5.6, 2.1] by rank (arrow up green >= 0, down red); bars width min(value,100)%. Empty: "No stores yet."
- Seeded stores (the prototype's dummy data, keep as DUMMY data): Jazz Bantum Boys Basketball (league, Basketball, #7c1d2b, random revenue 200-2000), Rams (Football, #ec6c2a), Honey Badgers (Football, #f5b400), Wasatch Elite Lacrosse (league, Lacrosse, #1e3a6e, revenue 18240.5, teams-only), Bayshore Summer Classic (league, Volleyball, #0f766e, revenue 46870.25, unstructured). Live (tag Open): Jazz, Rams, Bayshore. Draft: Honey Badgers and Wasatch Elite Lacrosse (verified in render: Active Stores = 3, "5 total"). Random revenues change on every load, so KPI totals, orders, chart values and some table values differ per load; QA must not compare those digits. Open/Draft status per `live`.

## Interaction states
| State | Control | Source | Transition | Full visual change |
|---|---|---|---|---|
| Nav tab active | OVERVIEW | NavTabs | color .16s | text #e1251b, border-bottom 3px solid #e1251b (inactive: #3f3f46, 3px transparent) |
| Nav tab hover (inactive) | STORES, EARNINGS | NavTabs | .16s | text #0e0e10 |
| Account button focus | account button | browser default | none | Chrome default focus ring (outline auto 1px, rgb(0,95,204)), outline-offset 4px set in prototype |
| Account button pressed | account button | | .1s | opacity .55 |
| Account menu opened | | AccountMenu | .14s | 252px panel, 1px #e8e8ec border, radius 10, shadow, items 15px/600 with 1px #f1f1f3 dividers, hover #f7f7f8; chevron rotated 180 |
| Scope button default | | | | white bg, 1px #d4d4d8, radius 8 |
| Scope button with selection | | | | bg #f1f1f3, border #c4c4c8 |
| Scope menu opened | | | | 280 wide, 1px #e5e5e9, radius 10, header "FILTER BY STORE" 12px/700 uppercase #6b6b72, rows with 16px checkbox + 24px avatar + name; checked box #0e0e10 fill + white check; Clear link red when selected |
| Search focus | search input | prototype sets `outline:0` | none | no visible indicator on the input; the wrapper keeps its 1px #d8d8de border (see Standard conflicts) |
| Card hover (shelf) | store card | StoreCard condensed | box-shadow .15s, border-color .15s | border #d4d4d8, shadow `0 8px 22px rgba(20,20,30,.09)` |
| Card button hover | Manage Store | | .12s all | bg #0e0e10, text #fff |
| KPI Orders hover | Orders card | StatCard | .15s | border #c4c4c8, shadow `0 6px 18px rgba(20,20,30,.07)`, translateY(-1px), pointer cursor (verified computed) |
| Scale toggle selected | segment | | .12s | bg #fff, text #0e0e10, shadow `0 1px 2px rgba(20,20,30,.10)` |
| Chart hover | column zone | RevenueProfitChart | instant | crosshair line #d4d4d8 dashed "3 3", two hover dots, tooltip (bg #0e0e10, radius 8, padding 8x12, shadow; line 1 "<label>[ . current]" 11px #a4a4ab; line 2 revenue "$X rev" #c4b5fd 12.5px mono 700; line 3 "$X profit . N%" #fcd34d); end-point dots hidden while hovering |
| Table sort active / inactive | head buttons | TopSortHead | none | active text #0e0e10, arrow full opacity pointing down (desc) or up (asc); inactive #6b6b72, double arrow opacity .45 |
| Table row hover | row | | instant | bg #fafafb |
| Review hover | button | RosterBankRow | instant | bg #fff, 1px #d4d4d8 border |
| Empty shelf | Frequently Visited when no ranked store | | | dashed 1px #d8d8de box, radius 10, white bg, padding 18x22, gap 16; 38x38 radius 9 tile #f5f5f7 with 18px clock #9a9aa1; title "Nothing to shortcut yet" 13.5px/800; copy "Open a store and it earns its place here - the stores you work most land in this row." 12.5px muted; button "Browse stores ->" (white, 1px ink border, radius 7, padding 9x16, 12.5px/700). The "All stores ->" link is hidden in this state |
| Overview empty state (isEmpty) | whole screen | OverviewDashboard isEmpty branch | | See next block. Reachable only by the prototype's Tweaks panel; with default data (seeded) the screen shows the populated state |
| Panels with no rows | windows / roster / table | | | centered muted text (13px #6b6b72, padding 24 or 32) as quoted in Functionality |

Empty state (isEmpty) layout, values are literals in the JSX (lines 4592-4777): main padding 28 32 80, bg #fbfbfc (no centered max-width). Heading: h1 "Overview" Archivo 27px/800 -.01em, sub "Launch your first store to start tracking performance" 14px muted margin-top 4; actions: Add Store (same) and a disabled "All Stores" button (bg #f5f5f7, border #ececf0, text #c4c4c8, cursor not-allowed). KPI grid of 4 ghost cards (labels Total Revenue, Orders, Active Stores, Avg. Order Value; label color #c4c4c8; value "-" (em dash) 32px #d8d8dc; hint text 12px #c4c4c8; icon tile icon color #d4d4d8). Banner card (radius 12, padding 20x24, margin-bottom 16, flex, gap 24): 44x44 tile #fff0ef with 22px red store icon, title "Your dashboard is ready - no stores are live yet" 15px/800, copy "Revenue, orders, and analytics populate the moment a store goes live and receives its first order." 13.5px muted, CTA "Create a Store ->" (ink bg, white text, radius 8, padding 12x24, nowrap) which opens Stores. Then a grid `minmax(0,1fr) 380px`, gap 16, align start: left column (gap 16): Panel "Dealer Profit" containing a ghost bar chart (height 260, padding-left 48, bottom 28; ghost bars #ebebed heights [32,48,68,42,58,78,88,92,55]% labels Oct..Jun #d4d4d8 11px; centered overlay with 40x40 tile, title "Performance Charting" 14px/700, copy "This space will evolve into a dynamic snapshot of your monthly team store profit margins as orders roll in." 12.5px max 280), and Panel "Top Performing Stores" (action "All stores ->") with a 4-column ghost table (`2fr 1fr 1fr .8fr`, head Store/Orders/Revenue/Trend in #c4c4c8 11.5px) of 5 ghost rows, then "Store rankings will appear once sales begin" 13.5px muted and button "Create a Store ->" (transparent, 1px #ececf0, radius 7, padding 8x16, 13px/700). Right column (gap 16): Panels "Active Ordering Windows" (3 ghost rows, note "Active ordering window cutoffs will organize and countdown automatically here once your stores go live."), "Roster Bank" (2 ghost rows, note "Team-gear checkout captures will queue here as proposed players once buyers opt in - commit them to rosters in one click."), "Payouts" (ghost "$-" 26px #d8d8dc "Available to pay out", rows "Pending clearance" and "Paid this season" with 8px dots and "$-" values, note "Payout status, pending banking clearances, and active ordering window cutoffs will organize themselves automatically right here."). Capture: `.ui-run/prototype/captures/st-empty.png` (the open Tweaks panel on the right is prototype tooling, not part of the design). Note the Payouts panel exists only in this empty state.

## Standard conflicts
| Element | What the prototype does | Rule in the standard | Why meeting the rule would change what the user sees or does |
|---|---|---|---|
| Muted text colors | #9a9aa1 (section notes, card type line, window dates, footnotes, search icon, table sort inactive icons at opacity .45), #a4a4ab (chart axis ticks), #c4c4c8 and #d8d8dc (empty-state ghost text), white on #d8f5e3 tags etc. | Contrast 4.5:1 text, 3:1 UI (section 10) | Reaching the ratio means darkening these greys, which changes the colors the user sees. #9a9aa1 on #fff is about 2.8:1; #6b6b72 on #fbfbfc passes. Prototype colors are built; QA compares to them |
| Search input focus | `outline: 0` on the input with no replacement indicator | Never remove outline without a 3:1 `:focus-visible` replacement (section 10) | A new focus indicator on the field changes how the field looks while focused. Prototype wins; developer builds no indicator unless the lead decides otherwise |
| Whole-card / whole-row click (shelf cards, KPI Orders card, table rows) | `div onClick` and a full-row `button` containing a grid | Never make a div clickable; tabular data uses `table` with `th scope` (section 3) | Can be met without visible change in most cases (native button/link for the card, `table` for the leaderboard); only if the rows' exact grid look or whole-row hover cannot be reproduced does it become a conflict. Not recorded as a conflict; developer must meet it and QA checks the look |
| Resolved by brief | 768 and 375 widths | Tablet and mobile support and reflow at 320 (sections 8, 10) | The prototype shows only a horizontally scrolling desktop layout there; per the brief those breakpoints are `derived` and the standard's rules apply, no conflict |

## Conversion notes
- Prototype stack not in the target technologies: React 18 function components and hooks with in-browser Babel (JSX, `<x-dc>`, `<x-import>`, `support.js` runtime); styling is JS inline style objects on every element (forbidden by section 1: inline styles) with hover/focus handled by JS mutating `element.style` in `onMouseEnter/Leave`, which becomes CSS `:hover`; chart drawn with React-rendered SVG plus a `ResizeObserver` for width; state in `useState`. Behaviour must be kept, written in the project's framework or plain JS per section 12.
- Globals: `window.__goWorkspaceSettings`, `window.__goStoreOrders`, `window.__goWorkspaceReports`, `window.scrollTo`, `window.open` (prototype wiring, not behaviour of this screen except the Customizer open).
- Persistent data: localStorage keys `prolook_store_visits_v1` (visit counts and timestamps) and `prolook_bank_captures_v1` (live capture list).
- Tweaks panel (`TweaksPanel`, `useTweaks`, `__activate_edit_mode` postMessage, `EDITMODE` JSON block), `OverviewGrid` frame mode, and the Toast host are prototype/authoring tooling: not converted. The empty state is only reachable through that tooling; see Open questions.
- `<h3>` panel titles directly under `<h1>` skip level 2 (standard: proper heading hierarchy). Meeting it with no visible change is a developer decision (visual heading styling is class based).
- Icon-only and monogram elements need accessible names per section 3; avatars are decorative next to names.
- Fonts: Google Fonts link (Archivo, Inter, JetBrains Mono); keep as external font links or self-host with the same families/weights.
- Prototype base CSS used by this screen (from `styles/css/workspace.css`): `* {box-sizing:border-box}`, html/body margin 0, font Inter 14px, line-height 1.4, color #0e0e10, antialiased; `button {font-family:inherit; cursor:pointer}`; `input {font-family:inherit; color:inherit}`; custom webkit scrollbar 12px with #d8d8de thumb, 2px #fff border, 10px radius (applies to the shelf horizontal scroll, scope menu list and page). Reduced-motion rule in the prototype shortens all transitions to 1ms.

## File map
| Prototype file | Build path (build/prototype/) | Notes |
|---|---|---|
| prototype/Workspace.dc.html | `workspace.html` (page shell: `lang`, skip link, header, `main`) | the `<x-dc>`, `<helmet>`, bundler thumbnail template are prototype runtime, dropped |
| prototype/workspace-app.jsx (Overview parts: OverviewDashboard, StatCard, Panel, RevenueScaleToggle, RevenueProfitChart, OrderingWindowRow, TopSortHead, RosterBankRow, StoreScopeSelector, FrequentlyVisitedShelf, StoreCard condensed, TeamStoresHeader, NavTabs, AccountMenu, icons) | `scripts/` modules (one per component/behaviour) + `styles/` partials (components/layouts/pages/responsive per standard) | rest of the 36,830-line file (other screens, wizard, vault, orders, etc.) is out of scope and not built |
| prototype/support.js | dropped | Claude Design runtime |
| prototype/workspace-app-integrated.jsx | not used by this page | belongs to Marucci Workspace |
| prototype/ios-frame.jsx | not used | belongs to Workspace Mobile |
| styles/css/workspace.css | replaced by new SCSS (`styles/app.scss` and partials); only the base rules listed in Conversion notes are used by this screen | compiled CSS shared with other prototype screens, read-only |
| assets/qx-logo.png, assets/prolook-mark-ink.png | linked from repo root `assets/` | read-only shared |
| fonts (Google Fonts link) | linked in `workspace.html` head | |
Added: `styles/_variables.scss` (tokens), `_mixins.scss` (tablet and mobile breakpoint mixins), `responsive/_tablet.scss`, `responsive/_mobile.scss`, a data module holding the seeded demo stores marked as DUMMY data. Dropped: Tweaks panel, OverviewGrid, bundler runtime.

## Open questions
1. Tablet (768) and mobile (375) are `derived`: the prototype has no responsive layout for the Overview (desktop with horizontal scroll, min-width 1280). The repo notes mention the other team's `Workspace Mobile.dc.html` screens below 744px; it is not a source in this run. Please supply a frame if one is wanted.
2. The Overview empty state (and the Payouts panel that only exists there) is reachable only through the prototype's Tweaks panel. Build it as a state of the screen, or skip it? Spec records it fully so it can be built.
3. Revenue, order counts, chart values and some table digits are random per page load for three seeded stores (Jazz, Rams, Honey Badgers); only Wasatch (18,240.5) and Bayshore (46,870.25) are fixed. QA should compare structure and formatting, not those digits. Chart month labels depend on the current date (shown Dec to Nov on 2026-11-27); "Day" labels likewise.
4. "Today" for ordering windows is hard-coded 2026-06-04 while the clock is 2026-11-27; keep as is.
5. The search field stores text but filters nothing; kept as is.
6. Frequently Visited shows 5 cards in 1376px so the fifth is clipped with a horizontal scroll; keep (prototype behaviour).
7. Header tab alignment: `tabsMargin` formula resolves to the 44px minimum at 1440 and 1920 (nav x=319 in both); the "align with content edge" intent in the comment does not hold. Build what renders (nav at x=319).
8. Account menu has no Arrow-key navigation in the prototype; standard section 10 asks for it. Treated as an addition with no visible change, developer's call per the "standard default applies where prototype is silent".
9. The "On Hold" tag state and Archived are not shown with the seed data on this screen; values given for On Hold only.

## Logout modal and Toast (triggered from the account menu, built in this run)
Source: workspace-app.jsx 28318-28327 (content), Modal 865-905, Toast 910-931. Values are JSX literals (exact).
- Modal overlay: fixed inset 0, z 100, bg rgba(20,20,30,.45), backdrop-filter blur(2px), centered; click on backdrop closes; Escape closes; body overflow hidden while open. Panel: white, radius 8, width 440 (max calc(100vw - 32px)), shadow 0 24px 48px rgba(20,20,30,.20); animations fadeIn .18s / popIn (opacity 0, scale .95, translateY 8 to rest) .2s cubic-bezier(.16,.9,.3,1); closing fadeOut/popOut .16s (popOut ends scale .96 translateY 4); reduced motion shortens to 1ms.
- Content: top block padding 28 32 8: h2 "Log out of Team Stores?" Archivo 20px/800, color #0e0e10, letter-spacing -.01em, margin 0; p "You're about to sign out of your Team Stores workspace on this device." margin 10 0 0, 14px, #6b6b72, line-height 1.55. Footer: flex, justify flex-end, gap 12, padding 24 32 28. Buttons (12px 20px padding, radius 8, 13.5px/700): Cancel (bg #fff, 1px #d8d8de border, text #0e0e10); "Yes, log out" (bg #0e0e10, no border, white text). "Yes, log out" closes the modal and goes to the landing page.
- Toast: fixed bottom 24, centered horizontally, bg #0e0e10, text #fff, padding 12 20, radius 6, 13px/500, z 200, shadow 0 8px 24px rgba(20,20,30,.30), flex gap 12 with a 16px check icon (IconCheck, color #3acc7a) before the text; toastIn .25s ease (opacity 0, translateY 8 to rest); auto-dismisses after 2400ms. Text after the Customizer menu item: "Opening the PROLOOK Customizer in a new tab...". (The toast is shared with other screens; role="status" is the standard's default.)
