"use client";

import { ArrowUpRight } from "lucide-react";
import { useMemo, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Callout } from "@/components/ui/callout";
import { FigureHeader, FigurePermalink, FigurePlate, SectionBand } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { Segmented } from "@/components/ui/segmented";
import {
  MODELS,
  MODEL_META,
  dispatchBeaconAction,
  prettyFeature,
  showBeaconToast,
} from "@/lib/beacon";
import { ABLATION_RESULTS, FEATURE_IMPORTANCES } from "@/data/extractedData";

type MetricKey = "f1Enrolled" | "f1Macro" | "accuracy" | "f1Weighted";
type FeatureMode = "f41" | "f36";

const METRICS: { value: MetricKey; label: string }[] = [
  { value: "f1Enrolled", label: "Enrolled F1" },
  { value: "f1Macro", label: "Macro F1" },
  { value: "accuracy", label: "Accuracy" },
  { value: "f1Weighted", label: "Weighted F1" },
];

const FEATURE_MODES: { value: FeatureMode; label: string }[] = [
  { value: "f41", label: "41 Engineered (+5 ratios)" },
  { value: "f36", label: "36 Raw baseline" },
];

const FEATURES = [
  { key: "approval_rate_sem1", name: "Sem-1 approval rate", formula: "passed₁ ÷ enrolled₁" },
  { key: "approval_rate_sem2", name: "Sem-2 approval rate", formula: "passed₂ ÷ enrolled₂" },
  { key: "grade_improvement", name: "Grade momentum", formula: "grade₂ − grade₁" },
  { key: "total_approved", name: "Total units passed", formula: "passed₁ + passed₂" },
  {
    key: "overall_pass_rate",
    name: "Overall pass rate",
    formula: "(passed₁ + passed₂) ÷ (enrolled₁ + enrolled₂)",
  },
];

export function Lab() {
  const [mode, setMode] = useState<FeatureMode>("f41");
  const [metric, setMetric] = useState<MetricKey>("f1Enrolled");
  const engineered = mode === "f41";

  const { ranks, topFeature } = useMemo(() => {
    const sorted = [...FEATURE_IMPORTANCES].sort((a, b) => b.consensusGain - a.consensusGain);
    return {
      ranks: Object.fromEntries(sorted.map((f, i) => [f.feature, i + 1])) as Record<string, number>,
      topFeature: sorted[0].feature,
    };
  }, []);

  const rows = MODELS.map((m) => {
    const a = ABLATION_RESULTS[m].f36[metric];
    const b = ABLATION_RESULTS[m].f41[metric];
    return { m, a, b, delta: (b - a) * 100 };
  });
  const allVals = rows.flatMap((r) => [r.a, r.b]);
  const lo = Math.floor((Math.min(...allVals) - 0.05) * 20) / 20;
  const hi = Math.min(1, Math.max(...allVals) + 0.04);
  const best = [...rows].sort((a, b) => b.delta - a.delta)[0];
  const metricLabel = METRICS.find((m) => m.value === metric)!.label;

  return (
    <SectionBand id="lab" tone="paper" rhythm="tight" aria-labelledby="lab-title">
      <SectionHeading
        id="lab-title"
        index="07"
        kicker="Feature ablation"
        folio="36 Raw vs. 41 Engineered · Seed 42 Identical Splits"
        title="What five derived ratios actually add."
        lead="Computed strictly row-wise as alternative representations of existing records (zero external data, zero leakage), lifting Enrolled F1 up to +4.73 pts."
      />

      <div className="mt-10 grid gap-5 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <FigurePlate id="fig-07" className="flex h-full flex-col justify-between p-4 sm:p-6 lg:p-7">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
                <div className="flex items-center gap-1.5">
                  <span className="font-mono text-[11px] font-semibold tracking-[0.095em] text-ink uppercase">
                    Fig. 07 | 36 raw vs. 41 engineered features
                  </span>
                  <FigurePermalink anchorId="fig-07" label="Fig. 07" />
                </div>
                <Segmented
                  size="sm"
                  ariaLabel="Metric"
                  value={metric}
                  onChange={setMetric}
                  options={METRICS}
                />
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <Segmented
                  size="sm"
                  ariaLabel="Feature representation"
                  value={mode}
                  onChange={setMode}
                  options={FEATURE_MODES}
                />
                <span className="font-mono text-[11px] text-ink-3">
                  Black tick = 36-feature raw baseline
                </span>
              </div>

              <div className="mt-6 space-y-5">
                {rows.map((r) => {
                  const v = engineered ? r.b : r.a;
                  const w = ((v - lo) / (hi - lo)) * 100;
                  const baseW = ((r.a - lo) / (hi - lo)) * 100;
                  return (
                    <div key={r.m}>
                      <div className="mb-1.5 flex flex-wrap items-baseline justify-between gap-2">
                        <span className="flex items-center gap-2 text-sm font-medium text-ink">
                          <span
                            aria-hidden="true"
                            className="h-2.5 w-2.5 rounded-xs"
                            style={{ background: MODEL_META[r.m].color }}
                          />
                          {r.m}
                        </span>
                        <span className="flex items-center gap-2.5 font-mono tnum">
                          {engineered && (
                            <>
                              <span className="hidden text-[11px] text-ink-3 sm:inline">
                                {(r.a * 100).toFixed(2)}% →
                              </span>
                              <Badge tone={r.delta >= 0 ? "graduate" : "dropout"} className="tnum">
                                {r.delta >= 0 ? "+" : ""}
                                {r.delta.toFixed(2)} pts
                              </Badge>
                            </>
                          )}
                          <span className="w-16 text-right text-sm font-semibold text-ink">
                            {(v * 100).toFixed(2)}%
                          </span>
                        </span>
                      </div>
                      <div className="relative h-6 overflow-hidden border border-line bg-bg-2">
                        <div
                          className="h-full w-full origin-left transition-transform duration-300 ease-out"
                          style={{
                            transform: `scaleX(${Math.max(0.02, w / 100)})`,
                            background: MODEL_META[r.m].color,
                          }}
                        />
                        {engineered && (
                          <span
                            aria-hidden="true"
                            className="absolute inset-y-0 w-[2px] bg-ink"
                            style={{ left: `${baseW}%` }}
                            title={`36-feature baseline: ${(r.a * 100).toFixed(2)}%`}
                          />
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <Callout tone={engineered ? "graduate" : "ink"} className="mt-6">
              {engineered ? (
                <>
                  Peak {metricLabel} lift:{" "}
                  <strong className="font-semibold text-graduate tnum">
                    {best.delta >= 0 ? "+" : ""}
                    {best.delta.toFixed(2)} pts
                  </strong>{" "}
                  on <strong className="font-medium text-ink">{best.m}</strong>.
                </>
              ) : (
                <>
                  Showing raw <strong className="font-medium text-ink">36-feature baseline</strong>{" "}
                  for {metricLabel}.
                </>
              )}
            </Callout>
          </FigurePlate>
        </div>

        <div className="lg:col-span-5">
          <FigurePlate className="flex h-full flex-col justify-between">
            <div>
              <FigureHeader
                anchorId="table-03"
                label="Table 03"
                title="Derived progression ratios"
                meta="5 row-wise ratios"
              />
              <ul className="divide-y divide-line">
                {FEATURES.map((f) => (
                  <li key={f.key}>
                    <button
                      type="button"
                      onClick={() => {
                        dispatchBeaconAction({ type: "select-feature", feature: f.key });
                        showBeaconToast({
                          message: `Focused signal: ${f.name}`,
                          detail: `Rank #${ranks[f.key]} of 41 · ${f.formula}`,
                          tone: "info",
                        });
                      }}
                      className="group flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-bg-2/45"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 font-display text-base font-medium text-ink group-hover:underline">
                          <span>{f.name}</span>
                          <ArrowUpRight
                            aria-hidden="true"
                            className="reveal-on-fine-hover h-3.5 w-3.5 text-ink-3"
                          />
                        </div>
                        <code className="mt-0.5 block truncate font-mono text-[11px] text-engineered">
                          {f.formula}
                        </code>
                      </div>
                      <div className="shrink-0 text-right">
                        <div className="font-display text-2xl font-normal text-ink tnum">
                          #{ranks[f.key]}
                        </div>
                        <div className="font-mono text-[11px] text-ink-3">of 41</div>
                      </div>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <p className="border-t border-line bg-bg-2/45 px-5 py-3 font-mono text-[11px] text-ink-3">
              Consensus gain rank across all 3 models · &ldquo;{prettyFeature(topFeature)}&rdquo;
              leads #1.
            </p>
          </FigurePlate>
        </div>
      </div>
    </SectionBand>
  );
}
