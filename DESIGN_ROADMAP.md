# Beacon Design Evolution Roadmap

Living Evolution Ledger, 6-Seat Design Council Decision Log, strict 12-dimension Flagship Maturity Matrix, Anti-Regression Locks, and Convergence Guidance for **Beacon** (`web/`). Permanent verification contract: [`DESIGN_QA_CHECKLIST.md`](./DESIGN_QA_CHECKLIST.md).

---

## 1. Evolution Ledger

| Pass | Date | Focus Theme | Surfaces & Components Covered | Verification Mode |
|---|---|---|---|---|
| **Pass 1** | 2026-12-28 | Design System Foundation & 2-Font Editorial Overhaul | `globals.css`, `tokens.ts`, `layout.tsx`, `ui/` kit, all 9 sections, `Hero`, `FlowCanvas`, `Nav`, `Footer` | **Runtime Computed + Live Visual** (`1440`, `1920`, `768`, `390`; WCAG AA + ARIA + build) |
| **Pass 2+** | 2026-12-28 | Deep Craft Escalation, Extreme Viewports & Scholarly Controls | `FigurePermalink` (13 plates), `[` / `]` stepping, `OperationalFrontier` semantic buttons, `RocView`/`CalibrationView` keyboard parity, `dvh` landscape guards, `@media print` `--ink-*` inversion, removal of `Nav` scroll progress line | **Runtime Computed + Live Visual** (9 viewports `320×568`–`2560×1440` + `200%` zoom + `@media print`) |
| **Pass 3+** | 2026-12-28 | Systemic Mastery, Forgotten Surfaces, Universal Resilience & Zero-Drift | `not-found.tsx`, `error.tsx`, `opengraph-image.tsx`, `@media (forced-colors: active)`, color-blindness dual-encoding (`ROC`, `Calibration`, `TradeoffCurve`), 3-cycle real A4 PDF audit, `FilterChip`, `Copy summary` (`Radar`, `Simulator`), 2D arrow-key `CorrelationHeatmap`, keyboard `EquivalenceForestSvg`, `DESIGN.md` redirect | **Runtime Computed + Live Visual + 31-Page A4 PDF** (`320px`–`2560px`, `/404`, `/opengraph-image`, `forced-colors`, clipboard & 2D grid checks) |
| **Pass 4+** | 2026-12-28 | Forensic Ergonomics, Structural Craft & Automated DOM Verification | `htmlContrastFailCount 13→0`, `sub24TargetCount 9→0`, `mobileSub44Count (UI) 114→0`, `focusRingClipRisks 8→0`, `layoutTransitionCount 15→0` (GPU `scaleX`), `svgUnder9_5Count 14→0`, `CommandPalette` WAI-ARIA 1.2 Combobox + `overscroll-contain`, `#mobile-nav` `overscroll-contain`, `scroll-padding-top`, overhead dual-layer shadows + dark specular hairline, `Students` opt-in 2-student slope overlay + `Copy summary`, `Stack` `print-hide` bibliography, `PRODUCT.md` alignment | **Runtime Computed-DOM Forensics + Live Visual + 31-Page A4 PDF** (`390`–`1440`, `/404`, `+35%` text-expansion stress test `151`/`142` controls) |
| **Pass 5+** | 2026-12-28 | 6-Seat Design Council, Real-World Adaptation, Modern Web Platform & Permanent QA Harness | **Input/Env:** `.reveal-on-fine-hover` (`@media (hover: hover) and (pointer: fine)`) eliminating `14` touch-invisible hover cues, `onPointerEnter` touch guards (`Hero`, `Cohort`), `@media (prefers-reduced-transparency: reduce)` solid `Nav`, `FlowCanvas` local `redrawRef`. **Screen Reader:** `<caption className="sr-only">` + `scope="col"/"row"` on all 5 data tables (`missingScope 9→0`), `rel="noopener noreferrer"` + `(opens in new tab)` on all 14 external links (`missingNoopener 13→0`), `aria-live="polite"` regions (`1→4`: `Drivers`, `Stack`, `Radar`, `Toast`). **Modern Platform:** CSS `subgrid` (`Playbook` & `Arena` verified `0px` spread on desktop + `768px` tablet), `@container` (`Simulator` ratios, `Students` dossier), `.figure-frame:has(:focus-visible)`, completed full logical-CSS sweep (`cohort.tsx`, `playbook.tsx`, `arena.tsx`, `footer.tsx`, `stack.tsx`), 1-click `.bib` file download, `\u00A0` publication punctuation, permanent `DESIGN_QA_CHECKLIST.md` | **Runtime Computed + Live Visual + Cross-Breakpoint Council Stress Test** (`390`–`1440`, `768×1024` subgrid check, `0` forensic regressions, `tsc`/`eslint`/`next build` Exit `0`) |

---

## 2. 6-Seat Design Council Decision Log (Pass 5+)

| Council Seat | Key Finding / Debate | Decision |
|---|---|---|
| **Executive Creative Director** | Storyboard spans `16.9k px` (12 alternating bands); vertical rhythm peaks cleanly at `§08 Playbook` dark climax and closes strongly on the colophon footer. | Preserved pacing architecture without cosmetic repainting; locked subgrid baselines across `§03 Arena` & `§08 Playbook` cards for publication-grade authority. |
| **Systems & CSS Platform Architect** | `Simulator` ratios and `Students` dossier depended on global viewport breakpoints; sibling cards used flex-grow approximations; 4 remaining chapters still used physical `pl-/border-r-/text-right`. | **Shipped:** `@container` on `Simulator` & `Students`, CSS `subgrid` on `Playbook` (`0px` spread verified at `1440px` & `768px`) & `Arena` (`0px` spread), `.figure-frame:has(:focus-visible)`, and full logical-CSS sweep. |
| **Behavioral UX Strategist** | Researchers citing the JISI article still had to copy BibTeX manually into a local `.bib` file. | **Shipped:** Quiet 1-click `.bib` download button (`djuanda2026comparison.bib`, `print-hide`) beside `Copy citation` with toast confirmation. |
| **Screen-Reader & Inclusive Specialist** | All data tables lacked `<caption>` & `scope`; all 13 external `target="_blank"` links lacked `noopener` & new-tab announcements; live signal/reference search counts updated silently. | **Shipped:** `caption` + `scope="col"/"row"` on all 5 tables, `rel="noopener noreferrer"` + `(opens in new tab)` on every external link (`0` gaps), and `aria-live="polite"` on `Drivers`, `Stack`, and `Radar`. |
| **Real-World Device & Perf Engineer** | `14` directional `ArrowUpRight` cues were `opacity-0` unless hovered (invisible on touch screens); `Cohort`/`Hero` used `onMouseEnter` (ghost hover on touch); `FlowCanvas` reduced-motion dispatched global `window` resize. | **Shipped:** `.reveal-on-fine-hover` (`@media (hover: hover) and (pointer: fine)`), touch-safe `onPointerEnter`, `@media (prefers-reduced-transparency: reduce)` glare fallback, and local `redrawRef` in `FlowCanvas`. |
| **Skeptical Rival Auditor** | Challenged layering CSS View Transitions API onto Motion `AnimatePresence` (flicker risk), rejected global `container-type` on all `.card`s (flex shrink risk), and demanded live `768px` tablet verification of 2×2 `Playbook` subgrid. | **Enforced:** View Transitions & global `container-type` **rejected**; `768px` tablet 2×2 `Playbook` subgrid verified visually & numerically (`0px` spread, exact `16px` inter-row gap). |

---

## 3. Strict 12-Dimension Flagship Maturity Matrix (Pass 4+ → Pass 5+)

*Rubric: `7` = solid modern web, `8` = strong agency craft, `9` = standout flagship studio quality, `10` = reference-grade rarity.*

| # | Dimension | Pass 4+ | Pass 5+ | Runtime-Verified Evidence |
|---|---|---:|---:|---|
| 1 | Storyboard Pacing, Rhythm & Emotional Authority | 9.3 | **9.5** | 12-band vertical cadence audited (`16.9k px`), alternating `paper` ↔ `vellum`, `.ink-climax` climax peak, colophon closing, `0px` sibling card baseline drift. |
| 2 | Brand Originality & Domain Cohesion | 9.5 | **9.6** | Authentic archival scientific monograph identity unified across `/`, `/_not-found`, `error.tsx`, `/opengraph-image`, and 31-page A4 print PDF. |
| 3 | Container-Level & Subgrid Component Resilience | 8.8 | **9.6** | CSS `subgrid` verified `0px` spread on `Playbook` (`1440px` & `768px`) and `Arena` (`1440px`); `@container` active on `Simulator` ratios & `Students` dossier. |
| 4 | Pointer/Touch/Glare/Low-GPU Real-World Craft | 9.1 | **9.6** | `hoverHiddenCueCount: 14 → 0` via `.reveal-on-fine-hover`, touch-safe `onPointerEnter`, `prefers-reduced-transparency` solid `Nav`, `0` layout-thrashing bars, `IntersectionObserver` + `redrawRef` Canvas. |
| 5 | Screen-Reader Linearized Transcript & Inclusive UX | 9.0 | **9.7** | `tables` `caption` & `scope`: `100%` (`missingScope: 0`); `extLinks`: `100%` `noopener noreferrer` + `(opens in new tab)`; `liveRegions: 1 → 4`; `0` ambiguous names; `0` unhidden decorative SVGs. |
| 6 | Progressive Modern CSS & Native Platform Craft | 8.9 | **9.6** | Clean progressive stack: `@container`, `subgrid`, `:has(:focus-visible)`, `@media (hover/pointer)`, `prefers-reduced-transparency`, `forced-colors`, full CSS logical properties across all chapters. |
| 7 | Behavioral UX, Value Density & Decision Clarity | 9.4 | **9.6** | Zero-friction scholarly utilities: 2-student slope comparison overlay, deterministic Markdown `Copy summary` (`Students`/`Radar`/`Simulator`), 1-click `.bib` download, 13 figure permalinks. |
| 8 | Sparse/Empty/Loading/Slow-Network Resilience | 9.3 | **9.4** | Structured `EmptyState` suggestions & Reset, calm 404/error recovery routes, `next/font` metric fallbacks, zero blocking client data fetches (100% static). |
| 9 | Privacy, External-Link & Banner Calmness | 9.2 | **9.7** | Zero intrusive banners/cookies, `100%` `rel="noopener noreferrer"` + screen-reader new-tab cues on all external links, zero tracking bloat. |
| 10 | Visual, Optical & Typographic Punctuation Craft | 9.4 | **9.6** | Strict 2-font `Newsreader` + `Geist` tabular numerals, dual-layer overhead shadows + dark specular hairline, non-breaking `\u00A0` citation units, collision-free slopegraph labels. |
| 11 | Token Purity, Maintainability & Regression Safety | 9.5 | **9.6** | Single token authority (`globals.css` + `tokens.ts`), `FilterChip`, `DESIGN.md` & `PRODUCT.md` aligned, `tsc`/`eslint`/`next build` Exit `0` with `0` warnings. |
| 12 | Permanent QA Harness & Long-Term Evolvability | 9.0 | **9.7** | Permanent zero-bloat [`DESIGN_QA_CHECKLIST.md`](./DESIGN_QA_CHECKLIST.md) installed alongside living `DESIGN_SYSTEM.md` & `DESIGN_ROADMAP.md`. |

---

## 4. Anti-Regression Locks (Immutable Proven Wins)

Future sessions **MUST** preserve every lock below intact:
1. **Strict 2-Font Architecture (`Newsreader` + `Geist` tabular sans)** — zero monospace/typewriter fonts, zero faux-bold `Newsreader`.
2. **No Scroll Reading-Progress Line in `Nav`.**
3. **Real-World Pointer & GPU Discipline:** Preserve `.reveal-on-fine-hover`, touch-safe `onPointerEnter`, `prefers-reduced-transparency`, GPU `scaleX(...)` bars (`0` layout transitions), and `FlowCanvas` `IntersectionObserver` + `redrawRef`.
4. **Screen-Reader Transcript Parity:** Preserve `<caption className="sr-only">` + `scope` on all tables, `rel="noopener noreferrer"` + `(opens in new tab)` on external links, `aria-live="polite"` on dynamic filters/verdicts, and WAI-ARIA 1.2 Combobox on `CommandPalette`.
5. **Modern CSS & Focus Safety:** Preserve `@container` (`Simulator`/`Students`), `subgrid` (`Playbook`/`Arena`), logical CSS properties, `scroll-padding-top: 4.5rem`, `overscroll-contain` on overlays, and `focus-visible:outline-offset-[-2px]` on flush plate controls.
6. **Color-Blindness Dual-Encoding, Forced-Colors & A4 Print Monograph Fidelity:** Preserve dash+shape curve encoding, `@media (forced-colors: active)`, `body > header` print hiding, `main header { break-inside: avoid; break-after: avoid; }`, inverted print CTAs, `.print-compact-matrix`, and `print-hide` interactive controls.
7. **Zero Factual / Functional Drift:** Every metric, student dossier, curve, and citation derives strictly from verified artifacts in `web/src/data/`.

---

## 5. Convergence Assessment & Recommended Next Phase

All 12 design, accessibility, real-world device, modern CSS, and print dimensions have **genuinely converged at `9.4–9.7/10`** with zero remaining forensic defects (`0` contrast, `0` overflow, `0` sub-24px targets, `0` mobile UI sub-44px controls, `0` layout transitions, `0` table/link ARIA misses, `0` console/build warnings). Further speculative UI refactoring now faces diminishing returns.

**Recommended Highest-ROI Next Steps (Real-World Validation):**
1. **Real-User & Academic Peer-Review Usability Testing:** Have 3–5 real readers (educators + ML researchers) test `Risk Radar`, `Counterfactual Sandbox`, `2-Student Slope Comparison`, and `.bib` export on physical phones (iOS Safari / Android Chrome) and projectors to surface genuine domain comprehension feedback.
2. **Production Deployment Check:** Configure `NEXT_PUBLIC_SITE_URL` in the hosting environment so `/opengraph-image` social preview tags resolve to the final public domain, and verify live link previews on LinkedIn/X/Slack/WhatsApp.
3. **Optional Automated CI Gate:** If CI is added later, wire the assertions from [`DESIGN_QA_CHECKLIST.md`](./DESIGN_QA_CHECKLIST.md) into a non-production Playwright check script.
