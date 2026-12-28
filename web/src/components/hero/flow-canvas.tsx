"use client";

import { useEffect, useRef } from "react";
import { CLASS_DISTRIBUTION, type OutcomeClass } from "@/data/extractedData";
import { CLASS_INK, CLASS_RGB, INK, SURFACE } from "@/lib/tokens";

/**
 * Editorial flow diagram on warm archival paper:
 * Students enter as a unified matriculation cohort (N = 4,424) on the left,
 * pass through the Year-1 progression gate, and branch along proportional
 * Bezier ribbons into Graduate (49.9%), Still enrolled (17.9%), and Dropout (32.1%).
 *
 * Supports linked brushing: hovering or pinning an outcome class either in the
 * figure legend or directly on the canvas isolates that stream smoothly.
 */

type Particle = {
  t: number;
  speed: number;
  lane: number;
  cls: 0 | 1 | 2;
  size: number;
  phase: number;
  ox: number;
  oy: number;
};

const CLS_MAP: Record<OutcomeClass, 0 | 1 | 2> = {
  Dropout: 0,
  Enrolled: 1,
  Graduate: 2,
};
const IDX_TO_CLS: readonly OutcomeClass[] = ["Dropout", "Enrolled", "Graduate"];

const COLORS = [CLASS_RGB.Dropout, CLASS_RGB.Enrolled, CLASS_RGB.Graduate];
const HEX = [CLASS_INK.Dropout, CLASS_INK.Enrolled, CLASS_INK.Graduate];
const SHORT_LABELS = ["DROPOUT", "ENROLLED", "GRADUATE"];

const fullClasses = CLASS_DISTRIBUTION.full.classes;
const SHARE = [
  (fullClasses.find((c) => c.cls === "Dropout")?.pct ?? 32.12) / 100,
  (fullClasses.find((c) => c.cls === "Enrolled")?.pct ?? 17.95) / 100,
  (fullClasses.find((c) => c.cls === "Graduate")?.pct ?? 49.93) / 100,
];
const PCT_STR = [
  `${(SHARE[0] * 100).toFixed(1)}%`,
  `${(SHARE[1] * 100).toFixed(1)}%`,
  `${(SHARE[2] * 100).toFixed(1)}%`,
];
const TARGET_Y = [0.77, 0.52, 0.24];

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

function bez(p0: number, p1: number, p2: number, p3: number, u: number) {
  const k = 1 - u;
  return k * k * k * p0 + 3 * k * k * u * p1 + 3 * k * u * u * p2 + u * u * u * p3;
}

export function FlowCanvas({
  className,
  activeClass = null,
  onHoverClass,
  onSelectClass,
}: {
  className?: string;
  activeClass?: OutcomeClass | null;
  onHoverClass?: (cls: OutcomeClass | null) => void;
  onSelectClass?: (cls: OutcomeClass) => void;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const redrawRef = useRef<(() => void) | null>(null);
  const activeRef = useRef<0 | 1 | 2 | null>(activeClass ? CLS_MAP[activeClass] : null);
  const onHoverRef = useRef(onHoverClass);
  const onSelectRef = useRef(onSelectClass);

  useEffect(() => {
    activeRef.current = activeClass ? CLS_MAP[activeClass] : null;
  }, [activeClass]);

  useEffect(() => {
    onHoverRef.current = onHoverClass;
    onSelectRef.current = onSelectClass;
  }, [onHoverClass, onSelectClass]);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let dpr = 1;
    let raf = 0;
    let visible = true;
    let docVisible = !document.hidden;
    let last = performance.now();
    const mouse = { x: -9999, y: -9999 };
    let particles: Particle[] = [];
    const weights = [1, 1, 1];
    let hoveredBranch: 0 | 1 | 2 | null = null;

    const pick = (): 0 | 1 | 2 => {
      const r = Math.random();
      if (r < SHARE[0]) return 0;
      if (r < SHARE[0] + SHARE[1]) return 1;
      return 2;
    };

    const spawn = (initial: boolean): Particle => ({
      t: initial ? Math.random() : 0,
      speed: 0.00145 + Math.random() * 0.00165,
      lane: Math.random() * 2 - 1,
      cls: pick(),
      size: 1.05 + Math.random() * 1.05,
      phase: Math.random() * Math.PI * 2,
      ox: 0,
      oy: 0,
    });

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(250, Math.max(120, (w * h) / 820)));
      particles = Array.from({ length: count }, () => spawn(true));
    };

    const getGeometry = () => {
      const compact = w < 440;
      const sx = compact ? 0.04 * w : 0.035 * w;
      const fx = compact ? 0.44 * w : 0.42 * w;
      const tx = compact ? 0.88 * w : 0.78 * w;
      return { compact, sx, fx, tx };
    };

    const pos = (p: Particle, t: number) => {
      const { sx, fx, tx } = getGeometry();
      const sy = h * (0.52 + p.lane * 0.21);
      const fy = h * (0.52 + p.lane * 0.038);
      const ty = h * TARGET_Y[p.cls] + p.lane * h * (0.018 + SHARE[p.cls] * 0.055);
      let x: number;
      let y: number;
      if (t < 0.5) {
        const u = t * 2;
        x = bez(sx, sx + 0.16 * w, fx - 0.15 * w, fx, u);
        y = bez(sy, sy, fy, fy, u);
      } else {
        const u = (t - 0.5) * 2;
        x = bez(fx, fx + (tx - fx) * 0.48, tx - (tx - fx) * 0.45, tx, u);
        y = bez(fy, fy, ty, ty, u);
      }
      const amp = (1 - t) * 2.1 + 0.65;
      y += Math.sin(t * 9 + p.phase) * amp;
      return [x, y] as const;
    };

    const getEditorialFont = () =>
      getComputedStyle(document.body).fontFamily || "ui-sans-serif, system-ui, sans-serif";
    let fontSans = getEditorialFont();

    const setCanvasTracking = (value: string) => {
      if ("letterSpacing" in ctx) {
        (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = value;
      }
    };

    const drawGuidesAndLabels = () => {
      const { compact, sx, fx, tx } = getGeometry();
      const focus = activeRef.current;

      ctx.strokeStyle = INK.gridSoft;
      ctx.lineWidth = 1;
      for (const frac of [0.24, 0.52, 0.77]) {
        ctx.beginPath();
        ctx.moveTo(sx, h * frac);
        ctx.lineTo(tx, h * frac);
        ctx.stroke();
      }

      for (let c = 0; c < 3; c++) {
        const ty = h * TARGET_Y[c];
        const wWeight = weights[c];
        const ribbonW = Math.max(5, h * SHARE[c] * 0.22);
        const ribbonAlpha = focus === null ? 0.065 : focus === c ? 0.14 : 0.02;

        ctx.strokeStyle = `rgba(${COLORS[c]},${ribbonAlpha.toFixed(3)})`;
        ctx.lineWidth = ribbonW;
        ctx.lineCap = "butt";
        ctx.beginPath();
        ctx.moveTo(fx, h * 0.52);
        ctx.bezierCurveTo(
          fx + (tx - fx) * 0.48,
          h * 0.52,
          tx - (tx - fx) * 0.45,
          ty,
          tx,
          ty,
        );
        ctx.stroke();

        ctx.strokeStyle = `rgba(${COLORS[c]},${(0.14 * wWeight + 0.05).toFixed(3)})`;
        ctx.lineWidth = focus === c ? 1.4 : 0.9;
        ctx.beginPath();
        ctx.moveTo(sx, h * 0.52);
        ctx.bezierCurveTo(sx + 0.16 * w, h * 0.52, fx - 0.15 * w, h * 0.52, fx, h * 0.52);
        ctx.bezierCurveTo(
          fx + (tx - fx) * 0.48,
          h * 0.52,
          tx - (tx - fx) * 0.45,
          ty,
          tx,
          ty,
        );
        ctx.stroke();

        const barH = Math.max(14, h * SHARE[c] * 0.34);
        const barW = focus === c ? 6 : 4.5;
        ctx.fillStyle = `rgba(${COLORS[c]},${(0.24 + 0.74 * wWeight).toFixed(2)})`;
        ctx.fillRect(tx, ty - barH / 2, barW, barH);

        if (!compact) {
          const lx = tx + 13;
          ctx.globalAlpha = 0.28 + 0.72 * wWeight;
          ctx.fillStyle = HEX[c];
          setCanvasTracking("0.07em");
          ctx.font = `600 10px ${fontSans}`;
          ctx.textAlign = "left";
          ctx.textBaseline = "middle";
          ctx.fillText(SHORT_LABELS[c], lx, ty - 7);

          setCanvasTracking("0px");
          ctx.fillStyle = INK.primary;
          ctx.font = `600 12.5px ${fontSans}`;
          ctx.fillText(PCT_STR[c], lx, ty + 7.5);
          ctx.globalAlpha = 1;
        }
      }

      ctx.strokeStyle = INK.axis;
      ctx.lineWidth = 1;
      ctx.setLineDash([2.5, 3.5]);
      ctx.beginPath();
      ctx.moveTo(fx, 28);
      ctx.lineTo(fx, h - 18);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = INK.primary;
      ctx.beginPath();
      ctx.moveTo(fx, h * 0.52 - 3.5);
      ctx.lineTo(fx + 3.5, h * 0.52);
      ctx.lineTo(fx, h * 0.52 + 3.5);
      ctx.lineTo(fx - 3.5, h * 0.52);
      ctx.closePath();
      ctx.fill();

      setCanvasTracking("0.09em");
      ctx.font = `600 9.5px ${fontSans}`;
      ctx.textBaseline = "top";
      ctx.fillStyle = INK.muted;

      ctx.textAlign = "left";
      ctx.fillText("ENTRY · YEAR 1", sx, 11);

      ctx.textAlign = "center";
      ctx.fillStyle = INK.primary;
      ctx.fillText("SEM 2 GATE", fx, 11);

      if (!compact) {
        ctx.textAlign = "left";
        ctx.fillStyle = INK.muted;
        ctx.fillText("OUTCOME", tx + 13, 11);
      }
      setCanvasTracking("0px");
    };

    const draw = (dt: number) => {
      const focus = activeRef.current;
      const lerp = reduced ? 1 : Math.min(1, 0.16 * dt);
      for (let c = 0; c < 3; c++) {
        const target = focus === null ? 1 : focus === c ? 1.15 : 0.14;
        weights[c] += (target - weights[c]) * lerp;
      }

      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = SURFACE.canvas;
      ctx.fillRect(0, 0, w, h);

      drawGuidesAndLabels();

      ctx.globalCompositeOperation = "source-over";
      ctx.lineCap = "round";

      for (const p of particles) {
        if (!reduced) {
          p.t += p.speed * dt;
          if (p.t >= 1) {
            Object.assign(p, spawn(false));
          }
        }
        const [x0, y0] = pos(p, p.t);
        const [x1, y1] = pos(p, Math.max(0, p.t - 0.032));

        const dx = x0 - mouse.x;
        const dy = y0 - mouse.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < 80 * 80 && d2 > 0.01) {
          const d = Math.sqrt(d2);
          const f = ((80 - d) / 80) ** 2 * 2.1;
          p.ox += (dx / d) * f;
          p.oy += (dy / d) * f;
        }
        p.ox *= 0.88;
        p.oy *= 0.88;

        const wWeight = weights[p.cls];
        const baseAlpha = 0.24 + 0.64 * smooth(0.08, 0.54, p.t);
        const alpha = Math.min(0.96, baseAlpha * wWeight);
        ctx.strokeStyle = `rgba(${COLORS[p.cls]},${alpha.toFixed(2)})`;
        ctx.lineWidth = p.size * (focus === p.cls ? 1.28 : 1);
        ctx.beginPath();
        ctx.moveTo(x1 + p.ox, y1 + p.oy);
        ctx.lineTo(x0 + p.ox, y0 + p.oy);
        ctx.stroke();
      }
    };

    const stopLoop = () => {
      if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };

    const loop = (now: number) => {
      if (!visible || !docVisible) {
        raf = 0;
        return;
      }
      const dt = Math.min(48, now - last) / 16.667;
      last = now;
      draw(dt);
      raf = requestAnimationFrame(loop);
    };

    const startLoop = () => {
      if (reduced || raf || !visible || !docVisible) return;
      last = performance.now();
      raf = requestAnimationFrame(loop);
    };

    resize();
    redrawRef.current = () => draw(0);
    if (reduced) {
      draw(0);
    } else {
      startLoop();
    }

    let disposed = false;
    document.fonts?.ready.then(() => {
      if (disposed) return;
      fontSans = getEditorialFont();
      if (reduced) draw(0);
    });

    const ro = new ResizeObserver(() => {
      resize();
      if (reduced) draw(0);
    });
    ro.observe(canvas);

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && docVisible) {
        startLoop();
      } else {
        stopLoop();
        mouse.x = -9999;
        mouse.y = -9999;
      }
    });
    io.observe(canvas);

    const onVisibility = () => {
      docVisible = !document.hidden;
      if (docVisible && visible) startLoop();
      else stopLoop();
    };
    document.addEventListener("visibilitychange", onVisibility);

    const detectBranch = (x: number, y: number): 0 | 1 | 2 | null => {
      const { fx } = getGeometry();
      if (x < fx + 10) return null;
      let best: 0 | 1 | 2 | null = null;
      let bestDist = Infinity;
      for (let c = 0 as 0 | 1 | 2; c < 3; c++) {
        const d = Math.abs(y - h * TARGET_Y[c]);
        if (d < bestDist && d < h * 0.16) {
          bestDist = d;
          best = c as 0 | 1 | 2;
        }
      }
      return best;
    };

    const onMove = (e: PointerEvent) => {
      if (!visible || e.pointerType === "touch") return;
      mouse.x = e.offsetX;
      mouse.y = e.offsetY;
      const b = detectBranch(e.offsetX, e.offsetY);
      if (b !== hoveredBranch) {
        hoveredBranch = b;
        canvas.style.cursor = b !== null ? "pointer" : "default";
        onHoverRef.current?.(b !== null ? IDX_TO_CLS[b] : null);
      }
    };
    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
      if (hoveredBranch !== null) {
        hoveredBranch = null;
        canvas.style.cursor = "default";
        onHoverRef.current?.(null);
      }
    };
    const onClick = (e: MouseEvent) => {
      const b = detectBranch(e.offsetX, e.offsetY);
      if (b !== null) onSelectRef.current?.(IDX_TO_CLS[b]);
    };

    canvas.addEventListener("pointermove", onMove, { passive: true });
    canvas.addEventListener("pointerleave", onLeave);
    canvas.addEventListener("click", onClick);

    return () => {
      disposed = true;
      redrawRef.current = null;
      stopLoop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
      canvas.removeEventListener("click", onClick);
    };
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduced) return;
    redrawRef.current?.();
  }, [activeClass]);

  return (
    <canvas
      ref={ref}
      className={className}
      role="img"
      aria-label="Cohort outcome flow from 4,424 entrants through Year-1 Semester 2 gate into 49.9% Graduate, 17.9% Still enrolled, and 32.1% Dropout."
    />
  );
}
