# Beacon Design Guardrails (1-Page Cheat-Sheet)

Permanent non-negotiable engineering and art-direction rules for future developers and AI sessions working inside `web/` (**Beacon**, Passes 1–10+). Full rationale: [`DESIGN_SYSTEM.md`](./DESIGN_SYSTEM.md) · History & experiments: [`DESIGN_ROADMAP.md`](./DESIGN_ROADMAP.md) · Pre-release gate: [`DESIGN_QA_CHECKLIST.md`](./DESIGN_QA_CHECKLIST.md).

---

## 1. Immutable User & Brand Locks
- **Strict 2-Font Voice:** `Newsreader` (display serif, weights `400/500/600` normal + true italic) + `Geist` (UI, body, and `tabular-nums` data). **Zero monospace/typewriter fonts.**
- **Zero Scroll Progress Bar:** Never add a scroll-progress hairline to `Nav`.
- **Zero Em-Dashes (`—`, `U+2014`):** Never use `—` in UI copy, figure/table headers, aria-labels, Markdown exports, metadata, or `<title>`. Use `|` for title/header/label separators and `;`/`:`/`,` in prose (preserve en-dash `–` strictly for numeric ranges like `7323–7354` and `−` for math minus signs).
- **Zero Fabricated Data / Dark Patterns:** Every figure, metric, probability, and citation comes strictly from `web/src/data/extractedData.ts` & `referencesData.ts` (exported via `python scripts/export_web_data.py`). Light-only, English-only monograph.

## 2. Color, Typography & Spatial Spine
- **Tokens Only:** All colors live in `web/src/app/globals.css` (hex fallbacks + native `@supports (color: oklch(...))` warm-stone ramp `H = 82°–90°`) mirrored in `web/src/lib/tokens.ts`. **Zero raw hex codes in TSX.**
- **3 Canonical Surface Washes:** `bg-bg-2/45` (subtle), `bg-bg-2/80` (active), `bg-bg/70` (inset) + `bg-surface/80` (hover lift). Do not invent random `/35`, `/50`, `/65` washes.
- **OpenType & Text Physics:** Keep `font-synthesis: none` on `html`, `p { text-wrap: pretty }`, `1px` hairline link underlines, `+0.008em` dark-surface copy tracking, `0.07em`–`0.095em` uppercase tracking (never `>0.10em` or `0em`), Heading Anchor ratio `>= 2:1`, and `0` mobile (`<640px`) `<input>`/`<select>` below `16px` (`text-base sm:text-sm`).
- **4-Tier Spacing & Material Radii:** Enforce Meso Gap Ladder (`cardPad <= siblingGap`, e.g., `p-5` + `gap-5`), max nested-border depth `<= 2`, and contextual radii: **`0px`** `.figure-frame` plates, **`2px`** (`rounded-sm`) interactive cards/controls, **`1px`** (`rounded-xs`) passive badges, **`4px`** (`rounded-md`) floating modals.
- **Section Scale-Proofing:** Always pass `tone="paper" | "vellum"` to `SectionBand` (`data-tone` auto-injects a `1px` boundary if two same-tone chapters ever touch consecutively).

## 3. Anti-Slop, Brand Motif & Exception Budget (`EX-01`–`EX-07`)
- **Zero False Affordances:** Passive `<Badge>` stays borderless soft tint (`border-transparent bg-*/[0.08–0.09]`): never bordered white button-like pills. Use `<dl>` spec rows for key-value metadata, hoist shared facts above grids, never add decorative non-data dots on headings/colophons, and never use `Sparkles` or icon-box lists.
- **Ownable Brand Mark:** `<BeaconMark />` (`49.9% / 17.9% / 32.1%` bars) stays unified across adaptive `icon.svg`, `apple-icon.tsx`, `Nav`, `Footer`, `error.tsx`, and `opengraph-image.tsx`. Keep `.plate-ticks` capped strictly to 3 centerpiece plates (`Fig. 01`, `#verdict`, `/404`).
- **Do NOT Flatten `EX-01`–`EX-07`:** Respect all 13 inline `/* exception: EX-0# | ... */` tags (`Hero` `1280×720` fold lockup, `#verdict` parchment plate, `§08` `.ink-climax`, dense matrices, `24px` inline DOI links, inset `-2px` focus rings, and `/404` + Colophon).
- **`FIG. 01` Kinetic Engine Locks (`flow-engine.ts` / `flow-canvas.tsx`):** Keep mass-conserving non-overlapping strata (`49.93% / 17.95% / 32.12%`), uniform-arc-length LUT + critically damped easing (zero spring bounce), live graphite→pigment refraction across `SEM 2 GATE`, synchronous `drawFrame(0)` inside `ResizeObserver` (zero flicker/print blanking), strictly geometric hairline caliper (zero invented intermediate numbers), and static copperplate parity under `prefers-reduced-motion: reduce`.

## 4. Accessibility, Cross-Browser & Release Gates
- **WCAG 2.2 AA+:** `0` true canvas OKLCH→sRGB contrast fails, `0` skipped headings, `0` duplicate IDs, conditional `aria-controls={open ? "mobile-nav" : undefined}`, desktop `matchMedia("(min-width: 1280px)")` auto-close on mobile drawer, `rel="noopener noreferrer"` + `(opens in new tab)` on external links, dual-encoded curves (dash + marker shape), and A4 `@media print` parity.
- **Pre-Commit Gate (`cd web`):** `npx tsc --noEmit` → `npm run lint` → `npm run build` (must exit `0` and prerender `/`, `/_not-found`, `/apple-icon`, `/icon.svg`, `/manifest.webmanifest`, `/opengraph-image`, `/robots.txt`, `/sitemap.xml` with zero `favicon.ico` and zero unused boilerplate in `web/public/`).
