"use client";

import { motion } from "motion/react";
import { ArrowRight, Check, Copy, RotateCcw, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { Badge, type BadgeTone } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Callout } from "@/components/ui/callout";
import { Card, FigurePlate, SectionBand } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import {
  CLASSES,
  CLASS_META,
  MODELS,
  MODEL_META,
  dispatchBeaconAction,
  onBeaconAction,
  showBeaconToast,
  type OutcomeClass,
} from "@/lib/beacon";
import { CLASS_INK, EASE_EDITORIAL, MODEL_INK } from "@/lib/tokens";
import { COHORT_PROFILE, HOLDOUT_SPECIMENS, TIER_EMPIRICAL } from "@/data/extractedData";
import { cn } from "@/lib/utils";

type ProfileState = {
  sem1Enrolled: number;
  sem1Approved: number;
  sem2Enrolled: number;
  sem2Approved: number;
  sem1Grade: number;
  sem2Grade: number;
  tuitionUpToDate: boolean;
  scholarship: boolean;
};

const PRESETS: { id: string; label: string; state: ProfileState }[] = [
  {
    id: "scholar",
    label: "High-momentum scholar",
    state: {
      sem1Enrolled: 6,
      sem1Approved: 6,
      sem2Enrolled: 6,
      sem2Approved: 6,
      sem1Grade: 14.5,
      sem2Grade: 15.0,
      tuitionUpToDate: true,
      scholarship: true,
    },
  },
  {
    id: "overdue",
    label: "Passing, tuition overdue",
    state: {
      sem1Enrolled: 6,
      sem1Approved: 5,
      sem2Enrolled: 6,
      sem2Approved: 5,
      sem1Grade: 12.5,
      sem2Grade: 12.5,
      tuitionUpToDate: false,
      scholarship: false,
    },
  },
  {
    id: "borderline",
    label: "Borderline sophomore",
    state: {
      sem1Enrolled: 6,
      sem1Approved: 4,
      sem2Enrolled: 6,
      sem2Approved: 4,
      sem1Grade: 11.0,
      sem2Grade: 11.0,
      tuitionUpToDate: true,
      scholarship: false,
    },
  },
  {
    id: "struggling",
    label: "Struggling freshman",
    state: {
      sem1Enrolled: 6,
      sem1Approved: 2,
      sem2Enrolled: 6,
      sem2Approved: 1,
      sem1Grade: 9.5,
      sem2Grade: 8.0,
      tuitionUpToDate: false,
      scholarship: false,
    },
  },
];

const TIER_UI = {
  tier1: {
    badge: "Tier 1 · Urgent",
    title: "Advisor review",
    action: "Assign immediate advisor outreach and remedial counselling before term 3.",
    accent: CLASS_INK.Dropout,
  },
  tier2: {
    badge: "Tier 2 · Financial",
    title: "Financial aid review",
    action: "Offer emergency aid and flexible payment plans before registration holds land.",
    accent: MODEL_INK.XGBoost,
  },
  tier3: {
    badge: "Tier 3 · Pacing",
    title: "Academic coaching",
    action: "Recommend reduced-load pacing to stabilise grades hovering just above 10/20.",
    accent: CLASS_INK.Enrolled,
  },
  low_risk: {
    badge: "Watch · Routine",
    title: "Routine monitoring",
    action: "Maintain standard check-ins; re-score automatically when next term closes.",
    accent: CLASS_INK.Graduate,
  },
} as const;

const CLASS_BADGE_TONE: Record<OutcomeClass, BadgeTone> = {
  Dropout: "dropout",
  Enrolled: "enrolled",
  Graduate: "graduate",
};

function SliderRow({
  id,
  label,
  value,
  min,
  max,
  step = 1,
  display,
  disabled = false,
  onChange,
}: {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  display: string;
  disabled?: boolean;
  onChange: (val: number) => void;
}) {
  return (
    <div className={cn(disabled && "opacity-45")}>
      <div className="mb-0.5 flex items-baseline justify-between text-xs">
        <label htmlFor={id} className="font-medium text-ink-2">
          {label}
        </label>
        <span className="font-mono text-xs font-semibold text-ink tnum">{display}</span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        disabled={disabled}
        aria-valuetext={display}
        onChange={(e) => onChange(Number(e.target.value))}
        className="beacon-range disabled:cursor-not-allowed"
      />
    </div>
  );
}

export function Simulator() {
  const [state, setState] = useState<ProfileState>(PRESETS[2].state);
  const [activePreset, setActivePreset] = useState<string>("borderline");
  const [loadedFrom, setLoadedFrom] = useState<string | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  useEffect(() => {
    return onBeaconAction((action) => {
      if (action.type !== "load-sandbox") return;
      setState(action.profile);
      setActivePreset("");
      setLoadedFrom(action.sourceId);
      document.getElementById("sandbox")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }, []);

  const update = (patch: Partial<ProfileState>) => {
    setActivePreset("");
    setLoadedFrom(null);
    setState((prev) => {
      const next = { ...prev, ...patch };
      next.sem1Approved = Math.min(next.sem1Approved, next.sem1Enrolled);
      next.sem2Approved = Math.min(next.sem2Approved, next.sem2Enrolled);
      return next;
    });
  };

  const applyPreset = (id: string, announce = false) => {
    const p = PRESETS.find((x) => x.id === id);
    if (!p) return;
    setActivePreset(id);
    setLoadedFrom(null);
    setState(p.state);
    if (announce) {
      showBeaconToast({ message: `Sandbox reset to ${p.label}`, tone: "info" });
    }
  };

  const ratios = useMemo(() => {
    const ar1 = state.sem1Enrolled > 0 ? state.sem1Approved / state.sem1Enrolled : 0;
    const ar2 = state.sem2Enrolled > 0 ? state.sem2Approved / state.sem2Enrolled : 0;
    const gradeDelta = state.sem2Grade - state.sem1Grade;
    const totalApproved = state.sem1Approved + state.sem2Approved;
    const totalEnrolled = state.sem1Enrolled + state.sem2Enrolled;
    const overallPassRate = totalEnrolled > 0 ? totalApproved / totalEnrolled : 0;
    return { ar1, ar2, gradeDelta, totalApproved, overallPassRate };
  }, [state]);

  const tierId: "tier1" | "tier2" | "tier3" | "low_risk" =
    ratios.overallPassRate <= 0.5
      ? "tier1"
      : !state.tuitionUpToDate
        ? "tier2"
        : state.sem2Grade >= 10 && state.sem2Grade <= 12
          ? "tier3"
          : "low_risk";

  const tierData = TIER_EMPIRICAL.find((t) => t.id === tierId)!;
  const tierMeta = TIER_UI[tierId];

  const nearestTwin = useMemo(() => {
    const vPass = ratios.overallPassRate;
    const vG2 = state.sem2Grade / 20;
    const vDelta = ratios.gradeDelta / 10;
    const vTui = state.tuitionUpToDate ? 1 : 0;
    const vSch = state.scholarship ? 1 : 0;

    let best: (typeof HOLDOUT_SPECIMENS)[number] = HOLDOUT_SPECIMENS[0];
    let bestDist = Infinity;

    for (const s of HOLDOUT_SPECIMENS) {
      const sp = s.profile;
      const d = Math.sqrt(
        (vPass - sp.overallPassRatePct / 100) ** 2 +
          (vG2 - sp.sem2Grade / 20) ** 2 +
          (vDelta - sp.gradeDelta / 10) ** 2 +
          (vTui - (sp.tuitionUpToDate ? 1 : 0)) ** 2 * 0.65 +
          (vSch - (sp.scholarship ? 1 : 0)) ** 2 * 0.25,
      );
      if (d < bestDist) {
        bestDist = d;
        best = s;
      }
    }
    return { specimen: best, dist: bestDist };
  }, [
    ratios.gradeDelta,
    ratios.overallPassRate,
    state.scholarship,
    state.sem2Grade,
    state.tuitionUpToDate,
  ]);

  const twin = nearestTwin.specimen;
  const twinOutcome = twin.trueClass as OutcomeClass;
  const twinMatchPct = Math.max(0, Math.round((1 - Math.min(1, nearestTwin.dist / 1.5)) * 100));

  const dropAvg = COHORT_PROFILE.find((c) => c.cls === "Dropout")!.overallPassRatePct;
  const enrAvg = COHORT_PROFILE.find((c) => c.cls === "Enrolled")!.overallPassRatePct;
  const gradAvg = COHORT_PROFILE.find((c) => c.cls === "Graduate")!.overallPassRatePct;

  const copySummary = async () => {
    const md = [
      `- **Beacon Counterfactual Sandbox Profile**`,
      `- Inputs: S1 ${state.sem1Approved}/${state.sem1Enrolled} u (${state.sem1Grade.toFixed(1)}/20) · S2 ${state.sem2Approved}/${state.sem2Enrolled} u (${state.sem2Grade.toFixed(1)}/20) · Tuition: ${state.tuitionUpToDate ? "Up to date" : "Overdue"} · Scholarship: ${state.scholarship ? "Yes" : "No"}`,
      `- Engineered ratios: AR₁ ${(ratios.ar1 * 100).toFixed(0)}% · AR₂ ${(ratios.ar2 * 100).toFixed(0)}% · Δ Grade ${ratios.gradeDelta >= 0 ? "+" : ""}${ratios.gradeDelta.toFixed(1)} · Total passed ${ratios.totalApproved} · Overall pass rate ${(ratios.overallPassRate * 100).toFixed(0)}%`,
      `- Assigned tier: **${tierMeta.badge} | ${tierMeta.title}** (${tierData.dropoutRatePct.toFixed(1)}% holdout dropout rate, n = ${tierData.total})`,
      `- Nearest holdout twin: Student ${twin.id} (${twinMatchPct}% similarity, actual outcome: ${twin.trueClass})`,
    ].join("\n");
    try {
      await navigator.clipboard.writeText(md);
      setCopiedSummary(true);
      showBeaconToast({
        message: "Copied Counterfactual Sandbox summary (Markdown)",
        detail: `${tierMeta.badge} · Twin ${twin.id}`,
        tone: "success",
      });
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setCopiedSummary(false), 1800);
    } catch {
      showBeaconToast({ message: "Clipboard permission unavailable", tone: "error" });
    }
  };

  return (
    <SectionBand id="sandbox" tone="paper" aria-labelledby="sandbox-title">
      <SectionHeading
        id="sandbox-title"
        index="05"
        kicker="Counterfactual sandbox"
        folio="5 Live Ratios · Empirical Tiers · Nearest Holdout Twin"
        title="Explore how first-year signals shift risk tiers."
        lead="Adjust units, grades, and tuition status to recompute the five engineered ratios, assign an empirical tier, and match the closest holdout student."
      />

      <div className="mt-8 flex flex-wrap items-center gap-2">
        <div className="grid w-full grid-cols-2 gap-2 sm:flex sm:w-auto sm:flex-wrap">
          {PRESETS.map((p) => (
            <Button
              key={p.id}
              variant={activePreset === p.id ? "primary" : "secondary"}
              size="sm"
              aria-pressed={activePreset === p.id}
              onClick={() => applyPreset(p.id)}
              className="w-full sm:w-auto"
            >
              {p.label}
            </Button>
          ))}
        </div>

        {loadedFrom && (
          <Badge tone="catboost" className="gap-1.5 py-1">
            Loaded: {loadedFrom}
            <button
              type="button"
              onClick={() => setLoadedFrom(null)}
              aria-label="Dismiss loaded student badge"
              className="cursor-pointer rounded-sm p-0.5 hover:bg-catboost/15"
            >
              <X className="h-3 w-3" aria-hidden="true" />
            </button>
          </Badge>
        )}

        {(loadedFrom || activePreset !== "borderline") && (
          <Button variant="ghost" size="sm" onClick={() => applyPreset("borderline", true)}>
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset
          </Button>
        )}

        <Button
          variant="ghost"
          size="sm"
          onClick={copySummary}
          aria-label="Copy current Counterfactual Sandbox summary as Markdown"
          className="print-hide font-mono text-[11px] sm:ml-auto"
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
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left: tactile inputs | 1:3 Gestalt label-to-track vs row-to-row bonding */}
        <FigurePlate className="py-5 lg:col-span-5">
          <div className="mb-5 border-b border-line pb-2.5 font-mono text-[11px] font-semibold tracking-[0.095em] text-ink uppercase">
            Student profile inputs
          </div>
          <div className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <SliderRow
                id="sim-s1-enr"
                label="Sem-1 enrolled"
                value={state.sem1Enrolled}
                min={0}
                max={12}
                display={`${state.sem1Enrolled} u`}
                onChange={(v) => update({ sem1Enrolled: v })}
              />
              <SliderRow
                id="sim-s1-app"
                label="Sem-1 passed"
                value={state.sem1Approved}
                min={0}
                max={state.sem1Enrolled}
                disabled={state.sem1Enrolled === 0}
                display={`${state.sem1Approved} u`}
                onChange={(v) => update({ sem1Approved: v })}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <SliderRow
                id="sim-s2-enr"
                label="Sem-2 enrolled"
                value={state.sem2Enrolled}
                min={0}
                max={12}
                display={`${state.sem2Enrolled} u`}
                onChange={(v) => update({ sem2Enrolled: v })}
              />
              <SliderRow
                id="sim-s2-app"
                label="Sem-2 passed"
                value={state.sem2Approved}
                min={0}
                max={state.sem2Enrolled}
                disabled={state.sem2Enrolled === 0}
                display={`${state.sem2Approved} u`}
                onChange={(v) => update({ sem2Approved: v })}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <SliderRow
                id="sim-g1"
                label="Sem-1 grade (/20)"
                value={state.sem1Grade}
                min={0}
                max={20}
                step={0.5}
                display={state.sem1Grade.toFixed(1)}
                onChange={(v) => update({ sem1Grade: v })}
              />
              <SliderRow
                id="sim-g2"
                label="Sem-2 grade (/20)"
                value={state.sem2Grade}
                min={0}
                max={20}
                step={0.5}
                display={state.sem2Grade.toFixed(1)}
                onChange={(v) => update({ sem2Grade: v })}
              />
            </div>

            <div className="grid gap-3 border-t border-line pt-5 sm:grid-cols-2">
              <div>
                <div className="mb-1.5 text-xs text-ink-2">Tuition fees</div>
                <div className="grid grid-cols-2 border border-line">
                  <button
                    type="button"
                    aria-pressed={state.tuitionUpToDate}
                    onClick={() => update({ tuitionUpToDate: true })}
                    className={cn(
                      "min-h-11 cursor-pointer py-1.5 text-xs font-medium transition-colors sm:min-h-8",
                      state.tuitionUpToDate
                        ? "bg-graduate text-white"
                        : "bg-transparent text-ink-2 hover:text-ink",
                    )}
                  >
                    Up to date
                  </button>
                  <button
                    type="button"
                    aria-pressed={!state.tuitionUpToDate}
                    onClick={() => update({ tuitionUpToDate: false })}
                    className={cn(
                      "min-h-11 cursor-pointer border-s border-line py-1.5 text-xs font-medium transition-colors sm:min-h-8",
                      !state.tuitionUpToDate
                        ? "bg-dropout text-white"
                        : "bg-transparent text-ink-2 hover:text-ink",
                    )}
                  >
                    Overdue
                  </button>
                </div>
              </div>
              <div>
                <div className="mb-1.5 text-xs text-ink-2">Scholarship</div>
                <div className="grid grid-cols-2 border border-line">
                  <button
                    type="button"
                    aria-pressed={state.scholarship}
                    onClick={() => update({ scholarship: true })}
                    className={cn(
                      "min-h-11 cursor-pointer py-1.5 text-xs font-medium transition-colors sm:min-h-8",
                      state.scholarship
                        ? "bg-ink text-bg"
                        : "bg-transparent text-ink-2 hover:text-ink",
                    )}
                  >
                    Yes
                  </button>
                  <button
                    type="button"
                    aria-pressed={!state.scholarship}
                    onClick={() => update({ scholarship: false })}
                    className={cn(
                      "min-h-11 cursor-pointer border-s border-line py-1.5 text-xs font-medium transition-colors sm:min-h-8",
                      !state.scholarship
                        ? "bg-ink text-bg"
                        : "bg-transparent text-ink-2 hover:text-ink",
                    )}
                  >
                    No
                  </button>
                </div>
              </div>
            </div>
          </div>
        </FigurePlate>

        {/* Right: live derived outputs */}
        <div className="grid gap-8 lg:col-span-7">
          <Card padding="md" className="@container border-t-ink/85">
            <div className="mb-4 font-mono text-[11px] font-semibold tracking-[0.085em] text-ink uppercase">
              Derived progression ratios (5 engineered features)
            </div>
            <div className="grid grid-cols-2 gap-x-5 gap-y-4 @md:grid-cols-5">
              {[
                { k: "AR₁", v: `${(ratios.ar1 * 100).toFixed(0)}%`, sub: "Sem-1" },
                { k: "AR₂", v: `${(ratios.ar2 * 100).toFixed(0)}%`, sub: "Sem-2" },
                {
                  k: "Δ Grade",
                  v: `${ratios.gradeDelta >= 0 ? "+" : ""}${ratios.gradeDelta.toFixed(1)}`,
                  sub: "Momentum",
                },
                { k: "Total", v: `${ratios.totalApproved}`, sub: "Passed" },
                {
                  k: "Pass rate",
                  v: `${(ratios.overallPassRate * 100).toFixed(0)}%`,
                  sub: "Overall",
                  highlight: true,
                },
              ].map((r) => (
                <div
                  key={r.k}
                  className={cn(
                    "border-t pt-2.5",
                    r.highlight
                      ? "col-span-2 border-t-2 border-engineered @md:col-span-1"
                      : "border-line",
                  )}
                >
                  <div
                    className={cn(
                      "font-mono text-[11px]",
                      r.highlight ? "font-semibold text-engineered" : "text-ink-3",
                    )}
                  >
                    {r.k}
                  </div>
                  <div className="font-display mt-1 text-2xl font-normal text-ink tnum">{r.v}</div>
                  <div className="text-[11px] text-ink-3">{r.sub}</div>
                </div>
              ))}
            </div>

            <div className="mt-5 border-t border-line pt-4">
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-[11px]">
                <span className="font-mono tracking-[0.085em] text-ink-3 uppercase">
                  Cohort pass-rate benchmark
                </span>
                <span className="font-mono text-ink tnum">
                  Profile: <b>{(ratios.overallPassRate * 100).toFixed(0)}%</b>
                </span>
              </div>
              <div className="beacon-spectrum-gradient relative h-2.5 border border-line">
                {[
                  { label: "Dropout avg", val: dropAvg, color: CLASS_META.Dropout.color },
                  { label: "Enrolled avg", val: enrAvg, color: CLASS_META.Enrolled.color },
                  { label: "Graduate avg", val: gradAvg, color: CLASS_META.Graduate.color },
                ].map((m) => (
                  <span
                    key={m.label}
                    aria-hidden="true"
                    title={`${m.label}: ${m.val.toFixed(1)}%`}
                    className="absolute top-1/2 h-4 w-[2px] -translate-x-1/2 -translate-y-1/2"
                    style={{ left: `${m.val}%`, background: m.color }}
                  />
                ))}
                <motion.div
                  aria-hidden="true"
                  initial={false}
                  animate={{
                    x: `${Math.min(100, Math.max(0, ratios.overallPassRate * 100))}%`,
                  }}
                  transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
                  className="pointer-events-none absolute inset-0"
                >
                  <span className="absolute top-1/2 left-0 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-xs border-2 border-surface bg-ink" />
                </motion.div>
              </div>
              <div className="mt-2 flex flex-wrap justify-between gap-2 font-mono text-[11px] tnum">
                <span className="text-dropout">Dropout avg {dropAvg.toFixed(1)}%</span>
                <span className="text-enrolled">Enrolled avg {enrAvg.toFixed(1)}%</span>
                <span className="text-graduate">Graduate avg {gradAvg.toFixed(1)}%</span>
              </div>
            </div>
          </Card>

          {/* Assigned empirical tier | primary focal readout */}
          <Card
            padding="lg"
            style={{
              borderTopWidth: "2px",
              borderTopColor: tierMeta.accent,
            }}
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <span
                  className="font-mono text-[11px] font-semibold tracking-[0.095em] uppercase"
                  style={{ color: tierMeta.accent }}
                >
                  {tierMeta.badge}
                </span>
                <h3 className="font-display mt-1 text-2xl font-normal text-ink">
                  {tierMeta.title}
                </h3>
              </div>
              <div className="text-right">
                <div
                  className="font-display text-3xl font-normal tnum"
                  style={{ color: tierMeta.accent }}
                >
                  {tierData.dropoutRatePct.toFixed(1)}%
                </div>
                <div className="font-mono text-[11px] text-ink-3">
                  holdout dropout rate (n = {tierData.total})
                </div>
              </div>
            </div>

            <div className="mt-4 flex h-2.5 overflow-hidden bg-bg-2">
              {(
                [
                  { c: "Dropout", v: tierData.dropoutRatePct },
                  { c: "Enrolled", v: tierData.enrolledRatePct },
                  { c: "Graduate", v: tierData.graduateRatePct },
                ] as const
              ).map((p) => (
                <motion.div
                  key={p.c}
                  initial={false}
                  animate={{ width: `${p.v}%` }}
                  transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
                  style={{ background: CLASS_META[p.c].color }}
                />
              ))}
            </div>
            <div className="mt-2 flex flex-wrap justify-between gap-2 font-mono text-[11px] tnum">
              {CLASSES.map((c) => {
                const pctVal =
                  c === "Dropout"
                    ? tierData.dropoutRatePct
                    : c === "Enrolled"
                      ? tierData.enrolledRatePct
                      : tierData.graduateRatePct;
                return (
                  <span key={c} style={{ color: CLASS_META[c].color }}>
                    {c} {pctVal.toFixed(1)}%
                  </span>
                );
              })}
            </div>

            <p className="mt-4 border-t border-line pt-3 text-sm leading-relaxed text-ink-2">
              {tierMeta.action}
            </p>
            {ratios.overallPassRate > 0.5 && state.tuitionUpToDate && state.sem2Grade < 10 && (
              <Callout
                tone="enrolled"
                kicker="Out-of-distribution profile"
                className="mt-3 py-2.5 text-xs"
              >
                Portuguese 0–20 passing mark is 10/20, so passing &gt;50% of units while averaging{" "}
                <strong className="font-semibold text-ink tnum">
                  {state.sem2Grade.toFixed(1)}/20
                </strong>{" "}
                does not occur in the Portalegre holdout split; Tier 3 (10–12/20) falls through to
                Routine watch. Set Sem-2 grade ≥ 10.0 for an in-distribution counterfactual.
              </Callout>
            )}
          </Card>

          {/* Closest real holdout record + side-by-side profile delta */}
          <Card padding="lg">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="font-mono text-[11px] tracking-[0.095em] text-ink-3 uppercase">
                  Nearest real holdout match (Euclidean)
                </div>
                <div className="mt-1 flex flex-wrap items-center gap-2">
                  <span className="font-display text-xl font-medium text-ink">
                    Student {twin.id}
                  </span>
                  <Badge tone={CLASS_BADGE_TONE[twinOutcome]}>
                    {CLASS_META[twinOutcome].label}
                  </Badge>
                  <span className="font-mono text-xs text-ink-3 tnum">
                    · {twinMatchPct}% match
                  </span>
                </div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                className="text-catboost hover:text-ink"
                onClick={() => {
                  dispatchBeaconAction({
                    type: "select-student",
                    id: twin.id,
                    category: twin.category,
                  });
                  showBeaconToast({
                    message: `Opened Student ${twin.id}`,
                    detail: `${twinMatchPct}% profile similarity · Actual: ${twin.trueClass}`,
                    tone: "info",
                  });
                }}
              >
                Open {twin.id}
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Button>
            </div>

            <table className="mt-3.5 w-full border-y border-line font-mono text-[11px] tnum">
              <caption className="sr-only">
                Signal comparison between your counterfactual inputs and nearest holdout student{" "}
                {twin.id}
              </caption>
              <thead>
                <tr className="border-b border-line text-[11px] text-ink-3 uppercase">
                  <th scope="col" className="py-1.5 text-start font-medium">
                    Signal
                  </th>
                  <th scope="col" className="py-1.5 text-end font-medium">
                    Your input
                  </th>
                  <th scope="col" className="py-1.5 text-end font-medium">
                    {twin.id}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line/65">
                <tr>
                  <th scope="row" className="py-1.5 text-start font-sans text-xs font-normal text-ink-2">
                    Pass rate
                  </th>
                  <td className="py-1.5 text-end text-ink">
                    {(ratios.overallPassRate * 100).toFixed(0)}%
                  </td>
                  <td className="py-1.5 text-end text-ink-2">
                    {twin.profile.overallPassRatePct.toFixed(0)}%
                  </td>
                </tr>
                <tr>
                  <th scope="row" className="py-1.5 text-start font-sans text-xs font-normal text-ink-2">
                    Sem-2 grade
                  </th>
                  <td className="py-1.5 text-end text-ink">{state.sem2Grade.toFixed(1)}</td>
                  <td className="py-1.5 text-end text-ink-2">
                    {twin.profile.sem2Grade.toFixed(1)}
                  </td>
                </tr>
                <tr>
                  <th scope="row" className="py-1.5 text-start font-sans text-xs font-normal text-ink-2">
                    Tuition
                  </th>
                  <td className="py-1.5 text-end text-ink">
                    {state.tuitionUpToDate ? "Up to date" : "Overdue"}
                  </td>
                  <td className="py-1.5 text-end text-ink-2">
                    {twin.profile.tuitionUpToDate ? "Up to date" : "Overdue"}
                  </td>
                </tr>
              </tbody>
            </table>

            <div className="mt-4 grid divide-y divide-line border-t border-line pt-2 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {MODELS.map((m, mi) => {
                const ok = twin.preds[m] === twin.trueClass;
                return (
                  <div
                    key={m}
                    className={cn(
                      "flex items-center justify-between py-2 text-xs",
                      mi === 0 ? "sm:pe-4" : mi === 2 ? "sm:ps-4" : "sm:px-4",
                    )}
                  >
                    <span className="flex items-center gap-1.5 font-medium text-ink">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5"
                        style={{ background: MODEL_META[m].color }}
                      />
                      {m}
                    </span>
                    <span
                      className={cn(
                        "inline-flex items-center gap-1 font-mono text-[11px]",
                        ok ? "text-graduate" : "text-dropout",
                      )}
                    >
                      {ok ? (
                        <Check className="h-3 w-3" aria-hidden="true" />
                      ) : (
                        <X className="h-3 w-3" aria-hidden="true" />
                      )}
                      {twin.preds[m]}
                    </span>
                  </div>
                );
              })}
            </div>
          </Card>
        </div>
      </div>

      <p className="mt-3 text-center font-mono text-[11px] text-ink-3">
        Client-side tier rules + nearest-neighbor lookup across the 16 holdout dossiers | zero
        fabricated model inference.
      </p>
    </SectionBand>
  );
}
