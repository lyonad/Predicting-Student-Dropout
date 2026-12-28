"use client";

import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  DOMAIN_COLORS,
  dispatchBeaconAction,
  prettyFeature,
  showBeaconToast,
} from "@/lib/beacon";
import { INK } from "@/lib/tokens";
import { FEATURE_IMPORTANCES } from "@/data/extractedData";
import { cn } from "@/lib/utils";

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
 * Ruled archival signal index band: a hairline-divided broadsheet strip
 * linking directly into each feature's breakdown in #drivers.
 */
export function Marquee() {
  return (
    <section
      aria-label="Top consensus predictive signals"
      className="border-y border-line bg-bg-band"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line py-2.5">
          <span className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.13em] text-ink-3 uppercase">
            <span className="h-1.5 w-1.5 bg-engineered" aria-hidden="true" />
            Leading retention signals · 3-model consensus gain
          </span>
          <a
            href="#drivers"
            className="font-mono text-[11px] tracking-[0.1em] text-ink-2 uppercase underline-offset-4 hover:text-ink hover:underline"
          >
            Inspect all 41 signals →
          </a>
        </div>

        <div className="grid grid-cols-1 divide-y divide-line sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-5 lg:divide-x">
          {top5.map((it, i) => (
            <button
              key={it.raw}
              type="button"
              onClick={() => {
                dispatchBeaconAction({ type: "select-feature", feature: it.raw });
                showBeaconToast({
                  message: `Focused signal: ${it.label}`,
                  detail: `#${it.rank} · ${it.pct}% consensus gain`,
                });
              }}
              className={cn(
                "group cursor-pointer py-3.5 text-left transition-colors duration-150 hover:bg-surface/75",
                i === 0 ? "lg:pr-4" : i === 4 ? "lg:pl-4" : "lg:px-4",
                "sm:px-3",
                i >= 2 && "sm:border-t sm:border-line lg:border-t-0",
                i % 2 === 1 && "sm:border-l sm:border-line lg:border-l",
              )}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <span className="font-mono text-[11px] font-semibold text-ink-3 tnum">
                    #{it.rank}
                  </span>
                  {it.isEngineered && (
                    <Badge tone="engineered" className="px-1.5 py-0 text-[11px]">
                      Ratio
                    </Badge>
                  )}
                </div>
                <span className="inline-flex items-center gap-0.5 font-mono text-xs font-semibold text-ink tnum">
                  {it.pct}%
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-3 w-3 text-ink-3 opacity-0 transition-opacity duration-150 group-hover:opacity-100"
                  />
                </span>
              </div>
              <div className="mt-1 truncate text-[13px] font-medium text-ink group-hover:underline">
                {it.label}
              </div>
              <div className="mt-2 h-[2px] w-full bg-line/70">
                <div
                  className="h-full"
                  style={{ width: `${(it.val / maxVal) * 100}%`, background: it.color }}
                />
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
