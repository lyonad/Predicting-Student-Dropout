"use client";

import { Card, SectionBand } from "@/components/ui/card";
import { CountUp } from "@/components/ui/count-up";
import { SectionHeading } from "@/components/ui/section-heading";
import { CLASSES, CLASS_META } from "@/lib/beacon";
import { CLASS_INK, DARK_ACCENT, MODEL_INK } from "@/lib/tokens";
import { TIER_EMPIRICAL } from "@/data/extractedData";

const META = {
  tier1: {
    tag: "Tier 01 · Urgent",
    short: "Tier 1",
    title: "Advisor review",
    rule: "Passed ≤ 50% of enrolled units",
    action: "Immediate advisor outreach and remedial counselling.",
    accent: CLASS_INK.Dropout,
    darkAccent: DARK_ACCENT.crimson,
  },
  tier2: {
    tag: "Tier 02 · Financial",
    short: "Tier 2",
    title: "Financial aid review",
    rule: "Passing, but tuition is overdue",
    action: "Emergency aid and flexible payment plans before registration holds.",
    accent: MODEL_INK.XGBoost,
    darkAccent: DARK_ACCENT.orange,
  },
  tier3: {
    tag: "Tier 03 · Pacing",
    short: "Tier 3",
    title: "Academic coaching",
    rule: "Sem-2 grade 10–12 / 20",
    action: "Reduced-load pacing for students hovering just above 10/20.",
    accent: CLASS_INK.Enrolled,
    darkAccent: DARK_ACCENT.amber,
  },
  low_risk: {
    tag: "Watch · Routine",
    short: "Routine",
    title: "Routine monitoring",
    rule: "Remaining holdout records",
    action: "Standard check-ins; re-score automatically each term.",
    accent: CLASS_INK.Graduate,
    darkAccent: DARK_ACCENT.muted,
  },
} as const;

export function Playbook() {
  const flaggedTiers = TIER_EMPIRICAL.filter((t) => t.id !== "low_risk");
  const flaggedStudents = flaggedTiers.reduce((a, t) => a + t.total, 0);
  const flaggedDropouts = flaggedTiers.reduce((a, t) => a + t.dropout, 0);
  const totalStudents = TIER_EMPIRICAL.reduce((a, t) => a + t.total, 0);
  const totalDropouts = TIER_EMPIRICAL.reduce((a, t) => a + t.dropout, 0);

  return (
    <SectionBand id="playbook" tone="vellum" aria-labelledby="playbook-title">
      <SectionHeading
        id="playbook-title"
        index="08"
        kicker="Intervention playbook"
        folio="Tiers 1–3 + Routine Watch · N = 885"
        title="Three-tier outreach rules measured on the holdout set."
        lead="Observable academic and tuition triggers map directly to advising triage, audited empirically across all 885 held-out students."
      />

      {/* exception: EX-03 | Inverted dark archival climax plate highlighting 87.0% Tier 1-3 capture */}
      <div className="ink-climax mt-10 rounded-sm border border-ink-border bg-ink-bg p-5 text-ink-fg shadow-xs sm:p-7 lg:p-8">
        <div className="grid gap-6 md:grid-cols-12 md:items-center">
          <div className="md:col-span-4">
            <div className="font-mono text-[11px] tracking-[0.095em] text-ink-fg-muted uppercase">
              Tier 1–3 dropout capture
            </div>
            <div className="font-display mt-1.5 text-5xl leading-none font-normal tracking-[-0.025em] text-ink-accent-emerald tnum sm:text-6xl">
              <CountUp to={(flaggedDropouts / totalDropouts) * 100} decimals={1} suffix="%" />
            </div>
            <div className="mt-1.5 font-mono text-[11px] text-ink-fg-2 tnum">
              {flaggedDropouts} of {totalDropouts} observed dropouts
            </div>
          </div>

          <div className="space-y-4 md:col-span-8 md:border-s md:border-ink-border md:ps-7">
            <p className="text-sm leading-relaxed text-ink-fg-2 sm:text-[15px]">
              Tiers 1–3 span{" "}
              <strong className="font-medium text-ink-fg tnum">
                {((flaggedStudents / totalStudents) * 100).toFixed(0)}%
              </strong>{" "}
              of the holdout cohort ({flaggedStudents} of {totalStudents} students) while capturing
              nearly nine in ten withdrawals, concentrating advising capacity on transparent,
              auditable rules.
            </p>

            {/* Share-of-all-284-dropouts proportional breakdown bar | wraps cleanly at 390px */}
            <div>
              <div className="mb-1.5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 font-mono text-[11px] tracking-[0.07em] text-ink-fg-muted uppercase">
                <span>Share of all {totalDropouts} dropouts by tier</span>
                <span className="tnum">N_dropout = {totalDropouts}</span>
              </div>
              <div className="flex h-2.5 overflow-hidden rounded-xs bg-ink-surface-2">
                {TIER_EMPIRICAL.map((t) => {
                  const share = (t.dropout / totalDropouts) * 100;
                  return (
                    <div
                      key={t.id}
                      style={{ width: `${share}%`, background: META[t.id].darkAccent }}
                      title={`${META[t.id].short}: ${t.dropout} dropouts (${share.toFixed(1)}%)`}
                    />
                  );
                })}
              </div>
              <div className="mt-2.5 flex flex-wrap gap-x-5 gap-y-1.5 font-mono text-[11px] tnum">
                {TIER_EMPIRICAL.map((t) => {
                  const share = (t.dropout / totalDropouts) * 100;
                  return (
                    <span
                      key={t.id}
                      className="inline-flex items-center gap-1.5 text-ink-fg-2"
                    >
                      <span
                        aria-hidden="true"
                        className="h-2 w-2 rounded-xs"
                        style={{ background: META[t.id].darkAccent }}
                      />
                      {META[t.id].short}: <b className="text-ink-fg">{t.dropout}</b> (
                      {share.toFixed(0)}%)
                    </span>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-7 mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-ink-3">
        <span className="font-mono text-[11px] tracking-[0.1em] uppercase">
          Outcome composition per tier (holdout N = {totalStudents})
        </span>
        <div className="flex flex-wrap items-center gap-4">
          {CLASSES.map((c) => (
            <span key={c} className="flex items-center gap-1.5">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-xs"
                style={{ background: CLASS_META[c].color }}
              />
              {CLASS_META[c].label}
            </span>
          ))}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {TIER_EMPIRICAL.map((t) => {
          const m = META[t.id];
          const parts = [
            { c: "Dropout", v: t.dropoutRatePct },
            { c: "Enrolled", v: t.enrolledRatePct },
            { c: "Graduate", v: t.graduateRatePct },
          ] as const;
          return (
            <Card
              key={t.id}
              padding="md"
              className="grid h-full grid-rows-[auto_auto_auto_1fr] sm:row-span-4 sm:grid-rows-subgrid sm:gap-y-0"
              style={{ borderTopWidth: "3px", borderTopColor: m.accent }}
            >
              <div>
                <span
                  className="font-mono text-[11px] font-semibold tracking-[0.09em] uppercase"
                  style={{ color: m.accent }}
                >
                  {m.tag}
                </span>
                <h3 className="font-display mt-2 text-xl font-normal text-ink">{m.title}</h3>
                <p className="mt-1 font-mono text-[11px] text-ink-3">{m.rule}</p>
              </div>

              <div className="mt-5 flex items-end justify-between gap-2">
                <div>
                  <div
                    className="font-display text-3xl font-normal tracking-[-0.02em] tnum xl:text-4xl"
                    style={{ color: m.accent }}
                  >
                    <CountUp to={t.dropoutRatePct} decimals={1} suffix="%" />
                  </div>
                  <div className="text-[11px] text-ink-3">dropout rate</div>
                </div>
                <div className="text-end">
                  <div className="font-mono text-base font-medium text-ink tnum">
                    n = {t.total}
                  </div>
                  <div className="text-[11px] text-ink-3">{t.sharePct.toFixed(1)}% cohort</div>
                </div>
              </div>

              <div className="mt-4">
                <div className="flex h-2 overflow-hidden bg-bg-2">
                  {parts.map((p) => (
                    <div
                      key={p.c}
                      style={{ width: `${p.v}%`, background: CLASS_META[p.c].color }}
                      title={`${p.c}: ${p.v}%`}
                    />
                  ))}
                </div>
                <div className="mt-1.5 flex justify-between font-mono text-[11px] tnum">
                  {parts.map((p) => (
                    <span key={p.c} style={{ color: CLASS_META[p.c].color }}>
                      {p.v.toFixed(0)}%
                    </span>
                  ))}
                </div>
              </div>

              <p className="mt-4 border-t border-line pt-3.5 text-xs leading-relaxed text-ink-2 sm:text-[13px]">
                {m.action}
              </p>
            </Card>
          );
        })}
      </div>

      <p className="mt-4 text-center font-mono text-[11px] text-ink-3">
        Illustrative policy thresholds | validate and recalibrate locally before operational
        enforcement.
      </p>
    </SectionBand>
  );
}
