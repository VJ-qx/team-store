MATCHES WITHIN TOLERANCE

# Fidelity report: /convert-ui prototype --page Workspace --keep-structure Overview page (Module 2)

Run: 2026-11-27 to 2026-11-29, branch `convert-ui/module-2` (old repo). Build: `build/prototype/workspace.html`. Prototype: `prototype/Workspace.dc.html` (served at http://localhost:5173/Workspace.dc.html?brand=prolook&auth=native-connected).

## Workspace (Overview screen, Module 2)

Final QA gate (gate 2, pass 2 of 3) after code review fix round 1. Gate 1 ended escalated at pass 3 (2 responsive blockers), which gate 2 fixed.

### Comparison method
| QA engineer | Method |
|---|---|
| visual-qa | rendered against rendered, 1440x900 (also 1920), Math.random fixed at 0.5 on both |
| behavior-qa | rendered against rendered, 1440, 1280, 1100, 1024, 768, 375, 320 (touch emulation below 768) |
| responsive-qa | rendered, 27 widths 1440 to 320 plus fine sweeps; prototype compared at 1280 and 1440 |

### Breakpoints
| Breakpoint | Width | Source |
|---|---|---|
| desktop | 1440 | prototype rendered at 1440 |
| tablet | 768 (mixin max-width 1023) | derived: the prototype keeps min-width 1280 and scrolls; checked against section 8 and the spec's derived rules |
| mobile | 375 (mixin max-width 743) | derived: same; checked against section 8 and the spec's derived rules |

### Deltas (blocking first)
| Breakpoint | Area | Expected | Actual | Severity | File |
|---|---|---|---|---|---|
| desktop 1440 | Content rendering: sub-pixel glyph anti-aliasing in table cells, roster sub-lines, footnotes | identical raster | 0.046% of page pixels differ (0.035% at 1920); every measured font property and position is equal | minor | unknown (text split into different inline runs) |
| mobile, empty state, 340–330 | Spacing: ghost table headings | headings read as separate labels | "STORE" and "ORDERS" close to 10.2px (340), 6.2px (336), 2.2px (332); "STORE" overflows its 31px cell at 332; no overlap | minor | components/_skeleton.scss; $empty-column-narrow in _variables.scss |
| mobile, empty state, 356 and below | Content: ghost chart month labels | nothing hidden unless the spec allows it | every other month hidden at 352 and below (thinning like rule a's live chart); at 356 the nine labels are 0.3px apart | minor | responsive/_mobile.scss (container-max ghost-chart) |

Behaviour issues: none.

### Spec gaps
- Skip link: build-only (required by the standard), at x16 y16, 167x43 on first Tab; look unspecified. (visual-qa)
- Focus look for controls only the build makes focusable: Orders KPI card (default ring, offset 1px), account menu items reached with arrow keys. (visual-qa)
- Year view at 1280+: the build copies the prototype's horizontal page overflow (scrollWidth 1529 at 1440, 1343 at 1280); matches the prototype, but goes against no-horizontal-scroll at desktop. (visual-qa, responsive-qa)
- Account menu keyboard model: items out of the Tab order, reached with arrow keys (prototype: items tabbable). Spec open question 8 left it to the developer. (behavior-qa)
- Escape closing the store-scope menu, the dialog's focus handling and role, the keyboard-reachable Orders KPI: standard defaults the prototype lacks. (behavior-qa)
- Empty-state ghost chart thinning: the spec's rule a covers only the live chart. (responsive-qa)

### Not checked
- Rendered scrollbars (headless hides them); CSS rules and scroll metrics compared only.
- Animation mid-frames (menu fade/slide, chevron rotate, modal popIn/popOut, toast) and reduced-motion frames; computed transitions compared only.
- Account button pressed state (opacity .55).
- On Hold and Archived status tags; empty-panel messages; Frequently Visited empty box; Customizer "C" fallback: not reachable with seed data, checked statically only.
- Live random digits (compared with Math.random fixed); y-axis tick ranges vary per load.
- Pages behind links to screens not converted yet (they 404 by design): stores.html, earnings.html, orders.html?origin=overview, store.html?id=…&tab=home|roster, create-store.html, account.html, stock-vault.html, workspace-settings.html, landing-page.html.
- Focus return on window focus in the prototype (runtime store ids prevent seeding a re-rank there).
- Screen-reader output (toast announcement, chart values list, table roles).
- Real touch devices, Safari, Firefox, widths below 320, landscape phone heights, text zoom alone.
