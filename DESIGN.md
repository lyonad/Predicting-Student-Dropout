---
name: Archival Scientific Monograph
description: Light archival-paper scientific publication system for multi-class student dropout benchmarking (XGBoost, LightGBM, CatBoost).
colors:
  obs-ground: "#f7f8fa"
  obs-rail: "#eff2f6"
  obs-plate: "#ffffff"
  obs-hover: "#edf2f8"
  obs-rule: "#cbd5e1"
  obs-rule-strong: "#94a3b8"
  ink-bright: "#0f172a"
  ink-primary: "#1e293b"
  ink-secondary: "#475569"
  ink-muted: "#475569"
  model-lightgbm: "#0369a1"
  model-catboost: "#047857"
  model-xgboost: "#b45309"
  signal-alarm: "#be123c"
  class-enrolled: "#6d28d9"
typography:
  display:
    fontFamily: "Newsreader, Georgia, 'Times New Roman', serif"
    fontSize: "2.625rem"
    fontWeight: 500
    lineHeight: 1.12
    letterSpacing: "-0.022em"
  headline:
    fontFamily: "Newsreader, Georgia, 'Times New Roman', serif"
    fontSize: "1.9375rem"
    fontWeight: 500
    lineHeight: 1.18
    letterSpacing: "-0.018em"
  title:
    fontFamily: "IBM Plex Sans, ui-sans-serif, system-ui, -apple-system, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: "0em"
  body:
    fontFamily: "IBM Plex Sans, ui-sans-serif, system-ui, -apple-system, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: "0em"
  label:
    fontFamily: "IBM Plex Sans, ui-sans-serif, system-ui, -apple-system, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.02em"
rounded:
  none: "0px"
  focus: "2px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  section: "64px"
components:
  toggle-primary-active:
    backgroundColor: "{colors.model-lightgbm}"
    textColor: "{colors.obs-plate}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "6px 10px"
  toggle-secondary-active:
    backgroundColor: "#dce6f2"
    textColor: "{colors.ink-bright}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "6px 10px"
  figure-plate:
    backgroundColor: "{colors.obs-plate}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.none}"
    padding: "24px"
  chapter-rail:
    backgroundColor: "{colors.obs-rail}"
    textColor: "{colors.ink-secondary}"
    width: "272px"
    padding: "32px 24px"
  technical-disclosure:
    backgroundColor: "{colors.obs-plate}"
    textColor: "{colors.ink-bright}"
    rounded: "{rounded.none}"
    padding: "16px 24px"
---

> [!NOTE]
> **Historical Reference Only.** This document records the earlier pre-Next.js archival draft (`#f7f8fa`, `IBM Plex Sans`, reading progress track). For the active production **Beacon** web application (`web/`, Next.js 16 | warm vellum `#FBF9F4`, 2-font `Newsreader` + `Geist` tabular system, zero scroll progress line, zero em-dashes), refer to [`DESIGN_SYSTEM.md`](./DESIGN_SYSTEM.md), [`DESIGN_ROADMAP.md`](./DESIGN_ROADMAP.md), and [`DESIGN_QA_CHECKLIST.md`](./DESIGN_QA_CHECKLIST.md) as the authoritative source of truth.

# Design System: Archival Scientific Monograph

## Overview

**Creative North Star: "The Archival Scientific Monograph"**

Archival Scientific Monograph is a calm, flat, high-contrast light-mode English publication system engineered for daytime seminar projectors, desktop peer review, and direct archival printing. It treats empirical findings as engraved statistical plates rather than marketing tiles: crisp white figure plates rest on a quiet `#F7F8FA` paper ground with razor-sharp `1px` rules, generous reading measure, and deep print-calibrated spectral inks reserved strictly for data semantics.

It explicitly rejects distracting UI chrome (no theme toggles, no language switches, no overview/mode switches, no drop shadows or glassmorphism blur). Every control in the interface serves direct inspection of the underlying scientific data.

**Key Characteristics:**
- Light-only three-step archival paper surface hierarchy (`#EFF2F6` rail, `#F7F8FA` ground, `#FFFFFF` plates) with zero shadows or blur chrome.
- Print-calibrated deep spectral algorithm inks mapped one-to-one across all 13 native figure plates.
- Exclusive attrition crimson reserved solely for critical student dropout risk signals.
- Simultaneous ghost reference curves and comparison markers for in-place model benchmarking.
- Clean English-only monograph with `Ctrl+K` / `/` quick index, `[` / `]` chapter stepping, continuous `2px` reading progress track, per-figure permalinks, and 1-click PDF printing.

## Colors

The palette pairs three quiet light archival neutrals with five print-calibrated spectral data inks and dark slate text exceeding WCAG AA/AAA contrast.

### Primary
- **Observatory Cobalt** (`model-lightgbm`, `#0369A1`): Primary interactive selection accent for active navigation flags, active figure view tabs, permalink/figure codes, and LightGBM series encoding.

### Secondary
- **Spectral Emerald** (`model-catboost`, `#047857`): Encodes CatBoost series, top nominal metric highlights in tables, and Graduate outcome bars.
- **Ochre Amber** (`model-xgboost`, `#B45309`): Encodes XGBoost series, Tier 2 financial alerts, and the `+2.71%` bootstrap equivalence boundary overhang.

### Tertiary
- **Attrition Crimson** (`signal-alarm`, `#BE123C`): Alarm ink reserved strictly for critical dropout risk signals (`14.08%` Dropout→Graduate miss rate, `32.2%` tuition arrears, Tier 1 alert, negative correlation pole).
- **Enrolled Violet** (`class-enrolled`, `#6D28D9`): Encodes the intermediate Enrolled class and `[VEL]` engineered velocity feature tags without colliding with algorithm colors.

### Neutral
- **Paper Ground** (`obs-ground`, `#F7F8FA`): Primary document canvas and chart inset tracks.
- **Index Rail** (`obs-rail`, `#EFF2F6`): Persistent desktop chapter index sidebar, mobile sticky header, and footer.
- **Plate White** (`obs-plate`, `#FFFFFF`): Flat pure-white container surface for all 13 figure plates, tables, and expandable technical appendices.
- **Hover Wash** (`obs-hover`, `#EDF2F8`): Subtle cool wash on interactive disclosure headers and table row hover.
- **Hairline Rule** (`obs-rule`, `#CBD5E1`) & **Strong Rule** (`obs-rule-strong`, `#94A3B8`): `1px` structural borders and active secondary toggle frames.
- **Ink Hierarchy** (`#0F172A` bright, `#1E293B` primary, `#475569` secondary/muted): High-contrast slate inks engineered for long-form reading and bright projector legibility.

### Named Rules
**The Exclusive Crimson Rule.** Attrition Crimson is never used for generic buttons, active tabs, or neutral UI highlights; its appearance always signals an acute dropout or false-negative risk.

**The Single-Meaning Ink Rule.** Every spectral hue encodes a fixed semantic actor within its visual context—CatBoost is always Emerald, LightGBM is always Cobalt, XGBoost is always Amber.

## Typography

**Display & Chapter Font:** Newsreader (optical-size variable serif, `opsz 6..72`, fallback `Georgia, 'Times New Roman', serif`)
**Primary Body, UI & Numeric Font:** IBM Plex Sans (with `ui-sans-serif, system-ui, -apple-system, sans-serif` and `tabular-nums`)

**Character:** The monograph uses strictly **two font styles**—Newsreader for authoritative scholarly headlines (`font-optical-sizing: auto`, weight `500`), and IBM Plex Sans for everything else across body prose, labels, figure codes (`FIG. 01`–`FIG. 13`), chapter codes, equations, and tabular numerical readouts. This eliminates visual chatter while preserving strict column alignment via `font-variant-numeric: tabular-nums`.

### Hierarchy
- **Display** (`Newsreader` 500, `2.625rem` desktop / `1.75rem` mobile, `1.12` line-height, `-0.022em` tracking, `text-wrap: balance`): Single page thesis heading in Chapter 01, set directly with zero eyebrow above it.
- **Headline** (`Newsreader` 500, `1.9375rem` desktop / `1.5625rem` mobile, `1.18` line-height, `-0.018em` tracking): Chapter headings (`02`–`07`) carrying an inline tabular chapter code.
- **Title** (`IBM Plex Sans` 600, `1rem`, `1.35` line-height): Figure plate titles (`FIG. 01`–`FIG. 13`) and table headers spanning full unbroken width above controls with a subtle permalink copy action.
- **Body** (`IBM Plex Sans` 400, `1rem`, `1.65` line-height, `text-wrap: pretty`): Calm narrative prose constrained to `66ch` measure (`reading-measure`) for optimal scanability.
- **Label & Numeric** (`IBM Plex Sans` 500–600, `0.6875rem`–`0.75rem`, `tabular-nums`): Metadata labels, axis ticks, p-values, hyperparameters, and figure codes set in the primary sans family with tabular numerals.

### Named Rules
**The Two-Font Discipline.** Only Newsreader (display/chapter headlines) and IBM Plex Sans (all body prose, labels, controls, codes, and numerical readouts) are loaded or rendered anywhere in the monograph.

**The No-Eyebrow Rule.** Headings carry their own weight without uppercase kicker or eyebrow lines perched above them.

**The Tabular Numerals Rule.** Every metric, table column, axis tick, and confidence interval sets `font-variant-numeric: tabular-nums` on `IBM Plex Sans`.

## Layout

Desktop (`>= 1024px`) uses a two-column editorial monograph grid: a fixed `272px` sticky left chapter-index rail (height-adaptive spacing so viewports under `750px` stay scrollbar-free while taller monitors expand comfortably; grouped into *Overview & Design*, *Empirical Audit*, and *Campus Action*, paired with a permanent **Study Parameters Colophon** with `2px` reading progress track and full-width `Print / PDF` action) paired with a fluid main reading column capped at `1140px` (`max-w-[1140px] px-5 sm:px-8 lg:px-10 xl:px-12`). Both `<main>` and `<footer>` share exact left/right alignment. Chapters are separated by `1px` top rules with `48px` vertical padding (`pt-12 pb-12`), and chapter introductions pair the main `60ch` thesis lead alongside right-margin `publicNote` marginalia (`240px+`, `40px` column gutter).

Below `1024px`, the left rail collapses into a clean sticky top bar housing `40×40px` touch-friendly triggers (`Menu`, `Search`), a bottom `2px` hairline reading progress indicator, and a `272px` accessible Focus-Trapped drawer (`aria-label="Chapter navigation"`). Wide academic tables scroll cleanly inside `.table-scroll` wrappers while key charts (`FIG. 01`, `FIG. 04`, `FIG. 06`, `FIG. 07`) switch to dedicated zero-clipping stacked mobile views under `640px`.

## Elevation & Depth

This system uses **zero drop shadows and zero blur**. Depth is communicated strictly through crisp flat tonal stepping (`#EFF2F6` → `#F7F8FA` → `#FFFFFF`) bounded by `1px` hairline borders (`#CBD5E1` / `#94A3B8`).

### Named Rules
**The Flat-Plate Rule.** Surfaces remain flat matte planes at rest and on hover; never introduce glowing halos, glassmorphism blur, or offset block shadows.

## Shapes

Sharp architectural geometry (`0px` corner radius across plates, buttons, tabs, tables, and segmented controls) reinforces the precision of printed statistical plates. Only focus outlines (`2px` radius) and data-point scatter/forest circles (`50%`) curve. Structural borders stay strictly `1px`—never thick `2px–4px` colored left stripes on cards or callouts.

## Components

Every component is sharp-cornered, flat, and high-contrast, built strictly for inspecting data rather than configuring interface preferences.

### Buttons & Segmented Toggles
- **Shape:** Sharp square edges (`0px` radius), grouped inside `1px` bordered tracks (`obs-ground`) with `2px` inner padding.
- **Primary Active Toggle:** Filled Observatory Cobalt (`#0369A1`) with pure white (`#FFFFFF`) text (`6px 10px` padding, `whitespace-nowrap`).
- **Secondary Active Toggle:** Matte cool-slate tint (`#DCE6F2`) with Bright Ink (`#0F172A`) text and a crisp `1px` strong rule border (`#94A3B8`).

### Figure Plates (`FigurePlate`)
- **Corner Style:** Sharp (`0px`), white plate (`#FFFFFF`) with `1px` `#CBD5E1` hairline border and deterministic `#fig-01`–`#fig-13` permalink anchor.
- **Caption Band:** Bottom `1px` border with subtle `#F3F5F9` footer carrying methodological context.

### Technical Disclosures (`TechnicalDisclosure`)
- **Behavior:** Individually expandable inline technical appendices (`aria-expanded`) that can also be auto-expanded directly when targeted via `Ctrl+K` Quick Jump.

### Ghost Reference Charts (Signature Pattern)
- **Behavior:** On `FIG. 09` (ROC curves), `FIG. 10` (Reliability diagrams), `FIG. 11` (Precision–Recall frontier), and `FIG. 12` (Feature importance), switching the active algorithm keeps competing models visible in place as subtle dashed ghost traces or vertical comparison markers.

## Do's and Don'ts

### Do:
- **Do** reserve Attrition Crimson (`#BE123C`) strictly for dropout risk signals and severe false-negative callouts.
- **Do** rebuild every research visualization natively in SVG or semantic HTML directly from verified extracted data.
- **Do** keep `FigurePlate` titles unbroken on their own header row above `whitespace-nowrap` segmented controls.
- **Do** keep the interface focused, light-only, English-only, and free of redundant preference switches.
- **Do** constrain running body copy to `66ch` measure and format all numeric readouts in `IBM Plex Sans` with `tabular-nums`.

### Don't:
- **Don't** place uppercase eyebrow or kicker labels above headings.
- **Don't** add theme toggles, language switchers, or global overview/reading-mode toggles.
- **Don't** add drop shadows, neon glow borders, `backdrop-filter` glassmorphism, or decorative 3D canvases behind scientific text.
- **Don't** paste static Python-exported PNG charts or fabricate smoothed curves disconnected from model outputs.
- **Don't** add thick (`> 1px`) colored `border-left` stripes to cards, disclosures, or callouts.
