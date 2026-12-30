"use client";

import { max, min } from "d3-array";
import { scaleLinear } from "d3-scale";
import { line } from "d3-shape";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import { FilterChip } from "@/components/ui/button";
import { FigurePermalink, FigurePlate } from "@/components/ui/card";
import { Segmented } from "@/components/ui/segmented";
import {
  CLASSES,
  CLASS_META,
  MODELS,
  MODEL_META,
  type ModelName,
  type OutcomeClass,
} from "@/lib/beacon";
import { CLASS_INK, EASE_EDITORIAL, INK, MODEL_INK, SURFACE, hexWithAlpha } from "@/lib/tokens";
import { CV_FOLDS, RELIABILITY_CURVES, ROC_CURVES } from "@/data/extractedData";
import { cn } from "@/lib/utils";

type ViewMode = "roc" | "calibration" | "stability";
type ClassFilter = "all" | OutcomeClass;

const VIEW_TABS: { value: ViewMode; label: string }[] = [
  { value: "roc", label: "ROC curves" },
  { value: "calibration", label: "Calibration" },
  { value: "stability", label: "5-fold stability" },
];

const CLASS_TABS: { value: ClassFilter; label: string; color?: string }[] = [
  { value: "all", label: "All classes" },
  ...CLASSES.map((c) => ({ value: c, label: c, color: CLASS_META[c].color })),
];

/** Non-color line-dash encoding so ROC and Calibration curves stay legible under deuteranopia / monochrome print. */
const CLASS_DASH: Record<OutcomeClass, string | undefined> = {
  Graduate: undefined,
  Dropout: "7 3",
  Enrolled: "2.5 2.5",
};

function ClassLineSwatch({
  cls,
  dashed = true,
  withShape = false,
}: {
  cls: OutcomeClass;
  dashed?: boolean;
  withShape?: boolean;
}) {
  const color = CLASS_META[cls].color;
  const dash = dashed ? CLASS_DASH[cls] : undefined;
  return (
    <svg width={18} height={10} viewBox="0 0 18 10" aria-hidden="true" className="shrink-0">
      <line
        x1={1}
        y1={5}
        x2={17}
        y2={5}
        stroke={color}
        strokeWidth={2}
        strokeDasharray={dash}
      />
      {withShape && cls === "Graduate" && (
        <circle cx={9} cy={5} r={2.6} fill={color} stroke={SURFACE.card} strokeWidth={0.8} />
      )}
      {withShape && cls === "Dropout" && (
        <rect
          x={6.6}
          y={2.6}
          width={4.8}
          height={4.8}
          fill={color}
          stroke={SURFACE.card}
          strokeWidth={0.8}
        />
      )}
      {withShape && cls === "Enrolled" && (
        <polygon
          points="9,1.8 12.2,5 9,8.2 5.8,5"
          fill={color}
          stroke={SURFACE.card}
          strokeWidth={0.8}
        />
      )}
    </svg>
  );
}

type RocPt = { readonly fpr: number; readonly tpr: number };
type CalBin = {
  readonly bin: number;
  readonly range: readonly [number, number];
  readonly meanPredicted: number;
  readonly fractionPositive: number;
  readonly count: number;
};

/** Linear interpolation of TPR at a target FPR on a monotonic ROC polyline. */
function sampleTpr(points: readonly RocPt[], targetFpr: number): number {
  if (targetFpr <= 0) return points[0]?.tpr ?? 0;
  for (let i = 1; i < points.length; i++) {
    const prev = points[i - 1];
    const curr = points[i];
    if (curr.fpr >= targetFpr) {
      const span = curr.fpr - prev.fpr;
      if (span <= 1e-9) return curr.tpr;
      const t = (targetFpr - prev.fpr) / span;
      return prev.tpr + (curr.tpr - prev.tpr) * t;
    }
  }
  return points[points.length - 1]?.tpr ?? 1;
}

/* ------------------------------------------------------------------ */
/*  ROC curves view                                                    */
/* ------------------------------------------------------------------ */
function RocView({ model }: { model: ModelName }) {
  const [clsFilter, setClsFilter] = useState<ClassFilter>("all");
  const [hoverFpr, setHoverFpr] = useState<number | null>(null);

  const W = 620;
  const H = 316;
  const pad = { top: 26, right: 24, bottom: 42, left: 50 };
  const iw = W - pad.left - pad.right;
  const ih = H - pad.top - pad.bottom;

  const { x, y, gen } = useMemo(() => {
    const sx = scaleLinear().domain([0, 1]).range([pad.left, pad.left + iw]);
    const sy = scaleLinear().domain([0, 1]).range([pad.top + ih, pad.top]);
    const g = line<RocPt>()
      .x((d) => sx(d.fpr))
      .y((d) => sy(d.tpr));
    return { x: sx, y: sy, gen: g };
  }, [ih, iw, pad.left, pad.top]);

  const ticks = [0, 0.25, 0.5, 0.75, 1];
  const activeData = ROC_CURVES[model];
  const visibleClasses = clsFilter === "all" ? CLASSES : [clsFilter];
  const ghostModels = clsFilter === "all" ? [] : MODELS.filter((m) => m !== model);

  const enrKneeFpr = 0.22;
  const enrKneeTpr = sampleTpr(activeData.classes.Enrolled.points, enrKneeFpr);

  const handleMove = (e: React.PointerEvent<SVGRectElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const frac = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    setHoverFpr(frac);
  };

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <Segmented
          size="sm"
          ariaLabel="ROC class filter"
          value={clsFilter}
          onChange={setClsFilter}
          options={CLASS_TABS}
        />
        <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] tnum">
          <span
            className="rounded-sm border px-2.5 py-1 font-semibold"
            style={{
              borderColor: hexWithAlpha(MODEL_META[model].color, 0.38),
              background: hexWithAlpha(MODEL_META[model].color, 0.08),
              color: MODEL_META[model].color,
            }}
          >
            Macro AUC {activeData.macroAuc.toFixed(4)}
          </span>
          {CLASSES.map((c) => (
            <span
              key={c}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-sm border border-line bg-bg/70 px-2 py-1 transition-opacity",
                clsFilter !== "all" && clsFilter !== c && "opacity-35",
              )}
              style={{ color: CLASS_META[c].color }}
            >
              <ClassLineSwatch cls={c} dashed={clsFilter === "all"} />
              {c.slice(0, 4)} {activeData.classes[c].auc.toFixed(3)}
            </span>
          ))}
        </div>
      </div>

      <div className="relative overflow-hidden rounded-sm border border-line bg-surface-chart p-3 sm:p-4">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="h-auto w-full select-none"
          role="img"
          aria-label={`ROC curves for ${model}`}
        >
          {ticks.map((t) => (
            <g key={t}>
              <line x1={x(0)} x2={x(1)} y1={y(t)} y2={y(t)} stroke={INK.grid} />
              <line x1={x(t)} x2={x(t)} y1={y(0)} y2={y(1)} stroke={INK.grid} />
              <text
                x={pad.left - 10}
                y={y(t) + 3.5}
                textAnchor="end"
                fill={INK.muted}
                className="font-mono text-[10px]"
              >
                {t.toFixed(2)}
              </text>
              <text
                x={x(t)}
                y={pad.top + ih + 18}
                textAnchor="middle"
                fill={INK.muted}
                className="font-mono text-[10px]"
              >
                {t.toFixed(2)}
              </text>
            </g>
          ))}

          <text
            x={pad.left + iw / 2}
            y={H - 6}
            textAnchor="middle"
            fill={INK.secondary}
            className="font-sans text-[11px]"
          >
            False positive rate (FPR)
          </text>
          <text
            x={14}
            y={pad.top + ih / 2}
            textAnchor="middle"
            transform={`rotate(-90 14 ${pad.top + ih / 2})`}
            fill={INK.secondary}
            className="font-sans text-[11px]"
          >
            True positive rate (TPR)
          </text>

          <line
            x1={x(0)}
            y1={y(0)}
            x2={x(1)}
            y2={y(1)}
            stroke={INK.axis}
            strokeDasharray="4 4"
          />
          <text
            x={x(0.76)}
            y={y(0.71)}
            transform={`rotate(-25 ${x(0.76)} ${y(0.71)})`}
            fill={INK.muted}
            className="font-mono text-[9.5px]"
          >
            Random chance
          </text>

          {ghostModels.map((gm) =>
            visibleClasses.map((c) => (
              <path
                key={`ghost-${gm}-${c}`}
                d={gen(ROC_CURVES[gm].classes[c].points) ?? ""}
                fill="none"
                stroke={MODEL_META[gm].color}
                strokeWidth={1.6}
                strokeDasharray="4 4"
                strokeOpacity={0.72}
              />
            )),
          )}

          {visibleClasses.map((c) => (
            <path
              key={`${model}-${c}`}
              d={gen(activeData.classes[c].points) ?? ""}
              fill="none"
              stroke={CLASS_META[c].color}
              strokeWidth={2.4}
              strokeDasharray={clsFilter === "all" ? CLASS_DASH[c] : undefined}
              strokeLinejoin="round"
            />
          ))}

          {clsFilter === "all" && hoverFpr === null && (
            <g className="pointer-events-none">
              <line
                x1={x(enrKneeFpr)}
                y1={y(enrKneeTpr)}
                x2={x(enrKneeFpr + 0.06)}
                y2={y(enrKneeTpr - 0.13)}
                stroke={CLASS_INK.Enrolled}
                strokeWidth={1}
              />
              <circle cx={x(enrKneeFpr)} cy={y(enrKneeTpr)} r={3} fill={CLASS_INK.Enrolled} />
              <rect
                x={x(enrKneeFpr + 0.07) - 4}
                y={y(enrKneeTpr - 0.13) - 10}
                width={198}
                height={16}
                rx={2}
                fill={SURFACE.chart}
                fillOpacity={0.98}
              />
              <text
                x={x(enrKneeFpr + 0.07)}
                y={y(enrKneeTpr - 0.13) + 2}
                fill={CLASS_INK.Enrolled}
                className="font-mono text-[9.5px] font-semibold"
              >
                Enrolled ({activeData.classes.Enrolled.auc.toFixed(3)}) | overlap drag
              </text>
            </g>
          )}

          {hoverFpr !== null && (
            <g className="pointer-events-none">
              <line
                x1={x(hoverFpr)}
                x2={x(hoverFpr)}
                y1={y(0)}
                y2={y(1)}
                stroke={INK.guide}
                strokeDasharray="3 3"
              />
              {visibleClasses.map((c) => {
                const tpr = sampleTpr(activeData.classes[c].points, hoverFpr);
                return (
                  <circle
                    key={c}
                    cx={x(hoverFpr)}
                    cy={y(tpr)}
                    r={4.5}
                    fill={CLASS_META[c].color}
                    stroke={SURFACE.card}
                    strokeWidth={2}
                  />
                );
              })}
            </g>
          )}

          <rect
            x={pad.left}
            y={pad.top}
            width={iw}
            height={ih}
            fill="transparent"
            tabIndex={0}
            role="slider"
            aria-label={`Inspect ${model} ROC true positive rate by false positive rate. Use left and right arrow keys.`}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round((hoverFpr ?? 0) * 100)}
            className="cursor-crosshair"
            onPointerMove={handleMove}
            onPointerLeave={() => setHoverFpr(null)}
            onFocus={() => setHoverFpr((cur) => cur ?? 0.2)}
            onBlur={() => setHoverFpr(null)}
            onKeyDown={(e) => {
              const step = e.shiftKey ? 0.01 : 0.05;
              if (e.key === "ArrowRight") {
                e.preventDefault();
                setHoverFpr((cur) => Math.min(1, +((cur ?? 0) + step).toFixed(2)));
              } else if (e.key === "ArrowLeft") {
                e.preventDefault();
                setHoverFpr((cur) => Math.max(0, +((cur ?? 0) - step).toFixed(2)));
              } else if (e.key === "Home") {
                e.preventDefault();
                setHoverFpr(0);
              } else if (e.key === "End") {
                e.preventDefault();
                setHoverFpr(1);
              } else if (e.key === "Escape") {
                setHoverFpr(null);
              }
            }}
          />
        </svg>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-sm border border-line bg-bg/70 px-4 py-2 text-xs">
        {hoverFpr !== null ? (
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1 font-mono tnum">
            <span className="text-ink-2">
              FPR <b className="text-ink">{(hoverFpr * 100).toFixed(1)}%</b>
            </span>
            {visibleClasses.map((c) => (
              <span key={c} style={{ color: CLASS_META[c].color }}>
                {c} TPR {(sampleTpr(activeData.classes[c].points, hoverFpr) * 100).toFixed(1)}%
              </span>
            ))}
            {ghostModels.map((gm) => (
              <span key={gm} className="text-ink-3">
                {gm}:{" "}
                {(
                  sampleTpr(ROC_CURVES[gm].classes[visibleClasses[0]].points, hoverFpr) * 100
                ).toFixed(1)}
                %
              </span>
            ))}
          </div>
        ) : (
          <span className="font-mono text-[11px] text-ink-3">
            Scrub plot for TPR · Select one class to overlay ghost competitors
          </span>
        )}
        {ghostModels.length > 0 && (
          <div className="flex items-center gap-3 font-mono text-[11px] text-ink-3">
            {ghostModels.map((gm) => (
              <span key={gm} className="flex items-center gap-1.5">
                <span
                  aria-hidden="true"
                  className="h-0 w-4 border-t-2 border-dashed"
                  style={{ borderColor: MODEL_META[gm].color }}
                />
                {gm}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Calibration / reliability view                                     */
/* ------------------------------------------------------------------ */
function CalibrationView({ model }: { model: ModelName }) {
  const [clsFilter, setClsFilter] = useState<ClassFilter>("all");
  const [hovered, setHovered] = useState<{ cls: OutcomeClass; bin: CalBin } | null>(null);
  const [pinned, setPinned] = useState<{ cls: OutcomeClass; bin: CalBin } | null>(null);
  const active = hovered ?? pinned;

  const W = 620;
  const H = 316;
  const pad = { top: 26, right: 24, bottom: 42, left: 50 };
  const iw = W - pad.left - pad.right;
  const ih = H - pad.top - pad.bottom;

  const { x, y, gen } = useMemo(() => {
    const sx = scaleLinear().domain([0, 1]).range([pad.left, pad.left + iw]);
    const sy = scaleLinear().domain([0, 1]).range([pad.top + ih, pad.top]);
    const g = line<CalBin>()
      .x((d) => sx(d.meanPredicted))
      .y((d) => sy(d.fractionPositive));
    return { x: sx, y: sy, gen: g };
  }, [ih, iw, pad.left, pad.top]);

  const ticks = [0, 0.25, 0.5, 0.75, 1];
  const activeData = RELIABILITY_CURVES[model];
  const visibleClasses = clsFilter === "all" ? CLASSES : [clsFilter];
  const ghostModels = clsFilter === "all" ? [] : MODELS.filter((m) => m !== model);

  const maxCount = useMemo(() => {
    let hi = 1;
    for (const c of CLASSES) {
      for (const b of activeData.classes[c].bins) {
        if (b.count > hi) hi = b.count;
      }
    }
    return hi;
  }, [activeData]);

  const rScale = (count: number) => 3.5 + Math.sqrt(count / maxCount) * 6.5;

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <Segmented
          size="sm"
          ariaLabel="Calibration class filter"
          value={clsFilter}
          onChange={(v) => {
            setClsFilter(v);
            setHovered(null);
            setPinned(null);
          }}
          options={CLASS_TABS}
        />
        <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] tnum">
          <span
            className="rounded-sm border px-2.5 py-1 font-semibold"
            style={{
              borderColor: hexWithAlpha(MODEL_META[model].color, 0.38),
              background: hexWithAlpha(MODEL_META[model].color, 0.08),
              color: MODEL_META[model].color,
            }}
          >
            Mean Brier {activeData.meanBrier.toFixed(4)}
          </span>
          {CLASSES.map((c) => (
            <span
              key={c}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-sm border border-line bg-bg/70 px-2 py-1 transition-opacity",
                clsFilter !== "all" && clsFilter !== c && "opacity-35",
              )}
              style={{ color: CLASS_META[c].color }}
            >
              <ClassLineSwatch cls={c} dashed={clsFilter === "all"} withShape />
              {c.slice(0, 4)} {activeData.classes[c].brier.toFixed(4)}
            </span>
          ))}
        </div>
      </div>

      <div className="relative overflow-hidden rounded-sm border border-line bg-surface-chart p-3 sm:p-4">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="h-auto w-full select-none"
          role="img"
          aria-label={`Reliability diagram for ${model}`}
        >
          {(clsFilter === "all" || clsFilter === "Enrolled") && (
            <g className="pointer-events-none">
              <rect
                x={x(0.3)}
                y={pad.top}
                width={x(0.6) - x(0.3)}
                height={ih}
                fill={hexWithAlpha(CLASS_INK.Enrolled, 0.068)}
              />
              <text
                x={x(0.45)}
                y={pad.top + 12}
                textAnchor="middle"
                fill={CLASS_INK.Enrolled}
                className="font-mono text-[9.5px] font-semibold"
              >
                Enrolled over-confidence (0.30–0.60)
              </text>
            </g>
          )}

          {ticks.map((t) => (
            <g key={t}>
              <line x1={x(0)} x2={x(1)} y1={y(t)} y2={y(t)} stroke={INK.grid} />
              <line x1={x(t)} x2={x(t)} y1={y(0)} y2={y(1)} stroke={INK.grid} />
              <text
                x={pad.left - 10}
                y={y(t) + 3.5}
                textAnchor="end"
                fill={INK.muted}
                className="font-mono text-[10px]"
              >
                {t.toFixed(2)}
              </text>
              <text
                x={x(t)}
                y={pad.top + ih + 18}
                textAnchor="middle"
                fill={INK.muted}
                className="font-mono text-[10px]"
              >
                {t.toFixed(2)}
              </text>
            </g>
          ))}

          <text
            x={pad.left + iw / 2}
            y={H - 6}
            textAnchor="middle"
            fill={INK.secondary}
            className="font-sans text-[11px]"
          >
            Mean predicted probability
          </text>
          <text
            x={14}
            y={pad.top + ih / 2}
            textAnchor="middle"
            transform={`rotate(-90 14 ${pad.top + ih / 2})`}
            fill={INK.secondary}
            className="font-sans text-[11px]"
          >
            Observed fraction positive
          </text>

          <line
            x1={x(0)}
            y1={y(0)}
            x2={x(1)}
            y2={y(1)}
            stroke={INK.guide}
            strokeDasharray="4 4"
          />

          {ghostModels.map((gm) =>
            visibleClasses.map((c) => (
              <path
                key={`cal-ghost-${gm}-${c}`}
                d={gen(RELIABILITY_CURVES[gm].classes[c].bins) ?? ""}
                fill="none"
                stroke={MODEL_META[gm].color}
                strokeWidth={1.5}
                strokeDasharray="4 4"
                strokeOpacity={0.68}
              />
            )),
          )}

          {visibleClasses.map((c) => {
            const bins = activeData.classes[c].bins;
            return (
              <g key={c}>
                <path
                  d={gen(bins) ?? ""}
                  fill="none"
                  stroke={CLASS_META[c].color}
                  strokeWidth={1.9}
                  strokeDasharray={clsFilter === "all" ? CLASS_DASH[c] : undefined}
                  strokeOpacity={0.88}
                />
                {bins.map((b) => {
                  const isActive = active?.cls === c && active.bin.bin === b.bin;
                  const cx = x(b.meanPredicted);
                  const cy = y(b.fractionPositive);
                  const r = rScale(b.count) + (isActive ? 2 : 0);
                  const commonProps = {
                    fill: CLASS_META[c].color,
                    fillOpacity: isActive ? 1 : 0.8,
                    stroke: isActive ? INK.primary : SURFACE.card,
                    strokeWidth: isActive ? 2 : 1.2,
                    tabIndex: 0,
                    role: "button" as const,
                    "aria-label": `${c} bin ${b.bin}: predicted ${(b.meanPredicted * 100).toFixed(1)}%, observed ${(b.fractionPositive * 100).toFixed(1)}%, n=${b.count}`,
                    className: "cursor-pointer transition-all",
                    onPointerEnter: (e: React.PointerEvent<SVGElement>) => {
                      if (e.pointerType !== "touch") setHovered({ cls: c, bin: b });
                    },
                    onPointerLeave: () => setHovered(null),
                    onFocus: () => setHovered({ cls: c, bin: b }),
                    onBlur: () => setHovered(null),
                    onClick: () =>
                      setPinned((cur) =>
                        cur?.cls === c && cur.bin.bin === b.bin ? null : { cls: c, bin: b },
                      ),
                    onKeyDown: (e: React.KeyboardEvent<SVGElement>) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setPinned((cur) =>
                          cur?.cls === c && cur.bin.bin === b.bin ? null : { cls: c, bin: b },
                        );
                      } else if (e.key === "Escape") {
                        setPinned(null);
                      }
                    },
                  };

                  if (c === "Dropout") {
                    const half = r * 0.86;
                    return (
                      <rect
                        key={b.bin}
                        x={cx - half}
                        y={cy - half}
                        width={half * 2}
                        height={half * 2}
                        rx={1}
                        {...commonProps}
                      />
                    );
                  }
                  if (c === "Enrolled") {
                    const d = r * 1.16;
                    return (
                      <polygon
                        key={b.bin}
                        points={`${cx},${cy - d} ${cx + d},${cy} ${cx},${cy + d} ${cx - d},${cy}`}
                        {...commonProps}
                      />
                    );
                  }
                  return <circle key={b.bin} cx={cx} cy={cy} r={r} {...commonProps} />;
                })}
              </g>
            );
          })}
        </svg>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-sm border border-line bg-bg/70 px-4 py-2 text-xs">
        {active ? (
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1 font-mono tnum">
            <span className="font-semibold" style={{ color: CLASS_META[active.cls].color }}>
              {active.cls} · Bin {active.bin.bin} ({(active.bin.range[0] * 100).toFixed(0)}–
              {(active.bin.range[1] * 100).toFixed(0)}%)
            </span>
            <span className="text-ink-2">
              Pred <b className="text-ink">{(active.bin.meanPredicted * 100).toFixed(1)}%</b>
            </span>
            <span className="text-ink-2">
              Obs <b className="text-ink">{(active.bin.fractionPositive * 100).toFixed(1)}%</b>
            </span>
            <span className="text-ink-3">n = {active.bin.count}</span>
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
            Bubble area ∝ bin count · Dashed diagonal = ideal calibration · Use posteriors for
            ranking
          </span>
        )}
        {ghostModels.length > 0 && (
          <div className="flex items-center gap-3 font-mono text-[11px] text-ink-3">
            {ghostModels.map((gm) => (
              <span key={gm} className="flex items-center gap-1.5">
                <span
                  aria-hidden="true"
                  className="h-0 w-4 border-t-2 border-dashed"
                  style={{ borderColor: MODEL_META[gm].color }}
                />
                {gm}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  5-fold CV stability view                                           */
/* ------------------------------------------------------------------ */
function StabilityView({
  model,
  onSelect,
}: {
  model: ModelName;
  onSelect: (m: ModelName) => void;
}) {
  const [hoverFold, setHoverFold] = useState<number | null>(null);
  const [focusedModel, setFocusedModel] = useState<ModelName | null>(null);

  const W = 620;
  const H = 240;
  const pad = { top: 24, right: 32, bottom: 38, left: 146 };
  const iw = W - pad.left - pad.right;
  const ih = H - pad.top - pad.bottom;

  const { x, rowY, ticks } = useMemo(() => {
    const allScores = MODELS.flatMap((m) => CV_FOLDS[m].folds);
    const loRaw = min(allScores) ?? 0.75;
    const hiRaw = max(allScores) ?? 0.8;
    const lo = Math.floor((loRaw - 0.005) * 100) / 100;
    const hi = Math.ceil((hiRaw + 0.005) * 100) / 100;
    const sx = scaleLinear().domain([lo, hi]).range([pad.left, pad.left + iw]);
    const ry = (i: number) => pad.top + ((i + 0.5) / MODELS.length) * ih;
    return { x: sx, rowY: ry, ticks: sx.ticks(5) };
  }, [ih, iw, pad.left, pad.top]);

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="font-mono text-[11px] text-ink-3">Fold:</span>
          {[0, 1, 2, 3, 4].map((fi) => (
            <FilterChip
              key={fi}
              active={hoverFold === fi}
              onPointerEnter={(e) => {
                if (e.pointerType !== "touch") setHoverFold(fi);
              }}
              onPointerLeave={() => setHoverFold(null)}
              onClick={() => setHoverFold((cur) => (cur === fi ? null : fi))}
              className="min-w-10 tnum sm:min-w-0"
            >
              F{fi + 1}
            </FilterChip>
          ))}
        </div>
        <div className="font-mono text-[11px] text-ink-3">
          Weighted F1 · band = ±1 SD · hairline = min–max
        </div>
      </div>

      <div className="relative overflow-hidden rounded-sm border border-line bg-surface-chart p-3 sm:p-4">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="h-auto w-full select-none"
          role="img"
          aria-label="5-fold cross-validation stability strip plot"
        >
          {ticks.map((t) => (
            <g key={t}>
              <line x1={x(t)} x2={x(t)} y1={pad.top} y2={pad.top + ih} stroke={INK.grid} />
              <text
                x={x(t)}
                y={pad.top + ih + 20}
                textAnchor="middle"
                fill={INK.muted}
                className="font-mono text-[10px]"
              >
                {(t * 100).toFixed(1)}%
              </text>
            </g>
          ))}

          {MODELS.map((m, i) => {
            const d = CV_FOLDS[m];
            const cy = rowY(i);
            const active = m === model;
            const isFocused = m === focusedModel;
            const color = MODEL_META[m].color;
            const fMin = Math.min(...d.folds);
            const fMax = Math.max(...d.folds);
            return (
              <g
                key={m}
                role="button"
                tabIndex={0}
                aria-pressed={active}
                aria-label={`Select ${m} (${(d.mean * 100).toFixed(2)}% ± ${(d.std * 100).toFixed(2)}%)`}
                className="cursor-pointer focus:outline-none"
                onClick={() => onSelect(m)}
                onFocus={() => setFocusedModel(m)}
                onBlur={() => setFocusedModel(null)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onSelect(m);
                  }
                }}
              >
                <rect
                  x={8}
                  y={cy - 24}
                  width={W - 16}
                  height={48}
                  rx={2}
                  fill={active || isFocused ? INK.gridSoft : "transparent"}
                  stroke={isFocused ? MODEL_INK.CatBoost : "transparent"}
                  strokeWidth={isFocused ? 2 : 0}
                />
                <rect x={16} y={cy - 9} width={7} height={7} fill={color} />
                <text
                  x={29}
                  y={cy - 2}
                  fill={active ? INK.primary : INK.secondary}
                  className="font-sans text-[12px] font-semibold"
                >
                  {m}
                </text>
                <text x={29} y={cy + 13} fill={INK.muted} className="font-mono text-[10px]">
                  {(d.mean * 100).toFixed(2)}% ± {(d.std * 100).toFixed(2)}%
                </text>

                <line
                  x1={x(fMin)}
                  x2={x(fMax)}
                  y1={cy}
                  y2={cy}
                  stroke={color}
                  strokeWidth={1.3}
                  strokeOpacity={0.5}
                />

                <rect
                  x={x(d.mean - d.std)}
                  y={cy - 9}
                  width={Math.max(2, x(d.mean + d.std) - x(d.mean - d.std))}
                  height={18}
                  fill={color}
                  fillOpacity={active ? 0.22 : 0.14}
                />
                <line
                  x1={x(d.mean)}
                  x2={x(d.mean)}
                  y1={cy - 14}
                  y2={cy + 14}
                  stroke={color}
                  strokeWidth={2}
                />

                {d.folds.map((score, fi) => {
                  const isFold = hoverFold === fi;
                  const dimmed = hoverFold !== null && !isFold;
                  return (
                    <g key={fi}>
                      <circle
                        cx={x(score)}
                        cy={cy}
                        r={isFold ? 6.5 : 4.5}
                        fill={isFold ? INK.primary : color}
                        fillOpacity={dimmed ? 0.22 : 1}
                        stroke={SURFACE.card}
                        strokeWidth={1.6}
                        onPointerEnter={(e) => {
                          if (e.pointerType !== "touch") setHoverFold(fi);
                        }}
                        onPointerLeave={() => setHoverFold(null)}
                        onClick={(e) => {
                          e.stopPropagation();
                          setHoverFold((cur) => (cur === fi ? null : fi));
                        }}
                      />
                      {isFold && (
                        <text
                          x={x(score)}
                          y={cy - 16}
                          textAnchor="middle"
                          fill={INK.primary}
                          stroke={SURFACE.chart}
                          strokeWidth={3.5}
                          paintOrder="stroke"
                          strokeLinejoin="round"
                          className="font-mono text-[10px] font-semibold"
                        >
                          {(score * 100).toFixed(2)}%
                        </text>
                      )}
                    </g>
                  );
                })}
              </g>
            );
          })}
        </svg>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-sm border border-line bg-bg/70 px-4 py-2 text-xs">
        {hoverFold !== null ? (
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1 font-mono tnum">
            <span className="font-semibold text-ink">Fold {hoverFold + 1}</span>
            {MODELS.map((m) => (
              <span key={m} style={{ color: MODEL_META[m].color }}>
                {m}: {(CV_FOLDS[m].folds[hoverFold] * 100).toFixed(2)}%
              </span>
            ))}
          </div>
        ) : (
          <span className="font-mono text-[11px] text-ink-3">
            Internal tuning diagnostic (N_train = 3,539) · CatBoost shows tightest fold variance
            (±0.77%)
          </span>
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Exported panel                                                     */
/* ------------------------------------------------------------------ */
export function SignalCurves({
  model,
  onSelect,
}: {
  model: ModelName;
  onSelect: (m: ModelName) => void;
}) {
  const [view, setView] = useState<ViewMode>("roc");

  return (
    <FigurePlate id="fig-04" className="p-4 sm:p-6 lg:p-7">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-4">
        <div>
          <div className="flex items-center gap-1.5 font-mono text-[11px] tracking-[0.095em] text-ink-3 uppercase">
            <span>Fig. 04 | Ranking, calibration &amp; fold stability ({model})</span>
            <FigurePermalink anchorId="fig-04" label="Fig. 04" />
          </div>
          <h3 className="font-display mt-1 text-2xl font-normal tracking-[-0.015em] text-ink">
            Signal diagnostics across thresholds and folds
          </h3>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Segmented
            size="sm"
            ariaLabel="Diagnostics model"
            value={model}
            onChange={onSelect}
            options={MODELS.map((m) => ({ value: m, label: m, color: MODEL_META[m].color }))}
          />
          <Segmented
            size="sm"
            ariaLabel="Diagnostics view"
            value={view}
            onChange={setView}
            options={VIEW_TABS}
          />
        </div>
      </div>

      <div className="mt-5">
        <AnimatePresence mode="wait">
          <motion.div
            key={view}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.18, ease: EASE_EDITORIAL } }}
            exit={{ opacity: 0, y: -3, transition: { duration: 0.11, ease: EASE_EDITORIAL } }}
          >
            {view === "roc" && <RocView model={model} />}
            {view === "calibration" && <CalibrationView model={model} />}
            {view === "stability" && <StabilityView model={model} onSelect={onSelect} />}
          </motion.div>
        </AnimatePresence>
      </div>
    </FigurePlate>
  );
}
