"use client";

import { ArrowRight, ArrowUpRight, RotateCw } from "lucide-react";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { FlowCanvas } from "@/components/hero/flow-canvas";
import { CLASS_META, PUBLICATION, type OutcomeClass } from "@/lib/beacon";
import { CLASS_DISTRIBUTION, COHORT_PROFILE, MASTER_METRICS } from "@/data/extractedData";
import { cn } from "@/lib/utils";

export function Hero() {
  const [hoverCls, setHoverCls] = useState<OutcomeClass | null>(null);
  const [pinnedCls, setPinnedCls] = useState<OutcomeClass | null>(null);
  const [replayNonce, setReplayNonce] = useState(0);
  const [liveStatus, setLiveStatus] = useState("");
  const mobileLegendRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const activeCls = hoverCls ?? pinnedCls;

  const full = CLASS_DISTRIBUTION.full.classes;
  const fullTotal = CLASS_DISTRIBUTION.full.total;
  const testTotal = CLASS_DISTRIBUTION.test.total;
  const cat = MASTER_METRICS.CatBoost;
  const xgb = MASTER_METRICS.XGBoost;

  const lanes = [
    { key: "Graduate" as const, short: "Graduate", data: full.find((c) => c.cls === "Graduate")! },
    { key: "Enrolled" as const, short: "Enrolled", data: full.find((c) => c.cls === "Enrolled")! },
    { key: "Dropout" as const, short: "Dropout", data: full.find((c) => c.cls === "Dropout")! },
  ];

  const activeProfile = activeCls ? COHORT_PROFILE.find((c) => c.cls === activeCls) : null;

  const handleHover = (cls: OutcomeClass | null) => {
    setHoverCls(cls);
  };

  const togglePin = (cls: OutcomeClass) => {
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

  const handleMobileLegendKeyDown = (idx: number, e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      mobileLegendRefs.current[(idx + 1) % lanes.length]?.focus();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      mobileLegendRefs.current[(idx + lanes.length - 1) % lanes.length]?.focus();
    } else if (e.key === "Home") {
      e.preventDefault();
      mobileLegendRefs.current[0]?.focus();
    } else if (e.key === "End") {
      e.preventDefault();
      mobileLegendRefs.current[lanes.length - 1]?.focus();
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
      href: "#arena",
    },
    {
      value: xgb.rocAuc.toFixed(4),
      label: "Peak macro ROC-AUC",
      sub: "XGBoost · one-vs-rest ranking",
      href: "#arena",
    },
    {
      value: testTotal.toLocaleString("en-US"),
      label: "Sealed holdout students",
      sub: "Stratified 20% split · seed 42",
      href: "#radar",
    },
    {
      value: `${cat.inferTimeMean.toFixed(4)} ms`,
      label: "Batch scoring latency",
      sub: "Per student · 2.8× faster than XGB",
      href: "#arena",
    },
  ];

  return (
    <section id="top" className="relative scroll-mt-16 overflow-x-clip">
      {/* Architectural drafting backdrop: hairline graph grid + slow orbital compass arcs in outer margins */}
      <div
        aria-hidden="true"
        className="print-hide pointer-events-none absolute inset-0 overflow-hidden select-none"
      >
        <div className="hero-blueprint-grid absolute inset-0" />
        <svg
          viewBox="0 0 1920 920"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          className="absolute inset-0 h-full w-full"
        >
          {/* Subtle 1280px reading-sheet vertical margin rails on wide viewports */}
          <line x1="320" y1="0" x2="320" y2="920" stroke="var(--line)" strokeWidth="1" opacity="0.65" />
          <line x1="1600" y1="0" x2="1600" y2="920" stroke="var(--line)" strokeWidth="1" opacity="0.65" />

          {/* Left outer margin: concentric compass & slowly rotating orbital arc */}
          <g stroke="var(--line-strong)">
            <circle cx="96" cy="460" r="220" strokeWidth="1" opacity="0.45" />
            <circle
              cx="96"
              cy="460"
              r="320"
              strokeWidth="1"
              strokeDasharray="4 7"
              opacity="0.62"
              className="hero-orbit-cw"
            />
            <circle cx="96" cy="460" r="430" strokeWidth="0.9" opacity="0.32" />
          </g>

          {/* Right outer margin: counter-rotating orbital compass arcs */}
          <g stroke="var(--line-strong)">
            <circle cx="1824" cy="420" r="205" strokeWidth="1" opacity="0.42" />
            <circle
              cx="1824"
              cy="420"
              r="310"
              strokeWidth="1"
              strokeDasharray="5 8"
              opacity="0.6"
              className="hero-orbit-ccw"
            />
            <circle cx="1824" cy="420" r="435" strokeWidth="0.9" opacity="0.3" />
          </g>

          {/* Large subtle sweeping tangent meridian */}
          <circle
            cx="960"
            cy="1180"
            r="960"
            stroke="var(--line-strong)"
            strokeWidth="0.85"
            strokeDasharray="2 6"
            opacity="0.34"
          />

          {/* Cartographic registration crosshairs (+) in outer margins */}
          <g stroke="var(--ink-3)" strokeWidth="1" opacity="0.35">
            <path d="M144 184v12M138 190h12" />
            <path d="M144 724v12M138 730h12" />
            <path d="M1776 184v12M1770 190h12" />
            <path d="M1776 724v12M1770 730h12" />
          </g>
        </svg>
      </div>

      <div className="hero-section relative z-10 mx-auto flex max-w-[1280px] flex-col px-4 pt-4 pb-8 sm:px-6 sm:pt-5 sm:pb-10 lg:min-h-[min(calc(100svh-3.5rem),980px)] lg:justify-between lg:px-8 lg:pt-6 lg:pb-8 xl:pt-7 xl:pb-10 print:min-h-0">
      {/* Classic publication folio masthead (crisp hairline rules, generous spacing) */}
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-t border-ink/85 border-b border-line py-2 font-mono text-[11px] tracking-[0.065em] text-ink-3 uppercase">
        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 sm:gap-x-2.5">
          <span className="font-semibold text-ink">{PUBLICATION.journalShort}</span>
          <span aria-hidden="true">·</span>
          <span>
            Vol.&nbsp;{PUBLICATION.volume}, No.&nbsp;{PUBLICATION.issue} (
            {PUBLICATION.month.slice(0, 3)}&nbsp;{PUBLICATION.year}) · pp.&nbsp;{PUBLICATION.pages}
          </span>
          <span aria-hidden="true" className="hidden sm:inline">
            ·
          </span>
          {/* exception: EX-05 | Inline masthead DOI link uses 24px WCAG 2.2 AA target spacing */}
          <a
            href={PUBLICATION.doiUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex min-h-6 items-center gap-0.5 py-0.5 tracking-[0.015em] text-ink-2 normal-case underline decoration-line-strong underline-offset-4 transition-colors hover:text-ink hover:decoration-ink"
          >
            doi:{PUBLICATION.doi}
            <span className="sr-only"> (opens in new tab)</span>
            <ArrowUpRight
              className="h-3 w-3 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
        <div className="hidden tnum md:block">
          Portalegre Cohort · N&nbsp;=&nbsp;{fullTotal.toLocaleString("en-US")} ·{" "}
          {PUBLICATION.license}
        </div>
      </div>

      {/* exception: EX-01 | Asymmetric 42/58 open-canvas spread vertically centered inside the first viewport */}
      <div className="hero-spread my-auto grid items-start gap-7 py-6 sm:gap-8 sm:py-8 lg:grid-cols-12 lg:items-center lg:gap-10 lg:py-6 xl:gap-14 xl:py-8">
        {/* Left editorial column (5 cols) */}
        <div className="lg:col-span-5">
          <h1 className="hero-title font-display font-display-tight text-[length:var(--text-hero)] leading-[1.04] font-medium tracking-[-0.028em] text-balance text-ink">
            Predicting student dropout before year two.
          </h1>

          {/* Restrained journal byline (no decorative vertical accent bar) */}
          <div className="hero-meta mt-4 space-y-0.5 xl:mt-5">
            <div className="font-mono text-[11px] font-medium tracking-[0.075em] text-ink uppercase sm:text-[11.5px]">
              {PUBLICATION.authorsShort}
            </div>
            <div className="flex flex-wrap items-baseline gap-x-2 text-[12.5px] text-ink-3 sm:text-[13px]">
              <span>{PUBLICATION.institution}</span>
              <span aria-hidden="true">·</span>
              <a
                href="#publication"
                data-beacon-cta="hero-publication"
                className="inline-flex min-h-6 items-center py-0.5 text-ink-2 underline decoration-line-strong underline-offset-4 transition-colors hover:text-ink hover:decoration-ink"
              >
                Extended companion
              </a>
            </div>
          </div>

          <p className="hero-abstract mt-4 max-w-[46ch] text-[14.5px] leading-[1.64] text-ink-2 sm:text-[15px] xl:mt-5 xl:text-[15.5px] xl:leading-[1.68]">
            A rigorous benchmark of <strong className="font-medium text-ink">CatBoost</strong>,{" "}
            <strong className="font-medium text-ink">XGBoost</strong>, and{" "}
            <strong className="font-medium text-ink">LightGBM</strong> across{" "}
            {fullTotal.toLocaleString("en-US")} undergraduate records from the Polytechnic Institute
            of Portalegre. When predictive accuracy ties within sampling noise, operational speed
            and year-one progression velocity tell the real story.
          </p>

          {/* Editorial CTA hierarchy: one sharp primary action + clean underlined typographic links */}
          <div className="hero-cta mt-5 flex flex-wrap items-center gap-x-5 gap-y-2.5 sm:gap-x-6 xl:mt-7">
            <a
              href="#radar"
              data-beacon-cta="hero-radar"
              className="group inline-flex min-h-11 items-center gap-2 bg-ink px-4 py-2.5 text-[13px] font-medium text-bg transition-colors hover:bg-ink-2 sm:min-h-10 sm:px-5"
            >
              <span>Explore Risk Radar</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
            <a
              href="#arena"
              data-beacon-cta="hero-benchmark"
              className="inline-flex min-h-11 items-center text-[13px] font-medium text-ink underline decoration-line-strong underline-offset-[5px] transition-colors hover:decoration-ink sm:min-h-10"
            >
              Model benchmark
            </a>
            <a
              href={PUBLICATION.pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-beacon-cta="hero-pdf"
              className="group inline-flex min-h-11 items-center gap-1 text-[13px] font-medium text-ink-2 underline decoration-line-strong underline-offset-[5px] transition-colors hover:text-ink hover:decoration-ink sm:min-h-10"
            >
              <span>Read PDF</span>
              <span className="sr-only"> (opens in new tab)</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        {/* Right open-canvas Figure 1 (7 cols): borderless editorial illustration floating on paper */}
        <figure
          id="fig-01"
          className="@container scroll-mt-6 border-t border-ink/85 pt-2.5 lg:col-span-7 xl:pt-3"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div className="text-[12.5px] leading-snug text-ink-2 sm:text-[13px]">
              <span className="font-mono text-[11px] font-semibold tracking-[0.08em] text-ink uppercase">
                Fig. 1.
              </span>{" "}
              <span>First-year cohort flow across {fullTotal.toLocaleString("en-US")} entrants</span>
            </div>
            <div className="flex items-center gap-1 font-mono text-[11px] text-ink-3">
              {activeCls && (
                <button
                  type="button"
                  onClick={clearIsolation}
                  className="me-1 inline-flex cursor-pointer items-center gap-1.5 font-medium text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink"
                >
                  <span>{CLASS_META[activeCls].label}</span>
                  <span aria-hidden="true">·</span>
                  <span>Reset</span>
                </button>
              )}
              <button
                type="button"
                onClick={triggerReplay}
                aria-label="Replay cohort flow animation"
                title="Replay animation"
                className="print-hide inline-grid h-11 w-11 shrink-0 cursor-pointer place-items-center text-ink-3 transition-colors hover:text-ink sm:h-7 sm:w-7"
              >
                <RotateCw
                  key={replayNonce}
                  className={cn("h-3.5 w-3.5", replayNonce > 0 && "fig01-replay-spin")}
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>

          <div className="hero-canvas relative mt-1.5 h-[228px] w-full sm:h-[268px] lg:h-[286px] xl:h-[320px] 2xl:h-[344px]">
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

          {/* Compact mobile-only borderless typographic legend synced 1:1 with FlowCanvas compact (<460px) */}
          <div
            className="mt-2 grid grid-cols-3 gap-2.5 border-t border-line pt-2.5 @[460px]:hidden"
            onMouseLeave={() => handleHover(null)}
          >
            {lanes.map((l, idx) => {
              const meta = CLASS_META[l.key];
              const isSelected = activeCls === l.key;
              const isDimmed = activeCls !== null && !isSelected;
              return (
                <button
                  key={l.key}
                  ref={(el) => {
                    mobileLegendRefs.current[idx] = el;
                  }}
                  type="button"
                  aria-pressed={pinnedCls === l.key}
                  aria-label={`${meta.label}: ${l.data.pct.toFixed(1)}%, ${l.data.count.toLocaleString("en-US")} students`}
                  onFocus={() => handleHover(l.key)}
                  onBlur={() => handleHover(null)}
                  onClick={() => togglePin(l.key)}
                  onKeyDown={(e) => handleMobileLegendKeyDown(idx, e)}
                  className={cn(
                    "min-h-11 cursor-pointer py-1 text-start transition-opacity duration-150",
                    isDimmed && "opacity-40",
                  )}
                >
                  <span
                    className={cn(
                      "block truncate font-mono text-[10px] font-semibold tracking-[0.06em] uppercase",
                      pinnedCls === l.key && "underline underline-offset-4",
                    )}
                    style={{ color: meta.color }}
                  >
                    {l.short}
                  </span>
                  <span className="font-display mt-0.5 block text-[1.15rem] leading-tight font-normal text-ink tnum">
                    {l.data.pct.toFixed(1)}%
                  </span>
                  <span className="block font-mono text-[11px] text-ink-3 tnum">
                    n={l.data.count.toLocaleString("en-US")}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Clean academic figure footnote & live cohort readout (borderless, no shaded box) */}
          <figcaption className="mt-1.5 flex min-h-[26px] items-baseline border-t border-line pt-2">
            <span className="sr-only" aria-live="polite" aria-atomic="true">
              {liveStatus}
            </span>
            {activeProfile ? (
              <div
                key={activeProfile.cls}
                className="fig01-readout-enter flex w-full flex-wrap items-baseline justify-between gap-x-4 gap-y-1 font-mono text-[11px] text-ink-2 tnum sm:text-[11.5px]"
              >
                <span
                  className="font-semibold"
                  style={{ color: CLASS_META[activeProfile.cls].color }}
                >
                  {CLASS_META[activeProfile.cls].label}
                </span>
                <span className="flex flex-wrap items-baseline gap-x-2">
                  <span>
                    Pass <strong className="font-semibold text-ink">{activeProfile.overallPassRatePct}%</strong>{" "}
                    <span aria-hidden="true">·</span> Sem-2{" "}
                    <strong className="font-semibold text-ink">{activeProfile.sem2ApprovedMean}</strong>{" "}
                    units <span aria-hidden="true">·</span> Arrears{" "}
                    <strong className="font-semibold text-ink">{activeProfile.tuitionArrearsPct}%</strong>
                  </span>
                  {pinnedCls && (
                    <span className="hidden text-ink-3 sm:inline">
                      <span aria-hidden="true">·</span> Esc to reset
                    </span>
                  )}
                </span>
              </div>
            ) : (
              <p
                key="resting"
                className="fig01-readout-enter font-display text-[13px] leading-snug text-ink-3 italic sm:text-[13.5px]"
              >
                Select any stream to isolate its cohort profile. 41 predictors across 17 degree
                programmes, zero missing values.
              </p>
            )}
          </figcaption>
        </figure>
      </div>

      {/* Borderless 4-KPI typographic band anchored cleanly to the bottom of the opening viewport */}
      <dl className="hero-ledger mt-2 grid grid-cols-2 gap-x-5 gap-y-6 border-t border-ink/85 border-b border-line py-5 sm:gap-x-8 lg:mt-0 lg:grid-cols-4 lg:gap-x-8 xl:gap-x-10 xl:py-6">
        {ledger.map((item) => (
          <div key={item.label} className="min-w-0">
            <a href={item.href} className="group block">
              <dt className="flex items-baseline justify-between gap-1.5 font-mono text-[10.5px] leading-snug font-medium tracking-[0.07em] text-ink-3 uppercase sm:text-[11px] sm:tracking-[0.08em]">
                <span>{item.label}</span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="reveal-on-fine-hover hidden h-3 w-3 shrink-0 text-ink-3 sm:block"
                />
              </dt>
              <dd className="hero-ledger-val font-display mt-1.5 text-[1.6rem] leading-[1.06] font-normal tracking-[-0.025em] whitespace-nowrap text-ink tnum underline-offset-[5px] group-hover:underline sm:text-[2rem] xl:mt-2 xl:text-[2.25rem]">
                {item.value}
              </dd>
              <div className="mt-1 text-[11.5px] leading-snug text-ink-3 sm:text-[12px]">
                {item.sub}
              </div>
            </a>
          </div>
        ))}
      </dl>
      </div>
    </section>
  );
}
