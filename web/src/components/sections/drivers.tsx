"use client";

import { AnimatePresence, motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button, FilterChip } from "@/components/ui/button";
import { Card, FigurePlate, SectionBand } from "@/components/ui/card";
import { CountUp } from "@/components/ui/count-up";
import { EmptyState } from "@/components/ui/empty-state";
import { SearchInput } from "@/components/ui/input";
import { SectionHeading } from "@/components/ui/section-heading";
import { Segmented } from "@/components/ui/segmented";
import { DOMAIN_COLORS, MODEL_META, onBeaconAction, prettyFeature } from "@/lib/beacon";
import {
  CLASS_INK,
  CLASS_RGB,
  EASE_EDITORIAL,
  ENGINEERED_INK,
  LIGHTGBM_SPLIT_INK,
  SURFACE,
} from "@/lib/tokens";
import { COHORT_PROFILE, CORRELATION_MATRIX, FEATURE_IMPORTANCES } from "@/data/extractedData";
import { cn } from "@/lib/utils";

type PanelTab = "importance" | "correlation";
type Source = "consensus" | "CatBoost" | "XGBoost" | "LightGBM";
type LgbMode = "gain" | "split";

const SIGNAL_SUGGESTIONS = ["pass rate", "tuition", "grade", "scholarship"];

const valueOf = (f: (typeof FEATURE_IMPORTANCES)[number], s: Source, lgbMode: LgbMode) =>
  s === "consensus"
    ? f.consensusGain
    : s === "CatBoost"
      ? f.CatBoost
      : s === "XGBoost"
        ? f.XGBoost
        : lgbMode === "gain"
          ? f.LightGBM_gain
          : f.LightGBM_split;

function corrColor(r: number): string {
  const a = Math.min(0.84, Math.pow(Math.abs(r), 1.08) * 0.78 + 0.06);
  return `rgba(${r >= 0 ? CLASS_RGB.Graduate : CLASS_RGB.Dropout}, ${a.toFixed(3)})`;
}

function shortLabel(raw: string): string {
  const pretty = prettyFeature(raw);
  return pretty.length > 20 ? `${pretty.slice(0, 19)}…` : pretty;
}

function CorrelationHeatmap() {
  const { features, matrix } = CORRELATION_MATRIX;
  const [hovered, setHovered] = useState<{ r: number; c: number } | null>(null);
  const [pinned, setPinned] = useState<{ r: number; c: number } | null>(null);
  const cellRefs = useRef<Map<string, HTMLButtonElement>>(new Map());
  const active = hovered ?? pinned;
  const N = features.length;

  const focusCell = (r: number, c: number) => {
    const nr = Math.max(0, Math.min(N - 1, r));
    const nc = Math.max(0, Math.min(nr, c));
    setHovered({ r: nr, c: nc });
    cellRefs.current.get(`${nr}-${nc}`)?.focus();
  };

  const scaleBarGradient = `linear-gradient(90deg, ${CLASS_INK.Dropout}, ${SURFACE.chart} 50%, ${CLASS_INK.Graduate})`;

  /* exception: EX-04 | Dense 12x12 Pearson correlation matrix uses compact tabular cell scale */
  return (
    <div>
      <div className="scroll-hint-x print-compact-matrix overflow-x-auto bg-surface-chart p-3 sm:p-4">
        <table className="min-w-[660px] border-separate border-spacing-1 text-xs">
          <caption className="sr-only">
            Lower-triangular Pearson correlation matrix among the top 12 predictive signals ordered by absolute correlation with outcome
          </caption>
          <thead>
            <tr>
              <th
                scope="col"
                className="sticky left-0 z-10 w-[152px] bg-surface-chart pe-2 text-start font-mono text-[11px] font-normal text-ink-3"
              >
                Feature
              </th>
              {features.map((f, ci) => {
                const colHit = active !== null && (active.c === ci || active.r === ci);
                return (
                  <th
                    key={f.name}
                    scope="col"
                    className="h-24 w-10 align-bottom font-normal"
                    title={prettyFeature(f.name)}
                  >
                    <div
                      className={cn(
                        "mx-auto flex w-4 origin-bottom-left translate-x-2 -rotate-45 items-center justify-start whitespace-nowrap font-mono text-[11px] transition-colors",
                        colHit ? "font-semibold text-ink" : "text-ink-3",
                      )}
                    >
                      {shortLabel(f.name)}
                    </div>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {features.map((rowF, r) => {
              const rowHit = active !== null && (active.r === r || active.c === r);
              return (
                <tr key={rowF.name}>
                  <th
                    scope="row"
                    className={cn(
                      "sticky left-0 z-10 bg-surface-chart pe-2.5 text-start font-sans text-xs whitespace-nowrap transition-colors",
                      rowHit ? "font-semibold text-ink" : "font-medium text-ink-2",
                    )}
                    title={`${prettyFeature(rowF.name)} (r with Target: ${rowF.targetCorr >= 0 ? "+" : ""}${rowF.targetCorr.toFixed(3)})`}
                  >
                    {shortLabel(rowF.name)}
                  </th>
                  {features.map((colF, c) => {
                    if (c > r) {
                      return <td key={colF.name} className="h-8 w-10" />;
                    }
                    const val = matrix[r][c];
                    const isDiag = r === c;
                    const isSelected = active?.r === r && active.c === c;
                    const inCrosshair =
                      active !== null && !isSelected && (active.r === r || active.c === c);
                    const highContrast = !isDiag && Math.abs(val) >= 0.68;
                    const dimmed = active !== null && !isSelected && !inCrosshair;
                    return (
                      <td key={colF.name} className="p-0">
                        <button
                          ref={(el) => {
                            const key = `${r}-${c}`;
                            if (el) cellRefs.current.set(key, el);
                            else cellRefs.current.delete(key);
                          }}
                          type="button"
                          onPointerEnter={(e) => {
                            if (e.pointerType !== "touch") setHovered({ r, c });
                          }}
                          onPointerLeave={() => setHovered(null)}
                          onFocus={() => setHovered({ r, c })}
                          onBlur={() => setHovered(null)}
                          onClick={() =>
                            setPinned((cur) => (cur?.r === r && cur.c === c ? null : { r, c }))
                          }
                          onKeyDown={(e) => {
                            if (e.key === "ArrowDown") {
                              e.preventDefault();
                              focusCell(r + 1, c);
                            } else if (e.key === "ArrowUp") {
                              e.preventDefault();
                              if (r > c) focusCell(r - 1, c);
                              else if (r > 0) focusCell(r - 1, r - 1);
                            } else if (e.key === "ArrowRight") {
                              e.preventDefault();
                              if (c < r) focusCell(r, c + 1);
                            } else if (e.key === "ArrowLeft") {
                              e.preventDefault();
                              if (c > 0) focusCell(r, c - 1);
                            } else if (e.key === "Home") {
                              e.preventDefault();
                              focusCell(r, 0);
                            } else if (e.key === "End") {
                              e.preventDefault();
                              focusCell(r, r);
                            } else if (e.key === "Escape") {
                              setPinned(null);
                            }
                          }}
                          aria-label={`${prettyFeature(rowF.name)} vs ${prettyFeature(colF.name)}: r = ${val.toFixed(3)}`}
                          className={cn(
                            "grid h-8 w-10 cursor-pointer place-items-center rounded-xs font-mono text-[11px] tnum transition-[opacity,transform] duration-120",
                            isSelected && "relative z-10 scale-105 ring-2 ring-ink",
                            inCrosshair && "ring-1 ring-ink/25",
                            dimmed && "opacity-45",
                            isDiag
                              ? "bg-bg-2 text-ink-3"
                              : highContrast
                                ? "font-semibold text-surface"
                                : "font-medium text-ink",
                          )}
                          style={isDiag ? undefined : { background: corrColor(val) }}
                        >
                          {isDiag ? "1.0" : val.toFixed(2).replace("-0.", "-.").replace("0.", ".")}
                        </button>
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-2.5 text-xs">
        {active ? (
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="font-medium text-ink">
              {prettyFeature(features[active.r].name)}{" "}
              <span aria-hidden="true" className="text-ink-3">
                ×
              </span>{" "}
              {prettyFeature(features[active.c].name)}
            </span>
            <span
              className="font-mono font-semibold tnum"
              style={{
                color: matrix[active.r][active.c] >= 0 ? CLASS_INK.Graduate : CLASS_INK.Dropout,
              }}
            >
              r = {matrix[active.r][active.c] >= 0 ? "+" : ""}
              {matrix[active.r][active.c].toFixed(3)}
            </span>
            <span className="font-mono text-ink-3 tnum">
              vs Target: {features[active.r].targetCorr >= 0 ? "+" : ""}
              {features[active.r].targetCorr.toFixed(3)} /{" "}
              {features[active.c].targetCorr >= 0 ? "+" : ""}
              {features[active.c].targetCorr.toFixed(3)}
            </span>
            {pinned && (
              <button
                type="button"
                onClick={() => setPinned(null)}
                className="cursor-pointer text-ink underline underline-offset-2"
              >
                Unpin
              </button>
            )}
          </div>
        ) : (
          <span className="font-mono text-[11px] text-ink-3">
            Top 12 features by |r| with Target · Hover, click, or use arrow keys
          </span>
        )}
        <div className="flex items-center gap-2 font-mono text-[11px] text-ink-3">
          <span>−1.0</span>
          <span
            aria-hidden="true"
            className="h-2.5 w-24 border border-line"
            style={{ background: scaleBarGradient }}
          />
          <span>+1.0</span>
        </div>
      </div>
    </div>
  );
}

const CONSENSUS_RANK: Record<string, number> = Object.fromEntries(
  [...FEATURE_IMPORTANCES]
    .sort((a, b) => b.consensusGain - a.consensusGain)
    .map((f, idx) => [f.feature, idx + 1]),
);

export function Drivers() {
  const [panelTab, setPanelTab] = useState<PanelTab>("importance");
  const [source, setSource] = useState<Source>("consensus");
  const [lgbMode, setLgbMode] = useState<LgbMode>("gain");
  const [domainFilter, setDomainFilter] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [showAll, setShowAll] = useState(false);
  const [expandedFeature, setExpandedFeature] = useState<string | null>(null);
  const [highlightedFeature, setHighlightedFeature] = useState<string | null>(null);
  const highlightTimerRef = useRef<number | null>(null);
  const scrollTimerRef = useRef<number | null>(null);
  const rowRefs = useRef<Map<string, HTMLLIElement>>(new Map());
  const TOP = 12;

  useEffect(() => {
    const off = onBeaconAction((action) => {
      if (action.type !== "select-feature") return;
      const rank = CONSENSUS_RANK[action.feature] ?? 1;
      setPanelTab("importance");
      setDomainFilter(null);
      setSearchQuery("");
      setSource("consensus");
      if (rank > TOP) setShowAll(true);
      setExpandedFeature(action.feature);
      setHighlightedFeature(action.feature);
      if (highlightTimerRef.current) window.clearTimeout(highlightTimerRef.current);
      if (scrollTimerRef.current) window.clearTimeout(scrollTimerRef.current);
      highlightTimerRef.current = window.setTimeout(() => setHighlightedFeature(null), 2000);
      scrollTimerRef.current = window.setTimeout(() => {
        const rowEl = rowRefs.current.get(action.feature);
        if (rowEl) rowEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
        else
          document.getElementById("drivers")?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 220);
    });
    return () => {
      off();
      if (highlightTimerRef.current) window.clearTimeout(highlightTimerRef.current);
      if (scrollTimerRef.current) window.clearTimeout(scrollTimerRef.current);
    };
  }, []);

  const { rows, totalMatching } = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const scored = [...FEATURE_IMPORTANCES]
      .map((f) => ({ ...f, v: valueOf(f, source, lgbMode) }))
      .sort((a, b) => b.v - a.v)
      .filter((f) => (!domainFilter ? true : f.domain === domainFilter))
      .filter(
        (f) =>
          !q ||
          prettyFeature(f.feature).toLowerCase().includes(q) ||
          f.feature.toLowerCase().includes(q) ||
          f.domain.toLowerCase().includes(q),
      );
    const limit = q || showAll ? scored.length : TOP;
    return { rows: scored.slice(0, limit), totalMatching: scored.length };
  }, [domainFilter, lgbMode, searchQuery, showAll, source]);

  const max = rows[0]?.v ?? 1;
  const accent = source === "consensus" ? ENGINEERED_INK : MODEL_META[source].color;

  const drop = COHORT_PROFILE.find((c) => c.cls === "Dropout")!;
  const grad = COHORT_PROFILE.find((c) => c.cls === "Graduate")!;

  return (
    <SectionBand id="drivers" tone="vellum" aria-labelledby="drivers-title">
      <SectionHeading
        id="drivers-title"
        index="06"
        kicker="Feature drivers"
        folio="41 Predictors · 6 Domains · Pearson r Matrix"
        title="First-year momentum and tuition status dominate."
        lead="Academic velocity outweighs demographic background across every architecture. Engineered pass-rate ratios occupy the top two consensus ranks."
      />

      <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-8">
          <FigurePlate id="fig-06" className="pt-2.5 pb-5 sm:pt-3 sm:pb-6">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line pb-3">
              <div>
                <div
                  aria-live="polite"
                  aria-atomic="true"
                  className="font-mono text-[11px] tracking-[0.085em] text-ink-3 uppercase"
                >
                  {panelTab === "importance"
                    ? domainFilter
                      ? `Fig. 06. ${domainFilter} (${rows.length}/${totalMatching})`
                      : `Fig. 06. Showing ${rows.length} of ${totalMatching} signals`
                    : "Fig. 06. Top 12 Pearson r matrix"}
                </div>
                <h3 className="font-display mt-1 text-2xl font-normal text-ink">
                  {panelTab === "importance"
                    ? "Normalised feature importance"
                    : "Signal correlation map"}
                </h3>
              </div>
              <Segmented
                size="sm"
                ariaLabel="Drivers view"
                value={panelTab}
                onChange={setPanelTab}
                options={[
                  { value: "importance", label: "Importance" },
                  { value: "correlation", label: "Correlation map" },
                ]}
              />
            </div>

            <AnimatePresence mode="wait">
              {panelTab === "importance" ? (
                <motion.div
                  key="importance"
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0, transition: { duration: 0.18, ease: EASE_EDITORIAL } }}
                  exit={{ opacity: 0, y: -3, transition: { duration: 0.11, ease: EASE_EDITORIAL } }}
                  className="mt-5"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <Segmented
                      size="sm"
                      ariaLabel="Importance source"
                      value={source}
                      onChange={setSource}
                      options={[
                        { value: "consensus", label: "Consensus", color: ENGINEERED_INK },
                        { value: "CatBoost", label: "CatBoost", color: MODEL_META.CatBoost.color },
                        { value: "XGBoost", label: "XGBoost", color: MODEL_META.XGBoost.color },
                        { value: "LightGBM", label: "LightGBM", color: MODEL_META.LightGBM.color },
                      ]}
                    />
                    {source === "LightGBM" && (
                      <Segmented
                        size="sm"
                        ariaLabel="LightGBM importance type"
                        value={lgbMode}
                        onChange={setLgbMode}
                        options={[
                          { value: "gain", label: "Gain", color: MODEL_META.LightGBM.color },
                          { value: "split", label: "Split", color: MODEL_META.LightGBM.color },
                        ]}
                      />
                    )}
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <SearchInput
                      value={searchQuery}
                      onChange={setSearchQuery}
                      placeholder="Filter 41 signals…"
                      ariaLabel="Filter predictive signals"
                      className="min-w-[180px] flex-1"
                    />
                    {!searchQuery.trim() && totalMatching > TOP && (
                      <Button
                        variant="secondary"
                        size="sm"
                        aria-pressed={showAll}
                        onClick={() => setShowAll((v) => !v)}
                        className="font-mono text-[11px]"
                      >
                        {showAll ? `Top ${TOP}` : `Show all ${totalMatching}`}
                      </Button>
                    )}
                  </div>

                  {rows.length === 0 ? (
                    <div className="mt-5">
                      <EmptyState
                        title="No predictive signals match this filter"
                        description={
                          domainFilter
                            ? `No signals in “${domainFilter}” match “${searchQuery.trim().length > 48 ? `${searchQuery.trim().slice(0, 48)}…` : searchQuery.trim()}”.`
                            : `No signals among the 41 predictors match “${searchQuery.trim().length > 48 ? `${searchQuery.trim().slice(0, 48)}…` : searchQuery.trim()}”.`
                        }
                        suggestions={SIGNAL_SUGGESTIONS}
                        onSelectSuggestion={(s) => {
                          setDomainFilter(null);
                          setSearchQuery(s);
                        }}
                        onReset={() => {
                          setDomainFilter(null);
                          setSearchQuery("");
                        }}
                      />
                    </div>
                  ) : (
                    <ol className="mt-5 divide-y divide-line border-y border-line">
                      {rows.map((r, i) => {
                        const isExpanded = expandedFeature === r.feature;
                        const isHighlighted = highlightedFeature === r.feature;
                        const breakdown = [
                          { label: "CatBoost", value: r.CatBoost, color: MODEL_META.CatBoost.color },
                          { label: "XGBoost", value: r.XGBoost, color: MODEL_META.XGBoost.color },
                          {
                            label: "LightGBM (Gain)",
                            value: r.LightGBM_gain,
                            color: MODEL_META.LightGBM.color,
                          },
                          {
                            label: "LightGBM (Split)",
                            value: r.LightGBM_split,
                            color: LIGHTGBM_SPLIT_INK,
                          },
                        ];
                        const localMax = Math.max(0.01, ...breakdown.map((b) => b.value));
                        return (
                          <li
                            key={r.feature}
                            ref={(el) => {
                              if (el) rowRefs.current.set(r.feature, el);
                              else rowRefs.current.delete(r.feature);
                            }}
                            className={cn(
                              "transition-colors",
                              isHighlighted
                                ? "bg-catboost/[0.08]"
                                : isExpanded
                                  ? "bg-bg-2/80"
                                  : "hover:bg-bg-2/45",
                            )}
                          >
                            <button
                              type="button"
                              aria-expanded={isExpanded}
                              onClick={() =>
                                setExpandedFeature((cur) => (cur === r.feature ? null : r.feature))
                              }
                              className="w-full cursor-pointer space-y-1.5 px-2.5 py-2.5 text-left md:grid md:grid-cols-[24px_minmax(152px,208px)_1fr_52px_16px] md:items-center md:gap-3 md:space-y-0"
                            >
                              <div className="flex items-center justify-between gap-2 md:contents">
                                <div className="flex min-w-0 items-center gap-2 md:contents">
                                  <span className="font-mono text-[11px] text-ink-3 tnum">
                                    {String(i + 1).padStart(2, "0")}
                                  </span>
                                  <span className="flex min-w-0 items-center gap-1.5 text-[13px] font-medium text-ink">
                                    <span className="truncate">{prettyFeature(r.feature)}</span>
                                    {r.isEngineered && (
                                      <Badge
                                        tone="engineered"
                                        className="shrink-0 px-1.5 py-0 text-[11px]"
                                      >
                                        Ratio
                                      </Badge>
                                    )}
                                  </span>
                                </div>
                                <span
                                  className="shrink-0 font-mono text-xs tnum md:hidden"
                                  style={{ color: accent }}
                                >
                                  {(r.v * 100).toFixed(1)}%
                                </span>
                              </div>

                              <div className="h-4 overflow-hidden bg-bg-2">
                                <div
                                  className="h-full w-full origin-left transition-transform duration-300 ease-out"
                                  style={{
                                    transform: `scaleX(${Math.max(0.02, r.v / max)})`,
                                    background: DOMAIN_COLORS[r.domain],
                                  }}
                                />
                              </div>

                              <span
                                className="hidden text-right font-mono text-xs font-medium tnum md:block"
                                style={{ color: accent }}
                              >
                                {(r.v * 100).toFixed(1)}%
                              </span>
                              <ChevronDown
                                aria-hidden="true"
                                className={cn(
                                  "hidden h-3.5 w-3.5 text-ink-3 transition-transform duration-150 md:block",
                                  isExpanded && "rotate-180 text-ink",
                                )}
                              />
                            </button>

                            <AnimatePresence initial={false}>
                              {isExpanded && (
                                <motion.div
                                  initial={{ opacity: 0, height: 0 }}
                                  animate={{ opacity: 1, height: "auto" }}
                                  exit={{ opacity: 0, height: 0 }}
                                  transition={{ duration: 0.16, ease: EASE_EDITORIAL }}
                                  className="overflow-hidden"
                                >
                                  <div className="border-t border-line/80 bg-surface px-4 py-3">
                                    <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px]">
                                      <span className="inline-flex items-center gap-1.5 font-medium text-ink-2">
                                        <span
                                          aria-hidden="true"
                                          className="h-2 w-2 rounded-xs"
                                          style={{ background: DOMAIN_COLORS[r.domain] }}
                                        />
                                        {r.domain}
                                      </span>
                                      <span className="font-mono text-ink-3 tnum">
                                        Rank <b className="text-ink">#{CONSENSUS_RANK[r.feature]}</b>{" "}
                                        / {FEATURE_IMPORTANCES.length} · Gain{" "}
                                        {(r.consensusGain * 100).toFixed(2)}%
                                      </span>
                                    </div>
                                    <div className="grid gap-2.5 sm:grid-cols-2">
                                      {breakdown.map((b) => (
                                        <div key={b.label} className="space-y-1">
                                          <div className="flex justify-between font-mono text-[11px] tnum">
                                            <span className="text-ink-3">{b.label}</span>
                                            <span className="text-ink">
                                              {(b.value * 100).toFixed(2)}%
                                            </span>
                                          </div>
                                          <div className="h-1.5 bg-bg-2">
                                            <div
                                              className="h-full"
                                              style={{
                                                width: `${Math.max(1.5, (b.value / localMax) * 100)}%`,
                                                background: b.color,
                                              }}
                                            />
                                          </div>
                                        </div>
                                      ))}
                                    </div>
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </li>
                        );
                      })}
                    </ol>
                  )}

                  {rows.length > 0 && (
                    <p className="mt-2.5 font-mono text-[11px] text-ink-3">
                      Select any row to inspect per-model gain and split attribution.
                    </p>
                  )}

                  <div className="mt-4 flex flex-wrap gap-1.5 border-t border-line pt-4 text-[11px]">
                    <FilterChip
                      active={domainFilter === null}
                      onClick={() => setDomainFilter(null)}
                      className="px-2"
                    >
                      All domains
                    </FilterChip>
                    {Object.entries(DOMAIN_COLORS).map(([d, c]) => (
                      <FilterChip
                        key={d}
                        active={domainFilter === d}
                        dotColor={c}
                        onClick={() => setDomainFilter((cur) => (cur === d ? null : d))}
                        className="px-2"
                      >
                        {d === "Engineered Velocity" ? "Engineered" : d}
                      </FilterChip>
                    ))}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="correlation"
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0, transition: { duration: 0.18, ease: EASE_EDITORIAL } }}
                  exit={{ opacity: 0, y: -3, transition: { duration: 0.11, ease: EASE_EDITORIAL } }}
                  className="mt-5"
                >
                  <CorrelationHeatmap />
                </motion.div>
              )}
            </AnimatePresence>
          </FigurePlate>
        </div>

        <div className="space-y-8 lg:col-span-4">
          <Card padding="lg" className="border-t-2 border-t-graduate">
            <div className="flex items-baseline justify-between gap-2 font-mono text-[11px] tracking-[0.095em] text-ink-3 uppercase">
              <span>Pass-rate contrast</span>
              <span className="font-semibold text-graduate tnum">2.7×</span>
            </div>
            <div className="font-display my-3.5 text-4xl font-normal tracking-[-0.02em] text-ink tnum sm:text-5xl">
              <CountUp to={grad.overallPassRatePct} decimals={0} suffix="%" />{" "}
              <span className="text-xl italic text-ink-3">vs.</span>{" "}
              <span className="text-dropout">
                <CountUp to={drop.overallPassRatePct} decimals={0} suffix="%" />
              </span>
            </div>
            <p className="text-sm leading-relaxed text-ink-2">
              Graduates pass ~90% of attempted year-one units (6.2/sem); dropouts pass roughly
              one-third (1.9–2.6/sem).
            </p>
          </Card>

          <Card padding="lg" className="border-t-2 border-t-dropout">
            <div className="flex items-baseline justify-between gap-2 font-mono text-[11px] tracking-[0.095em] text-ink-3 uppercase">
              <span>Tuition arrears</span>
              <span className="font-semibold text-dropout tnum">24.8×</span>
            </div>
            <div className="font-display my-3.5 text-4xl font-normal tracking-[-0.02em] text-dropout tnum sm:text-5xl">
              <CountUp to={drop.tuitionArrearsPct} decimals={1} suffix="%" />
            </div>
            <p className="text-sm leading-relaxed text-ink-2">
              of dropouts had overdue tuition vs.{" "}
              <span className="font-semibold text-graduate tnum">{grad.tuitionArrearsPct}%</span> of
              graduates: an observational association, not proof of causation.
            </p>
          </Card>
        </div>
      </div>
    </SectionBand>
  );
}
