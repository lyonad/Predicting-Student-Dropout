"use client";

import { scaleLinear } from "d3-scale";
import { line } from "d3-shape";
import { motion } from "motion/react";
import { AlertTriangle, Check, Copy, Radar as RadarIcon, ShieldCheck } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button, FilterChip } from "@/components/ui/button";
import { Callout } from "@/components/ui/callout";
import { FigurePlate, SectionBand } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { Segmented } from "@/components/ui/segmented";
import { CLASS_META, MODELS, MODEL_META, showBeaconToast, type ModelName } from "@/lib/beacon";
import {
  CLASS_INK,
  EASE_EDITORIAL,
  INK,
  MODEL_INK,
  SURFACE,
  hexWithAlpha,
} from "@/lib/tokens";
import { HOLDOUT_PROBS } from "@/data/extractedData";
import { cn } from "@/lib/utils";

const COL: Record<ModelName, 1 | 2 | 3> = { CatBoost: 1, XGBoost: 2, LightGBM: 3 };
const TOTAL = HOLDOUT_PROBS.length; // 885
const DROPOUTS = HOLDOUT_PROBS.filter((r) => r[0] === 0).length; // 284
const CLASS_NAMES = ["Dropout", "Enrolled", "Graduate"] as const;
const CLASS_COLORS = [CLASS_INK.Dropout, CLASS_INK.Enrolled, CLASS_INK.Graduate];

type LensMode = "all" | "captured" | "missed" | "false_alarms";

type TradeoffPoint = {
  t: number;
  recall: number;
  precision: number;
  f1: number;
  flagged: number;
};

type Prepared = {
  cls: number[];
  p: number[];
  probs: [number, number, number][];
  tp: number[];
  fpEnr: number[];
  fpGrad: number[];
  curve: TradeoffPoint[];
  optimalT: number;
};

function prepare(model: ModelName): Prepared {
  const col = COL[model];
  const rows = [...HOLDOUT_PROBS].sort((a, b) => b[col] - a[col]);
  const cls = rows.map((r) => r[0]);
  const p = rows.map((r) => r[col]);
  const probs: [number, number, number][] = rows.map((r) => [r[1], r[2], r[3]]);
  const tp = [0];
  const fpEnr = [0];
  const fpGrad = [0];
  rows.forEach((r) => {
    tp.push(tp[tp.length - 1] + (r[0] === 0 ? 1 : 0));
    fpEnr.push(fpEnr[fpEnr.length - 1] + (r[0] === 1 ? 1 : 0));
    fpGrad.push(fpGrad[fpGrad.length - 1] + (r[0] === 2 ? 1 : 0));
  });

  const curve: TradeoffPoint[] = [];
  let optimalT = 40;
  let bestF1 = -1;
  let k = 0;
  for (let thInt = 95; thInt >= 5; thInt--) {
    const th = thInt / 100;
    while (k < p.length && p[k] >= th) k++;
    const hits = tp[k];
    const rec = hits / DROPOUTS;
    const prec = k ? hits / k : 0;
    const f1 = rec + prec > 0 ? (2 * rec * prec) / (rec + prec) : 0;
    curve.push({ t: thInt, recall: rec, precision: prec, f1, flagged: k });
    if (f1 > bestF1) {
      bestF1 = f1;
      optimalT = thInt;
    }
  }
  curve.reverse();

  return { cls, p, probs, tp, fpEnr, fpGrad, curve, optimalT };
}

const PREPARED: Record<ModelName, Prepared> = {
  CatBoost: prepare("CatBoost"),
  XGBoost: prepare("XGBoost"),
  LightGBM: prepare("LightGBM"),
};

const PRESETS = [
  { label: "Wide (15%)", t: 15 },
  { label: "Balanced (40%)", t: 40 },
  { label: "Strict (75%)", t: 75 },
];

/* ------------------------------------------------------------------ */
/*  Interactive D3 Precision / Recall / F1 Tradeoff Curve              */
/* ------------------------------------------------------------------ */
function TradeoffCurve({
  curve,
  t,
  optimalT,
  onChangeT,
}: {
  curve: TradeoffPoint[];
  t: number;
  optimalT: number;
  onChangeT: (next: number) => void;
}) {
  const dragging = useRef(false);
  const W = 640;
  const H = 148;
  const pad = { top: 14, right: 18, bottom: 26, left: 38 };
  const iw = W - pad.left - pad.right;
  const ih = H - pad.top - pad.bottom;

  const { x, y, recPath, precPath, f1Path } = useMemo(() => {
    const sx = scaleLinear().domain([5, 95]).range([pad.left, pad.left + iw]);
    const sy = scaleLinear().domain([0, 1]).range([pad.top + ih, pad.top]);
    const recLine = line<TradeoffPoint>()
      .x((d) => sx(d.t))
      .y((d) => sy(d.recall));
    const precLine = line<TradeoffPoint>()
      .x((d) => sx(d.t))
      .y((d) => sy(d.precision));
    const f1Line = line<TradeoffPoint>()
      .x((d) => sx(d.t))
      .y((d) => sy(d.f1));
    return {
      x: sx,
      y: sy,
      recPath: recLine(curve) ?? "",
      precPath: precLine(curve) ?? "",
      f1Path: f1Line(curve) ?? "",
    };
  }, [curve, ih, iw, pad.left, pad.top]);

  const current = curve[Math.min(curve.length - 1, Math.max(0, t - 5))];

  const scrub = (e: React.PointerEvent<SVGRectElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width <= 0) return;
    const frac = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const nextT = Math.round(5 + frac * 90);
    onChangeT(Math.min(95, Math.max(5, nextT)));
  };

  return (
    <div className="mt-4 overflow-hidden bg-surface-chart px-3 pt-2.5 pb-2">
      <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2 px-1 text-[11px]">
        <div className="flex flex-wrap items-center gap-3.5 font-mono tnum">
          <span className="flex items-center gap-1.5 text-dropout">
            <svg width={18} height={10} viewBox="0 0 18 10" aria-hidden="true" className="shrink-0">
              <line x1={1} y1={5} x2={17} y2={5} stroke={CLASS_INK.Dropout} strokeWidth={2} />
              <circle cx={9} cy={5} r={2.5} fill={CLASS_INK.Dropout} stroke={SURFACE.card} strokeWidth={0.8} />
            </svg>
            Recall {(current.recall * 100).toFixed(1)}%
          </span>
          <span className="flex items-center gap-1.5 text-graduate">
            <svg width={18} height={10} viewBox="0 0 18 10" aria-hidden="true" className="shrink-0">
              <line x1={1} y1={5} x2={17} y2={5} stroke={CLASS_INK.Graduate} strokeWidth={2} strokeDasharray="7 3" />
              <rect x={6.6} y={2.6} width={4.8} height={4.8} fill={CLASS_INK.Graduate} stroke={SURFACE.card} strokeWidth={0.8} />
            </svg>
            Precision {(current.precision * 100).toFixed(1)}%
          </span>
          <span className="flex items-center gap-1.5 text-catboost">
            <svg width={18} height={10} viewBox="0 0 18 10" aria-hidden="true" className="shrink-0">
              <line x1={1} y1={5} x2={17} y2={5} stroke={MODEL_INK.CatBoost} strokeWidth={2} strokeDasharray="2.5 2.5" />
              <polygon points="9,1.8 12.2,5 9,8.2 5.8,5" fill={MODEL_INK.CatBoost} stroke={SURFACE.card} strokeWidth={0.8} />
            </svg>
            F1 {(current.f1 * 100).toFixed(1)}%
          </span>
        </div>
        <span className="font-mono text-[11px] text-ink-3">Drag curve to scrub</span>
      </div>

      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="h-auto w-full select-none"
        role="img"
        aria-label="Precision, recall, and dropout F1 tradeoff across thresholds 5% to 95%"
      >
        {[0, 0.5, 1].map((tick) => (
          <g key={tick}>
            <line x1={x(5)} x2={x(95)} y1={y(tick)} y2={y(tick)} stroke={INK.grid} />
            <text
              x={pad.left - 8}
              y={y(tick) + 3}
              textAnchor="end"
              fill={INK.muted}
              className="font-mono text-[9.5px]"
            >
              {Math.round(tick * 100)}%
            </text>
          </g>
        ))}
        {[5, 25, 50, 75, 95].map((tick) => (
          <text
            key={tick}
            x={x(tick)}
            y={H - 8}
            textAnchor="middle"
            fill={INK.muted}
            className="font-mono text-[9.5px]"
          >
            {tick}%
          </text>
        ))}

        <line
          x1={x(optimalT)}
          x2={x(optimalT)}
          y1={pad.top}
          y2={pad.top + ih}
          stroke={hexWithAlpha(MODEL_INK.CatBoost, 0.4)}
          strokeDasharray="2 3"
        />

        <path d={recPath} fill="none" stroke={CLASS_INK.Dropout} strokeWidth={2} />
        <path
          d={precPath}
          fill="none"
          stroke={CLASS_INK.Graduate}
          strokeWidth={2}
          strokeDasharray="7 3"
        />
        <path
          d={f1Path}
          fill="none"
          stroke={MODEL_INK.CatBoost}
          strokeWidth={2}
          strokeDasharray="2.5 2.5"
        />

        <g className="pointer-events-none">
          <line
            x1={x(t)}
            x2={x(t)}
            y1={pad.top}
            y2={pad.top + ih}
            stroke={INK.primary}
            strokeOpacity={0.65}
            strokeWidth={1.25}
          />
          <circle
            cx={x(t)}
            cy={y(current.recall)}
            r={3.8}
            fill={CLASS_INK.Dropout}
            stroke={SURFACE.card}
            strokeWidth={1.5}
          />
          <rect
            x={x(t) - 3.3}
            y={y(current.precision) - 3.3}
            width={6.6}
            height={6.6}
            rx={1}
            fill={CLASS_INK.Graduate}
            stroke={SURFACE.card}
            strokeWidth={1.5}
          />
          <polygon
            points={`${x(t)},${y(current.f1) - 4.4} ${x(t) + 4.4},${y(current.f1)} ${x(t)},${y(current.f1) + 4.4} ${x(t) - 4.4},${y(current.f1)}`}
            fill={MODEL_INK.CatBoost}
            stroke={SURFACE.card}
            strokeWidth={1.5}
          />
        </g>

        <rect
          x={pad.left}
          y={pad.top}
          width={iw}
          height={ih}
          fill="transparent"
          className="cursor-ew-resize touch-none"
          onPointerDown={(e) => {
            dragging.current = true;
            e.currentTarget.setPointerCapture(e.pointerId);
            scrub(e);
          }}
          onPointerMove={(e) => {
            if (dragging.current) scrub(e);
          }}
          onPointerUp={() => {
            dragging.current = false;
          }}
          onPointerCancel={() => {
            dragging.current = false;
          }}
        />
      </svg>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  HiDPI Canvas Cohort Field with Focus Lenses & Floating Tooltip     */
/* ------------------------------------------------------------------ */
function CohortRadarCanvas({
  cls,
  probs,
  flagged,
  lens,
  model,
  accent,
  hoverIdx,
  pinnedIdx,
  onHoverIdx,
  onSelectIdx,
}: {
  cls: number[];
  probs: [number, number, number][];
  flagged: number;
  lens: LensMode;
  model: ModelName;
  accent: string;
  hoverIdx: number | null;
  pinnedIdx: number | null;
  onHoverIdx: (idx: number | null) => void;
  onSelectIdx: (idx: number | null) => void;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const widthRef = useRef<number>(0);
  const [tipPos, setTipPos] = useState<{ x: number; y: number; w: number } | null>(null);
  const layoutRef = useRef<{
    cols: number;
    cell: number;
    ox: number;
    oy: number;
    width: number;
    height: number;
  }>({
    cols: 30,
    cell: 16,
    ox: 0,
    oy: 0,
    width: 600,
    height: 400,
  });

  const draw = useCallback(
    (forcedWidth?: number) => {
      const canvas = canvasRef.current;
      const wrap = wrapRef.current;
      if (!canvas || !wrap) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const rawWidth = forcedWidth ?? widthRef.current;
      if (rawWidth <= 0) return;
      const width = Math.min(1200, Math.max(240, Math.floor(rawWidth)));
      widthRef.current = width;

      const cols = width < 440 ? 25 : width < 640 ? 32 : 38;
      const rows = Math.ceil(TOTAL / cols);
      const pad = 10;
      const cell = Math.max(8, (width - pad * 2) / cols);
      const height = Math.ceil(rows * cell + pad * 2);
      const ox = (width - cols * cell) / 2;
      const oy = pad;

      layoutRef.current = { cols, cell, ox, oy, width, height };

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetW = Math.floor(width * dpr);
      const targetH = Math.floor(height * dpr);
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
        canvas.style.height = `${height}px`;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = SURFACE.chart;
      ctx.fillRect(0, 0, width, height);

      const rFlagged = cell * 0.35;
      const rIdle = cell * 0.22;

      for (let i = 0; i < TOTAL; i++) {
        const col = i % cols;
        const row = Math.floor(i / cols);
        const cx = ox + col * cell + cell / 2;
        const cy = oy + row * cell + cell / 2;
        const on = i < flagged;
        const isDropout = cls[i] === 0;
        const color = CLASS_COLORS[cls[i]];

        let emphasized: boolean;
        let alpha: number;
        let radius: number;

        if (lens === "all") {
          emphasized = on;
          alpha = on ? 0.92 : 0.17;
          radius = on ? rFlagged : rIdle;
        } else if (lens === "captured") {
          emphasized = on && isDropout;
          alpha = emphasized ? 0.96 : 0.08;
          radius = emphasized ? rFlagged * 1.08 : rIdle * 0.88;
        } else if (lens === "missed") {
          emphasized = !on && isDropout;
          alpha = emphasized ? 0.98 : 0.08;
          radius = emphasized ? rFlagged * 1.12 : rIdle * 0.88;
        } else {
          emphasized = on && !isDropout;
          alpha = emphasized ? 0.96 : 0.08;
          radius = emphasized ? rFlagged * 1.08 : rIdle * 0.88;
        }

        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.globalAlpha = alpha;
        ctx.fill();

        if (lens === "missed" && emphasized) {
          ctx.globalAlpha = 0.7;
          ctx.strokeStyle = INK.primary;
          ctx.lineWidth = 0.9;
          ctx.stroke();
        }

        if (i === flagged - 1 && flagged > 0 && flagged < TOTAL) {
          ctx.globalAlpha = 1;
          ctx.strokeStyle = INK.primary;
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.arc(cx, cy, rFlagged + 2.4, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      if (hoverIdx !== null && hoverIdx >= 0 && hoverIdx < TOTAL && hoverIdx !== pinnedIdx) {
        const col = hoverIdx % cols;
        const row = Math.floor(hoverIdx / cols);
        const cx = ox + col * cell + cell / 2;
        const cy = oy + row * cell + cell / 2;
        ctx.globalAlpha = 0.9;
        ctx.strokeStyle = INK.secondary;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(cx, cy, rFlagged + 3, 0, Math.PI * 2);
        ctx.stroke();
      }

      if (pinnedIdx !== null && pinnedIdx >= 0 && pinnedIdx < TOTAL) {
        const col = pinnedIdx % cols;
        const row = Math.floor(pinnedIdx / cols);
        const cx = ox + col * cell + cell / 2;
        const cy = oy + row * cell + cell / 2;
        ctx.globalAlpha = 1;
        ctx.strokeStyle = accent;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.arc(cx, cy, rFlagged + 3.4, 0, Math.PI * 2);
        ctx.stroke();
      }

      ctx.globalAlpha = 1;
    },
    [accent, cls, flagged, hoverIdx, lens, pinnedIdx],
  );

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const initialW = Math.floor(wrap.getBoundingClientRect().width);
    if (initialW > 0) {
      widthRef.current = initialW;
      draw(initialW);
    }
    const ro = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const nextW = Math.floor(entry.contentRect.width);
      if (nextW <= 0 || Math.abs(nextW - widthRef.current) < 1) return;
      draw(nextW);
    });
    ro.observe(wrap);
    return () => ro.disconnect();
  }, [draw]);

  const hitTest = (e: React.MouseEvent<HTMLCanvasElement>): number | null => {
    const rect = e.currentTarget.getBoundingClientRect();
    const { cols, cell, ox, oy, width, height } = layoutRef.current;
    if (rect.width <= 0 || rect.height <= 0) return null;
    const x = ((e.clientX - rect.left) / rect.width) * width;
    const y = ((e.clientY - rect.top) / rect.height) * height;
    const col = Math.floor((x - ox) / cell);
    const row = Math.floor((y - oy) / cell);
    if (col < 0 || col >= cols || row < 0) return null;
    const idx = row * cols + col;
    return idx >= 0 && idx < TOTAL ? idx : null;
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLCanvasElement>) => {
    const cols = layoutRef.current.cols;
    const base = pinnedIdx ?? hoverIdx ?? 0;
    let next: number | null = null;
    if (e.key === "ArrowRight")
      next = Math.min(TOTAL - 1, pinnedIdx === null && hoverIdx === null ? 0 : base + 1);
    else if (e.key === "ArrowLeft") next = Math.max(0, base - 1);
    else if (e.key === "ArrowDown") next = Math.min(TOTAL - 1, base + cols);
    else if (e.key === "ArrowUp") next = Math.max(0, base - cols);
    else if (e.key === "Escape") {
      onSelectIdx(null);
      return;
    } else return;

    e.preventDefault();
    onSelectIdx(next);
  };

  return (
    <div
      ref={wrapRef}
      className="relative w-full overflow-hidden bg-surface-chart"
    >
      <canvas
        ref={canvasRef}
        tabIndex={0}
        className="block w-full cursor-crosshair touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-[-2px]"
        aria-label="Interactive grid of 885 held-out students ordered by predicted dropout risk. Use arrow keys to step through students, Escape to unpin."
        onPointerMove={(e) => {
          if (e.pointerType === "touch") return;
          const idx = hitTest(e);
          onHoverIdx(idx);
          if (idx !== null) {
            const rect = e.currentTarget.getBoundingClientRect();
            setTipPos({ x: e.clientX - rect.left, y: e.clientY - rect.top, w: rect.width });
          } else {
            setTipPos(null);
          }
        }}
        onPointerLeave={() => {
          onHoverIdx(null);
          setTipPos(null);
        }}
        onClick={(e) => {
          const hit = hitTest(e);
          onSelectIdx(hit === pinnedIdx ? null : hit);
        }}
        onKeyDown={handleKeyDown}
      />

      {hoverIdx !== null && tipPos !== null && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute z-20 hidden border border-ink bg-surface px-2.5 py-1.5 font-mono text-[11px] sm:block"
          style={{
            left: Math.min(Math.max(8, tipPos.x + 14), Math.max(8, tipPos.w - 220)),
            top: tipPos.y > 76 ? tipPos.y - 64 : tipPos.y + 14,
          }}
        >
          <div className="flex items-center justify-between gap-3">
            <span className="font-semibold text-ink tnum">#{hoverIdx + 1}</span>
            <span className="font-medium" style={{ color: CLASS_COLORS[cls[hoverIdx]] }}>
              {CLASS_NAMES[cls[hoverIdx]]}
            </span>
            <span className={hoverIdx < flagged ? "font-semibold text-dropout" : "text-ink-3"}>
              {hoverIdx < flagged ? "FLAG" : "PASS"}
            </span>
          </div>
          <div className="mt-1 flex items-center gap-2 border-t border-line pt-1 text-[11px] text-ink-3 tnum">
            <span className={model === "CatBoost" ? "font-semibold text-catboost" : undefined}>
              CB {(probs[hoverIdx][0] * 100).toFixed(0)}%
            </span>
            <span className={model === "XGBoost" ? "font-semibold text-xgboost" : undefined}>
              XGB {(probs[hoverIdx][1] * 100).toFixed(0)}%
            </span>
            <span className={model === "LightGBM" ? "font-semibold text-lightgbm" : undefined}>
              LGB {(probs[hoverIdx][2] * 100).toFixed(0)}%
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Clean horizontal precision/recall meter                            */
/* ------------------------------------------------------------------ */
function Meter({
  title,
  value,
  color,
  caption,
}: {
  title: string;
  value: number;
  color: string;
  caption: string;
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-2">
        <span className="font-mono text-[11px] tracking-[0.1em] text-ink-3 uppercase">
          {title}
        </span>
        <span className="font-display text-2xl font-normal text-ink tnum">
          {Math.round(value * 100)}%
        </span>
      </div>
      <div className="mt-1.5 h-2 overflow-hidden bg-bg-2">
        <motion.div
          initial={false}
          animate={{ scaleX: Math.max(0, Math.min(1, value)) }}
          transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
          className="h-full w-full origin-left"
          style={{ background: color }}
        />
      </div>
      <p className="mt-1.5 text-xs text-ink-2">{caption}</p>
    </div>
  );
}

export function Radar() {
  const [model, setModel] = useState<ModelName>("CatBoost");
  const [t, setT] = useState(40);
  const [lens, setLens] = useState<LensMode>("all");
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const [pinnedIdx, setPinnedIdx] = useState<number | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  const prep = PREPARED[model];
  const flagged = useMemo(() => {
    const th = t / 100;
    let k = 0;
    while (k < prep.p.length && prep.p[k] >= th) k++;
    return k;
  }, [prep, t]);

  const activeIdx = hoverIdx ?? pinnedIdx;
  const tp = prep.tp[flagged];
  const fpE = prep.fpEnr[flagged];
  const fpG = prep.fpGrad[flagged];
  const falseAlarms = fpE + fpG;
  const missed = DROPOUTS - tp;
  const recall = tp / DROPOUTS;
  const precision = flagged ? tp / flagged : 0;

  const copySummary = async () => {
    const md = [
      `- **BoostEd Risk Radar Snapshot** (N = ${TOTAL} holdout, ${DROPOUTS} observed dropouts)`,
      `- Model: \`${model}\` · Threshold: \`P(dropout) >= ${t}%\``,
      `- Flagged: \`${flagged}/${TOTAL} (${((flagged / TOTAL) * 100).toFixed(1)}%)\` · Captured: \`${tp}/${DROPOUTS} (${(recall * 100).toFixed(1)}% recall)\` · Alert precision: \`${(precision * 100).toFixed(1)}%\` · Missed: \`${missed}\` · False alarms: \`${falseAlarms}\` (${fpE} enrolled, ${fpG} graduate)`,
    ].join("\n");
    try {
      await navigator.clipboard.writeText(md);
      setCopiedSummary(true);
      showBeaconToast({
        message: "Copied Risk Radar summary (Markdown)",
        detail: `${model} @ P(dropout) ≥ ${t}%`,
        tone: "success",
      });
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setCopiedSummary(false), 1800);
    } catch {
      showBeaconToast({ message: "Clipboard permission unavailable", tone: "error" });
    }
  };

  const verdict =
    flagged === 0
      ? {
          icon: AlertTriangle,
          tone: "text-dropout",
          text: `Cutoff too strict: 0 flagged; all ${DROPOUTS} observed dropouts go undetected.`,
        }
      : recall >= 0.9
        ? {
            icon: AlertTriangle,
            tone: "text-enrolled",
            text: `Wide net: ${Math.round(recall * 100)}% recall, but ${Math.round((1 - precision) * 100)}% of alerts are non-dropouts.`,
          }
        : precision >= 0.85
          ? {
              icon: ShieldCheck,
              tone: "text-graduate",
              text: `High precision (${Math.round(precision * 100)}%), leaving ${missed} observed dropouts below the cutoff.`,
            }
          : {
              icon: RadarIcon,
              tone: "text-catboost",
              text: `Balanced point: captures ${Math.round(recall * 100)}% of dropouts at ${Math.round(precision * 100)}% alert precision.`,
            };

  const lensOptions: { value: LensMode; label: string; color?: string }[] = [
    { value: "all", label: `All (${TOTAL})` },
    { value: "captured", label: `Captured (${tp})`, color: CLASS_META.Graduate.color },
    { value: "missed", label: `Missed (${missed})`, color: CLASS_META.Dropout.color },
    {
      value: "false_alarms",
      label: `False alarms (${falseAlarms})`,
      color: CLASS_META.Enrolled.color,
    },
  ];

  return (
    <SectionBand id="radar" tone="vellum" aria-labelledby="radar-title">
      <SectionHeading
        id="radar-title"
        index="04"
        kicker="Risk radar"
        folio="885 Holdout Students · 284 Observed Dropouts"
        title="Setting the intervention threshold."
        lead="All 885 held-out students ordered by predicted dropout risk. Scrub the probability cutoff or isolate missed dropouts and false alarms directly on the field."
      />

      <div className="mt-10">
        <FigurePlate id="fig-05" className="pt-2.5 pb-5 sm:pt-3 sm:pb-6">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-2.5">
            <span className="font-mono text-[11px] font-semibold tracking-[0.085em] text-ink uppercase">
              Fig. 05. <span className="font-normal text-ink-2 normal-case tracking-normal">Holdout risk ranking (N = {TOTAL})</span>
            </span>
            <div className="flex flex-wrap items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={copySummary}
                aria-label="Copy current Risk Radar threshold summary as Markdown"
                className="print-hide font-mono text-[11px]"
              >
                {copiedSummary ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-graduate" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    Copy summary
                  </>
                )}
              </Button>
              <Segmented
                size="sm"
                ariaLabel="Model"
                value={model}
                onChange={(m) => {
                  setModel(m);
                  setPinnedIdx(null);
                }}
                options={MODELS.map((m) => ({ value: m, label: m, color: MODEL_META[m].color }))}
              />
            </div>
          </div>

          <div
            className="mt-5"
            style={{ "--slider-accent": MODEL_META[model].color } as React.CSSProperties}
          >
            <div className="mb-2 flex flex-wrap items-baseline justify-between gap-3">
              <label
                htmlFor="threshold"
                className="font-display text-xl font-normal text-ink sm:text-2xl"
              >
                Flag students with P(dropout) ≥{" "}
                <span className="font-medium tnum" style={{ color: MODEL_META[model].color }}>
                  {t}%
                </span>
              </label>
              <div className="grid w-full grid-cols-2 gap-1.5 sm:flex sm:w-auto sm:flex-wrap">
                {PRESETS.map((p) => (
                  <FilterChip key={p.label} active={t === p.t} onClick={() => setT(p.t)} className="justify-center">
                    {p.label}
                  </FilterChip>
                ))}
                <FilterChip
                  tone="catboost"
                  active={t === prep.optimalT}
                  onClick={() => setT(prep.optimalT)}
                  className="justify-center tnum"
                >
                  Optimal F1 ({prep.optimalT}%)
                </FilterChip>
              </div>
            </div>

            <input
              id="threshold"
              type="range"
              min={5}
              max={95}
              step={1}
              value={t}
              onChange={(e) => setT(Number(e.target.value))}
              className="beacon-range"
              aria-valuetext={`${t} percent`}
            />
            <div className="flex justify-between font-mono text-[11px] text-ink-3">
              <span>5% · Wider net</span>
              <span>95% · Stricter cutoff</span>
            </div>

            <TradeoffCurve curve={prep.curve} t={t} optimalT={prep.optimalT} onChangeT={setT} />
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <Segmented
              size="sm"
              ariaLabel="Cohort lens"
              value={lens}
              onChange={setLens}
              options={lensOptions}
            />
            <span className="font-mono text-[11px] text-ink-3">
              {lens === "all"
                ? "Black ring = cutoff"
                : lens === "missed"
                  ? "Isolating observed dropouts falling below the cutoff"
                  : lens === "false_alarms"
                    ? "Isolating non-dropouts flagged above the cutoff"
                    : "Isolating observed dropouts captured above the cutoff"}
            </span>
          </div>

          <div className="mt-3 grid gap-5 lg:grid-cols-[minmax(0,1fr)_276px] xl:grid-cols-[minmax(0,1fr)_310px]">
            <div className="min-w-0">
              <CohortRadarCanvas
                cls={prep.cls}
                probs={prep.probs}
                flagged={flagged}
                lens={lens}
                model={model}
                accent={MODEL_META[model].color}
                hoverIdx={hoverIdx}
                pinnedIdx={pinnedIdx}
                onHoverIdx={setHoverIdx}
                onSelectIdx={setPinnedIdx}
              />

              <div className="mt-2.5 flex min-h-[34px] flex-wrap items-center justify-between gap-2 border-t border-line pt-2.5 text-xs">
                {activeIdx !== null ? (
                  <>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono tnum">
                      <Badge tone="neutral" className="uppercase">
                        {hoverIdx === null || hoverIdx === pinnedIdx ? "Pinned" : "Inspect"}
                      </Badge>
                      <span className="text-ink-2">
                        Rank <b className="text-ink">#{activeIdx + 1}</b> / {TOTAL}
                      </span>
                      <span style={{ color: CLASS_COLORS[prep.cls[activeIdx]] }}>
                        {CLASS_NAMES[prep.cls[activeIdx]]}
                      </span>
                      <span
                        className={
                          activeIdx < flagged ? "font-semibold text-dropout" : "text-ink-3"
                        }
                      >
                        {activeIdx < flagged ? "Flagged" : "Unflagged"}
                      </span>
                      <span className="flex flex-wrap items-center gap-x-2.5 text-ink-3">
                        <span
                          className={
                            model === "CatBoost" ? "font-semibold text-catboost" : undefined
                          }
                        >
                          CB {(prep.probs[activeIdx][0] * 100).toFixed(1)}%
                        </span>
                        <span
                          className={
                            model === "XGBoost" ? "font-semibold text-xgboost" : undefined
                          }
                        >
                          XGB {(prep.probs[activeIdx][1] * 100).toFixed(1)}%
                        </span>
                        <span
                          className={
                            model === "LightGBM" ? "font-semibold text-lightgbm" : undefined
                          }
                        >
                          LGB {(prep.probs[activeIdx][2] * 100).toFixed(1)}%
                        </span>
                      </span>
                    </div>
                    {pinnedIdx !== null && (
                      <button
                        type="button"
                        onClick={() => setPinnedIdx(null)}
                        className="shrink-0 cursor-pointer font-mono text-[11px] text-ink underline underline-offset-2"
                      >
                        Unpin #{pinnedIdx + 1}
                      </button>
                    )}
                  </>
                ) : (
                  <span className="font-mono text-[11px] text-ink-3">
                    Select any dot (←/→) to pin cross-model dropout scores.
                  </span>
                )}
              </div>

              <div className="mt-2.5 flex flex-wrap items-center gap-x-5 gap-y-1 text-[11px] text-ink-3">
                {(["Dropout", "Enrolled", "Graduate"] as const).map((c) => (
                  <span key={c} className="flex items-center gap-1.5">
                    <span
                      aria-hidden="true"
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ background: CLASS_META[c].color }}
                    />
                    {CLASS_META[c].label}
                  </span>
                ))}
              </div>
            </div>

            <div className="divide-y divide-line border-t border-line">
              <div className="py-4">
                <div className="font-mono text-[11px] tracking-[0.085em] text-ink-3 uppercase">
                  Students flagged
                </div>
                <div className="mt-1 flex items-baseline gap-2">
                  <span className="font-display text-4xl font-normal text-ink tnum">{flagged}</span>
                  <span className="font-mono text-xs text-ink-3 tnum">
                    / {TOTAL} ({((flagged / TOTAL) * 100).toFixed(0)}%)
                  </span>
                </div>
              </div>

              <div className="space-y-4 py-4">
                <Meter
                  title="Dropout recall"
                  value={recall}
                  color={CLASS_META.Dropout.color}
                  caption={`${tp} of ${DROPOUTS} dropouts captured`}
                />
                <div className="border-t border-line/70 pt-4">
                  <Meter
                    title="Alert precision"
                    value={precision}
                    color={CLASS_META.Graduate.color}
                    caption="Flagged students who withdrew"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4">
                <button
                  type="button"
                  aria-pressed={lens === "missed"}
                  onClick={() => setLens((cur) => (cur === "missed" ? "all" : "missed"))}
                  className={cn(
                    "tactile-press cursor-pointer border-t-2 py-2.5 text-left transition-colors",
                    lens === "missed"
                      ? "border-t-dropout bg-dropout/[0.08] px-2.5"
                      : "border-t-dropout/45 hover:border-t-dropout",
                  )}
                >
                  <div className="font-display text-3xl font-normal text-dropout tnum">
                    {missed}
                  </div>
                  <div className="text-xs font-medium text-ink-2">dropouts missed</div>
                  <div className="mt-0.5 font-mono text-[11px] text-dropout">
                    {lens === "missed" ? "Filter active · Clear" : "Isolate on field"}
                  </div>
                </button>
                <button
                  type="button"
                  aria-pressed={lens === "false_alarms"}
                  onClick={() =>
                    setLens((cur) => (cur === "false_alarms" ? "all" : "false_alarms"))
                  }
                  className={cn(
                    "tactile-press cursor-pointer border-t-2 py-2.5 text-left transition-colors",
                    lens === "false_alarms"
                      ? "border-t-enrolled bg-enrolled/[0.08] px-2.5"
                      : "border-t-enrolled/45 hover:border-t-enrolled",
                  )}
                >
                  <div className="font-display text-3xl font-normal text-enrolled tnum">
                    {falseAlarms}
                  </div>
                  <div className="text-xs font-medium text-ink-2">false alarms</div>
                  <div className="mt-0.5 font-mono text-[11px] text-ink-3 tnum">
                    {fpE} enr · {fpG} grad
                  </div>
                </button>
              </div>
            </div>
          </div>

          <Callout tone="ink" aria-live="polite" aria-atomic="true" className="mt-5 flex items-start gap-3">
            <verdict.icon className={cn("mt-0.5 h-4 w-4 shrink-0", verdict.tone)} aria-hidden="true" />
            <span>{verdict.text}</span>
          </Callout>
        </FigurePlate>
      </div>

      <p className="mt-3 text-center font-mono text-[11px] text-ink-3">
        Raw uncalibrated posteriors | use for relative triage ranking rather than literal
        probabilities.
      </p>
    </SectionBand>
  );
}
