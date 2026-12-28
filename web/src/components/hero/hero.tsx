"use client";

import { ArrowRight, ArrowUpRight, RotateCw } from "lucide-react";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { FlowCanvas } from "@/components/hero/flow-canvas";
import { buttonClasses } from "@/components/ui/button";
import { FigurePermalink, FigurePlate } from "@/components/ui/card";
import { CLASS_META, MODEL_META, PUBLICATION, type OutcomeClass } from "@/lib/beacon";
import { INK } from "@/lib/tokens";
import { CLASS_DISTRIBUTION, COHORT_PROFILE, MASTER_METRICS } from "@/data/extractedData";
import { cn } from "@/lib/utils";

export function Hero() {
  const [hoverCls, setHoverCls] = useState<OutcomeClass | null>(null);
  const [pinnedCls, setPinnedCls] = useState<OutcomeClass | null>(null);
  const [replayNonce, setReplayNonce] = useState(0);
  const [indicatorState, setIndicatorState] = useState<{ idx: number; glide: boolean }>({
    idx: 0,
    glide: false,
  });
  const [liveStatus, setLiveStatus] = useState("");
  const legendBtnRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const activeCls = hoverCls ?? pinnedCls;

  const full = CLASS_DISTRIBUTION.full.classes;
  const fullTotal = CLASS_DISTRIBUTION.full.total;
  const testTotal = CLASS_DISTRIBUTION.test.total;
  const cat = MASTER_METRICS.CatBoost;
  const xgb = MASTER_METRICS.XGBoost;

  const lanes = [
    { key: "Graduate" as const, data: full.find((c) => c.cls === "Graduate")! },
    { key: "Enrolled" as const, data: full.find((c) => c.cls === "Enrolled")! },
    { key: "Dropout" as const, data: full.find((c) => c.cls === "Dropout")! },
  ];

  const laneIdxFor = (cls: OutcomeClass) => lanes.findIndex((l) => l.key === cls);
  const activeProfile = activeCls ? COHORT_PROFILE.find((c) => c.cls === activeCls) : null;

  const syncIndicator = (cls: OutcomeClass | null) => {
    if (!cls) return;
    const nextIdx = laneIdxFor(cls);
    if (nextIdx < 0) return;
    setIndicatorState({ idx: nextIdx, glide: activeCls !== null });
  };

  const handleHover = (cls: OutcomeClass | null) => {
    if (cls) {
      syncIndicator(cls);
    } else if (pinnedCls) {
      const pinIdx = laneIdxFor(pinnedCls);
      if (pinIdx >= 0) setIndicatorState({ idx: pinIdx, glide: true });
    }
    setHoverCls(cls);
  };

  const togglePin = (cls: OutcomeClass) => {
    syncIndicator(cls);
    setPinnedCls((cur) => {
      const next = cur === cls ? null : cls;
      if (next) {
        const lane = lanes.find((l) => l.key === next);
        const prof = COHORT_PROFILE.find((p) => p.cls === next);
        setLiveStatus(
          `Isolated ${CLASS_META[next].label} cohort: ${lane?.data.pct.toFixed(1)}%, ${lane?.data.count.toLocaleString("en-US")} students, ${prof?.overallPassRatePct}% overall pass rate.`,
        );
      } else {
        setLiveStatus(`Reset cohort flow to all ${fullTotal.toLocaleString("en-US")} students.`);
      }
      return next;
    });
  };

  const clearIsolation = () => {
    setPinnedCls(null);
    setHoverCls(null);
    setLiveStatus(`Reset cohort flow to all ${fullTotal.toLocaleString("en-US")} students.`);
  };

  const triggerReplay = () => {
    setReplayNonce((n) => n + 1);
  };

  useEffect(() => {
    if (!pinnedCls) return;
    const onKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") {
        setPinnedCls(null);
        setHoverCls(null);
        setLiveStatus(`Reset cohort flow to all ${fullTotal.toLocaleString("en-US")} students.`);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [pinnedCls, fullTotal]);

  const handleLegendKeyDown = (idx: number, e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      legendBtnRefs.current[(idx + 1) % lanes.length]?.focus();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      legendBtnRefs.current[(idx + lanes.length - 1) % lanes.length]?.focus();
    } else if (e.key === "Home") {
      e.preventDefault();
      legendBtnRefs.current[0]?.focus();
    } else if (e.key === "End") {
      e.preventDefault();
      legendBtnRefs.current[lanes.length - 1]?.focus();
    } else if (e.key === "Escape" && pinnedCls) {
      e.preventDefault();
      clearIsolation();
    }
  };

  const ledger = [
    {
      value: `${(cat.accuracy * 100).toFixed(2)}%`,
      label: "Top holdout accuracy",
      sub: "CatBoost · 3 classes · McNemar p ≥ 0.28",
      color: MODEL_META.CatBoost.color,
      href: "#arena",
    },
    {
      value: xgb.rocAuc.toFixed(4),
      label: "Peak macro ROC-AUC",
      sub: "XGBoost · one-vs-rest ranking",
      color: MODEL_META.XGBoost.color,
      href: "#arena",
    },
    {
      value: testTotal.toLocaleString("en-US"),
      label: "Sealed holdout students",
      sub: "Stratified 20% split · seed 42",
      color: INK.primary,
      href: "#radar",
    },
    {
      value: `${cat.inferTimeMean.toFixed(4)} ms`,
      label: "Batch scoring latency",
      sub: "Per student · 2.8× faster than XGB",
      color: MODEL_META.LightGBM.color,
      href: "#arena",
    },
  ];

  return (
    <section
      id="top"
      className="mx-auto max-w-[1280px] px-4 pt-6 pb-10 sm:px-6 sm:pt-7 sm:pb-12 lg:px-8"
    >
      {/* Broadsheet masthead rule */}
      <div className="double-rule flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 border-b border-line pt-2.5 pb-2.5 font-mono text-[11px] tracking-[0.085em] text-ink-3 uppercase">
        <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className="font-semibold text-ink">{PUBLICATION.journalShort}</span>
          <span aria-hidden="true" className="text-ink-3">
            ·
          </span>
          <span>
            Vol.&nbsp;{PUBLICATION.volume}, No.&nbsp;{PUBLICATION.issue} (
            {PUBLICATION.month.slice(0, 3)}&nbsp;{PUBLICATION.year}) · pp.&nbsp;{PUBLICATION.pages}
          </span>
          <span aria-hidden="true" className="hidden text-ink-3 sm:inline">
            ·
          </span>
          {/* exception: EX-05 | Inline masthead DOI link uses 24px WCAG 2.2 AA target spacing */}
          <a
            href={PUBLICATION.doiUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex min-h-6 items-center gap-0.5 py-1 tracking-[0.02em] text-catboost normal-case underline-offset-4 hover:underline"
          >
            doi:{PUBLICATION.doi}
            <span className="sr-only"> (opens in new tab)</span>
            <ArrowUpRight
              className="h-3 w-3 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </span>
        <span className="hidden tnum md:inline">
          Portalegre Cohort · N&nbsp;=&nbsp;{fullTotal.toLocaleString("en-US")} ·{" "}
          {PUBLICATION.license}
        </span>
      </div>

      {/* exception: EX-01 | Bespoke fluid Hero display lockup & 1280x720 fold framing */}
      <div className="grid items-start gap-8 pt-6 sm:pt-7 lg:grid-cols-12 lg:items-center lg:gap-12">
        <div className="lg:col-span-6">
          <h1 className="font-display font-display-tight text-[length:var(--text-hero)] leading-[1.03] font-normal tracking-[-0.026em] text-balance text-ink">
            Predicting student dropout before{" "}
            <span className="whitespace-nowrap italic">year two.</span>
          </h1>

          {/* Author & institutional provenance */}
          <div className="mt-3.5 border-s-2 border-ink ps-3.5 font-mono text-[11px] leading-relaxed text-ink-3">
            <div className="font-medium text-ink">{PUBLICATION.authorsShort}</div>
            <div className="flex flex-wrap items-center gap-x-2">
              <span>{PUBLICATION.institution}</span>
              <span aria-hidden="true" className="text-ink-3">
                ·
              </span>
              <a
                href="#publication"
                data-beacon-cta="hero-publication"
                className="inline-flex min-h-6 items-center py-0.5 whitespace-nowrap text-catboost underline-offset-4 hover:underline"
              >
                Extended companion
              </a>
            </div>
          </div>

          <p className="mt-4 max-w-[54ch] text-[15px] leading-[1.64] text-ink-2 sm:text-base">
            A rigorous benchmark of <strong className="font-medium text-ink">CatBoost</strong>,{" "}
            <strong className="font-medium text-ink">XGBoost</strong>, and{" "}
            <strong className="font-medium text-ink">LightGBM</strong> across{" "}
            {fullTotal.toLocaleString("en-US")} undergraduate records from the Polytechnic Institute
            of Portalegre. When predictive accuracy ties within sampling noise, operational speed
            and year-one progression velocity tell the real story.
          </p>

          {/* Editorial action bar */}
          <div className="mt-6 flex flex-wrap items-center gap-2.5 sm:gap-3">
            <a
              href="#radar"
              data-beacon-cta="hero-radar"
              className={buttonClasses({ variant: "primary", size: "md", className: "group" })}
            >
              Explore Risk Radar
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
            <a
              href="#arena"
              data-beacon-cta="hero-benchmark"
              className={buttonClasses({ variant: "secondary", size: "md" })}
            >
              Model benchmark
            </a>
            <a
              href={PUBLICATION.pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-beacon-cta="hero-pdf"
              className="group inline-flex min-h-11 items-center gap-1 px-1 text-[13px] font-medium whitespace-nowrap text-catboost underline-offset-4 hover:text-ink hover:underline sm:min-h-10 sm:border-s sm:border-line sm:ps-3.5"
            >
              Read PDF
              <span className="sr-only"> (opens in new tab)</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        {/* Framed Figure 01: Direct-Labeled & Linked-Brushing Cohort Outcome Flow */}
        <figure className="lg:col-span-6">
          <FigurePlate id="fig-01" className="plate-ticks">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-bg-2/45 px-4 py-2 font-mono text-[11px] tracking-[0.09em] text-ink-3 uppercase">
              <span className="font-semibold text-ink">Fig. 01 | First-year cohort flow</span>
              <div className="flex items-center gap-1">
                <span className="me-0.5 tnum">
                  {activeCls ? (
                    <button
                      type="button"
                      onClick={clearIsolation}
                      className="inline-flex cursor-pointer items-center gap-1.5 font-semibold text-ink"
                    >
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-xs"
                        style={{ backgroundColor: CLASS_META[activeCls].color }}
                      />
                      <span>{CLASS_META[activeCls].label}</span>
                      <span aria-hidden="true" className="text-ink-3">
                        ·
                      </span>
                      <span className="underline decoration-line-strong underline-offset-2 hover:decoration-ink">
                        Reset
                      </span>
                    </button>
                  ) : (
                    <>N&nbsp;=&nbsp;{fullTotal.toLocaleString("en-US")}</>
                  )}
                </span>
                <button
                  type="button"
                  onClick={triggerReplay}
                  aria-label="Replay cohort flow animation"
                  title="Replay animation"
                  className="print-hide tactile-press inline-grid h-11 w-11 shrink-0 cursor-pointer place-items-center rounded-sm text-ink-3 transition-colors hover:bg-bg-2 hover:text-ink sm:h-7 sm:w-7"
                >
                  <RotateCw
                    key={replayNonce}
                    className={cn("h-3.5 w-3.5", replayNonce > 0 && "fig01-replay-spin")}
                    aria-hidden="true"
                  />
                </button>
                <FigurePermalink anchorId="fig-01" label="Fig. 01" />
              </div>
            </div>

            <div className="relative h-[248px] w-full bg-surface-canvas sm:h-[278px]">
              <FlowCanvas
                className="block h-full w-full"
                activeClass={activeCls}
                pinnedClass={pinnedCls}
                replayNonce={replayNonce}
                onHoverClass={handleHover}
                onSelectClass={togglePin}
                onClearPin={clearIsolation}
              />
            </div>

            {/* Interactive linked-brushing legend bar with gliding architectural ink rule */}
            <figcaption
              className="relative grid grid-cols-3 divide-x divide-line border-t border-line bg-surface"
              onMouseLeave={() => handleHover(null)}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 z-10 h-[2px] w-1/3"
                style={{
                  backgroundColor: activeCls ? CLASS_META[activeCls].color : "transparent",
                  opacity: activeCls ? 1 : 0,
                  transform: `translateX(${indicatorState.idx * 100}%)`,
                  transitionProperty: indicatorState.glide
                    ? "transform, opacity, background-color"
                    : "opacity, background-color",
                  transitionDuration: "320ms, 180ms, 200ms",
                  transitionTimingFunction: "cubic-bezier(0.19, 1, 0.22, 1), ease, ease",
                }}
              />
              {lanes.map((l, idx) => {
                const meta = CLASS_META[l.key];
                const isSelected = activeCls === l.key;
                const isDimmed = activeCls !== null && !isSelected;
                return (
                  /* exception: EX-06 | Inset focus ring on edge-flush legend cell */
                  <button
                    key={l.key}
                    ref={(el) => {
                      legendBtnRefs.current[idx] = el;
                    }}
                    type="button"
                    aria-pressed={pinnedCls === l.key}
                    onPointerEnter={(e) => {
                      if (e.pointerType !== "touch") handleHover(l.key);
                    }}
                    onFocus={() => handleHover(l.key)}
                    onBlur={() => handleHover(null)}
                    onClick={() => togglePin(l.key)}
                    onKeyDown={(e) => handleLegendKeyDown(idx, e)}
                    className={cn(
                      "cursor-pointer px-2.5 py-2.5 text-start transition-[background-color,opacity] duration-150 focus-visible:outline-offset-[-2px] sm:px-4",
                      isSelected ? "bg-bg-2/80" : "hover:bg-bg-2/45",
                      isDimmed && "opacity-65",
                    )}
                  >
                    <div className="flex items-center gap-1 text-[11px] font-medium text-ink-2 sm:gap-1.5">
                      <span
                        aria-hidden="true"
                        className="h-2 w-2 shrink-0 rounded-xs"
                        style={{ background: meta.color }}
                      />
                      <span className="truncate">{meta.label}</span>
                    </div>
                    <div className="mt-0.5 flex items-baseline justify-between gap-2">
                      <span
                        className="font-display text-lg font-medium tnum sm:text-xl"
                        style={{ color: meta.color }}
                      >
                        {l.data.pct.toFixed(1)}%
                      </span>
                      <span className="hidden font-mono text-[11px] text-ink-3 tnum sm:inline">
                        n={l.data.count.toLocaleString("en-US")}
                      </span>
                    </div>
                  </button>
                );
              })}
            </figcaption>

            {/* Context-sensitive empirical readout ribbon */}
            <div className="flex min-h-[36px] items-center border-t border-line bg-bg/70 px-4 py-1.5 font-mono text-[11px] text-ink-2 tnum">
              <span className="sr-only" aria-live="polite" aria-atomic="true">
                {liveStatus}
              </span>
              {activeProfile ? (
                <div
                  key={activeProfile.cls}
                  className="fig01-readout-enter flex w-full flex-wrap items-center justify-between gap-x-3 gap-y-0.5"
                >
                  <span
                    className="font-semibold"
                    style={{ color: CLASS_META[activeProfile.cls].color }}
                  >
                    {CLASS_META[activeProfile.cls].label}
                  </span>
                  <span className="flex flex-wrap items-center gap-x-1.5">
                    <span>
                      Pass <b className="text-ink">{activeProfile.overallPassRatePct}%</b>{" "}
                      <span aria-hidden="true">·</span> Sem-2{" "}
                      <b className="text-ink">{activeProfile.sem2ApprovedMean}</b> units{" "}
                      <span aria-hidden="true">·</span> Arrears{" "}
                      <b className="text-ink">{activeProfile.tuitionArrearsPct}%</b>
                    </span>
                    {pinnedCls && (
                      <span className="hidden text-ink-3 sm:inline">
                        <span aria-hidden="true">·</span> Esc to reset
                      </span>
                    )}
                  </span>
                </div>
              ) : (
                <div
                  key="resting"
                  className="fig01-readout-enter flex w-full flex-wrap items-center justify-between gap-2 text-ink-3"
                >
                  <span>Select any stream to isolate its cohort profile.</span>
                  <span className="hidden sm:inline">41 predictors · 0 missing</span>
                </div>
              )}
            </div>
          </FigurePlate>
        </figure>
      </div>

      {/* Ruled 4-column Key Findings Ledger | 2x2 on phones, 4-col on desktop; framed inside 1280x720 */}
      <dl className="double-rule mt-7 grid grid-cols-2 border-b border-line-strong sm:mt-8 lg:grid-cols-4">
        {ledger.map((item, i) => (
          <div
            key={item.label}
            className={cn(
              i % 2 === 0 ? "pe-1.5 sm:pe-2" : "border-s border-line ps-1.5 sm:ps-2",
              i >= 2 && "border-t border-line lg:border-t-0",
              i === 0
                ? "lg:ps-0 lg:pe-2"
                : i === 3
                  ? "lg:border-s lg:border-line lg:ps-2 lg:pe-0"
                  : "lg:border-s lg:border-line lg:px-2",
            )}
          >
            <a
              href={item.href}
              className="editorial-rule-hover group block px-2 py-3.5 transition-colors duration-150 hover:bg-surface/80 sm:py-4 lg:px-3"
            >
              <dt className="flex items-start justify-between gap-1.5 text-[11px] leading-snug font-medium text-ink-2 sm:items-center sm:text-xs">
                <span className="flex min-w-0 items-center gap-1.5 sm:gap-2">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 shrink-0 rounded-xs"
                    style={{ background: item.color }}
                  />
                  <span>{item.label}</span>
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="reveal-on-fine-hover hidden h-3.5 w-3.5 shrink-0 text-ink-3 sm:block"
                />
              </dt>
              <dd className="font-display mt-1.5 text-2xl font-normal tracking-[-0.02em] text-ink tnum sm:text-[2.1rem]">
                {item.value}
              </dd>
              <div className="mt-0.5 font-mono text-[11px] leading-snug text-ink-3">{item.sub}</div>
            </a>
          </div>
        ))}
      </dl>
    </section>
  );
}
