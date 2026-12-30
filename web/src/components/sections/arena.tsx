"use client";

import { scaleLinear } from "d3-scale";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import { Callout } from "@/components/ui/callout";
import { Card, FigurePermalink, FigurePlate, SectionBand } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { Segmented } from "@/components/ui/segmented";
import { SignalCurves } from "@/components/sections/signal-curves";
import { CLASSES, CLASS_META, MODELS, MODEL_META, type ModelName } from "@/lib/beacon";
import { CLASS_INK, EASE_EDITORIAL, INK, MODEL_INK, SURFACE, hexWithAlpha } from "@/lib/tokens";
import {
  BOOTSTRAP_CIS,
  CONFUSION_MATRICES,
  MASTER_METRICS,
  MCNEMAR_PAIRS,
} from "@/data/extractedData";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/*  Shared inline model pill switcher                                  */
/* ------------------------------------------------------------------ */
function ModelPillSwitcher({
  model,
  onSelect,
}: {
  model: ModelName;
  onSelect: (m: ModelName) => void;
}) {
  return (
    <div className="flex items-center gap-0.5 rounded-sm border border-line bg-bg-2/80 p-0.5">
      {MODELS.map((m) => {
        const active = m === model;
        return (
          <button
            key={m}
            type="button"
            aria-pressed={active}
            onClick={() => onSelect(m)}
            className={cn(
              "inline-flex min-h-11 cursor-pointer items-center gap-1 rounded-sm px-2.5 py-1 font-mono text-[11px] font-medium transition-colors sm:min-h-7 sm:px-2",
              active ? "bg-ink text-bg" : "text-ink-3 hover:text-ink",
            )}
          >
            <span
              aria-hidden="true"
              className={cn(
                "inline-flex shrink-0 items-center justify-center rounded-xs",
                active && "bg-surface p-[1.5px]",
              )}
            >
              <span
                className="block h-1.5 w-1.5 rounded-xs"
                style={{ background: MODEL_META[m].color }}
              />
            </span>
            {m === "CatBoost" ? "CB" : m === "XGBoost" ? "XGB" : "LGB"}
          </button>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Metric explorer                                                    */
/* ------------------------------------------------------------------ */
const METRIC_DEFS = [
  { key: "accuracy", label: "Accuracy", pct: true },
  { key: "f1Macro", label: "Macro F1", pct: true },
  { key: "f1Weighted", label: "Weighted F1", pct: true },
  { key: "rocAuc", label: "ROC-AUC", pct: false },
  { key: "kappa", label: "Cohen's κ", pct: false },
  { key: "mcc", label: "MCC", pct: false },
] as const;
type MetricKey = (typeof METRIC_DEFS)[number]["key"];

function MetricExplorer({
  selected,
  onSelect,
}: {
  selected: ModelName;
  onSelect: (m: ModelName) => void;
}) {
  const [metric, setMetric] = useState<MetricKey>("accuracy");
  const [zoom, setZoom] = useState(false);
  const def = METRIC_DEFS.find((m) => m.key === metric)!;

  const values = MODELS.map((m) => MASTER_METRICS[m][metric] as number);
  const best = Math.max(...values);
  const lo = zoom ? Math.floor((Math.min(...values) - 0.04) * 20) / 20 : 0;
  const hi = zoom ? Math.min(1, Math.ceil((best + 0.015) * 100) / 100) : 1;

  const fmt = (v: number) => (def.pct ? `${(v * 100).toFixed(2)}%` : v.toFixed(4));

  return (
    <Card padding="lg" className="flex h-full flex-col justify-between">
      <div>
        <div className="mb-3 font-mono text-[11px] tracking-[0.095em] text-ink-3 uppercase">
          Holdout discrimination · N = 885
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Segmented
            size="sm"
            ariaLabel="Metric"
            value={metric}
            onChange={setMetric}
            options={METRIC_DEFS.map((m) => ({ value: m.key, label: m.label }))}
          />
          <button
            type="button"
            role="switch"
            aria-checked={zoom}
            onClick={() => setZoom((z) => !z)}
            className="flex min-h-11 cursor-pointer items-center gap-2 text-xs font-medium text-ink-2 select-none hover:text-ink sm:min-h-8"
          >
            <span>Zoom axis</span>
            <span
              className={cn(
                "relative h-5 w-9 rounded-sm border transition-colors duration-150",
                zoom ? "border-ink bg-ink" : "border-line-strong bg-bg-2",
              )}
            >
              <span
                className={cn(
                  "absolute top-0.5 left-0.5 h-3.5 w-3.5 rounded-xs transition-transform duration-150",
                  zoom ? "translate-x-4 bg-bg" : "bg-ink-2",
                )}
              />
            </span>
          </button>
        </div>

        <div className="mt-7 space-y-5">
          {MODELS.map((m, i) => {
            const v = values[i];
            const w = ((v - lo) / (hi - lo)) * 100;
            const isBest = v === best;
            const active = m === selected;
            return (
              <button
                key={m}
                type="button"
                aria-pressed={active}
                onClick={() => onSelect(m)}
                className="group block w-full cursor-pointer text-left"
              >
                <div className="mb-1.5 flex items-baseline justify-between gap-2">
                  <span className="flex items-center gap-2 text-sm font-medium text-ink">
                    <span
                      aria-hidden="true"
                      className="h-2.5 w-2.5 rounded-xs"
                      style={{ background: MODEL_META[m].color }}
                    />
                    {m}
                    {isBest && (
                      <span
                        className="font-mono text-[11px] font-semibold tracking-[0.07em] uppercase"
                        style={{ color: MODEL_META[m].color }}
                      >
                        · Peak
                      </span>
                    )}
                  </span>
                  <span className="font-mono text-sm font-medium text-ink tnum">{fmt(v)}</span>
                </div>
                <div
                  className={cn(
                    "h-6 overflow-hidden border bg-bg-2 transition-colors",
                    active ? "border-ink" : "border-line group-hover:border-line-strong",
                  )}
                >
                  <motion.div
                    initial={false}
                    animate={{ scaleX: Math.max(0.02, w / 100) }}
                    transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                    className="h-full w-full origin-left"
                    style={{ background: MODEL_META[m].color }}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3 font-mono text-[11px] text-ink-3 tnum">
        <span>{def.pct ? `${(lo * 100).toFixed(0)}%` : lo.toFixed(2)}</span>
        <span className="text-center font-sans text-xs text-ink-2">
          {zoom
            ? "Truncated axis magnifies sub-point spreads."
            : "Zero-origin scale reveals near-identical parity."}
        </span>
        <span>{def.pct ? `${(hi * 100).toFixed(0)}%` : hi.toFixed(2)}</span>
      </div>
    </Card>
  );
}

/* ------------------------------------------------------------------ */
/*  2D Pareto Operational Frontier (D3 SVG) + Compact Timing Ledger    */
/* ------------------------------------------------------------------ */
function OperationalFrontier({
  selected,
  onSelect,
}: {
  selected: ModelName;
  onSelect: (m: ModelName) => void;
}) {
  const [hovered, setHovered] = useState<ModelName | null>(null);
  const [focused, setFocused] = useState<ModelName | null>(null);

  const W = 440;
  const H = 224;
  const pad = { top: 20, right: 24, bottom: 38, left: 54 };
  const iw = W - pad.left - pad.right;
  const ih = H - pad.top - pad.bottom;

  const { x, y } = useMemo(() => {
    const sx = scaleLinear().domain([0, 1.55]).range([pad.left, pad.left + iw]);
    const sy = scaleLinear().domain([0, 0.0088]).range([pad.top + ih, pad.top]);
    return { x: sx, y: sy };
  }, [ih, iw, pad.left, pad.top]);

  const points = MODELS.map((m) => ({
    m,
    train: MASTER_METRICS[m].trainTimeMean,
    trainSd: MASTER_METRICS[m].trainTimeStd,
    infer: MASTER_METRICS[m].inferTimeMean,
    inferSd: MASTER_METRICS[m].inferTimeStd,
    color: MODEL_META[m].color,
  }));

  const lgb = points.find((p) => p.m === "LightGBM")!;
  const cb = points.find((p) => p.m === "CatBoost")!;

  const xTicks = [0, 0.5, 1.0, 1.5];
  const yTicks = [0, 0.002, 0.004, 0.006, 0.008];

  const labelOffset: Record<
    ModelName,
    { dx: number; dy: number; anchor: "start" | "end"; tag: string }
  > = {
    LightGBM: { dx: 13, dy: -11, anchor: "start", tag: "Fastest retrain" },
    CatBoost: { dx: 20, dy: -2, anchor: "start", tag: "Fastest batch scoring" },
    XGBoost: { dx: -12, dy: 18, anchor: "end", tag: "Peak ROC-AUC" },
  };

  return (
    <Card padding="lg" className="flex h-full flex-col justify-between">
      <div>
        <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
          <span className="font-mono text-[11px] tracking-[0.095em] text-ink-3 uppercase">
            2D Operational Pareto Frontier
          </span>
          <span className="font-mono text-[11px] text-ink-3 tnum">
            10 runs · 2 warm-ups · ±1 SD
          </span>
        </div>

        <div className="overflow-hidden rounded-sm border border-line bg-surface-chart p-2">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="h-auto w-full select-none"
            role="img"
            aria-label="Operational Pareto frontier plotting training time against batch inference latency with error bars"
          >
            {xTicks.map((t) => (
              <g key={`x-${t}`}>
                <line x1={x(t)} x2={x(t)} y1={pad.top} y2={pad.top + ih} stroke={INK.grid} />
                <text
                  x={x(t)}
                  y={pad.top + ih + 15}
                  textAnchor="middle"
                  fill={INK.muted}
                  className="font-mono text-[9.5px]"
                >
                  {t.toFixed(1)}s
                </text>
              </g>
            ))}
            {yTicks.map((t) => (
              <g key={`y-${t}`}>
                <line x1={pad.left} x2={pad.left + iw} y1={y(t)} y2={y(t)} stroke={INK.grid} />
                <text
                  x={pad.left - 8}
                  y={y(t) + 3}
                  textAnchor="end"
                  fill={INK.muted}
                  className="font-mono text-[9.5px]"
                >
                  {t === 0 ? "0" : t.toFixed(3)}
                </text>
              </g>
            ))}

            <line
              x1={pad.left}
              x2={pad.left + iw}
              y1={pad.top + ih}
              y2={pad.top + ih}
              stroke={INK.axis}
            />
            <line x1={pad.left} x2={pad.left} y1={pad.top} y2={pad.top + ih} stroke={INK.axis} />

            <text
              x={pad.left + iw / 2}
              y={H - 5}
              textAnchor="middle"
              fill={INK.secondary}
              className="font-sans text-[10px]"
            >
              Final fit time (s) | lower is faster
            </text>
            <text
              x={13}
              y={pad.top + ih / 2}
              textAnchor="middle"
              transform={`rotate(-90 13 ${pad.top + ih / 2})`}
              fill={INK.secondary}
              className="font-sans text-[10px]"
            >
              Batch infer (ms / student)
            </text>

            <text
              x={pad.left + 8}
              y={pad.top + ih - 8}
              fill={CLASS_INK.Graduate}
              className="font-mono text-[9.5px] font-medium"
            >
              ↙ Faster overall
            </text>

            <line
              x1={x(lgb.train)}
              y1={y(lgb.infer)}
              x2={x(cb.train)}
              y2={y(cb.infer)}
              stroke={CLASS_INK.Graduate}
              strokeWidth={1.6}
              strokeDasharray="3.5 3"
              strokeOpacity={0.78}
            />
            <text
              x={(x(lgb.train) + x(cb.train)) / 2 - 26}
              y={(y(lgb.infer) + y(cb.infer)) / 2 + 23}
              textAnchor="middle"
              fill={CLASS_INK.Graduate}
              stroke={SURFACE.chart}
              strokeWidth={3}
              paintOrder="stroke"
              strokeLinejoin="round"
              className="font-mono text-[9.5px] font-semibold uppercase"
            >
              Pareto optimal
            </text>

            {points.map((pt) => {
              const cx = x(pt.train);
              const cy = y(pt.infer);
              const xLo = x(Math.max(0, pt.train - pt.trainSd));
              const xHi = x(pt.train + pt.trainSd);
              const yLo = y(Math.max(0, pt.infer - pt.inferSd));
              const yHi = y(pt.infer + pt.inferSd);
              const isFocused = pt.m === focused;
              const isFocus = pt.m === selected || pt.m === hovered || isFocused;
              const lo = labelOffset[pt.m];

              return (
                <g
                  key={pt.m}
                  role="button"
                  tabIndex={0}
                  aria-pressed={pt.m === selected}
                  aria-label={`Select ${pt.m}: train ${pt.train.toFixed(2)}s, inference ${pt.infer.toFixed(4)}ms`}
                  className="cursor-pointer focus:outline-none"
                  onClick={() => onSelect(pt.m)}
                  onPointerEnter={() => setHovered(pt.m)}
                  onPointerLeave={() => setHovered(null)}
                  onFocus={() => setFocused(pt.m)}
                  onBlur={() => setFocused(null)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onSelect(pt.m);
                    }
                  }}
                >
                  {isFocused && (
                    <circle
                      cx={cx}
                      cy={cy}
                      r={10.5}
                      fill="none"
                      stroke={MODEL_INK.CatBoost}
                      strokeWidth={2}
                    />
                  )}
                  <line
                    x1={xLo}
                    x2={xHi}
                    y1={cy}
                    y2={cy}
                    stroke={pt.color}
                    strokeWidth={1.5}
                    strokeOpacity={0.75}
                  />
                  <line x1={xLo} x2={xLo} y1={cy - 3} y2={cy + 3} stroke={pt.color} strokeWidth={1.2} />
                  <line x1={xHi} x2={xHi} y1={cy - 3} y2={cy + 3} stroke={pt.color} strokeWidth={1.2} />

                  <line
                    x1={cx}
                    x2={cx}
                    y1={yLo}
                    y2={yHi}
                    stroke={pt.color}
                    strokeWidth={1.5}
                    strokeOpacity={0.75}
                  />
                  <line x1={cx - 3} x2={cx + 3} y1={yLo} y2={yLo} stroke={pt.color} strokeWidth={1.2} />
                  <line x1={cx - 3} x2={cx + 3} y1={yHi} y2={yHi} stroke={pt.color} strokeWidth={1.2} />

                  <circle
                    cx={cx}
                    cy={cy}
                    r={isFocus ? 6.2 : 5}
                    fill={pt.color}
                    stroke={isFocus ? INK.primary : SURFACE.card}
                    strokeWidth={isFocus ? 2 : 1.6}
                  />

                  <text
                    x={cx + lo.dx}
                    y={cy + lo.dy}
                    textAnchor={lo.anchor}
                    className="font-sans text-[10.5px] font-semibold"
                    fill={INK.primary}
                  >
                    {pt.m}
                  </text>
                  <text
                    x={cx + lo.dx}
                    y={cy + lo.dy + 11}
                    textAnchor={lo.anchor}
                    fill={INK.muted}
                    className="font-mono text-[9.5px]"
                  >
                    {lo.tag}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      <table className="mt-4 w-full border-y border-line font-mono text-[11px] tnum">
        <caption className="sr-only">
          Model training fit time in seconds and batch inference latency in milliseconds per student across 10 timed runs
        </caption>
        <thead>
          <tr className="border-b border-line text-[11px] tracking-[0.07em] text-ink-3 uppercase">
            <th scope="col" className="py-1.5 text-start font-medium">
              Model
            </th>
            <th scope="col" className="py-1.5 text-end font-medium">
              Fit (s)
            </th>
            <th scope="col" className="py-1.5 text-end font-medium">
              Batch (ms/smp)
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line/70">
          {points.map((pt) => {
            const fastestFit = pt.m === "LightGBM";
            const fastestInfer = pt.m === "CatBoost";
            const isSelected = selected === pt.m;
            return (
              <tr
                key={pt.m}
                className={cn(
                  "transition-colors",
                  isSelected ? "bg-bg-2/80" : "hover:bg-bg-2/45",
                )}
              >
                <th scope="row" className="py-1 text-start font-sans text-xs font-medium text-ink">
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => onSelect(pt.m)}
                    className="inline-flex min-h-11 w-full cursor-pointer items-center gap-1.5 rounded-xs text-start hover:underline sm:min-h-8"
                  >
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 shrink-0 rounded-xs"
                      style={{ background: pt.color }}
                    />
                    {pt.m}
                  </button>
                </th>
                <td
                  className={cn(
                    "py-2 text-end",
                    fastestFit ? "font-semibold text-graduate" : "text-ink-2",
                  )}
                >
                  {pt.train.toFixed(2)} ± {pt.trainSd.toFixed(2)}
                </td>
                <td
                  className={cn(
                    "py-2 text-end",
                    fastestInfer ? "font-semibold text-graduate" : "text-ink-2",
                  )}
                >
                  {pt.infer.toFixed(4)} ± {pt.inferSd.toFixed(4)}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </Card>
  );
}

/* ------------------------------------------------------------------ */
/*  Confusion matrix                                                   */
/* ------------------------------------------------------------------ */
function Confusion({
  model,
  onSelect,
}: {
  model: ModelName;
  onSelect: (m: ModelName) => void;
}) {
  const cm = CONFUSION_MATRICES[model];
  const miss = cm.dropoutAsGraduateRate;
  const cohortMissPct = ((cm.dropoutAsGraduateCount / 885) * 100).toFixed(2);
  const [hoveredCell, setHoveredCell] = useState<[number, number] | null>(null);
  const [pinnedCell, setPinnedCell] = useState<[number, number] | null>(null);
  const activeCell = hoveredCell ?? pinnedCell;

  const describeCell = (r: number, c: number) => {
    const count = cm.counts[r][c];
    const rowPct = (cm.rowNormalized[r][c] * 100).toFixed(1);
    const rowTotal = cm.counts[r].reduce((a, b) => a + b, 0);
    const actual = CLASSES[r];
    const pred = CLASSES[c];
    if (r === c) {
      return {
        tone: "border-graduate/40 bg-graduate/[0.08]",
        label: "Correct",
        text: (
          <>
            <span className="font-semibold text-graduate">{count}</span> of {rowTotal}{" "}
            {actual.toLowerCase()}s matched ({rowPct}%).
          </>
        ),
      };
    }
    if (r === 0 && c === 2) {
      return {
        tone: "border-dropout/45 bg-dropout/[0.08]",
        label: "Blind spot",
        text: (
          <>
            <span className="font-semibold text-dropout">{count} dropouts</span> predicted as
            graduate: {rowPct}% of dropouts ({cohortMissPct}% of holdout).
          </>
        ),
      };
    }
    return {
      tone:
        r === 1 || c === 1
          ? "border-enrolled/45 bg-enrolled/[0.08]"
          : "border-dropout/35 bg-dropout/[0.07]",
      label: r === 1 || c === 1 ? "Enrolled overlap" : "Misclassification",
      text: (
        <>
          <span className="font-semibold text-ink">{count}</span> actual {actual.toLowerCase()}s
          predicted as {pred.toLowerCase()} ({rowPct}% of {rowTotal}).
        </>
      ),
    };
  };

  const info = activeCell ? describeCell(activeCell[0], activeCell[1]) : null;

  /* exception: EX-04 | Dense analytical confusion matrix uses compact tabular grid scale */
  return (
    <FigurePlate id="fig-03" className="h-full">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-bg-2/45 px-4 py-2 sm:px-5">
        <span className="font-mono text-[11px] font-semibold tracking-[0.095em] text-ink uppercase">
          Fig. 03 | Confusion matrix ({model})
        </span>
        <div className="flex items-center gap-1.5">
          <ModelPillSwitcher model={model} onSelect={onSelect} />
          <FigurePermalink anchorId="fig-03" label="Fig. 03" />
        </div>
      </div>

      <div className="p-4 sm:p-6">
        <div className="grid grid-cols-[auto_1fr] gap-x-2">
          <div />
          <div className="mb-1.5 grid grid-cols-3 gap-1.5 text-center font-mono text-[11px] text-ink-3">
            {CLASSES.map((c) => (
              <span key={c}>
                <span className="hidden sm:inline">Pred. </span>
                {c}
              </span>
            ))}
          </div>
          <div className="grid grid-rows-3 gap-1.5 text-center font-mono text-[11px] text-ink-3">
            {CLASSES.map((c) => (
              <span
                key={c}
                className="flex rotate-180 items-center justify-center [writing-mode:vertical-rl] [text-orientation:mixed]"
              >
                Actual {c}
              </span>
            ))}
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            {cm.counts.map((row, r) =>
              row.map((count, c) => {
                const n = cm.rowNormalized[r][c];
                const diag = r === c;
                const isMiss = r === 0 && c === 2;
                const isPinned = pinnedCell?.[0] === r && pinnedCell?.[1] === c;
                const isActive = activeCell?.[0] === r && activeCell?.[1] === c;
                const color = diag ? CLASS_META[CLASSES[r]].color : CLASS_INK.Dropout;
                const bgAlpha = diag ? 0.08 + n * 0.2 : 0.04 + n * 0.22;
                const borderAlpha = isMiss ? 0.85 : diag ? 0.28 + n * 0.35 : 0.16 + n * 0.35;
                return (
                  <button
                    key={`${r}-${c}`}
                    type="button"
                    aria-pressed={isPinned}
                    aria-label={`Actual ${CLASSES[r]}, predicted ${CLASSES[c]}: ${count} students (${(n * 100).toFixed(1)}%)`}
                    onPointerEnter={(e) => {
                      if (e.pointerType !== "touch") setHoveredCell([r, c]);
                    }}
                    onPointerLeave={() => setHoveredCell(null)}
                    onFocus={() => setHoveredCell([r, c])}
                    onBlur={() => setHoveredCell(null)}
                    onClick={() =>
                      setPinnedCell((cur) => (cur?.[0] === r && cur?.[1] === c ? null : [r, c]))
                    }
                    className={cn(
                      "relative flex min-h-[78px] cursor-pointer flex-col items-center justify-center gap-0.5 rounded-sm border px-1 py-1.5 transition-colors duration-150 sm:aspect-square sm:min-h-0",
                      isActive && "z-10 ring-2 ring-ink",
                    )}
                    style={{
                      background: hexWithAlpha(color, bgAlpha),
                      borderColor: hexWithAlpha(color, borderAlpha),
                      borderTopWidth: isMiss ? "2.5px" : undefined,
                    }}
                  >
                    {isMiss && (
                      <span className="rounded-xs bg-dropout px-1.5 py-0.5 font-mono text-[11px] leading-none font-medium tracking-tight whitespace-nowrap text-white uppercase">
                        <span className="hidden sm:inline">Blind spot</span>
                        <span className="sm:hidden">Miss</span>
                      </span>
                    )}
                    <motion.span
                      key={`${model}-${r}-${c}`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.16 }}
                      className="font-display text-xl leading-none font-normal text-ink tnum sm:text-[1.7rem]"
                    >
                      {count}
                    </motion.span>
                    <span className="font-mono text-[11px] leading-none text-ink-2 tnum">
                      {(n * 100).toFixed(0)}%
                    </span>
                  </button>
                );
              }),
            )}
          </div>
        </div>

        {info ? (
          <div
            className={cn(
              "mt-4 flex items-start justify-between gap-3 rounded-sm border p-3 text-xs leading-relaxed text-ink-2",
              info.tone,
            )}
          >
            <div>
              <span className="font-mono text-[11px] font-semibold tracking-wider text-ink uppercase">
                {info.label} ·{" "}
              </span>
              {info.text}
            </div>
            {pinnedCell && (
              <button
                type="button"
                onClick={() => setPinnedCell(null)}
                className="shrink-0 cursor-pointer font-mono text-[11px] text-ink underline underline-offset-2"
              >
                Unpin
              </button>
            )}
          </div>
        ) : (
          <div className="mt-4 rounded-sm border border-dropout/35 bg-dropout/[0.06] p-3 text-xs leading-relaxed text-ink-2">
            <span className="font-semibold text-dropout tnum">
              {cm.dropoutAsGraduateCount}/{cm.dropoutSupport} dropouts ({(miss * 100).toFixed(2)}%)
            </span>{" "}
            predicted as graduate ({cohortMissPct}% of holdout).
          </div>
        )}
      </div>
    </FigurePlate>
  );
}

/* ------------------------------------------------------------------ */
/*  Per-class metrics                                                  */
/* ------------------------------------------------------------------ */
function PerClass({
  model,
  onSelect,
}: {
  model: ModelName;
  onSelect: (m: ModelName) => void;
}) {
  const pc = MASTER_METRICS[model].perClass;
  return (
    <FigurePlate id="table-02" className="h-full">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-bg-2/45 px-4 py-2 sm:px-5">
        <span className="font-mono text-[11px] font-semibold tracking-[0.095em] text-ink uppercase">
          Table 02 | Per-class holdout performance ({model})
        </span>
        <div className="flex items-center gap-1.5">
          <ModelPillSwitcher model={model} onSelect={onSelect} />
          <FigurePermalink anchorId="table-02" label="Table 02" />
        </div>
      </div>

      <div className="p-4 sm:p-6 lg:p-7">
        <h3 className="font-display text-2xl font-normal tracking-[-0.015em] text-ink">
          Strong at the extremes; <span className="italic text-enrolled">ambiguous</span> in the
          middle.
        </h3>

        <div className="mt-6 divide-y divide-line border-y border-line">
          {CLASSES.map((c) => {
            const m = pc[c];
            const color = CLASS_META[c].color;
            return (
              <div key={c} className="grid gap-4 py-4 sm:grid-cols-[150px_1fr] sm:items-center">
                <div>
                  <div className="flex items-center gap-2 text-sm font-medium text-ink">
                    <span
                      aria-hidden="true"
                      className="h-2.5 w-2.5 rounded-xs"
                      style={{ background: color }}
                    />
                    {CLASS_META[c].label}
                  </div>
                  <div className="mt-0.5 font-mono text-[11px] text-ink-3 tnum">
                    n = {m.support}
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="font-mono text-[11px] tracking-[0.07em] text-ink-3 uppercase">
                      F1 Score
                    </span>
                    <span className="font-display text-2xl font-normal tnum" style={{ color }}>
                      {(m.f1 * 100).toFixed(1)}%
                    </span>
                  </div>
                  <div className="h-2.5 overflow-hidden bg-bg-2">
                    <motion.div
                      initial={false}
                      animate={{ scaleX: m.f1 }}
                      transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                      className="h-full w-full origin-left"
                      style={{ background: color }}
                    />
                  </div>
                  <div className="flex flex-wrap gap-x-5 gap-y-1 font-mono text-[11px] text-ink-2 tnum">
                    <span>Precision {(m.precision * 100).toFixed(1)}%</span>
                    <span>Recall {(m.recall * 100).toFixed(1)}%</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <Callout tone="enrolled" className="mt-5">
          Still-enrolled students plateau near F1 ≈ 50 across every booster; their moderate
          credits (4.1–4.3 units, GPA 11.1/20) span both terminal trajectories.
        </Callout>
      </div>
    </FigurePlate>
  );
}

/* ------------------------------------------------------------------ */
/*  Verdict: Precision SVG Equivalence Forest Plot + McNemar + Vo 2026 */
/* ------------------------------------------------------------------ */
const MARGIN = 0.025;
const DOMAIN = 0.04;

type VerdictTab = "ci" | "mcnemar" | "baseline";
const VERDICT_TABS: { value: VerdictTab; label: string }[] = [
  { value: "ci", label: "Equivalence CI" },
  { value: "mcnemar", label: "McNemar 2×2" },
  { value: "baseline", label: "vs. Vo et al. (2026)" },
];

const VO_BASELINE: {
  model: ModelName;
  acc: number;
  voAcc: number;
  f1: number;
  voF1: number;
  auc: number;
  voAuc: number;
}[] = [
  {
    model: "CatBoost",
    acc: MASTER_METRICS.CatBoost.accuracy,
    voAcc: 0.7695,
    f1: MASTER_METRICS.CatBoost.f1Macro,
    voF1: 0.7055,
    auc: MASTER_METRICS.CatBoost.rocAuc,
    voAuc: 0.8804,
  },
  {
    model: "XGBoost",
    acc: MASTER_METRICS.XGBoost.accuracy,
    voAcc: 0.7582,
    f1: MASTER_METRICS.XGBoost.f1Macro,
    voF1: 0.6927,
    auc: MASTER_METRICS.XGBoost.rocAuc,
    voAuc: 0.8831,
  },
  {
    model: "LightGBM",
    acc: MASTER_METRICS.LightGBM.accuracy,
    voAcc: 0.7706,
    f1: MASTER_METRICS.LightGBM.f1Macro,
    voF1: 0.7082,
    auc: MASTER_METRICS.LightGBM.rocAuc,
    voAuc: 0.8901,
  },
];

function EquivalenceForestSvg({
  rows,
}: {
  rows: {
    id: string;
    modelA: string;
    modelB: string;
    diff: number;
    ciLower: number;
    ciUpper: number;
    exceedsMarginBy: number;
    p: number;
  }[];
}) {
  const [hoverRow, setHoverRow] = useState<string | null>(null);
  const [focusedRow, setFocusedRow] = useState<string | null>(null);

  const W = 640;
  const H = 228;
  const pad = { top: 34, right: 148, bottom: 38, left: 152 };
  const iw = W - pad.left - pad.right;
  const ih = H - pad.top - pad.bottom;

  const x = useMemo(
    () => scaleLinear().domain([-DOMAIN, DOMAIN]).range([pad.left, pad.left + iw]),
    [iw, pad.left],
  );
  const rowY = (i: number) => pad.top + ((i + 0.55) / rows.length) * ih;
  const ticks = [-0.04, -0.025, 0, 0.025, 0.04];

  return (
    <div className="overflow-hidden rounded-sm border border-line bg-surface p-3">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="h-auto w-full select-none"
        role="img"
        aria-label="95% bootstrap confidence intervals for pairwise accuracy differences against ±2.5 percentage-point equivalence margin"
      >
        <rect
          x={x(-MARGIN)}
          y={pad.top - 6}
          width={x(MARGIN) - x(-MARGIN)}
          height={ih + 12}
          fill={hexWithAlpha(CLASS_INK.Graduate, 0.085)}
        />
        <line
          x1={x(-MARGIN)}
          x2={x(-MARGIN)}
          y1={pad.top - 6}
          y2={pad.top + ih + 6}
          stroke={CLASS_INK.Graduate}
          strokeOpacity={0.45}
          strokeDasharray="3 3"
        />
        <line
          x1={x(MARGIN)}
          x2={x(MARGIN)}
          y1={pad.top - 6}
          y2={pad.top + ih + 6}
          stroke={CLASS_INK.Graduate}
          strokeOpacity={0.45}
          strokeDasharray="3 3"
        />
        <text
          x={x(0)}
          y={16}
          textAnchor="middle"
          fill={CLASS_INK.Graduate}
          className="font-mono text-[9.5px] font-semibold tracking-[0.06em] uppercase"
        >
          ±2.5 pp equivalence zone
        </text>

        <line
          x1={x(0)}
          x2={x(0)}
          y1={pad.top - 6}
          y2={pad.top + ih + 6}
          stroke={INK.primary}
          strokeWidth={1.1}
          strokeOpacity={0.55}
        />

        <line
          x1={pad.left}
          x2={pad.left + iw}
          y1={pad.top + ih + 6}
          y2={pad.top + ih + 6}
          stroke={INK.axis}
        />
        {ticks.map((t) => (
          <g key={t}>
            <line
              x1={x(t)}
              x2={x(t)}
              y1={pad.top + ih + 6}
              y2={pad.top + ih + 10}
              stroke={INK.axis}
            />
            <text
              x={x(t)}
              y={pad.top + ih + 22}
              textAnchor="middle"
              fill={t === 0 ? INK.primary : INK.muted}
              className={cn("font-mono text-[9.5px]", t === 0 && "font-semibold")}
            >
              {t > 0 ? "+" : ""}
              {(t * 100).toFixed(Math.abs(t) === 0.025 ? 1 : 0)}%
            </text>
          </g>
        ))}

        <text
          x={10}
          y={16}
          fill={INK.muted}
          className="font-mono text-[9.5px] tracking-[0.06em] uppercase"
        >
          Pairwise contrast
        </text>
        <text
          x={W - 10}
          y={16}
          textAnchor="end"
          fill={INK.muted}
          className="font-mono text-[9.5px] tracking-[0.06em] uppercase"
        >
          Δ [95% CI] · p
        </text>

        <g role="list" aria-label="Pairwise bootstrap accuracy contrasts">
        {rows.map((r, i) => {
          const cy = rowY(i);
          const color = MODEL_META[r.modelA as ModelName].color;
          const isFocused = focusedRow === r.id;
          const isHover = hoverRow === r.id || isFocused;
          const xLo = x(r.ciLower);
          const xHi = x(r.ciUpper);
          const xPt = x(r.diff);
          const overhang = r.exceedsMarginBy > 0;

          return (
            <g
              key={r.id}
              role="listitem"
              tabIndex={0}
              aria-label={`${r.modelA} versus ${r.modelB}: difference ${r.diff >= 0 ? "+" : ""}${(r.diff * 100).toFixed(2)} percentage points, 95% CI ${(r.ciLower * 100).toFixed(2)}% to +${(r.ciUpper * 100).toFixed(2)}%, McNemar p equals ${r.p.toFixed(3)}`}
              onPointerEnter={() => setHoverRow(r.id)}
              onPointerLeave={() => setHoverRow(null)}
              onFocus={() => setFocusedRow(r.id)}
              onBlur={() => setFocusedRow(null)}
              className="cursor-default focus:outline-none"
            >
              <rect
                x={4}
                y={cy - 20}
                width={W - 8}
                height={40}
                rx={2}
                fill={isHover ? INK.gridSoft : "transparent"}
                stroke={isFocused ? MODEL_INK.CatBoost : isHover ? INK.guide : "transparent"}
                strokeWidth={isFocused ? 2 : isHover ? 1 : 0}
              />

              <text
                x={10}
                y={cy + 3.5}
                fill={INK.primary}
                className="font-sans text-[11.5px] font-medium"
              >
                {r.modelA} vs. {r.modelB}
              </text>

              <line
                x1={xLo}
                x2={xHi}
                y1={cy}
                y2={cy}
                stroke={color}
                strokeWidth={isHover ? 2.8 : 2.2}
              />
              <line x1={xLo} x2={xLo} y1={cy - 5.5} y2={cy + 5.5} stroke={color} strokeWidth={1.8} />
              <line
                x1={xHi}
                x2={xHi}
                y1={cy - 5.5}
                y2={cy + 5.5}
                stroke={overhang ? CLASS_INK.Enrolled : color}
                strokeWidth={1.8}
              />

              {overhang && (
                <g>
                  <line
                    x1={x(MARGIN)}
                    x2={xHi}
                    y1={cy}
                    y2={cy}
                    stroke={CLASS_INK.Enrolled}
                    strokeWidth={3}
                  />
                  <line
                    x1={xHi}
                    x2={xHi + 6}
                    y1={cy - 6}
                    y2={cy - 13}
                    stroke={CLASS_INK.Enrolled}
                    strokeWidth={0.9}
                  />
                  <text
                    x={xHi + 9}
                    y={cy - 11}
                    fill={CLASS_INK.Enrolled}
                    className="font-mono text-[9.5px] font-semibold"
                  >
                    +0.21 pp
                  </text>
                </g>
              )}

              <polygon
                points={`${xPt},${cy - 5.5} ${xPt + 5.5},${cy} ${xPt},${cy + 5.5} ${xPt - 5.5},${cy}`}
                fill={SURFACE.card}
                stroke={INK.primary}
                strokeWidth={1.8}
              />

              <text
                x={W - 10}
                y={cy - 2}
                textAnchor="end"
                fill={INK.primary}
                className="font-mono text-[10px] font-semibold"
              >
                {r.diff >= 0 ? "+" : ""}
                {(r.diff * 100).toFixed(2)}% · p={r.p.toFixed(3)}
              </text>
              <text
                x={W - 10}
                y={cy + 10}
                textAnchor="end"
                fill={INK.muted}
                className="font-mono text-[9.5px]"
              >
                [{(r.ciLower * 100).toFixed(2)}%, +{(r.ciUpper * 100).toFixed(2)}%]
              </text>
            </g>
          );
        })}
        </g>
      </svg>
    </div>
  );
}

function Verdict() {
  const [tab, setTab] = useState<VerdictTab>("ci");
  const rows = useMemo(
    () =>
      BOOTSTRAP_CIS.map((b) => {
        const pair = MCNEMAR_PAIRS.find(
          (p) =>
            (p.modelA === b.modelA && p.modelB === b.modelB) ||
            (p.modelA === b.modelB && p.modelB === b.modelA),
        )!;
        return { ...b, p: pair.pValue };
      }),
    [],
  );

  /* exception: EX-02 | Archival Thesis Plate (warm parchment ground, double-rule, mounted SVG mat, dark takeaway) breaking §03 Arena monotony */
  return (
    <FigurePlate
      id="verdict"
      className="double-rule plate-ticks border-t-0 bg-surface-chart p-4 sm:p-6 lg:p-8"
      style={{ "--band-bg": "var(--surface-chart)" } as React.CSSProperties}
    >
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-line pb-5">
        <div>
          <div className="flex items-center gap-1.5 font-mono text-[11px] tracking-[0.095em] text-ink-3 uppercase">
            <span>Statistical verdict · N&nbsp;=&nbsp;885 · B&nbsp;=&nbsp;10,000 resamples</span>
            <FigurePermalink anchorId="verdict" label="Statistical Verdict" />
          </div>
          <h3 className="font-display font-display-tight mt-1.5 text-[clamp(1.65rem,1.25rem+1.1vw,2.2rem)] leading-[1.1] font-normal tracking-[-0.02em] text-ink">
            No statistically detectable <span className="italic">winner</span> across architectures.
          </h3>
        </div>
        <Segmented
          size="sm"
          ariaLabel="Evidence view"
          value={tab}
          onChange={setTab}
          options={VERDICT_TABS}
        />
      </div>

      <AnimatePresence mode="wait">
        {tab === "ci" && (
          <motion.div
            key="ci"
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.18, ease: EASE_EDITORIAL } }}
            exit={{ opacity: 0, y: -3, transition: { duration: 0.11, ease: EASE_EDITORIAL } }}
            className="grid gap-8 lg:grid-cols-[0.78fr_1.45fr] lg:items-center"
          >
            <div className="space-y-4">
              <p className="text-sm leading-relaxed text-ink-2 sm:text-[15px]">
                Every 95% bootstrap interval spans zero and all paired McNemar tests retain H₀ (p ≥
                0.2806). Observed margins (+0.34 to +1.02 pp) lie within sampling noise.
              </p>
              <Callout tone="dark" kicker="Operational takeaway" className="ink-climax">
                Choose <span className="font-medium text-ink-accent-blue">CatBoost</span> for batch
                scoring (0.0026 ms/smp) or{" "}
                <span className="font-medium text-ink-accent-emerald">LightGBM</span> for rapid
                nightly retraining (0.14 s).
              </Callout>
            </div>

            <EquivalenceForestSvg rows={rows} />
          </motion.div>
        )}

        {tab === "mcnemar" && (
          <motion.div
            key="mcnemar"
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.18, ease: EASE_EDITORIAL } }}
            exit={{ opacity: 0, y: -3, transition: { duration: 0.11, ease: EASE_EDITORIAL } }}
          >
            <p className="mb-5 max-w-2xl text-sm text-ink-2">
              Edwards continuity-corrected McNemar paired tests on N&nbsp;=&nbsp;885 holdout
              predictions (α = 0.05). All three pairs retain H₀ (p ≥ 0.2806) with balanced
              discordant counts (b vs. c).
            </p>
            <div className="grid divide-y divide-line border-y border-line lg:grid-cols-3 lg:divide-x lg:divide-y-0">
              {MCNEMAR_PAIRS.map((pair, pi) => (
                <div
                  key={pair.id}
                  className={cn(
                    "py-5 lg:py-4",
                    pi === 0 ? "lg:pr-6" : pi === 2 ? "lg:pl-6" : "lg:px-6",
                  )}
                >
                  <div className="flex items-baseline justify-between gap-2 pb-3">
                    <span className="font-display text-base font-medium text-ink">
                      {pair.modelA} vs {pair.modelB}
                    </span>
                    <span className="font-mono text-[11px] font-semibold text-graduate tnum">
                      p = {pair.pValue.toFixed(4)}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-1.5 text-center font-mono text-xs tnum">
                    <div className="rounded-xs border border-graduate/30 bg-graduate/[0.08] p-2.5">
                      <div className="text-[11px] text-ink-3">Both right (a)</div>
                      <div className="mt-0.5 text-base font-semibold text-graduate">
                        {pair.bothCorrect}
                      </div>
                    </div>
                    <div className="rounded-xs border border-line bg-bg/70 p-2.5">
                      <div className="text-[11px] text-ink-3">{pair.modelA} only (b)</div>
                      <div className="mt-0.5 text-base font-semibold text-ink">{pair.aOnly}</div>
                    </div>
                    <div className="rounded-xs border border-line bg-bg/70 p-2.5">
                      <div className="text-[11px] text-ink-3">{pair.modelB} only (c)</div>
                      <div className="mt-0.5 text-base font-semibold text-ink">{pair.bOnly}</div>
                    </div>
                    <div className="rounded-xs border border-dropout/30 bg-dropout/[0.07] p-2.5">
                      <div className="text-[11px] text-ink-3">Both wrong (d)</div>
                      <div className="mt-0.5 text-base font-semibold text-dropout">
                        {pair.bothIncorrect}
                      </div>
                    </div>
                  </div>

                  <div className="mt-3.5 space-y-1.5 border-t border-line pt-3 font-mono text-[11px] tnum">
                    <div className="flex justify-between">
                      <span className="text-ink-3">Net diff (b − c)</span>
                      <span className="font-medium text-ink">
                        {pair.netDiff > 0 ? "+" : ""}
                        {pair.netDiff} students
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-ink-3">Continuity χ²</span>
                      <span className="text-ink">{pair.chi2.toFixed(4)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {tab === "baseline" && (
          <motion.div
            key="baseline"
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.18, ease: EASE_EDITORIAL } }}
            exit={{ opacity: 0, y: -3, transition: { duration: 0.11, ease: EASE_EDITORIAL } }}
          >
            <p className="mb-5 max-w-2xl text-sm text-ink-2">
              Head-to-head against <strong className="font-medium text-ink">Vo et al. (2026)</strong>{" "}
              on the identical 4,424-student, 3-class Portalegre cohort (80/20 split, 5-fold CV).
            </p>
            <div className="scroll-hint-x overflow-x-auto border-t-2 border-b border-t-ink border-b-line bg-surface">
              <table className="w-full min-w-[640px] text-start text-sm">
                <caption className="sr-only">
                  Head-to-head accuracy, macro F1, and ROC-AUC comparison against Vo et al. (2026) on the Portalegre cohort
                </caption>
                <thead className="border-b border-line bg-bg-2/45 font-mono text-[11px] tracking-[0.07em] text-ink-3 uppercase">
                  <tr>
                    <th scope="col" className="px-4 py-2.5 text-start font-medium">
                      Architecture
                    </th>
                    <th scope="col" className="px-4 py-2.5 text-start font-medium">
                      Accuracy (vs. Vo)
                    </th>
                    <th scope="col" className="px-4 py-2.5 text-start font-medium">
                      Macro F1 (vs. Vo)
                    </th>
                    <th scope="col" className="px-4 py-2.5 text-start font-medium">
                      ROC-AUC (vs. Vo)
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line font-mono text-xs tnum">
                  {VO_BASELINE.map((row) => (
                    <tr key={row.model} className="hover:bg-bg-2/45">
                      <th scope="row" className="px-4 py-3.5 text-start font-sans text-sm font-medium text-ink">
                        <span className="inline-flex items-center gap-2">
                          <span
                            aria-hidden="true"
                            className="h-2.5 w-2.5 rounded-xs"
                            style={{ background: MODEL_META[row.model].color }}
                          />
                          {row.model}
                        </span>
                      </th>
                      <td className="px-4 py-3.5">
                        <span className="font-semibold text-ink">
                          {(row.acc * 100).toFixed(2)}%
                        </span>
                        <span className="ms-2 text-ink-3">({(row.voAcc * 100).toFixed(2)}%)</span>
                        <span className="ms-2 font-semibold text-graduate">
                          +{((row.acc - row.voAcc) * 100).toFixed(2)} pts
                        </span>
                      </td>
                      <td className="px-4 py-3.5">
                        <span className="font-semibold text-ink">
                          {(row.f1 * 100).toFixed(2)}%
                        </span>
                        <span className="ms-2 text-ink-3">({(row.voF1 * 100).toFixed(2)}%)</span>
                        <span className="ms-2 font-semibold text-graduate">
                          +{((row.f1 - row.voF1) * 100).toFixed(2)} pts
                        </span>
                      </td>
                      <td className="px-4 py-3.5">
                        <span className="font-semibold text-ink">{row.auc.toFixed(4)}</span>
                        <span className="ms-2 text-ink-3">({row.voAuc.toFixed(4)})</span>
                        <span className="ms-2 font-semibold text-graduate">
                          +{(row.auc - row.voAuc).toFixed(4)}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 font-mono text-[11px] text-ink-3">
              Vo, N. T., Le, Q. N., &amp; Le, H. (2026), EAI Endorsed Trans. Ind. Net. Intel.
              Syst., doi:10.4108/eetinis.131.11758.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </FigurePlate>
  );
}

/* ------------------------------------------------------------------ */
export function Arena() {
  const [selected, setSelected] = useState<ModelName>("CatBoost");

  return (
    <SectionBand id="arena" tone="paper" rhythm="airy" aria-labelledby="arena-title">
      <SectionHeading
        id="arena-title"
        index="03"
        kicker="Model benchmark"
        folio={"50 Optuna TPE Trials · 5-Fold CV · N_test\u00A0=\u00A0885"}
        title="Three boosted-tree architectures under identical rules."
        lead="Tuned via Optuna TPE on identical 41-feature inputs and stratified folds, comparing holdout accuracy, ranking, calibration, and runtime."
      />

      {/* Single-column through 768px tablet, 3-column CSS Subgrid from 1024px+ with locked baselines */}
      <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-3">
        {MODELS.map((m) => {
          const meta = MODEL_META[m];
          const active = m === selected;
          return (
            <button
              key={m}
              type="button"
              onClick={() => setSelected(m)}
              aria-pressed={active}
              className={cn(
                "tactile-press card grid h-full w-full cursor-pointer grid-rows-[1fr_auto] p-5 text-start lg:row-span-2 lg:grid-rows-subgrid lg:gap-y-0",
                active
                  ? "border-ink bg-surface ring-1 ring-ink/15"
                  : "hover:border-line-strong hover:bg-surface/80",
              )}
              style={{ borderTopWidth: "3px", borderTopColor: meta.color }}
            >
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-display text-2xl font-normal text-ink">{m}</span>
                  <span className="font-mono text-[11px] tracking-[0.07em] text-ink-3 uppercase">
                    {meta.superpower}
                  </span>
                </div>
                <div className="mt-0.5 text-xs text-ink-3">{meta.tagline}</div>
                <p className="mt-2.5 text-[13.5px] leading-relaxed text-ink-2">{meta.blurb}</p>
              </div>
              <div className="mt-5 flex items-end justify-between gap-4 border-t border-line pt-3.5">
                <div>
                  <div className="font-mono text-[11px] tracking-[0.07em] text-ink-3 uppercase">
                    Accuracy
                  </div>
                  <div
                    className="font-display text-3xl font-normal tnum"
                    style={{ color: meta.color }}
                  >
                    {(MASTER_METRICS[m].accuracy * 100).toFixed(2)}%
                  </div>
                </div>
                <div className="text-end">
                  <div className="font-mono text-[11px] tracking-[0.07em] text-ink-3 uppercase">
                    Macro AUC
                  </div>
                  <div className="font-mono text-base font-medium text-ink tnum">
                    {MASTER_METRICS[m].rocAuc.toFixed(4)}
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <MetricExplorer selected={selected} onSelect={setSelected} />
        </div>
        <div className="lg:col-span-5">
          <OperationalFrontier selected={selected} onSelect={setSelected} />
        </div>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Confusion model={selected} onSelect={setSelected} />
        </div>
        <div className="lg:col-span-7">
          <PerClass model={selected} onSelect={setSelected} />
        </div>
      </div>

      <div className="mt-4">
        <SignalCurves model={selected} onSelect={setSelected} />
      </div>

      <div className="mt-4">
        <Verdict />
      </div>
    </SectionBand>
  );
}
