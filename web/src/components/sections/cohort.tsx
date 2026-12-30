"use client";

import { useMemo, useState } from "react";
import { Card, FigureHeader, FigurePlate, SectionBand } from "@/components/ui/card";
import { CountUp } from "@/components/ui/count-up";
import { SectionHeading } from "@/components/ui/section-heading";
import { CLASS_META, type OutcomeClass } from "@/lib/beacon";
import { INK } from "@/lib/tokens";
import { CLASS_DISTRIBUTION, COHORT_PROFILE, FEATURE_IMPORTANCES } from "@/data/extractedData";
import { cn } from "@/lib/utils";

const ORDER: OutcomeClass[] = ["Graduate", "Enrolled", "Dropout"];

function Waffle({
  active,
  locked,
  onHover,
  onToggleLock,
}: {
  active: OutcomeClass | null;
  locked: OutcomeClass | null;
  onHover: (cls: OutcomeClass | null) => void;
  onToggleLock: (cls: OutcomeClass) => void;
}) {
  const dist = CLASS_DISTRIBUTION.full.classes;

  // Largest-remainder rounding so the 10x10 grid always sums to exactly 100.
  const counts = useMemo(() => {
    const raw = ORDER.map((c) => dist.find((d) => d.cls === c)!.pct);
    const floor = raw.map(Math.floor);
    let left = 100 - floor.reduce((a, b) => a + b, 0);
    const order = raw
      .map((r, i) => [r - Math.floor(r), i] as const)
      .sort((a, b) => b[0] - a[0]);
    for (const [, i] of order) {
      if (left-- > 0) floor[i]++;
    }
    return floor;
  }, [dist]);

  const dots = useMemo(
    () => ORDER.flatMap((c, i) => Array.from({ length: counts[i] }, () => c)),
    [counts],
  );

  return (
    <div className="grid items-center gap-8 md:grid-cols-[minmax(0,268px)_1fr]">
      {/* Decorative pointer-interactive waffle grid; keyboard/SR interface is the adjacent legend list */}
      <div
        className="mx-auto grid w-full max-w-[268px] grid-cols-10 gap-1.5 sm:gap-2"
        onMouseLeave={() => onHover(null)}
        aria-hidden="true"
      >
        {dots.map((c, i) => {
          const dimmed = active !== null && active !== c;
          const highlighted = active === c;
          return (
            <span
              key={i}
              role="presentation"
              onPointerEnter={(e) => {
                if (e.pointerType !== "touch") onHover(c);
              }}
              onClick={() => onToggleLock(c)}
              className="block aspect-square cursor-pointer transition-[opacity,transform] duration-150 ease-out"
              style={{
                background: CLASS_META[c].color,
                opacity: dimmed ? 0.14 : 1,
                transform: highlighted ? "scale(1.07)" : "scale(1)",
                outline: highlighted ? `1.5px solid ${INK.primary}` : "none",
                outlineOffset: highlighted ? "1px" : "0px",
              }}
            />
          );
        })}
      </div>

      <ul
        className="divide-y divide-line border-y border-line"
        onMouseLeave={() => onHover(null)}
      >
        {ORDER.map((c) => {
          const d = dist.find((x) => x.cls === c)!;
          const meta = CLASS_META[c];
          const isSelected = locked === c;
          const isActive = active === c;
          const isDimmed = active !== null && !isActive;
          return (
            <li key={c}>
              <button
                type="button"
                aria-pressed={isSelected}
                onPointerEnter={(e) => {
                  if (e.pointerType !== "touch") onHover(c);
                }}
                onFocus={() => onHover(c)}
                onBlur={() => onHover(null)}
                onClick={() => onToggleLock(c)}
                className={cn(
                  "flex w-full cursor-pointer items-center gap-3.5 px-3 py-3.5 text-start transition-[background-color,opacity] duration-150",
                  isActive ? "bg-bg-2/80" : "hover:bg-bg-2/45",
                  isDimmed && "opacity-45",
                )}
              >
                <span
                  aria-hidden="true"
                  className="h-2.5 w-2.5 shrink-0"
                  style={{ background: meta.color }}
                />
                <span className="flex-1">
                  <span className="block text-sm font-medium text-ink">{meta.label}</span>
                  <span className="font-mono text-xs text-ink-3 tnum">
                    n = {d.count.toLocaleString("en-US")}
                  </span>
                </span>
                <span
                  className="font-display text-2xl font-normal tnum sm:text-3xl"
                  style={{ color: meta.color }}
                >
                  {d.pct.toFixed(1)}%
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-ink-3 md:col-span-2">
        <span>1 square ≈ 44 students · linked to Table 01 below</span>
        {locked && (
          <button
            type="button"
            onClick={() => onToggleLock(locked)}
            className="cursor-pointer font-medium text-ink underline underline-offset-2"
          >
            Reset filter ({CLASS_META[locked].label})
          </button>
        )}
      </div>
    </div>
  );
}

type Metric = {
  label: string;
  unit: string;
  deltaTag: string;
  get: (c: (typeof COHORT_PROFILE)[number]) => number;
  decimals: number;
};

const METRICS: Metric[] = [
  {
    label: "Year-one pass rate",
    unit: "%",
    deltaTag: "+56.3 pp Grad vs Drop",
    get: (c) => c.overallPassRatePct,
    decimals: 1,
  },
  {
    label: "Tuition overdue",
    unit: "%",
    deltaTag: "24.8× higher in Dropout",
    get: (c) => c.tuitionArrearsPct,
    decimals: 1,
  },
  {
    label: "Scholarship holders",
    unit: "%",
    deltaTag: "4.0× higher in Graduate",
    get: (c) => c.scholarshipPct,
    decimals: 1,
  },
  {
    label: "Mean age at enrollment",
    unit: " yrs",
    deltaTag: "+4.3 yrs in Dropout",
    get: (c) => c.ageMean,
    decimals: 1,
  },
];

function Contrast({
  active,
  locked,
  onHover,
  onToggleLock,
}: {
  active: OutcomeClass | null;
  locked: OutcomeClass | null;
  onHover: (cls: OutcomeClass | null) => void;
  onToggleLock: (cls: OutcomeClass) => void;
}) {
  return (
    <FigurePlate>
      <FigureHeader
        anchorId="table-01"
        label="Table 01"
        title="Outcome divergence across key indicators"
        meta={
          active
            ? `Highlighted: ${CLASS_META[active].label}`
            : `Full cohort (N = ${CLASS_DISTRIBUTION.full.total.toLocaleString("en-US")})`
        }
      />
      <div className="grid sm:grid-cols-2" onMouseLeave={() => onHover(null)}>
        {METRICS.map((m, mi) => {
          const vals = ORDER.map((cls) => m.get(COHORT_PROFILE.find((p) => p.cls === cls)!));
          const max = Math.max(...vals);
          const cellBorder = cn(
            mi < 2 && "border-b border-line",
            mi === 2 && "border-b border-line sm:border-b-0",
            mi % 2 === 0 ? "sm:border-e sm:border-line sm:pe-7" : "sm:ps-7",
          );
          return (
            <div key={m.label} className={cn("py-5 sm:py-6", cellBorder)}>
              <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-sm font-medium text-ink">{m.label}</h3>
                <span className="font-mono text-[11px] text-ink-3 tnum">{m.deltaTag}</span>
              </div>
              <div className="space-y-2.5">
                {ORDER.map((cls, i) => {
                  const isFocused = active === cls;
                  const isDimmed = active !== null && !isFocused;
                  return (
                    <button
                      key={cls}
                      type="button"
                      aria-pressed={locked === cls}
                      onPointerEnter={(e) => {
                        if (e.pointerType !== "touch") onHover(cls);
                      }}
                      onFocus={() => onHover(cls)}
                      onBlur={() => onHover(null)}
                      onClick={() => onToggleLock(cls)}
                      className={cn(
                        "block min-h-11 w-full cursor-pointer px-1.5 py-2 text-start transition-[opacity,background-color] duration-150 sm:min-h-0 sm:py-1.5",
                        isFocused && "bg-bg-2/80",
                        isDimmed && "opacity-30",
                      )}
                    >
                      <div className="mb-1 flex items-baseline justify-between text-xs">
                        <span className={cn(isFocused ? "font-medium text-ink" : "text-ink-2")}>
                          {CLASS_META[cls].label}
                        </span>
                        <span className="font-mono text-xs font-medium text-ink tnum">
                          {vals[i].toFixed(m.decimals)}
                          {m.unit}
                        </span>
                      </div>
                      <div className="h-2 bg-bg-2">
                        <div
                          className="h-full"
                          style={{
                            width: `${(vals[i] / max) * 100}%`,
                            background: CLASS_META[cls].color,
                          }}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </FigurePlate>
  );
}

export function Cohort() {
  const [hoverCls, setHoverCls] = useState<OutcomeClass | null>(null);
  const [lockedCls, setLockedCls] = useState<OutcomeClass | null>(null);
  const activeCls = hoverCls ?? lockedCls;

  const toggleLock = (cls: OutcomeClass) => {
    setLockedCls((cur) => (cur === cls ? null : cls));
  };

  const dropoutCount =
    CLASS_DISTRIBUTION.full.classes.find((c) => c.cls === "Dropout")?.count ?? 0;
  const engineeredCount = FEATURE_IMPORTANCES.filter((f) => f.isEngineered).length;
  const rawCount = FEATURE_IMPORTANCES.length - engineeredCount;

  const splitRows = ORDER.map((cls) => ({
    cls,
    train: CLASS_DISTRIBUTION.train.classes.find((c) => c.cls === cls)!.count,
    test: CLASS_DISTRIBUTION.test.classes.find((c) => c.cls === cls)!.count,
  }));

  return (
    <SectionBand id="cohort" tone="paper" rhythm="airy" aria-labelledby="cohort-title">
      <SectionHeading
        id="cohort-title"
        index="01"
        kicker="The cohort"
        folio="UCI #697 · Seed 42 · 80/20 Split"
        title="One in three students never finished."
        lead="Polytechnic Institute of Portalegre (Portugal): 4,424 undergraduates across 17 degree programmes, split 80/20 stratified before any feature generation."
      />

      <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <FigurePlate className="h-full">
            <FigureHeader
              anchorId="fig-02"
              label="Fig. 02"
              title="Outcome mix per 100 students"
              meta={activeCls ? CLASS_META[activeCls].label : "100-student unit grid"}
            />
            <div className="py-6">
              <Waffle
                active={activeCls}
                locked={lockedCls}
                onHover={setHoverCls}
                onToggleLock={toggleLock}
              />
            </div>
          </FigurePlate>
        </div>

        <div className="lg:col-span-5">
          <Card padding="lg" className="flex h-full flex-col justify-between border-t-ink/85">
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="font-mono text-[11px] tracking-[0.09em] text-ink-3 uppercase">
                  Observed attrition
                </span>
                <span className="font-mono text-[11px] tracking-[0.07em] text-ink-3 uppercase">
                  Seed 42 · 80/20
                </span>
              </div>
              <div className="mt-2.5 flex items-baseline gap-3">
                <span className="font-display text-[3.85rem] leading-none font-normal tracking-[-0.03em] text-dropout sm:text-[4.5rem]">
                  <CountUp to={dropoutCount} />
                </span>
                <span className="font-mono text-xs text-ink-2">
                  withdrew <span className="text-ink-3">(32.12%)</span>
                </span>
              </div>
            </div>

            <div className="mt-6">
              <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2 font-mono text-[11px] tracking-[0.09em] text-ink-3 uppercase">
                <span>Stratified partition</span>
                <span className="tnum">Train 3,539 / Holdout 885</span>
              </div>
              <table className="w-full border-y border-line font-mono text-xs tnum">
                <caption className="sr-only">
                  Stratified 80/20 train and holdout student counts by outcome class (seed 42)
                </caption>
                <thead>
                  <tr className="border-b border-line text-[11px] tracking-[0.07em] text-ink-3 uppercase">
                    <th scope="col" className="py-2 text-start font-medium">
                      Class
                    </th>
                    <th scope="col" className="py-2 text-end font-medium">
                      Train (80%)
                    </th>
                    <th scope="col" className="py-2 text-end font-medium">
                      Holdout (20%)
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line/70">
                  {splitRows.map((row) => (
                    <tr
                      key={row.cls}
                      className={cn(
                        "transition-opacity duration-150",
                        activeCls && activeCls !== row.cls && "opacity-35",
                      )}
                    >
                      <th scope="row" className="py-2 text-start font-sans text-xs font-medium text-ink">
                        <span className="inline-flex items-center gap-2">
                          <span
                            aria-hidden="true"
                            className="h-2 w-2 rounded-xs"
                            style={{ background: CLASS_META[row.cls].color }}
                          />
                          {CLASS_META[row.cls].label}
                        </span>
                      </th>
                      <td className="py-2 text-end text-ink-2">
                        {row.train.toLocaleString("en-US")}
                      </td>
                      <td className="py-2 text-end font-medium text-ink">
                        {row.test.toLocaleString("en-US")}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <dl className="mt-5 grid grid-cols-3 divide-x divide-line border-t border-line pt-4 text-center">
              {[
                { v: rawCount, l: "Raw vars" },
                { v: engineeredCount, l: "Derived" },
                { v: 17, l: "Degrees" },
              ].map((s) => (
                <div key={s.l} className="px-2">
                  <dd className="font-display text-2xl font-normal text-ink tnum">
                    <CountUp to={s.v} />
                  </dd>
                  <dt className="mt-0.5 font-mono text-[11px] tracking-[0.07em] text-ink-3 uppercase">
                    {s.l}
                  </dt>
                </div>
              ))}
            </dl>
          </Card>
        </div>
      </div>

      <div className="mt-10">
        <Contrast
          active={activeCls}
          locked={lockedCls}
          onHover={setHoverCls}
          onToggleLock={toggleLock}
        />
      </div>
    </SectionBand>
  );
}
