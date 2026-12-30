"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { type OutcomeClass } from "@/data/extractedData";
import { INK, SURFACE } from "@/lib/tokens";
import { cn } from "@/lib/utils";
import {
  blendInkRgb,
  buildFilaments,
  buildRibbons,
  CLASS_DISPLAY_LABELS,
  CLASS_HEX,
  CLASS_RGB_TUPLES,
  CLS_TO_IDX,
  COHORT_COUNTS,
  COHORT_PCT_LABEL,
  computeFlowGeometry,
  dampFactor,
  easeArchitectural,
  easePlotter,
  FLOW_PHYSICS,
  gateVelocityFactor,
  GRAPHITE_RGB,
  hitTestCohort,
  IDX_TO_CLS,
  refractionBlend,
  sampleLUT,
  sampleLUTAtX,
  smoothstep,
  stageForX,
  TARGET_Y_FRAC,
  VISUAL_ORDER,
  type ClassIndex,
  type Filament,
  type FlowGeometry,
  type RibbonGeometry,
  type SplineLUT,
  type StageZone,
} from "./flow-engine";

/**
 * Fig. 01 | First-Year Cohort Flow | Hybrid Kinetic Engine ("Refracted Laminar Instrument").
 *
 * Layer 1 (DPR-capped <canvas>, aria-hidden):
 * - Mass-conserving C1-continuous two-segment cubic Bezier ribbons & copperplate strands
 * - Continuous single-stroke gradient filaments (zero joint beading) with Gaussian gate
 *   deceleration (-34%) and live per-filament graphite-to-pigment optical refraction
 * - 4-Act choreography (Plotter Arrival -> Living Steady-State -> Surgical Isolation -> Off-screen Silence)
 * - Whisper-quiet geometric hairline caliper with pinpoint spline intersections (fine pointers)
 *
 * Layer 2 (Crisp Native DOM Instrument Overlay):
 * - Subpixel Geist stage headings (ENTRY · YEAR 1 / SEM 2 GATE / OUTCOME)
 * - Accessible right-edge outcome buttons aligned on an exact vertical plumb line
 */

type FlowCanvasProps = {
  className?: string;
  activeClass?: OutcomeClass | null;
  pinnedClass?: OutcomeClass | null;
  replayNonce?: number;
  onHoverClass?: (cls: OutcomeClass | null) => void;
  onSelectClass?: (cls: OutcomeClass) => void;
  onClearPin?: () => void;
};

function traceSplineSubrange(
  ctx: CanvasRenderingContext2D,
  lut: SplineLUT,
  sMax: number,
): void {
  const { xs, ys, steps } = lut;
  if (sMax <= 0.001) return;
  const fMax = Math.min(1, sMax) * steps;
  const full = Math.floor(fMax);
  const rem = fMax - full;

  ctx.moveTo(xs[0], ys[0]);
  for (let i = 1; i <= full; i++) {
    ctx.lineTo(xs[i], ys[i]);
  }
  if (rem > 0.0001 && full < steps) {
    ctx.lineTo(
      xs[full] + (xs[full + 1] - xs[full]) * rem,
      ys[full] + (ys[full + 1] - ys[full]) * rem,
    );
  }
}

function traceRibbonPolygon(
  ctx: CanvasRenderingContext2D,
  upper: SplineLUT,
  lower: SplineLUT,
  sMax: number,
): void {
  const steps = upper.steps;
  if (sMax <= 0.002) return;
  const fMax = Math.min(1, sMax) * steps;
  const full = Math.floor(fMax);
  const rem = fMax - full;

  ctx.moveTo(upper.xs[0], upper.ys[0]);
  for (let i = 1; i <= full; i++) {
    ctx.lineTo(upper.xs[i], upper.ys[i]);
  }
  if (rem > 0.0001 && full < steps) {
    ctx.lineTo(
      upper.xs[full] + (upper.xs[full + 1] - upper.xs[full]) * rem,
      upper.ys[full] + (upper.ys[full + 1] - upper.ys[full]) * rem,
    );
    ctx.lineTo(
      lower.xs[full] + (lower.xs[full + 1] - lower.xs[full]) * rem,
      lower.ys[full] + (lower.ys[full + 1] - lower.ys[full]) * rem,
    );
  } else {
    ctx.lineTo(lower.xs[full], lower.ys[full]);
  }
  for (let i = full; i >= 0; i--) {
    ctx.lineTo(lower.xs[i], lower.ys[i]);
  }
  ctx.closePath();
}

export function FlowCanvas({
  className,
  activeClass = null,
  pinnedClass = null,
  replayNonce = 0,
  onHoverClass,
  onSelectClass,
  onClearPin,
}: FlowCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Direct DOM refs for zero-re-render stage highlight & Act I opacity settle
  const entryLabelRef = useRef<HTMLSpanElement>(null);
  const gateLabelRef = useRef<HTMLSpanElement>(null);
  const outcomeLabelRef = useRef<HTMLSpanElement>(null);
  const pctSpanRefs = useRef<(HTMLSpanElement | null)[]>([null, null, null]);
  const outcomeBtnRefs = useRef<(HTMLButtonElement | null)[]>([null, null, null]);

  const [layout, setLayout] = useState<FlowGeometry | null>(null);

  const activeRef = useRef<ClassIndex | null>(activeClass ? CLS_TO_IDX[activeClass] : null);
  const pinnedRef = useRef<ClassIndex | null>(pinnedClass ? CLS_TO_IDX[pinnedClass] : null);
  const onHoverRef = useRef(onHoverClass);
  const onSelectRef = useRef(onSelectClass);
  const onClearPinRef = useRef(onClearPin);
  const triggerReplayRef = useRef<(() => void) | null>(null);
  const forceStaticRedrawRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    activeRef.current = activeClass ? CLS_TO_IDX[activeClass] : null;
    pinnedRef.current = pinnedClass ? CLS_TO_IDX[pinnedClass] : null;
    forceStaticRedrawRef.current?.();
  }, [activeClass, pinnedClass]);

  useEffect(() => {
    onHoverRef.current = onHoverClass;
    onSelectRef.current = onSelectClass;
    onClearPinRef.current = onClearPin;
  }, [onHoverClass, onSelectClass, onClearPin]);

  useEffect(() => {
    if (replayNonce > 0) {
      triggerReplayRef.current?.();
    }
  }, [replayNonce]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduced = reducedMq.matches;
    let disposed = false;

    let geo: FlowGeometry = computeFlowGeometry(480, 278);
    let ribbons: readonly [RibbonGeometry, RibbonGeometry, RibbonGeometry] = buildRibbons(geo);
    let filaments: Filament[] = buildFilaments(geo);
    let dpr = 1;

    let raf = 0;
    let visible = true;
    let docVisible = !document.hidden;
    let lastNow = performance.now();

    // 4-Act clocks & critically damped state scalars
    let act1Clock = reduced ? FLOW_PHYSICS.act1Duration : 0;
    let act1Complete = reduced;
    let hasPlayedVisibleEntrance = false;
    let gateEnergy = 0;

    const weights: [number, number, number] = [1, 1, 1];
    const lockWeights: [number, number, number] = [0, 0, 0];

    let pointerInside = false;
    let targetCaliperX = 0;
    let caliperX = 0;
    let caliperAlpha = 0;
    let hoveredBranch: ClassIndex | null = null;
    let lastStageZone: StageZone = null;
    let lastReadoutOpacity = -1;

    // Zero-allocation reusable scratch structures inside rAF hot path
    const pCur = { x: 0, y: 0 };
    const pTail = { x: 0, y: 0 };
    const pHead = { x: 0, y: 0 };
    const rgbTail: [number, number, number] = [0, 0, 0];
    const rgbMid: [number, number, number] = [0, 0, 0];
    const rgbHead: [number, number, number] = [0, 0, 0];

    const applyStageHighlight = (zone: StageZone) => {
      if (zone === lastStageZone) return;
      lastStageZone = zone;
      if (entryLabelRef.current) {
        entryLabelRef.current.dataset.active = zone === "entry" ? "true" : "false";
      }
      if (gateLabelRef.current) {
        gateLabelRef.current.dataset.active = zone === "gate" ? "true" : "false";
      }
      if (outcomeLabelRef.current) {
        outcomeLabelRef.current.dataset.active = zone === "outcome" ? "true" : "false";
      }
    };

    /**
     * Gentle opacity lock-in for right-edge percentages during Act I gauge settle
     * (never contradicts the real 49.9% / 17.9% / 32.1% figures in the bottom strip).
     */
    const syncPctSettleOpacity = (barProgress: number) => {
      const targetOp = barProgress >= 0.995 ? 1 : Number((0.28 + 0.72 * barProgress).toFixed(2));
      if (targetOp === lastReadoutOpacity) return;
      lastReadoutOpacity = targetOp;
      for (let c = 0 as ClassIndex; c < 3; c++) {
        const el = pctSpanRefs.current[c];
        if (el) el.style.opacity = String(targetOp);
      }
    };

    const makeRefractedGradient = (
      cls: ClassIndex,
      preAlpha: number,
      postAlpha: number,
      focusTint: number,
    ): CanvasGradient => {
      const grad = ctx.createLinearGradient(geo.sx, 0, geo.tx, 0);
      const span = Math.max(1, geo.tx - geo.sx);
      const gateFrac = (geo.fx - geo.sx) / span;
      const s0 = Math.max(0.02, gateFrac - 0.04);
      const s1 = Math.min(0.98, gateFrac + 0.075);

      const target = CLASS_RGB_TUPLES[cls];
      const preR = Math.round(GRAPHITE_RGB[0] + (target[0] - GRAPHITE_RGB[0]) * focusTint);
      const preG = Math.round(GRAPHITE_RGB[1] + (target[1] - GRAPHITE_RGB[1]) * focusTint);
      const preB = Math.round(GRAPHITE_RGB[2] + (target[2] - GRAPHITE_RGB[2]) * focusTint);

      grad.addColorStop(0, `rgba(${preR},${preG},${preB},${preAlpha.toFixed(3)})`);
      grad.addColorStop(s0, `rgba(${preR},${preG},${preB},${preAlpha.toFixed(3)})`);
      grad.addColorStop(s1, `rgba(${target[0]},${target[1]},${target[2]},${postAlpha.toFixed(3)})`);
      grad.addColorStop(1, `rgba(${target[0]},${target[1]},${target[2]},${postAlpha.toFixed(3)})`);
      return grad;
    };

    const resize = () => {
      const rect = container.getBoundingClientRect();
      if (rect.width < 10 || rect.height < 10) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const nextGeo = computeFlowGeometry(rect.width, rect.height);
      const pixelW = Math.round(nextGeo.w * dpr);
      const pixelH = Math.round(nextGeo.h * dpr);
      const sizeChanged =
        Math.abs(nextGeo.w - geo.w) > 0.5 ||
        Math.abs(nextGeo.h - geo.h) > 0.5 ||
        canvas.width !== pixelW ||
        canvas.height !== pixelH;

      geo = nextGeo;
      if (canvas.width !== pixelW || canvas.height !== pixelH) {
        canvas.width = pixelW;
        canvas.height = pixelH;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (sizeChanged || filaments.length === 0) {
        ribbons = buildRibbons(geo);
        filaments = buildFilaments(geo);
        caliperX = geo.fx;
        targetCaliperX = geo.fx;
      }

      setLayout(nextGeo);
    };

    const drawFrame = (dt: number) => {
      if (geo.w < 10 || geo.h < 10) return;

      const focus = activeRef.current;
      const pinned = pinnedRef.current;

      if (reduced) {
        act1Clock = FLOW_PHYSICS.act1Duration;
        act1Complete = true;
      } else if (!act1Complete) {
        act1Clock += dt;
        if (act1Clock >= FLOW_PHYSICS.act1Duration) {
          act1Clock = FLOW_PHYSICS.act1Duration;
          act1Complete = true;
        }
      }

      const gridProg = easePlotter(
        smoothstep(FLOW_PHYSICS.gridStart, FLOW_PHYSICS.gridEnd, act1Clock),
      );
      const barProg = easeArchitectural(
        smoothstep(FLOW_PHYSICS.settleStart, FLOW_PHYSICS.settleEnd, act1Clock),
      );
      const filamentAct1Fade = smoothstep(0.36, 1.24, act1Clock);

      syncPctSettleOpacity(focus !== null || reduced ? 1 : barProg);

      // Critically damped focus & lock interpolation (brisker exit than entry)
      for (let c = 0 as ClassIndex; c < 3; c++) {
        const targetW = focus === null ? 1 : focus === c ? 1.16 : 0.14;
        const rate = targetW > weights[c] ? FLOW_PHYSICS.dampFocusIn : FLOW_PHYSICS.dampFocusOut;
        const f = reduced ? 1 : dampFactor(rate, dt);
        weights[c] += (targetW - weights[c]) * f;

        const targetLock = pinned === c ? 1 : 0;
        const fLock = reduced ? 1 : dampFactor(FLOW_PHYSICS.dampLock, dt);
        lockWeights[c] += (targetLock - lockWeights[c]) * fLock;
      }

      // Geometric hairline caliper damping (fine pointers only)
      const targetCaliperAlpha = pointerInside && !reduced ? 1 : 0;
      const fCalAlpha = reduced ? 1 : dampFactor(FLOW_PHYSICS.dampFocusOut, dt);
      caliperAlpha += (targetCaliperAlpha - caliperAlpha) * fCalAlpha;
      if (caliperAlpha > 0.005) {
        const fCalX = dampFactor(FLOW_PHYSICS.dampCaliper, dt);
        caliperX += (targetCaliperX - caliperX) * fCalX;
        applyStageHighlight(pointerInside ? stageForX(caliperX, geo) : null);
      } else {
        applyStageHighlight(null);
      }

      gateEnergy *= Math.exp(-FLOW_PHYSICS.dampGateEcho * dt);
      if (gateEnergy < 0.002) gateEnergy = 0;

      // ── 0. Transparent open-canvas ground (floats directly on page paper) ──
      ctx.clearRect(0, 0, geo.w, geo.h);

      // ── 1. Horizontal target baselines & entry aperture rule ─────
      if (gridProg > 0.01) {
        ctx.save();
        ctx.strokeStyle = INK.gridSoft;
        ctx.lineWidth = 1;
        ctx.globalAlpha = gridProg;
        for (let c = 0; c < 3; c++) {
          const y = Math.round(geo.targetY[c]) + 0.5;
          ctx.beginPath();
          ctx.moveTo(geo.sx, y);
          ctx.lineTo(geo.tx, y);
          ctx.stroke();
        }
        // Crisp architectural entry span hairline + 3px serif ticks framing N = 4,424
        const sxLine = Math.round(geo.sx) - 0.5;
        ctx.strokeStyle = INK.axis;
        ctx.beginPath();
        ctx.moveTo(sxLine, geo.entryTop);
        ctx.lineTo(sxLine, geo.entryBottom);
        ctx.moveTo(sxLine - 2.5, geo.entryTop);
        ctx.lineTo(sxLine + 2.5, geo.entryTop);
        ctx.moveTo(sxLine - 2.5, geo.entryBottom);
        ctx.lineTo(sxLine + 2.5, geo.entryBottom);
        ctx.stroke();
        ctx.restore();
      }

      // ── 2. SEM 2 GATE dashed meridian + aperture caliper ticks ───
      if (gridProg > 0.01) {
        const mTop = geo.topPad;
        const mBot = geo.h - geo.bottomPad;
        const mCur = mTop + (mBot - mTop) * gridProg;
        const gx = Math.round(geo.fx) + 0.5;

        ctx.save();
        ctx.strokeStyle = INK.axis;
        ctx.lineWidth = 1;
        ctx.setLineDash([2.5, 3.5]);
        ctx.beginPath();
        ctx.moveTo(gx, mTop);
        ctx.lineTo(gx, mCur);
        ctx.stroke();
        ctx.setLineDash([]);

        // Calibrated 3.5px horizontal aperture ticks marking gate constriction bounds
        if (gridProg > 0.45) {
          const tickAlpha = smoothstep(0.45, 0.9, gridProg);
          ctx.strokeStyle = `rgba(23,22,20,${(0.32 * tickAlpha).toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(gx - 3.5, geo.gateTop);
          ctx.lineTo(gx + 3.5, geo.gateTop);
          ctx.moveTo(gx - 3.5, geo.gateBottom);
          ctx.lineTo(gx + 3.5, geo.gateBottom);
          ctx.stroke();
        }

        // Whisper-quiet hairline sheen inside the gate aperture on filament passage
        if (gateEnergy > 0.02 && !reduced) {
          ctx.strokeStyle = `rgba(23,22,20,${(0.20 * gateEnergy).toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(gx, geo.gateTop);
          ctx.lineTo(gx, geo.gateBottom);
          ctx.stroke();
        }
        ctx.restore();
      }

      // Render non-focused strata first so focused/locked stratum sits crisply on top
      const drawOrder: ClassIndex[] =
        focus === null
          ? [0, 1, 2]
          : ([0, 1, 2].filter((c) => c !== focus).concat(focus) as ClassIndex[]);

      // ── 3. Layer 1 & 2: Mass-conserving ribbons + Copperplate splines ─
      for (const c of drawOrder) {
        const ribbon = ribbons[c];
        const wCur = weights[c];
        const lCur = lockWeights[c];
        const isFocused = focus === c;
        const focusNorm = clampWeightFocus(wCur);

        const cohortDelay = c === 2 ? 0 : c === 1 ? 0.045 : 0.085;
        const preSeg = easePlotter(
          smoothstep(
            FLOW_PHYSICS.entryStart + cohortDelay,
            FLOW_PHYSICS.entryEnd + cohortDelay,
            act1Clock,
          ),
        );
        const postSeg = easeArchitectural(
          smoothstep(
            FLOW_PHYSICS.refractStart + cohortDelay,
            FLOW_PHYSICS.refractEnd + cohortDelay,
            act1Clock,
          ),
        );
        const sGate = ribbon.center.sGate;
        const sDraw = preSeg * sGate + postSeg * (1 - sGate);

        if (sDraw <= 0.004) continue;

        // When isolated, softly warm the cohort's own pre-gate stratum (40% tint)
        const focusTint = Math.min(0.46, Math.max(0, (wCur - 1) * 2.4) + lCur * 0.24);

        // 3a. Mass-conserving filled ribbon wash (zero inter-cohort overlap!)
        const postWash = focus === null ? 0.075 : isFocused ? 0.145 : 0.018;
        const preWash = postWash * (focus === null ? 0.88 : isFocused ? 0.85 : 0.68);
        ctx.fillStyle = makeRefractedGradient(c, preWash, postWash, focusTint);
        ctx.beginPath();
        traceRibbonPolygon(ctx, ribbon.upper, ribbon.lower, sDraw);
        ctx.fill();

        // 3b. Subtle internal copperplate engraving strands
        const strandPost = (reduced ? 0.24 : 0.145) * wCur;
        const strandPre = strandPost * (0.72 + 0.22 * focusTint);
        ctx.strokeStyle = makeRefractedGradient(c, strandPre, strandPost, focusTint);
        ctx.lineWidth = isFocused ? 0.9 : 0.7;
        ctx.lineCap = "round";
        ctx.beginPath();
        for (const st of ribbon.strands) {
          traceSplineSubrange(ctx, st, sDraw);
        }
        ctx.stroke();

        // 3c. Primary cohort centerline spline
        const centerPost = Math.min(0.86, (reduced ? 0.56 : 0.30) * wCur + 0.05);
        const centerPre = centerPost * (0.70 + 0.24 * focusTint);
        ctx.strokeStyle = makeRefractedGradient(c, centerPre, centerPost, focusTint);
        ctx.lineWidth = 0.95 + 0.52 * focusNorm + 0.22 * lCur;
        ctx.beginPath();
        traceSplineSubrange(ctx, ribbon.center, sDraw);
        ctx.stroke();

        // 3d. Act III Locked Articulation Reveal: dual hairline boundary contours + gate pin
        if (lCur > 0.02 && sDraw > 0.1) {
          const edgeAlpha = 0.46 * lCur;
          ctx.strokeStyle = makeRefractedGradient(c, edgeAlpha * 0.62, edgeAlpha, 0.48);
          ctx.lineWidth = 0.82;
          ctx.beginPath();
          traceSplineSubrange(ctx, ribbon.upper, sDraw);
          traceSplineSubrange(ctx, ribbon.lower, sDraw);
          ctx.stroke();

          if (sDraw >= sGate) {
            const { y: gateCrossY } = sampleLUTAtX(ribbon.center, geo.fx);
            ctx.fillStyle = SURFACE.paper;
            ctx.strokeStyle = CLASS_HEX[c];
            ctx.lineWidth = 1.45;
            ctx.beginPath();
            ctx.arc(geo.fx, gateCrossY, 3.1 * lCur, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
          }
        }
      }

      // ── 4. Layer 3: Continuous silk-gradient calligraphic filaments ─
      if (!reduced && filamentAct1Fade > 0.01) {
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        const nPts = FLOW_PHYSICS.filamentCurvePts;

        for (const f of filaments) {
          const wCur = weights[f.cls];
          const lCur = lockWeights[f.cls];
          const isFocused = focus === f.cls;

          const focusPace = focus === null ? 1 : isFocused ? 0.94 : 0.66;
          const vGate = gateVelocityFactor(f.s, f.lut.sGate);
          f.s += f.speed * vGate * focusPace * dt;

          if (!f.crossedGate && f.s >= f.lut.sGate) {
            f.crossedGate = true;
            if (act1Complete) {
              gateEnergy = Math.min(1, gateEnergy + 0.13 * Math.min(1, wCur));
            }
          }

          if (f.s - f.tailLen > 1.02) {
            f.s = 0;
            f.crossedGate = false;
          }

          // Respect Act I drafting front so filaments never outrun the pen
          const cohortDelay = f.cls === 2 ? 0 : f.cls === 1 ? 0.045 : 0.085;
          const preSeg = easePlotter(
            smoothstep(
              FLOW_PHYSICS.entryStart + cohortDelay,
              FLOW_PHYSICS.entryEnd + cohortDelay,
              act1Clock,
            ),
          );
          const postSeg = easeArchitectural(
            smoothstep(
              FLOW_PHYSICS.refractStart + cohortDelay,
              FLOW_PHYSICS.refractEnd + cohortDelay,
              act1Clock,
            ),
          );
          const sCap = preSeg * f.lut.sGate + postSeg * (1 - f.lut.sGate);

          const sHead = Math.min(sCap, Math.min(1, f.s));
          const sTail = Math.max(0, f.s - f.tailLen);
          const visibleSpan = sHead - sTail;
          if (visibleSpan <= 0.008) continue;

          const sMid = (sTail + sHead) * 0.5;
          const edgeFeather =
            smoothstep(0.0, 0.06, sMid) * (1 - smoothstep(0.94, 1.0, sMid));
          const peakAlpha = Math.min(
            0.90,
            f.alpha *
              filamentAct1Fade *
              edgeFeather *
              (focus === null ? 0.64 : isFocused ? 0.88 : 0.10),
          );
          if (peakAlpha < 0.014) continue;

          sampleLUT(f.lut, sTail, pTail);
          sampleLUT(f.lut, sHead, pHead);
          const chordDist = Math.hypot(pHead.x - pTail.x, pHead.y - pTail.y);
          if (chordDist < 1.5) continue;

          // Per-filament live optical refraction along its own length (tail -> mid -> head)
          const focusTint = Math.min(0.46, Math.max(0, (wCur - 1) * 2.4) + lCur * 0.24);
          blendInkRgb(f.cls, refractionBlend(sTail, f.lut.sGate, focusTint), rgbTail);
          blendInkRgb(f.cls, refractionBlend(sMid, f.lut.sGate, focusTint), rgbMid);
          blendInkRgb(f.cls, refractionBlend(sHead, f.lut.sGate, focusTint), rgbHead);

          // Single continuous calligraphy stroke: zero joint beads, gentle directional comet profile
          const grad = ctx.createLinearGradient(pTail.x, pTail.y, pHead.x, pHead.y);
          grad.addColorStop(0, `rgba(${rgbTail[0]},${rgbTail[1]},${rgbTail[2]},0)`);
          grad.addColorStop(
            0.24,
            `rgba(${rgbTail[0]},${rgbTail[1]},${rgbTail[2]},${(peakAlpha * 0.46).toFixed(3)})`,
          );
          grad.addColorStop(
            0.62,
            `rgba(${rgbMid[0]},${rgbMid[1]},${rgbMid[2]},${peakAlpha.toFixed(3)})`,
          );
          grad.addColorStop(
            0.88,
            `rgba(${rgbHead[0]},${rgbHead[1]},${rgbHead[2]},${(peakAlpha * 0.54).toFixed(3)})`,
          );
          grad.addColorStop(1, `rgba(${rgbHead[0]},${rgbHead[1]},${rgbHead[2]},0)`);

          ctx.strokeStyle = grad;
          ctx.lineWidth = f.width * (isFocused ? 1.18 + 0.1 * lCur : 1);
          ctx.beginPath();
          ctx.moveTo(pTail.x, pTail.y);
          for (let k = 1; k < nPts; k++) {
            sampleLUT(f.lut, sTail + (visibleSpan * k) / nPts, pCur);
            ctx.lineTo(pCur.x, pCur.y);
          }
          ctx.lineTo(pHead.x, pHead.y);
          ctx.stroke();
        }
      }

      // ── 5. Layer 4: Right-edge calibrated outcome gauge bars ─────
      for (let c = 0 as ClassIndex; c < 3; c++) {
        const wCur = weights[c];
        const lCur = lockWeights[c];
        const isFocused = focus === c;
        const focusNorm = clampWeightFocus(wCur);

        const hFull = geo.barH[c];
        const hCur = hFull * (focus !== null || reduced ? 1 : barProg);
        if (hCur < 0.5) continue;

        const barW = 4.2 + 1.8 * focusNorm + 0.5 * lCur;
        const barAlpha = Math.min(1, 0.22 + 0.76 * Math.min(1.02, wCur));
        const rgb = CLASS_RGB_TUPLES[c];
        const ty = geo.targetY[c];

        // Quiet faint slot behind bar during Act I growth
        ctx.fillStyle = `rgba(${rgb[0]},${rgb[1]},${rgb[2]},0.10)`;
        ctx.fillRect(geo.tx, ty - hFull * 0.5, 4.2, hFull);

        // Live calibrated outcome gauge growing symmetrically from centroid
        ctx.fillStyle = `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${barAlpha.toFixed(3)})`;
        ctx.fillRect(geo.tx, ty - hCur * 0.5, barW, hCur);

        // Delicate vernier registration bracket framing focused/locked outcome bar
        if (isFocused || lCur > 0.05) {
          const tickAlpha = Math.max(focusNorm * 0.55, lCur * 0.75);
          ctx.strokeStyle = `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${tickAlpha.toFixed(3)})`;
          ctx.lineWidth = 1;
          const xTick = geo.tx - 3.5;
          ctx.beginPath();
          ctx.moveTo(xTick, ty - hCur * 0.5);
          ctx.lineTo(xTick, ty + hCur * 0.5);
          ctx.stroke();
        }
      }

      // ── 6. SEM 2 GATE Fulcrum Diamond + Whisper Escapement Echo ──
      if (gridProg > 0.35) {
        const nodeScale = easeArchitectural(smoothstep(0.35, 0.85, gridProg));
        const r = 3.4 * nodeScale;
        const gx = geo.fx;
        const gy = geo.gateY;

        if (gateEnergy > 0.03 && !reduced) {
          const rEcho = r + 2.6 * gateEnergy;
          ctx.strokeStyle = `rgba(23,22,20,${(0.24 * gateEnergy).toFixed(3)})`;
          ctx.lineWidth = 0.85;
          ctx.beginPath();
          ctx.moveTo(gx, gy - rEcho);
          ctx.lineTo(gx + rEcho, gy);
          ctx.lineTo(gx, gy + rEcho);
          ctx.lineTo(gx - rEcho, gy);
          ctx.closePath();
          ctx.stroke();
        }

        ctx.fillStyle = INK.primary;
        ctx.beginPath();
        ctx.moveTo(gx, gy - r);
        ctx.lineTo(gx + r, gy);
        ctx.lineTo(gx, gy + r);
        ctx.lineTo(gx - r, gy);
        ctx.closePath();
        ctx.fill();
      }

      // ── 7. Layer 5: Precision Geometric Hairline Caliper ─────────
      if (caliperAlpha > 0.015 && !reduced) {
        const cx = Math.max(geo.sx, Math.min(geo.tx, caliperX));
        const xSnap = Math.round(cx) + 0.5;

        ctx.save();
        ctx.strokeStyle = `rgba(23,22,20,${(0.16 * caliperAlpha).toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(xSnap, geo.topPad - 3);
        ctx.lineTo(xSnap, geo.h - geo.bottomPad + 3);
        ctx.stroke();

        ctx.strokeStyle = `rgba(23,22,20,${(0.32 * caliperAlpha).toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(xSnap - 3, geo.topPad - 3);
        ctx.lineTo(xSnap + 3, geo.topPad - 3);
        ctx.moveTo(xSnap - 3, geo.h - geo.bottomPad + 3);
        ctx.lineTo(xSnap + 3, geo.h - geo.bottomPad + 3);
        ctx.stroke();

        // Exact mathematical spline intersection pinpoint rings (zero invented text)
        for (const c of drawOrder) {
          const wCur = weights[c];
          if (wCur < 0.22) continue;
          const { y: iy, s: is } = sampleLUTAtX(ribbons[c].center, cx);
          const focusTint = Math.min(0.46, Math.max(0, (wCur - 1) * 2.4));
          const refract = refractionBlend(is, ribbons[c].center.sGate, focusTint);
          blendInkRgb(c, refract, rgbMid);

          const pinAlpha = Math.min(0.92, caliperAlpha * (0.45 + 0.52 * Math.min(1, wCur)));
          ctx.fillStyle = SURFACE.paper;
          ctx.strokeStyle = `rgba(${rgbMid[0]},${rgbMid[1]},${rgbMid[2]},${pinAlpha.toFixed(3)})`;
          ctx.lineWidth = focus === c ? 1.5 : 1.15;
          ctx.beginPath();
          ctx.arc(cx, iy, focus === c ? 2.7 : 2.15, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
        ctx.restore();
      }
    };

    const stopLoop = () => {
      if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };

    const tick = (now: number) => {
      if (disposed || !visible || !docVisible || reduced) {
        raf = 0;
        return;
      }
      const dt = Math.min(FLOW_PHYSICS.dtMax, Math.max(0.001, (now - lastNow) / 1000));
      lastNow = now;
      drawFrame(dt);
      raf = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (disposed || reduced || raf || !visible || !docVisible) return;
      lastNow = performance.now();
      raf = requestAnimationFrame(tick);
    };

    forceStaticRedrawRef.current = () => {
      if (reduced) drawFrame(0);
    };

    triggerReplayRef.current = () => {
      if (reduced) {
        drawFrame(0);
        return;
      }
      act1Clock = 0;
      act1Complete = false;
      gateEnergy = 0;
      lastReadoutOpacity = -1;
      for (let i = 0; i < filaments.length; i++) {
        filaments[i].crossedGate = filaments[i].s >= filaments[i].lut.sGate;
      }
      if (!raf && visible && docVisible) {
        startLoop();
      }
    };

    const ro = new ResizeObserver(() => {
      if (disposed) return;
      resize();
      // Paint immediately after any canvas backing-store resize to prevent 1-frame flicker or blank print captures
      drawFrame(0);
      if (!reduced && !raf && visible && docVisible) {
        startLoop();
      }
    });
    ro.observe(container);

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible && docVisible) {
          if (!hasPlayedVisibleEntrance && !reduced) {
            hasPlayedVisibleEntrance = true;
            act1Clock = 0;
            act1Complete = false;
            lastReadoutOpacity = -1;
          }
          if (reduced) drawFrame(0);
          else startLoop();
        } else {
          stopLoop();
          pointerInside = false;
          caliperAlpha = 0;
          applyStageHighlight(null);
        }
      },
      { threshold: 0.08 },
    );
    io.observe(container);

    const onVisibility = () => {
      docVisible = !document.hidden;
      if (docVisible && visible && !reduced) {
        startLoop();
      } else {
        stopLoop();
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    const onReducedChange = (e: MediaQueryListEvent) => {
      reduced = e.matches;
      if (reduced) {
        stopLoop();
        act1Clock = FLOW_PHYSICS.act1Duration;
        act1Complete = true;
        drawFrame(0);
      } else {
        startLoop();
      }
    };
    reducedMq.addEventListener("change", onReducedChange);

    const onPointerMove = (e: PointerEvent) => {
      if (!visible || e.pointerType === "touch") return;
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const insidePlot =
        x >= geo.sx - 6 && x <= geo.tx + 6 && y >= geo.topPad - 8 && y <= geo.h - 4;
      pointerInside = insidePlot;
      if (insidePlot) {
        if (caliperAlpha < 0.05) {
          caliperX = x;
        }
        targetCaliperX = x;
      }

      const hit = hitTestCohort(x, y, geo, ribbons, hoveredBranch);
      if (hit !== hoveredBranch) {
        hoveredBranch = hit;
        canvas.style.cursor = hit !== null ? "pointer" : "default";
        onHoverRef.current?.(hit !== null ? IDX_TO_CLS[hit] : null);
      }
    };

    const onPointerLeave = () => {
      pointerInside = false;
      if (hoveredBranch !== null) {
        hoveredBranch = null;
        canvas.style.cursor = "default";
        onHoverRef.current?.(null);
      }
    };

    const onClick = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const hit = hitTestCohort(x, y, geo, ribbons, hoveredBranch);
      if (hit !== null) {
        onSelectRef.current?.(IDX_TO_CLS[hit]);
      } else if (pinnedRef.current !== null) {
        onClearPinRef.current?.();
      }
    };

    canvas.addEventListener("pointermove", onPointerMove, { passive: true });
    canvas.addEventListener("pointerleave", onPointerLeave);
    canvas.addEventListener("click", onClick);

    return () => {
      disposed = true;
      triggerReplayRef.current = null;
      forceStaticRedrawRef.current = null;
      stopLoop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      reducedMq.removeEventListener("change", onReducedChange);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerleave", onPointerLeave);
      canvas.removeEventListener("click", onClick);
    };
  }, []);

  const handleOutcomeKeyDown = (visualIdx: number, e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      outcomeBtnRefs.current[(visualIdx + 1) % 3]?.focus();
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      outcomeBtnRefs.current[(visualIdx + 2) % 3]?.focus();
    } else if (e.key === "Home") {
      e.preventDefault();
      outcomeBtnRefs.current[0]?.focus();
    } else if (e.key === "End") {
      e.preventDefault();
      outcomeBtnRefs.current[2]?.focus();
    } else if (e.key === "Escape" && pinnedClass) {
      e.preventDefault();
      onClearPin?.();
    }
  };

  // Exact subpixel plumb line: OUTCOME header at tx+16px, button at tx+10px with px-1.5 (6px) => text at tx+16px
  const sxStyle = layout ? `${layout.sx}px` : "1.2%";
  const fxStyle = layout ? `${layout.fx}px` : "40.5%";
  const txHeaderLeft = layout ? `${layout.tx + 16}px` : "calc(74.5% + 16px)";
  const txButtonLeft = layout ? `${layout.tx + 10}px` : "calc(74.5% + 10px)";
  const isCompact = layout ? layout.compact : false;

  return (
    <div
      ref={containerRef}
      className={cn("relative h-full w-full select-none", className)}
      role="region"
      aria-label="First-year cohort flow from 4,424 entrants through Semester 2 gate into 49.9% Graduate, 17.9% Still enrolled, and 32.1% Dropout"
    >
      {/* Layer 1: DPR-capped mathematical ink & refraction canvas */}
      <canvas ref={canvasRef} aria-hidden="true" className="block h-full w-full" />

      {/* Layer 2a: Crisp native Geist stage axis headers */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[9px] font-mono text-[9.5px] leading-none font-semibold tracking-[0.09em] uppercase"
      >
        <span
          ref={entryLabelRef}
          data-active="false"
          style={{ left: sxStyle }}
          className="absolute text-ink-3 transition-colors duration-150 data-[active=true]:text-ink"
        >
          Entry · Year 1
        </span>
        <span
          ref={gateLabelRef}
          data-active="false"
          style={{ left: fxStyle }}
          className="absolute -translate-x-1/2 whitespace-nowrap text-ink transition-colors duration-150"
        >
          Sem 2 Gate
        </span>
        {isCompact ? (
          <span
            ref={outcomeLabelRef}
            data-active="false"
            className="absolute right-3 text-ink-3 transition-colors duration-150 data-[active=true]:text-ink"
          >
            Outcome
          </span>
        ) : (
          <span
            ref={outcomeLabelRef}
            data-active="false"
            style={{ left: txHeaderLeft }}
            className="absolute text-ink-3 transition-colors duration-150 data-[active=true]:text-ink"
          >
            Outcome
          </span>
        )}
      </div>

      {/* Layer 2b: Accessible right-edge outcome anchor buttons (integrated % and n= counts) */}
      {!isCompact && (
        <div className="pointer-events-none absolute inset-0">
          {VISUAL_ORDER.map((c, visualIdx) => {
            const cls = IDX_TO_CLS[c];
            const isSelected = activeClass === cls;
            const isDimmed = activeClass !== null && !isSelected;
            const topPos = layout ? `${layout.targetY[c]}px` : `${TARGET_Y_FRAC[c] * 100}%`;

            return (
              <button
                key={cls}
                ref={(el) => {
                  outcomeBtnRefs.current[visualIdx] = el;
                }}
                type="button"
                aria-pressed={pinnedClass === cls}
                aria-label={`${CLASS_DISPLAY_LABELS[c]}: ${COHORT_PCT_LABEL[c]}, ${COHORT_COUNTS[c].toLocaleString("en-US")} students. Select to isolate cohort profile.`}
                onPointerEnter={(e) => {
                  if (e.pointerType !== "touch") onHoverClass?.(cls);
                }}
                onPointerLeave={(e) => {
                  if (e.pointerType !== "touch") onHoverClass?.(null);
                }}
                onFocus={() => onHoverClass?.(cls)}
                onBlur={() => onHoverClass?.(null)}
                onClick={() => onSelectClass?.(cls)}
                onKeyDown={(e) => handleOutcomeKeyDown(visualIdx, e)}
                style={{ left: txButtonLeft, top: topPos }}
                className={cn(
                  "group pointer-events-auto absolute -translate-y-1/2 cursor-pointer px-1.5 py-1 text-start transition-opacity duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
                  isDimmed ? "opacity-30" : "opacity-100",
                )}
              >
                <span
                  className={cn(
                    "block font-mono text-[10px] leading-tight font-semibold tracking-[0.07em] uppercase",
                    pinnedClass === cls && "underline underline-offset-4",
                  )}
                  style={{ color: CLASS_HEX[c] }}
                >
                  {CLASS_DISPLAY_LABELS[c]}
                </span>
                <span
                  ref={(el) => {
                    pctSpanRefs.current[c] = el;
                  }}
                  className="mt-0.5 flex items-baseline gap-2 whitespace-nowrap"
                >
                  <span className="font-display text-[1.2rem] leading-none font-normal text-ink tnum">
                    {COHORT_PCT_LABEL[c]}
                  </span>
                  <span className="font-mono text-[11px] leading-none text-ink-3 tnum">
                    n={COHORT_COUNTS[c].toLocaleString("en-US")}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

/** Normalize damped focus weight [0.14..1.16] into [0..1] highlight strength. */
function clampWeightFocus(weight: number): number {
  if (weight <= 1) return 0;
  return Math.min(1, (weight - 1) / 0.16);
}
