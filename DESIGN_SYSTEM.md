# Beacon Design System

Living design architecture for **Beacon** (`web/` — Next.js 16, React 19, TypeScript, Tailwind CSS v4, Motion, D3), the interactive research companion to Djuanda & Arifudin (*Journal of Information Systems and Informatics*, Vol. 8, No. 6, pp. 7323–7354, Dec 2026, `doi:10.63158/journalisi.v8i6.1963`).

---

## 1. Aesthetic Thesis & Archetype

- **Archetype:** Dual-audience Interactive Scientific Monograph & Empirical Benchmark Showcase (editorial reading comfort + researcher-grade interactive data plates).
- **Aesthetic Thesis:** *Warm archival print precision meets restrained interactive engineering.* Inspired by Stripe Press, NYT Graphics, Distill.pub, and Linear—flat tactile cotton-paper and warm-vellum surfaces separated by double ink rules, hairline grids, and semantic lithographic inks where data always outranks chrome.

---

## 2. Color Polarity & Semantic Tokens

Single source of truth: CSS tokens in `web/src/app/globals.css` mirrored programmatically for Canvas/SVG in `web/src/lib/tokens.ts`. **Never hardcode raw hex codes inside components.**

### Light Surfaces (Paper ↔ Vellum Cadence)
| Token | Hex | Role |
|---|---|---|
| `--bg` | `#f5f2eb` | Primary archival paper canvas (`SectionBand tone="paper"`) |
| `--bg-band` | `#ede8dc` | Full-bleed alternating tonal chapter ground (`SectionBand tone="vellum"`) |
| `--bg-2` | `#e7e1d3` | Subtle control tracks (`Segmented`, bar fills, table stripes) |
| `--surface` | `#fbf9f4` | Elevated archival plate (`Card`, `FigurePlate`) |
| `--surface-chart` | `#f7f4ec` | Inset SVG & D3 plot ground |
| `--surface-canvas` | `#f2ede3` | Hero `FlowCanvas` ground |

### Borders & Light-Surface Inks (WCAG AA/AAA verified on `#f5f2eb` & `#ede8dc`)
| Token | Hex | Role |
|---|---|---|
| `--line` / `--line-strong` / `--line-ink` | `#d6cebe` / `#b0a693` / `#171614` | Hairline rules, active borders, 2px top ink rules |
| `--ink` / `--ink-2` / `--ink-3` | `#171614` / `#44413b` / `#5d584f` | Primary text, body copy, metadata/captions |

### Inverted Dark Surfaces (Climax Plates, Code Specs, Toast, Footer)
| Token | Hex | Role |
|---|---|---|
| `--ink-bg` / `--ink-surface` / `--ink-surface-2` | `#171614` / `#1f1e1a` / `#2a2823` | Climax banner, footer, JSON/citation blocks, toast |
| `--ink-border` / `--ink-border-strong` | `#33302a` / `#4e4a41` | Dark dividers and outlined button frames |
| `--ink-fg` / `--ink-fg-2` / `--ink-fg-muted` | `#f5f2eb` / `#dbd5c9` / `#aca598` | Dark-surface text hierarchy |
| `--ink-accent-emerald` / `blue` / `amber` / `crimson` / `orange` | `#6cd3a8` / `#90baf7` / `#f2c679` / `#e46c60` / `#e6895b` | Syntax highlighting, dark-plate bars, `DARK_MODEL_INK` pips |

### Semantic Data Inks (Fixed Meaning Across All Charts)
| Domain | Token | Light Hex | Dark Accent (`DARK_MODEL_INK`) |
|---|---|---|---|
| Outcome: Dropout | `--dropout` | `#b83227` | `#e46c60` |
| Outcome: Still enrolled | `--enrolled` | `#945c07` | `#f2c679` |
| Outcome: Graduate | `--graduate` | `#196b4d` | `#6cd3a8` |
| Model: CatBoost | `--catboost` | `#224a8a` | `#90baf7` |
| Model: XGBoost | `--xgboost` | `#b5471a` | `#e6895b` |
| Model: LightGBM | `--lightgbm` | `#116f75` | `#6cd3a8` |
| Engineered Ratios | `--engineered` | `#6b3465` | — |

---

## 3. Typography System (Strict 2-Font Architecture)

1. **Display Serif — `Newsreader`** (`--font-display`, weights `400/500/600` normal + italic, `font-optical-sizing: auto`): Hero `h1` (`clamp(2.45rem, 4.5vw, 4.05rem)`, `leading-[1.03]`, `tracking-[-0.028em]`), section `h2` (`2rem`–`2.85rem`, `leading-[1.07]`), display KPI numerals.
2. **UI, Prose & Tabular Data — `Geist`** (`--font-sans` & `--font-mono`): Variable sans-serif (`100–900`). All `.font-mono` utility classes map directly to `Geist` with `font-variant-numeric: tabular-nums` and OpenType features (`tnum`, `cv02`, `cv03`, `cv04`, `cv11`)—eliminating retro monospace/typewriter clutter while preserving exact numerical column alignment.
3. **Canvas Typography (`FlowCanvas`):** Reads computed `getComputedStyle(document.body).fontFamily` and re-syncs after `document.fonts.ready` so Canvas labels match HTML 1:1.
4. **Legibility Floor:** Zero HTML text rendered below `11px` (`text-[11px]` floor for kickers, badges, table headers, and captions). Use `text-balance` on display headings and `text-pretty` on prose decks.

---

## 4. Spatial Rhythm, Radius, Elevation & Motion

- **Grid & Container:** Unified `max-w-[1280px] px-4 sm:px-6 lg:px-8` across `Nav`, `Hero`, `Marquee`, all 9 `SectionBand` chapters, and `Footer`.
- **Chapter Banding:** Strict alternation (`Hero` paper → `Marquee` band → `§01` paper → `§02` vellum → `§03` paper → `§04` vellum → `§05` paper → `§06` vellum → `§07` paper → `§08` vellum → `§09` paper → `Footer` dark ink). `SectionBand` sets `--band-bg` so `.double-rule` blends seamlessly on every ground.
- **Border Radius:** Crisp print geometry — `--radius-xs` (`1px`) for micro pips/bars, `--radius-sm` (`2px`) for cards, buttons, badges, inputs, modals, `--radius-md` (`4px`) for larger insets.
- **Elevation:** Hairline border-driven depth (`--shadow-xs` on plates, `--shadow-sm` on active indicators/elevated focal cards, `--shadow-md` on tooltips/drawers/toasts, `--shadow-modal` on `CommandPalette`).
- **Z-Index Scale:** `--z-base: 10`, `--z-sticky: 40`, `--z-nav: 50`, `--z-grain: 60`, `--z-toast: 85`, `--z-modal: 90`, `--z-skip: 100`.
- **Motion:** Single editorial deceleration curve `--ease-editorial: cubic-bezier(0.22, 1, 0.36, 1)` (`EASE_EDITORIAL` in `tokens.ts`). Micro feedback `120–160ms`, UI state swaps `160–240ms`, data bar transitions `240–300ms`. Global `@media (prefers-reduced-motion: reduce)` collapses all transitions/animations and switches `FlowCanvas` to static ribbons.

---

## 5. Core UI Kit (`web/src/components/ui/`)

| Component | Purpose & Contract |
|---|---|
| `Button` / `buttonClasses` | Unified `primary`, `secondary`, `ghost`, `ink-primary`, `ink-outline`, `icon` buttons (`min-h-10`–`44px` on mobile, `tactile-press`). |
| `Badge` | Semantic status/tag pills (`neutral`, `subtle`, outcome tones, model tones, `engineered`, `ink`) at `11px` tabular sans. |
| `Card`, `FigurePlate`, `FigureHeader`, `SectionBand` | Standard archival containers, figure headers (`flex-wrap` safe at `320px`), and full-bleed alternating section bands. |
| `Segmented` | WAI-ARIA `tablist` with roving `tabIndex`, `ArrowLeft/Right/Home/End` keys, sliding ink pill, and `min-h-10`/`min-w-11` mobile targets. |
| `SearchInput` | Bordered search input with clear button, `Escape`-to-clear, and clean container `focus-within` ring (inner input `focus-visible:outline-none`). |
| `Callout` | Left-ruled (`2px`) empirical takeaway blocks with optional uppercase kicker. |
| `EmptyState` | Structured empty search/filter state with icon, message, clickable suggestion chips, and 1-click Reset CTA. |
| `ToastProvider` | Accessible `aria-live="polite"` dark archival notifications anchored `top-[68px] right-4 sm:right-6`, triggered via `showBeaconToast()`. |
| `CommandPalette` | Global quick index (`⌘K` / `Ctrl+K` / `/`) across sections, 16 holdout cases, 41 signals, and 40 references with Tab focus trap. |
| `BackToTop` | `44×44px` floating return button with `env(safe-area-inset-bottom)` and `print-hide`. |

---

## 6. DO / DO NOT Rules

### DO
- Use `SectionBand`, `FigurePlate`, `FigureHeader`, `Button`, `Badge`, `Callout`, `SearchInput`, and `EmptyState` for all new sections.
- Pair every visual element on dark surfaces (`bg-ink-bg` / `bg-ink-surface`) exclusively with `--ink-fg*` and `DARK_MODEL_INK` / `DARK_ACCENT` tokens.
- Keep all numbers empirically verified from `web/src/data/extractedData.ts` & `referencesData.ts` and formatted with `tnum`.
- Verify every layout change across `320px`, `390px`, `768px`, `1280px`, `1440px`, and `1920px` with zero horizontal overflow.

### DO NOT
- Do not introduce monospace/typewriter fonts (`IBM Plex Mono`, `Courier`, `ui-monospace`) on editorial labels, chart axes, or tables.
- Do not nest bordered cards more than 2 levels deep ("box soup") — prefer hairline-divided grids (`divide-x` / `divide-y`).
- Do not use `absolute` text badges over small responsive data cells where wrapping at `320px` could clip numerals.
- Do not use light-mode model colors (`#224a8a`) on dark surfaces (`#1f1e1a`).
- Do not add unlayered CSS rules that override `@layer utilities` focus-visible styles.

---

## 7. Accessibility & Print Standards

- **WCAG 2.2 AA+:** Minimum `4.5:1` body contrast (`3:1` large display), `0` nameless controls, sequential `h1` → `h2` → `h3` headings (`0` skips), `@layer base :focus-visible` ring (`2px solid var(--catboost)`), keyboard focus traps on `CommandPalette` and mobile `Nav` drawer, `aria-hidden="true"` on decorative separators (`·`, `/`) and icons.
- **Touch Ergonomics:** Mobile header triggers `44×44px`; buttons, tabs, filter pills, and sliders `>= 40px` height on viewports `<= 640px`.
- **Print / A4 Monograph:** `@media print` strips sticky headers/toasts/grain, converts `.ink-climax` & `footer` to high-contrast black-on-white, and applies `break-inside: avoid` to figure plates.
