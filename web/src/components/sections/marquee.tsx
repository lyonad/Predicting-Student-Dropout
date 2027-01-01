"use client";

import { ArrowUpRight } from "lucide-react";
import { MarginPattern } from "@/components/ui/margin-pattern";
import {
  DOMAIN_COLORS,
  dispatchBeaconAction,
  prettyFeature,
  showBeaconToast,
} from "@/lib/beacon";
import { INK } from "@/lib/tokens";
import { FEATURE_IMPORTANCES } from "@/data/extractedData";

const top5 = [...FEATURE_IMPORTANCES]
  .sort((a, b) => b.consensusGain - a.consensusGain)
  .slice(0, 5)
  .map((f, idx) => ({
    rank: String(idx + 1).padStart(2, "0"),
    raw: f.feature,
    label: prettyFeature(f.feature),
    isEngineered: f.isEngineered,
    val: f.consensusGain,
    pct: (f.consensusGain * 100).toFixed(1),
    color: DOMAIN_COLORS[f.domain] ?? INK.muted,
  }));

const maxVal = top5[0]?.val ?? 1;

/**
 * Distinct second editorial band below the fold highlighting the top 5
 * three-model consensus predictors with open, borderless typography.
 */
export function Marquee() {
  return (
    <section
      aria-label="Top consensus predictive signals"
      className="relative overflow-x-clip border-y border-line bg-bg-band py-12 sm:py-14 xl:py-16"
    >
      <MarginPattern variant="marquee" />
      <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap items-baseline justify-between gap-4 border-b border-line pb-3.5 sm:mb-7">
          <div className="space-y-1">
            <div className="font-mono text-[11px] font-semibold tracking-[0.085em] text-ink uppercase">
              Leading retention signals
            </div>
            <p className="text-[13px] text-ink-3">
              Top five predictors ranked by three-model normalized consensus gain across all 41
              features.
            </p>
          </div>
          <a
            href="#drivers"
            className="inline-flex min-h-6 items-center py-1 font-mono text-[11px] font-medium tracking-[0.07em] text-ink uppercase underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-ink"
          >
            Inspect all 41 signals →
          </a>
        </div>

        <ol className="grid grid-cols-1 gap-x-7 gap-y-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 xl:gap-x-8">
          {top5.map((it) => (
            <li key={it.raw}>
              <button
                type="button"
                onClick={() => {
                  dispatchBeaconAction({ type: "select-feature", feature: it.raw });
                  showBeaconToast({
                    message: `Focused signal: ${it.label}`,
                    detail: `#${it.rank} · ${it.pct}% consensus gain`,
                  });
                }}
                className="group block w-full cursor-pointer text-start"
              >
                <div className="flex items-baseline justify-between gap-2 font-mono text-[11px] tnum">
                  <span className="flex items-baseline gap-2">
                    <span className="font-semibold text-ink-3">{it.rank}</span>
                    {it.isEngineered && (
                      <span className="font-display text-[12px] text-engineered italic">
                        Derived
                      </span>
                    )}
                  </span>
                  <span className="inline-flex items-center gap-0.5 text-xs font-semibold text-ink">
                    {it.pct}%
                    <ArrowUpRight
                      aria-hidden="true"
                      className="reveal-on-fine-hover h-3 w-3 text-ink-3"
                    />
                  </span>
                </div>
                <div className="mt-1.5 text-[14px] leading-snug font-medium text-ink underline-offset-4 group-hover:underline">
                  {it.label}
                </div>
                <div className="mt-3 h-[2px] w-full bg-line">
                  <div
                    className="h-full"
                    style={{ width: `${(it.val / maxVal) * 100}%`, background: it.color }}
                  />
                </div>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
