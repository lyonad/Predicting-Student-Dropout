import { CLASS_DISTRIBUTION, type OutcomeClass } from "@/data/extractedData";
import { CLASS_INK, CLASS_RGB } from "@/lib/tokens";

/**
 * Mathematical & kinetic physics engine for Fig. 01 | First-Year Cohort Flow.
 *
 * Architecture:
 * - True mass-conserving proportional cohort stacking: the unified entering
 *   matriculation stream (N = 4,424) is partitioned seamlessly top-to-bottom by
 *   exact UCI #697 shares (49.93% Graduate, 17.95% Still enrolled, 32.12% Dropout),
 *   compressing through the calibrated SEM 2 GATE aperture without overlapping
 *   before fanning cleanly into right-edge outcome gauges.
 * - C1-continuous two-segment cubic Bezier splines with precomputed uniform-arc-length
 *   Lookup Tables (LUTs) for O(1) constant-velocity sampling and O(log N) curvilinear
 *   hit-testing & geometric caliper intersections.
 * - Critically damped exponential interpolation (zero bounce, dt <= 0.05s) and
 *   deterministic golden-ratio (Halton) filament spacing.
 */

export type ClassIndex = 0 | 1 | 2;

export const CLS_TO_IDX: Record<OutcomeClass, ClassIndex> = {
  Dropout: 0,
  Enrolled: 1,
  Graduate: 2,
};

export const IDX_TO_CLS: readonly OutcomeClass[] = ["Dropout", "Enrolled", "Graduate"];

/** Display order top-to-bottom on the figure plane (Graduate -> Enrolled -> Dropout). */
export const VISUAL_ORDER: readonly ClassIndex[] = [2, 1, 0];

export const CLASS_SHORT_LABELS: readonly string[] = ["DROPOUT", "ENROLLED", "GRADUATE"];
export const CLASS_DISPLAY_LABELS: readonly string[] = ["Dropout", "Still enrolled", "Graduate"];

const fullClasses = CLASS_DISTRIBUTION.full.classes;

export const COHORT_SHARE: readonly [number, number, number] = [
  (fullClasses.find((c) => c.cls === "Dropout")?.pct ?? 32.12) / 100,
  (fullClasses.find((c) => c.cls === "Enrolled")?.pct ?? 17.95) / 100,
  (fullClasses.find((c) => c.cls === "Graduate")?.pct ?? 49.93) / 100,
];

export const COHORT_COUNTS: readonly [number, number, number] = [
  fullClasses.find((c) => c.cls === "Dropout")?.count ?? 1421,
  fullClasses.find((c) => c.cls === "Enrolled")?.count ?? 794,
  fullClasses.find((c) => c.cls === "Graduate")?.count ?? 2209,
];

export const COHORT_PCT_LABEL: readonly [string, string, string] = [
  `${(COHORT_SHARE[0] * 100).toFixed(1)}%`,
  `${(COHORT_SHARE[1] * 100).toFixed(1)}%`,
  `${(COHORT_SHARE[2] * 100).toFixed(1)}%`,
];

/**
 * Exact normalized cumulative strata [topFrac, bottomFrac] within the unified
 * left entry band and SEM 2 GATE aperture, ordered top-to-bottom:
 * Graduate [0.0000, 0.4993], Enrolled [0.4993, 0.6788], Dropout [0.6788, 1.0000].
 */
const GRAD_END = COHORT_SHARE[2];
const ENR_END = COHORT_SHARE[2] + COHORT_SHARE[1];

export const COHORT_STRATUM: readonly [
  readonly [number, number],
  readonly [number, number],
  readonly [number, number],
] = [
  [ENR_END, 1.0], // Dropout (0): bottom 32.12%
  [GRAD_END, ENR_END], // Enrolled (1): middle 17.95%
  [0.0, GRAD_END], // Graduate (2): top 49.93%
];

/** Vertical fractional anchors for Dropout (bottom), Enrolled (mid), Graduate (top). */
export const TARGET_Y_FRAC: readonly [number, number, number] = [0.77, 0.53, 0.25];
export const GATE_Y_FRAC = 0.53;

export const CLASS_HEX: readonly [string, string, string] = [
  CLASS_INK.Dropout,
  CLASS_INK.Enrolled,
  CLASS_INK.Graduate,
];

function parseRgbTuple(rgb: string): readonly [number, number, number] {
  const parts = rgb.split(",").map((v) => Number(v.trim()));
  return [parts[0] ?? 23, parts[1] ?? 22, parts[2] ?? 20] as const;
}

export const CLASS_RGB_TUPLES: readonly [
  readonly [number, number, number],
  readonly [number, number, number],
  readonly [number, number, number],
] = [
  parseRgbTuple(CLASS_RGB.Dropout),
  parseRgbTuple(CLASS_RGB.Enrolled),
  parseRgbTuple(CLASS_RGB.Graduate),
];

/** Undifferentiated entering-cohort archival graphite ink (#58534a). */
export const GRAPHITE_RGB: readonly [number, number, number] = [88, 83, 74];

/**
 * Cohesive physical constants for the 4-Act Swiss-instrument choreography.
 * Every easing and damping rate is critically damped (zero overshoot / bounce).
 */
export const FLOW_PHYSICS = {
  /** Maximum frame delta in seconds (prevents jumps on tab/viewport resume). */
  dtMax: 0.05,
  /** Total Act I plotter arrival duration in seconds. */
  act1Duration: 1.38,
  /** Sub-act windows in seconds. */
  gridStart: 0.0,
  gridEnd: 0.28,
  entryStart: 0.12,
  entryEnd: 0.76,
  refractStart: 0.48,
  refractEnd: 1.15,
  settleStart: 0.72,
  settleEnd: 1.38,
  /** Exponential damping rates (1/s). Exit is ~35% brisker than entry. */
  dampFocusIn: 10.5,
  dampFocusOut: 14.2,
  dampLock: 11.5,
  dampCaliper: 19.0,
  dampGateEcho: 6.8,
  /** Arc-length gate deceleration physics (Gaussian trough centered at sGate). */
  gateSlowdownPeak: 0.34,
  gateSlowdownSigma: 0.058,
  /** Optical pigment refraction span around normalized sGate. */
  refractPreSpan: 0.04,
  refractPostSpan: 0.072,
  /** Calm steady-state cruise velocity (arc-lengths per second). */
  baseCruiseSpeed: 0.122,
  /** Points sampled along each continuous calligraphic filament polyline. */
  filamentCurvePts: 9,
  /** Uniform arc-length LUT resolution per spline. */
  lutSteps: 84,
  /** Pointer hit-testing radius & magnetic hysteresis margin (px). */
  hitRadiusPx: 24,
  hitHysteresisPx: 9,
} as const;

/** Critically damped architectural settle: fast confident launch, razor-precise rest. */
export function easeArchitectural(t: number): number {
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  return 1 - Math.pow(2, -9.2 * t);
}

/** Smooth cubic-out plotter pen stroke (approximates editorial [0.22, 1, 0.36, 1]). */
export function easePlotter(t: number): number {
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  const inv = 1 - t;
  return 1 - inv * inv * inv;
}

export function clamp01(v: number): number {
  return v <= 0 ? 0 : v >= 1 ? 1 : v;
}

export function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

/** Frame-rate-independent exponential damping factor for delta time `dt` (seconds). */
export function dampFactor(rate: number, dt: number): number {
  return 1 - Math.exp(-rate * dt);
}

export type FlowGeometry = {
  w: number;
  h: number;
  compact: boolean;
  sx: number;
  fx: number;
  tx: number;
  topPad: number;
  bottomPad: number;
  gateY: number;
  entryTop: number;
  entryBottom: number;
  gateTop: number;
  gateBottom: number;
  targetY: readonly [number, number, number];
  barH: readonly [number, number, number];
};

export function computeFlowGeometry(w: number, h: number): FlowGeometry {
  const compact = w < 430;
  const sx = Math.round(compact ? Math.max(12, w * 0.045) : Math.max(16, w * 0.04));
  const fx = Math.round(compact ? w * 0.48 : w * 0.435);
  const tx = Math.round(compact ? w * 0.905 : Math.min(w - 104, w * 0.785));
  const topPad = 34;
  const bottomPad = 16;
  const gateY = h * GATE_Y_FRAC;

  // Unified cohort vertical aperture: 42% height at ENTRY, compressing cleanly to 9.6% at SEM 2 GATE
  const entryHalf = h * 0.21;
  const gateHalf = Math.max(11, h * 0.048);

  const targetY: [number, number, number] = [
    h * TARGET_Y_FRAC[0],
    h * TARGET_Y_FRAC[1],
    h * TARGET_Y_FRAC[2],
  ];
  const barH: [number, number, number] = [
    Math.max(15, h * COHORT_SHARE[0] * 0.34),
    Math.max(13, h * COHORT_SHARE[1] * 0.34),
    Math.max(18, h * COHORT_SHARE[2] * 0.34),
  ];

  return {
    w,
    h,
    compact,
    sx,
    fx,
    tx,
    topPad,
    bottomPad,
    gateY,
    entryTop: gateY - entryHalf,
    entryBottom: gateY + entryHalf,
    gateTop: gateY - gateHalf,
    gateBottom: gateY + gateHalf,
    targetY,
    barH,
  };
}

function cubicVal(p0: number, p1: number, p2: number, p3: number, u: number): number {
  const k = 1 - u;
  return k * k * k * p0 + 3 * k * k * u * p1 + 3 * k * u * u * p2 + u * u * u * p3;
}

/**
 * Uniform-arc-length Lookup Table for a C1-continuous two-segment cohort spline.
 * `xs[i]` and `ys[i]` sit at exact normalized arc-length `i / steps`.
 */
export type SplineLUT = {
  steps: number;
  xs: Float32Array;
  ys: Float32Array;
  totalLen: number;
  sGate: number;
};

/**
 * Build a uniform-arc-length LUT for a two-segment C1 cubic Bezier:
 * Entry (sx, sy) -> Gate (fx, fy) -> Outcome (tx, ty).
 */
export function buildSplineLUT(
  sx: number,
  sy: number,
  fx: number,
  fy: number,
  tx: number,
  ty: number,
  steps: number = FLOW_PHYSICS.lutSteps,
): SplineLUT {
  const rawPerSeg = 64;
  const rawTotal = rawPerSeg * 2;
  const rx = new Float32Array(rawTotal + 1);
  const ry = new Float32Array(rawTotal + 1);
  const rDist = new Float32Array(rawTotal + 1);

  const dx1 = fx - sx;
  const dx2 = tx - fx;

  let accum = 0;
  let gateDist = 0;

  for (let i = 0; i <= rawTotal; i++) {
    let x: number;
    let y: number;
    if (i <= rawPerSeg) {
      const u = i / rawPerSeg;
      x = cubicVal(sx, sx + dx1 * 0.44, fx - dx1 * 0.42, fx, u);
      y = cubicVal(sy, sy, fy, fy, u);
    } else {
      const u = (i - rawPerSeg) / rawPerSeg;
      x = cubicVal(fx, fx + dx2 * 0.48, tx - dx2 * 0.44, tx, u);
      y = cubicVal(fy, fy, ty, ty, u);
    }
    rx[i] = x;
    ry[i] = y;
    if (i > 0) {
      accum += Math.hypot(x - rx[i - 1], y - ry[i - 1]);
    }
    rDist[i] = accum;
    if (i === rawPerSeg) gateDist = accum;
  }

  const totalLen = Math.max(1, accum);
  const sGate = gateDist / totalLen;

  const xs = new Float32Array(steps + 1);
  const ys = new Float32Array(steps + 1);

  let rawCursor = 0;
  for (let i = 0; i <= steps; i++) {
    const targetDist = (i / steps) * totalLen;
    while (rawCursor < rawTotal - 1 && rDist[rawCursor + 1] < targetDist) {
      rawCursor++;
    }
    const d0 = rDist[rawCursor];
    const d1 = rDist[rawCursor + 1];
    const frac = d1 > d0 ? (targetDist - d0) / (d1 - d0) : 0;
    xs[i] = rx[rawCursor] + (rx[rawCursor + 1] - rx[rawCursor]) * frac;
    ys[i] = ry[rawCursor] + (ry[rawCursor + 1] - ry[rawCursor]) * frac;
  }

  return { steps, xs, ys, totalLen, sGate };
}

/** Zero-allocation O(1) uniform-arc-length point sampler. */
export function sampleLUT(lut: SplineLUT, s: number, out: { x: number; y: number }): void {
  const clamped = s <= 0 ? 0 : s >= 1 ? 1 : s;
  const f = clamped * lut.steps;
  const i0 = f | 0;
  const i1 = i0 < lut.steps ? i0 + 1 : lut.steps;
  const frac = f - i0;
  out.x = lut.xs[i0] + (lut.xs[i1] - lut.xs[i0]) * frac;
  out.y = lut.ys[i0] + (lut.ys[i1] - lut.ys[i0]) * frac;
}

/** O(log N) x-coordinate intersection query (xs is strictly monotonic). */
export function sampleLUTAtX(lut: SplineLUT, xQuery: number): { y: number; s: number } {
  const { xs, ys, steps } = lut;
  if (xQuery <= xs[0]) return { y: ys[0], s: 0 };
  if (xQuery >= xs[steps]) return { y: ys[steps], s: 1 };

  let lo = 0;
  let hi = steps;
  while (lo + 1 < hi) {
    const mid = (lo + hi) >> 1;
    if (xs[mid] <= xQuery) lo = mid;
    else hi = mid;
  }
  const span = xs[hi] - xs[lo];
  const frac = span > 0 ? (xQuery - xs[lo]) / span : 0;
  return {
    y: ys[lo] + (ys[hi] - ys[lo]) * frac,
    s: (lo + frac) / steps,
  };
}

/**
 * Mass-conserving proportional lane endpoints:
 * `localFrac` in [0, 1] maps linearly across this cohort's true share stratum at
 * ENTRY, its proportional slice inside the SEM 2 GATE aperture, and its right-edge
 * outcome gauge bar height, guaranteeing zero crossing streams and true visual area.
 */
export function computeLaneEndpoints(
  geo: FlowGeometry,
  cls: ClassIndex,
  localFrac: number,
): { sy: number; fy: number; ty: number } {
  const [sTop, sBot] = COHORT_STRATUM[cls];
  const cohortFrac = sTop + (sBot - sTop) * localFrac;

  const sy = geo.entryTop + (geo.entryBottom - geo.entryTop) * cohortFrac;
  const fy = geo.gateTop + (geo.gateBottom - geo.gateTop) * cohortFrac;
  const barTop = geo.targetY[cls] - geo.barH[cls] * 0.5;
  const ty = barTop + geo.barH[cls] * localFrac;
  return { sy, fy, ty };
}

export type RibbonGeometry = {
  cls: ClassIndex;
  center: SplineLUT;
  upper: SplineLUT;
  lower: SplineLUT;
  /** Subtle internal hairline splines giving copperplate engraving texture. */
  strands: SplineLUT[];
};

export function buildRibbons(geo: FlowGeometry): readonly [RibbonGeometry, RibbonGeometry, RibbonGeometry] {
  const result = [0, 1, 2].map((c) => {
    const cls = c as ClassIndex;
    const upperEnd = computeLaneEndpoints(geo, cls, 0);
    const centerEnd = computeLaneEndpoints(geo, cls, 0.5);
    const lowerEnd = computeLaneEndpoints(geo, cls, 1);

    // Proportional internal copperplate strand density: Graduate 3, Dropout 2, Enrolled 1
    const strandFracs = cls === 2 ? [0.22, 0.5, 0.78] : cls === 0 ? [0.28, 0.72] : [0.5];
    const strands = strandFracs.map((f) => {
      const ep = computeLaneEndpoints(geo, cls, f);
      return buildSplineLUT(geo.sx, ep.sy, geo.fx, ep.fy, geo.tx, ep.ty);
    });

    return {
      cls,
      center: buildSplineLUT(geo.sx, centerEnd.sy, geo.fx, centerEnd.fy, geo.tx, centerEnd.ty),
      upper: buildSplineLUT(geo.sx, upperEnd.sy, geo.fx, upperEnd.fy, geo.tx, upperEnd.ty),
      lower: buildSplineLUT(geo.sx, lowerEnd.sy, geo.fx, lowerEnd.fy, geo.tx, lowerEnd.ty),
      strands,
    };
  });

  return result as unknown as readonly [RibbonGeometry, RibbonGeometry, RibbonGeometry];
}

export type Filament = {
  cls: ClassIndex;
  lut: SplineLUT;
  /** Normalized arc-length head position in [0, 1 + tailLen]. */
  s: number;
  /** Arc-length velocity (harmonically desynchronized). */
  speed: number;
  /** Normalized arc-length tail span (0.082 - 0.132). */
  tailLen: number;
  /** Stroke width in px (0.95 - 1.45). */
  width: number;
  /** Individual opacity weight (0.58 - 0.90). */
  alpha: number;
  /** Tracks whether this filament already triggered a gate micro-echo in this lap. */
  crossedGate: boolean;
};

const PHI = 0.6180339887498949;
const PLASTIC_1 = 0.7548776662466927;

/**
 * Deterministic golden-ratio / quasi-random filament pool strictly proportional
 * to the real UCI #697 class distribution (49.9% / 17.9% / 32.1%).
 */
export function buildFilaments(geo: FlowGeometry): Filament[] {
  const totalCount = geo.compact ? 28 : 42;
  const counts: [number, number, number] = [
    Math.max(8, Math.round(totalCount * COHORT_SHARE[0])),
    Math.max(5, Math.round(totalCount * COHORT_SHARE[1])),
    Math.max(14, Math.round(totalCount * COHORT_SHARE[2])),
  ];

  const filaments: Filament[] = [];
  let globalIdx = 0;

  for (const cls of VISUAL_ORDER) {
    const n = counts[cls];
    for (let i = 0; i < n; i++) {
      globalIdx++;
      // Quasi-uniform local fraction in [0.09, 0.91] within cohort stratum
      const baseFrac = (i + 0.5) / n;
      const jitter = (((globalIdx * PLASTIC_1) % 1) - 0.5) * (0.65 / n);
      const localFrac = Math.max(0.08, Math.min(0.92, baseFrac + jitter));
      const ep = computeLaneEndpoints(geo, cls, localFrac);
      const lut = buildSplineLUT(geo.sx, ep.sy, geo.fx, ep.fy, geo.tx, ep.ty, 64);

      // Golden-ratio phase dispersion guarantees zero robotic lockstep
      const phase = (globalIdx * PHI) % 1;
      const speedMod = 0.86 + ((globalIdx * 0.381966) % 1) * 0.28;
      const tailLen = 0.082 + ((globalIdx * 0.271828) % 1) * 0.048;
      const width = 0.95 + ((globalIdx * 0.414213) % 1) * 0.48;
      const alpha = 0.58 + ((globalIdx * 0.314159) % 1) * 0.32;

      filaments.push({
        cls,
        lut,
        s: phase,
        speed: FLOW_PHYSICS.baseCruiseSpeed * speedMod,
        tailLen,
        width,
        alpha,
        crossedGate: phase >= lut.sGate,
      });
    }
  }

  return filaments;
}

/**
 * Physical gate-passage velocity multiplier:
 * Filaments decelerate gracefully by ~34% entering SEM 2 GATE and release smoothly
 * into laminar cruise speed as they refract into their calibrated outcome pigment.
 */
export function gateVelocityFactor(s: number, sGate: number): number {
  const ds = (s - sGate) / FLOW_PHYSICS.gateSlowdownSigma;
  return 1 - FLOW_PHYSICS.gateSlowdownPeak * Math.exp(-0.5 * ds * ds);
}

/**
 * Optical ink refraction blend factor in [0, 1]:
 * 0 = archival graphite (pre-gate undifferentiated cohort)
 * 1 = pure calibrated outcome pigment (post-gate refracted cohort)
 */
export function refractionBlend(s: number, sGate: number, focusTint: number): number {
  const raw = smoothstep(
    sGate - FLOW_PHYSICS.refractPreSpan,
    sGate + FLOW_PHYSICS.refractPostSpan,
    s,
  );
  return focusTint + (1 - focusTint) * raw;
}

/** Zero-allocation RGB blend helper writing into a mutable 3-tuple. */
export function blendInkRgb(
  cls: ClassIndex,
  refract: number,
  out: [number, number, number],
): void {
  const target = CLASS_RGB_TUPLES[cls];
  out[0] = Math.round(GRAPHITE_RGB[0] + (target[0] - GRAPHITE_RGB[0]) * refract);
  out[1] = Math.round(GRAPHITE_RGB[1] + (target[1] - GRAPHITE_RGB[1]) * refract);
  out[2] = Math.round(GRAPHITE_RGB[2] + (target[2] - GRAPHITE_RGB[2]) * refract);
}

/**
 * Curvilinear hit-test against all 3 ribbon centerlines with magnetic hysteresis.
 * Active from just past SEM 2 GATE through the right outcome edge; left of the
 * gate returns null so the unified entry cohort stays calm and neutral.
 */
export function hitTestCohort(
  x: number,
  y: number,
  geo: FlowGeometry,
  ribbons: readonly [RibbonGeometry, RibbonGeometry, RibbonGeometry],
  currentHover: ClassIndex | null,
): ClassIndex | null {
  if (x < geo.fx + 4 || x > geo.w - 4 || y < geo.topPad - 8 || y > geo.h - 4) {
    return null;
  }

  let best: ClassIndex | null = null;
  let bestScore = Infinity;

  for (let c = 0 as ClassIndex; c < 3; c++) {
    const ribbon = ribbons[c];
    const queryX = Math.min(x, geo.tx);
    const { y: yTop } = sampleLUTAtX(ribbon.upper, queryX);
    const { y: yBot } = sampleLUTAtX(ribbon.lower, queryX);
    const lo = Math.min(yTop, yBot);
    const hi = Math.max(yTop, yBot);
    // Exact distance to the visible ribbon band (0 anywhere inside the ribbon)
    const edgeDist = y < lo ? lo - y : y > hi ? y - hi : 0;
    const cushion = 16;
    const effectiveDist =
      currentHover === c ? Math.max(0, edgeDist - FLOW_PHYSICS.hitHysteresisPx) : edgeDist;
    if (edgeDist <= cushion && effectiveDist < bestScore) {
      bestScore = effectiveDist;
      best = c as ClassIndex;
    }
  }

  return best;
}

export type StageZone = "entry" | "gate" | "outcome" | null;

/** Classifies caliper x-position into one of the 3 printed axis stage headings. */
export function stageForX(x: number, geo: FlowGeometry): StageZone {
  if (x < geo.sx - 6 || x > geo.tx + 12) return null;
  const gateBand = Math.max(26, (geo.tx - geo.sx) * 0.13);
  if (Math.abs(x - geo.fx) <= gateBand) return "gate";
  if (x < geo.fx) return "entry";
  return "outcome";
}
