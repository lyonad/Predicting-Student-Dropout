"use client";

import { AnimatePresence, motion } from "motion/react";
import { Check, ChevronLeft, ChevronRight, Copy, SlidersHorizontal, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { Badge, type BadgeTone } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Callout } from "@/components/ui/callout";
import { FigurePlate, SectionBand } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { Segmented } from "@/components/ui/segmented";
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
import { CLASS_INK, EASE_EDITORIAL, INK, MODEL_INK, SURFACE } from "@/lib/tokens";
import { COHORT_PROFILE, HOLDOUT_SPECIMENS, type SpecimenCategory } from "@/data/extractedData";
import { cn } from "@/lib/utils";

type Specimen = (typeof HOLDOUT_SPECIMENS)[number];

const UNIQUE_SPECIMENS: Specimen[] = Array.from(
  new Map(HOLDOUT_SPECIMENS.map((item) => [item.id, item])).values(),
);

const CATS: { value: SpecimenCategory; label: string; blurb: string }[] = [
  {
    value: "blindspot",
    label: "Blind spots",
    blurb: "Observed dropouts predicted to graduate.",
  },
  {
    value: "disagreement",
    label: "Disagreements",
    blurb: "Identical records where architectures split.",
  },
  {
    value: "borderline",
    label: "Borderline",
    blurb: "Still-enrolled cases with high three-way uncertainty.",
  },
  {
    value: "terminal",
    label: "Clear cases",
    blurb: "Unanimous, high-confidence correct predictions.",
  },
];

const CLASS_BADGE_TONE: Record<OutcomeClass, BadgeTone> = {
  Dropout: "dropout",
  Enrolled: "enrolled",
  Graduate: "graduate",
};

const GRAD_PROF = COHORT_PROFILE.find((c) => c.cls === "Graduate")!;
const ENR_PROF = COHORT_PROFILE.find((c) => c.cls === "Enrolled")!;
const DROP_PROF = COHORT_PROFILE.find((c) => c.cls === "Dropout")!;

function diagnosticTakeaway(s: Specimen): string {
  const p = s.profile;
  if (s.category === "blindspot") {
    return p.tuitionUpToDate
      ? `Passed ${p.overallPassRatePct.toFixed(0)}% of units with paid tuition; withdrawal occurred outside observable registry signals.`
      : `Passed ${p.overallPassRatePct.toFixed(0)}% of units, yet overdue tuition coincided with withdrawal despite high academic scores.`;
  }
  if (s.category === "disagreement") {
    const right = MODELS.filter((m) => s.preds[m] === s.trueClass);
    const wrong = MODELS.filter((m) => s.preds[m] !== s.trueClass);
    return `${right.join(" & ")} matched observed ${s.trueClass}; ${wrong.join(" & ")} diverged on a ${p.overallPassRatePct.toFixed(0)}% pass-rate record.`;
  }
  if (s.category === "borderline") {
    return `${p.overallPassRatePct.toFixed(0)}% pass rate at ${p.sem2Grade.toFixed(1)}/20 places this student squarely in the Graduate–Dropout overlap zone.`;
  }
  return s.trueClass === "Dropout"
    ? `${p.overallPassRatePct.toFixed(0)}% pass rate${p.tuitionUpToDate ? "" : " + overdue tuition"} produced near-unanimous attrition probability.`
    : `${p.overallPassRatePct.toFixed(0)}% pass rate at ${p.sem2Grade.toFixed(1)}/20 yielded unanimous graduation confidence.`;
}

/* ------------------------------------------------------------------ */
/*  Tufte Sem-1 -> Sem-2 Trajectory Slopegraph (0–20 Portuguese scale) */
/* ------------------------------------------------------------------ */
function TrajectorySlopegraph({
  s,
  compare,
  onClearCompare,
}: {
  s: Specimen;
  compare: Specimen | null;
  onClearCompare: () => void;
}) {
  const p = s.profile;
  const trueClass = s.trueClass as OutcomeClass;
  const accent = CLASS_META[trueClass].color;
  const cmpAccent = MODEL_INK.CatBoost;

  const W = 380;
  const H = 204;
  const pad = { top: 28, right: 82, bottom: 26, left: 74 };
  const x1 = pad.left;
  const x2 = W - pad.right;
  const y = (g: number) =>
    pad.top + ((20 - Math.max(0, Math.min(20, g))) / 20) * (H - pad.top - pad.bottom);

  const y1 = y(p.sem1Grade);
  const y2 = y(p.sem2Grade);
  const yPass = y(10);
  const cy1 = compare ? y(compare.profile.sem1Grade) : 0;
  const cy2 = compare ? y(compare.profile.sem2Grade) : 0;

  // Deterministic vertical label separation so overlaid trajectories never collide
  const closeS2 = compare !== null && Math.abs(cy2 - y2) < 24;
  const activeS2Above = compare && closeS2 ? y2 <= cy2 : y2 >= pad.top + 18;
  const activeS2LabelY = activeS2Above ? Math.min(y2, compare && closeS2 ? cy2 : y2) - 11 : Math.max(y2, compare && closeS2 ? cy2 : y2) + 17;
  const cmpS2LabelY = compare
    ? closeS2
      ? activeS2Above
        ? Math.max(y2, cy2) + 17
        : Math.min(y2, cy2) - 11
      : cy2 < pad.top + 18
        ? cy2 + 16
        : cy2 - 11
    : 0;
  const cmpS1LabelY = compare
    ? Math.abs(cy1 - y1) < 26
      ? cy1 <= y1
        ? Math.min(y1, cy1) - 14
        : Math.max(y1, cy1) + 22
      : cy1 + 3
    : 0;

  const cohorts = [
    {
      label: "Grad avg",
      g1: GRAD_PROF.sem1GradeMeanAll,
      g2: GRAD_PROF.sem2GradeMeanAll,
      color: CLASS_INK.Graduate,
    },
    {
      label: "Enr avg",
      g1: ENR_PROF.sem1GradeMeanAll,
      g2: ENR_PROF.sem2GradeMeanAll,
      color: CLASS_INK.Enrolled,
    },
    {
      label: "Drop avg",
      g1: DROP_PROF.sem1GradeMeanAll,
      g2: DROP_PROF.sem2GradeMeanAll,
      color: CLASS_INK.Dropout,
    },
  ];

  return (
    <div className="rounded-sm border border-line bg-surface-chart p-3.5">
      <div className="mb-1 flex flex-wrap items-baseline justify-between gap-2 font-mono text-[11px] tracking-[0.1em] text-ink-3 uppercase">
        <span>Sem 1 → Sem 2 Grade</span>
        <span className="flex items-center gap-2 tnum">
          <span className="font-semibold" style={{ color: accent }}>
            Δ {p.gradeDelta >= 0 ? "+" : ""}
            {p.gradeDelta.toFixed(1)}
          </span>
          <span aria-hidden="true" className="text-ink-3">
            ·
          </span>
          <span>0–20</span>
        </span>
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="h-auto w-full select-none"
        role="img"
        aria-label={
          compare
            ? `Grade trajectory comparing Student ${s.id} (${p.sem1Grade.toFixed(1)} to ${p.sem2Grade.toFixed(1)}) against Student ${compare.id} (${compare.profile.sem1Grade.toFixed(1)} to ${compare.profile.sem2Grade.toFixed(1)}) on a 0 to 20 scale`
            : `Student ${s.id} grade trajectory from ${p.sem1Grade.toFixed(1)} in Semester 1 to ${p.sem2Grade.toFixed(1)} in Semester 2 on a 0 to 20 scale`
        }
      >
        <line x1={x1} x2={x1} y1={pad.top} y2={H - pad.bottom} stroke={INK.axis} strokeOpacity={0.6} />
        <line x1={x2} x2={x2} y1={pad.top} y2={H - pad.bottom} stroke={INK.axis} strokeOpacity={0.6} />
        <line
          x1={x1 - 4}
          x2={x2 + 4}
          y1={H - pad.bottom}
          y2={H - pad.bottom}
          stroke={INK.axis}
          strokeOpacity={0.45}
        />

        <line
          x1={x1 - 6}
          x2={x2 + 6}
          y1={yPass}
          y2={yPass}
          stroke={INK.axis}
          strokeDasharray="3 3"
        />
        <text
          x={(x1 + x2) / 2}
          y={yPass - 4}
          textAnchor="middle"
          fill={INK.muted}
          className="font-mono text-[9.5px]"
        >
          10.0 pass mark
        </text>

        {cohorts.map((c) => (
          <g key={c.label}>
            <line
              x1={x1}
              y1={y(c.g1)}
              x2={x2}
              y2={y(c.g2)}
              stroke={c.color}
              strokeWidth={1.1}
              strokeOpacity={0.34}
              strokeDasharray="2 2"
            />
            <text
              x={x2 + 9}
              y={y(c.g2) + 3}
              className="font-mono text-[9.5px]"
              fill={c.color}
              fillOpacity={0.88}
            >
              {c.label} {c.g2.toFixed(1)}
            </text>
          </g>
        ))}

        {compare && (
          <g>
            <line
              x1={x1}
              y1={cy1}
              x2={x2}
              y2={cy2}
              stroke={cmpAccent}
              strokeWidth={2.2}
              strokeDasharray="5 3"
              strokeLinecap="round"
            />
            <polygon
              points={`${x1},${cy1 - 4.5} ${x1 + 4.5},${cy1} ${x1},${cy1 + 4.5} ${x1 - 4.5},${cy1}`}
              fill={cmpAccent}
              stroke={SURFACE.card}
              strokeWidth={1.5}
            />
            <polygon
              points={`${x2},${cy2 - 4.8} ${x2 + 4.8},${cy2} ${x2},${cy2 + 4.8} ${x2 - 4.8},${cy2}`}
              fill={cmpAccent}
              stroke={INK.primary}
              strokeWidth={1.3}
            />
            <text
              x={x1 - 10}
              y={cmpS1LabelY}
              textAnchor="end"
              fill={cmpAccent}
              className="font-mono text-[9.5px] font-semibold"
            >
              {compare.profile.sem1Grade.toFixed(1)}
            </text>
            <text
              x={x2 - 8}
              y={cmpS2LabelY}
              textAnchor="end"
              fill={cmpAccent}
              className="font-mono text-[9.5px] font-semibold"
            >
              {compare.id} · {compare.profile.sem2Grade.toFixed(1)}
            </text>
          </g>
        )}

        <motion.line
          key={`${s.id}-line`}
          initial={{ opacity: 0.4 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
          x1={x1}
          y1={y1}
          x2={x2}
          y2={y2}
          stroke={accent}
          strokeWidth={2.75}
          strokeLinecap="round"
        />

        <circle cx={x1} cy={y1} r={4.5} fill={accent} stroke={SURFACE.card} strokeWidth={1.8} />
        <circle cx={x2} cy={y2} r={5} fill={accent} stroke={INK.primary} strokeWidth={1.6} />

        <text
          x={x1 - 10}
          y={y1 - 2}
          textAnchor="end"
          fill={INK.primary}
          className="font-mono text-[11px] font-semibold"
        >
          {p.sem1Grade.toFixed(1)}
        </text>
        <text
          x={x1 - 10}
          y={y1 + 10}
          textAnchor="end"
          fill={INK.muted}
          className="font-mono text-[9.5px]"
        >
          {p.sem1Approved}/{p.sem1Enrolled} u
        </text>

        <text
          x={x2 - 8}
          y={activeS2LabelY}
          textAnchor="end"
          className="font-mono text-[11px] font-semibold"
          fill={accent}
        >
          {p.sem2Grade.toFixed(1)} ({p.sem2Approved}/{p.sem2Enrolled} u)
        </text>

        <text
          x={x1}
          y={14}
          textAnchor="middle"
          fill={INK.primary}
          className="font-mono text-[10px] font-semibold"
        >
          SEM 1
        </text>
        <text
          x={x2}
          y={14}
          textAnchor="middle"
          fill={INK.primary}
          className="font-mono text-[10px] font-semibold"
        >
          SEM 2
        </text>
      </svg>

      {compare && (
        <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-2 font-mono text-[11px] tnum">
          <span className="inline-flex items-center gap-1.5 text-catboost">
            <svg width={18} height={10} viewBox="0 0 18 10" aria-hidden="true" className="shrink-0">
              <line x1={1} y1={5} x2={17} y2={5} stroke={cmpAccent} strokeWidth={2} strokeDasharray="5 3" />
              <polygon points="9,2 12,5 9,8 6,5" fill={cmpAccent} />
            </svg>
            vs {compare.id} ({compare.trueClass}) · Δ pass{" "}
            {p.overallPassRatePct - compare.profile.overallPassRatePct >= 0 ? "+" : ""}
            {(p.overallPassRatePct - compare.profile.overallPassRatePct).toFixed(0)} pp · Δ S2{" "}
            {p.sem2Grade - compare.profile.sem2Grade >= 0 ? "+" : ""}
            {(p.sem2Grade - compare.profile.sem2Grade).toFixed(1)}
          </span>
          <button
            type="button"
            onClick={onClearCompare}
            className="print-hide cursor-pointer text-ink underline underline-offset-2 hover:text-catboost"
          >
            Clear
          </button>
        </div>
      )}
    </div>
  );
}

function ProbBar({ probs }: { probs: readonly number[] }) {
  return (
    <div className="flex h-7 w-full overflow-hidden rounded-sm border border-line bg-bg-2">
      {CLASSES.map((c, i) => (
        <motion.div
          key={c}
          initial={false}
          animate={{ width: `${probs[i] * 100}%` }}
          transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
          className="relative flex items-center justify-center overflow-hidden"
          style={{ background: CLASS_META[c].color }}
          title={`${CLASS_META[c].label}: ${(probs[i] * 100).toFixed(1)}%`}
        >
          {probs[i] >= 0.14 && (
            <span className="font-mono text-[11px] font-medium whitespace-nowrap text-white tnum">
              {Math.round(probs[i] * 100)}%
            </span>
          )}
        </motion.div>
      ))}
    </div>
  );
}

function Detail({
  s,
  index,
  total,
  compareId,
  onChangeCompareId,
  onPrev,
  onNext,
  onJumpSpecimen,
}: {
  s: Specimen;
  index: number;
  total: number;
  compareId: string;
  onChangeCompareId: (id: string) => void;
  onPrev: () => void;
  onNext: () => void;
  onJumpSpecimen: (id: string, category: SpecimenCategory) => void;
}) {
  const [copiedSummary, setCopiedSummary] = useState(false);
  const p = s.profile;
  const trueClass = s.trueClass as OutcomeClass;
  const verdicts = MODELS.map((m) => s.preds[m] === s.trueClass);
  const correct = verdicts.filter(Boolean).length;
  const otherMatch = HOLDOUT_SPECIMENS.find(
    (x) => x.id === s.id && x.category !== s.category,
  );
  const otherCatLabel = otherMatch
    ? (CATS.find((c) => c.value === otherMatch.category)?.label ?? otherMatch.category)
    : null;

  const compareSpecimen = useMemo(
    () => (compareId && compareId !== s.id ? UNIQUE_SPECIMENS.find((x) => x.id === compareId) ?? null : null),
    [compareId, s.id],
  );

  const consensusLabel =
    correct === 3 ? "3/3 correct" : correct === 0 ? "0/3 missed" : `${correct}/3 correct`;

  const copyDossier = async () => {
    const lines = [
      `- **Beacon Holdout Dossier | Student ${s.id}** (Observed: \`${s.trueClass}\`, Category: ${s.category})`,
      `- Academic signals: Overall pass rate \`${p.overallPassRatePct.toFixed(1)}%\` · S1 ${p.sem1Approved}/${p.sem1Enrolled} u (${p.sem1Grade.toFixed(1)}/20) → S2 ${p.sem2Approved}/${p.sem2Enrolled} u (${p.sem2Grade.toFixed(1)}/20) · Tuition: ${p.tuitionUpToDate ? "Up to date" : "Overdue"} · Age: ${p.age}`,
      `- Model verdicts (${consensusLabel}): ${MODELS.map((m) => `${m}→${s.preds[m]} (${Math.round(Math.max(...s.probs[m]) * 100)}%)`).join(" · ")}`,
    ];
    if (compareSpecimen) {
      lines.push(
        `- Overlay comparison vs Student ${compareSpecimen.id} (${compareSpecimen.trueClass}): Δ pass rate ${(p.overallPassRatePct - compareSpecimen.profile.overallPassRatePct) >= 0 ? "+" : ""}${(p.overallPassRatePct - compareSpecimen.profile.overallPassRatePct).toFixed(1)} pp · Δ S2 grade ${(p.sem2Grade - compareSpecimen.profile.sem2Grade) >= 0 ? "+" : ""}${(p.sem2Grade - compareSpecimen.profile.sem2Grade).toFixed(1)}`,
      );
    }
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setCopiedSummary(true);
      showBeaconToast({
        message: `Copied Student ${s.id} dossier (Markdown)`,
        detail: `${consensusLabel} · Observed ${s.trueClass}`,
        tone: "success",
      });
      window.setTimeout(() => setCopiedSummary(false), 1800);
    } catch {
      showBeaconToast({ message: "Clipboard permission unavailable", tone: "error" });
    }
  };

  return (
    <motion.div
      key={`${s.category}-${s.id}`}
      initial={{ opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0, transition: { duration: 0.18, ease: EASE_EDITORIAL } }}
      exit={{ opacity: 0, y: -3, transition: { duration: 0.11, ease: EASE_EDITORIAL } }}
    >
      {/* Dossier header */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line pb-4">
        <div>
          <div className="font-mono text-[11px] tracking-[0.095em] text-ink-3 uppercase">
            Holdout dossier · {index + 1} / {total}
          </div>
          <div className="mt-1 flex flex-wrap items-center gap-3">
            <h3 className="font-display text-3xl font-normal tracking-[-0.02em] text-ink">
              Student {s.id}
            </h3>
            <Badge tone={CLASS_BADGE_TONE[trueClass]}>
              Observed: {CLASS_META[trueClass].label}
            </Badge>
          </div>
        </div>

        <div className="print-hide flex flex-wrap items-center gap-2">
          <div className="relative">
            <label htmlFor="compare-student-select" className="sr-only">
              Compare slope with another holdout student
            </label>
            <select
              id="compare-student-select"
              value={compareSpecimen ? compareSpecimen.id : ""}
              onChange={(e) => onChangeCompareId(e.target.value)}
              className="min-h-11 cursor-pointer rounded-sm border border-line-strong bg-surface px-2.5 py-1.5 font-mono text-base font-medium text-ink-2 transition-colors hover:border-ink hover:text-ink sm:min-h-8 sm:py-1 sm:text-[11px]"
            >
              <option value="">Compare slope…</option>
              {UNIQUE_SPECIMENS.filter((x) => x.id !== s.id).map((x) => (
                <option key={x.id} value={x.id}>
                  vs {x.id} ({x.trueClass}, {x.profile.overallPassRatePct.toFixed(0)}%)
                </option>
              ))}
            </select>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={copyDossier}
            aria-label={`Copy Student ${s.id} dossier summary as Markdown`}
            className="font-mono text-[11px]"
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
          <Button
            variant="secondary"
            size="sm"
            onClick={() => {
              dispatchBeaconAction({
                type: "load-sandbox",
                sourceId: s.id,
                profile: {
                  sem1Enrolled: p.sem1Enrolled,
                  sem1Approved: p.sem1Approved,
                  sem2Enrolled: p.sem2Enrolled,
                  sem2Approved: p.sem2Approved,
                  sem1Grade: p.sem1Grade,
                  sem2Grade: p.sem2Grade,
                  tuitionUpToDate: p.tuitionUpToDate,
                  scholarship: p.scholarship,
                },
              });
              showBeaconToast({
                message: `Loaded Student ${s.id} into Sandbox`,
                detail: `${p.overallPassRatePct.toFixed(0)}% pass rate · Sem-2 ${p.sem2Grade.toFixed(1)}/20`,
                tone: "info",
              });
            }}
          >
            <SlidersHorizontal className="h-3.5 w-3.5 text-ink-2" aria-hidden="true" />
            Test in Sandbox
          </Button>
          <div className="flex items-center gap-1">
            <Button variant="icon" size="sm" onClick={onPrev} aria-label="Previous student">
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button variant="icon" size="sm" onClick={onNext} aria-label="Next student">
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </div>

      {/* Container-adaptive visual dossier: Slopegraph (start) + Archival Ledger (end) */}
      <div className="mt-5 grid gap-5 @2xl:grid-cols-[1.15fr_1fr]">
        <TrajectorySlopegraph
          s={s}
          compare={compareSpecimen}
          onClearCompare={() => onChangeCompareId("")}
        />

        <div className="flex flex-col justify-between rounded-sm border border-line bg-bg/60 p-4">
          <div className="border-b border-line pb-3.5">
            <div className="flex items-baseline justify-between text-xs">
              <span className="font-mono text-[11px] tracking-[0.11em] text-ink-3 uppercase">
                Overall pass rate
              </span>
              <span
                className={cn(
                  "font-display text-2xl font-normal tnum",
                  p.overallPassRatePct >= 75
                    ? "text-graduate"
                    : p.overallPassRatePct <= 50
                      ? "text-dropout"
                      : "text-ink",
                )}
              >
                {p.overallPassRatePct.toFixed(1)}%
              </span>
            </div>
            <div className="relative mt-2 h-2 bg-bg-2">
              <div
                className="h-full"
                style={{
                  width: `${Math.min(100, Math.max(2, p.overallPassRatePct))}%`,
                  background: CLASS_META[trueClass].color,
                }}
              />
              <span
                aria-hidden="true"
                title={`Dropout avg ${DROP_PROF.overallPassRatePct}%`}
                className="absolute top-[-3px] bottom-[-3px] w-[1.5px] bg-dropout/80"
                style={{ left: `${DROP_PROF.overallPassRatePct}%` }}
              />
              <span
                aria-hidden="true"
                title={`Graduate avg ${GRAD_PROF.overallPassRatePct}%`}
                className="absolute top-[-3px] bottom-[-3px] w-[1.5px] bg-graduate/80"
                style={{ left: `${GRAD_PROF.overallPassRatePct}%` }}
              />
            </div>
            <div className="mt-1.5 flex justify-between font-mono text-[11px] text-ink-3 tnum">
              <span>Drop avg {DROP_PROF.overallPassRatePct}%</span>
              <span>Grad avg {GRAD_PROF.overallPassRatePct}%</span>
            </div>
          </div>

          <dl className="mt-2 divide-y divide-line/80 text-xs">
            {[
              {
                k: "Tuition status",
                v: p.tuitionUpToDate ? "Up to date" : "Overdue",
                tone: p.tuitionUpToDate ? "text-graduate" : "text-dropout",
              },
              {
                k: "Scholarship / Debtor",
                v: `${p.scholarship ? "Scholarship" : "No aid"} · ${p.debtor ? "Debtor" : "No debt"}`,
                tone: p.debtor ? "text-dropout" : "text-ink",
              },
              {
                k: "Units passed (S1 / S2)",
                v: `${p.sem1Approved}/${p.sem1Enrolled}  →  ${p.sem2Approved}/${p.sem2Enrolled}`,
                tone: "text-ink",
              },
              {
                k: "Age at enrollment",
                v: `${p.age} yrs`,
                tone: "text-ink",
              },
            ].map((row) => (
              <div key={row.k} className="flex items-baseline justify-between gap-3 py-2">
                <dt className="text-ink-3">{row.k}</dt>
                <dd className={cn("font-mono font-medium tnum", row.tone)}>{row.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* Model posterior consensus */}
      <div className="mt-6">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-line pb-2">
          <div className="flex items-center gap-2.5">
            <span className="font-mono text-[11px] font-semibold tracking-[0.095em] text-ink uppercase">
              Model posteriors
            </span>
            <Badge
              tone={correct === 3 ? "graduate" : correct === 0 ? "dropout" : "enrolled"}
              className="tnum"
            >
              {consensusLabel}
            </Badge>
          </div>
          <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] text-ink-3">
            {CLASSES.map((c) => (
              <span key={c} className="flex items-center gap-1.5">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-xs"
                  style={{ background: CLASS_META[c].color }}
                />
                {c}
              </span>
            ))}
          </div>
        </div>

        <div className="space-y-2.5">
          {MODELS.map((m, i) => {
            const ok = verdicts[i];
            const pr = s.probs[m];
            const splitCase = correct > 0 && correct < 3;
            return (
              <div
                key={m}
                className={cn(
                  "grid items-center gap-2 sm:grid-cols-[100px_1fr_132px] sm:gap-3",
                  splitCase &&
                    (ok
                      ? "border-s-2 border-s-graduate/65 ps-2.5"
                      : "border-s-2 border-s-dropout/75 ps-2.5"),
                )}
              >
                <div className="flex items-center gap-2 text-xs font-medium text-ink">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-xs"
                    style={{ background: MODEL_META[m].color }}
                  />
                  {m}
                </div>
                <ProbBar probs={pr} />
                <div className="flex items-center justify-between gap-2 sm:justify-end">
                  <span
                    className={cn(
                      "inline-flex items-center gap-1 font-mono text-[11px] font-medium",
                      ok ? "text-graduate" : "text-dropout",
                    )}
                  >
                    {ok ? (
                      <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    ) : (
                      <X className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    )}
                    {s.preds[m]}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Editorial takeaway */}
      <Callout tone="ink" className="mt-5">
        {diagnosticTakeaway(s)}
        {otherMatch && otherCatLabel && (
          <>
            {" "}
            <button
              type="button"
              onClick={() => onJumpSpecimen(otherMatch.id, otherMatch.category)}
              className="cursor-pointer font-mono text-[11px] font-medium text-catboost underline underline-offset-2 hover:text-ink"
            >
              Also in {otherCatLabel} →
            </button>
          </>
        )}
      </Callout>
    </motion.div>
  );
}

export function Students() {
  const [cat, setCat] = useState<SpecimenCategory>("blindspot");
  const list = useMemo(() => HOLDOUT_SPECIMENS.filter((s) => s.category === cat), [cat]);
  const [sel, setSel] = useState<string>(list[0].id);
  const [compareId, setCompareId] = useState<string>("");
  const [flash, setFlash] = useState(false);
  const flashTimerRef = useRef<number | null>(null);
  const currentIdx = Math.max(0, list.findIndex((s) => s.id === sel));
  const current = list[currentIdx];

  useEffect(() => {
    const off = onBeaconAction((action) => {
      if (action.type !== "select-student") return;
      const target =
        (action.category
          ? HOLDOUT_SPECIMENS.find((s) => s.id === action.id && s.category === action.category)
          : undefined) ?? HOLDOUT_SPECIMENS.find((s) => s.id === action.id);
      if (!target) return;
      setCat(target.category);
      setSel(target.id);
      setFlash(true);
      if (flashTimerRef.current) window.clearTimeout(flashTimerRef.current);
      flashTimerRef.current = window.setTimeout(() => setFlash(false), 1600);
      document.getElementById("students")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    return () => {
      off();
      if (flashTimerRef.current) window.clearTimeout(flashTimerRef.current);
    };
  }, []);

  const changeCat = (c: SpecimenCategory) => {
    setCat(c);
    setSel(HOLDOUT_SPECIMENS.find((s) => s.category === c)!.id);
  };

  const step = (delta: number) => {
    const nextIdx = (currentIdx + delta + list.length) % list.length;
    setSel(list[nextIdx].id);
  };

  const handlePanelKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const tag = (e.target as HTMLElement).tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      step(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      step(1);
    }
  };

  const catMeta = CATS.find((c) => c.value === cat)!;

  return (
    <SectionBand id="students" tone="vellum" aria-labelledby="students-title">
      <SectionHeading
        id="students-title"
        index="02"
        kicker="Holdout cases"
        folio="15 Unique Students · 4 Diagnostic Archetypes"
        title="Sixteen holdout cases, scored by all three models."
        lead="Real student trajectories from the 885-record holdout split, from high-grade blind spots to borderline enrollees where architectures split."
      />

      <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
        <Segmented
          ariaLabel="Case category"
          value={cat}
          onChange={changeCat}
          options={CATS.map((c) => ({ value: c.value, label: c.label }))}
        />
        <p className="font-mono text-[11px] text-ink-3">{catMeta.blurb}</p>
      </div>

      <div className="mt-4">
        <FigurePlate
          role="region"
          tabIndex={0}
          onKeyDown={handlePanelKeyDown}
          aria-label="Holdout case browser. Use left and right arrow keys to switch cases."
          className={cn(
            "grid gap-0 transition-shadow duration-200 lg:grid-cols-[240px_1fr]",
            flash && "ring-2 ring-catboost/60",
          )}
        >
          <div className="flex snap-x snap-mandatory gap-1.5 overflow-x-auto border-b border-line bg-bg-2/45 p-3 lg:flex-col lg:overflow-visible lg:border-e lg:border-b-0">
            {list.map((s) => {
              const active = s.id === current.id;
              const color = CLASS_META[s.trueClass as OutcomeClass].color;
              const hits = MODELS.map((m) => s.preds[m] === s.trueClass);
              return (
                /* exception: EX-06 | Inset focus ring on edge-flush case rail button */
                <button
                  key={`${s.category}-${s.id}`}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSel(s.id)}
                  className={cn(
                    "flex shrink-0 snap-start cursor-pointer items-center justify-between gap-3 rounded-sm border px-3 py-2.5 text-start transition-colors duration-150 focus-visible:outline-offset-[-2px]",
                    active
                      ? "border-ink bg-surface text-ink shadow-xs"
                      : "border-transparent text-ink-2 hover:bg-surface/80",
                  )}
                >
                  <span className="flex items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className="h-2.5 w-2.5 shrink-0 rounded-xs"
                      style={{ background: color }}
                    />
                    <span>
                      <span className="block font-mono text-xs font-semibold text-ink">
                        {s.id}
                      </span>
                      <span className="block font-mono text-[11px] text-ink-3 tnum">
                        {s.profile.overallPassRatePct.toFixed(0)}% pass · {s.trueClass}
                      </span>
                    </span>
                  </span>
                  <span
                    className="hidden items-center gap-0.5 lg:flex"
                    title="Model verdicts (CB, XGB, LGB)"
                    aria-hidden="true"
                  >
                    {hits.map((ok, hi) => (
                      <span
                        key={hi}
                        className="h-1.5 w-1.5 rounded-xs"
                        style={{ background: ok ? CLASS_INK.Graduate : CLASS_INK.Dropout }}
                      />
                    ))}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="@container p-5 sm:p-7">
            <AnimatePresence mode="wait">
              <Detail
                s={current}
                index={currentIdx}
                total={list.length}
                compareId={compareId}
                onChangeCompareId={setCompareId}
                onPrev={() => step(-1)}
                onNext={() => step(1)}
                onJumpSpecimen={(id, category) => {
                  setCat(category);
                  setSel(id);
                }}
              />
            </AnimatePresence>
          </div>
        </FigurePlate>
      </div>
    </SectionBand>
  );
}
