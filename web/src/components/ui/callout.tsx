import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

export type CalloutTone =
  | "ink"
  | "dropout"
  | "enrolled"
  | "graduate"
  | "catboost"
  | "xgboost"
  | "lightgbm"
  | "engineered"
  | "dark";

const TONE_MAP: Record<CalloutTone, { wrap: string; kicker: string; body: string }> = {
  ink: {
    wrap: "border-s-2 border-ink bg-surface/80",
    kicker: "text-ink",
    body: "text-ink-2",
  },
  dropout: {
    wrap: "border-s-2 border-dropout bg-dropout/[0.045]",
    kicker: "text-dropout",
    body: "text-ink-2",
  },
  enrolled: {
    wrap: "border-s-2 border-enrolled bg-enrolled/[0.045]",
    kicker: "text-enrolled",
    body: "text-ink-2",
  },
  graduate: {
    wrap: "border-s-2 border-graduate bg-graduate/[0.045]",
    kicker: "text-graduate",
    body: "text-ink-2",
  },
  catboost: {
    wrap: "border-s-2 border-catboost bg-catboost/[0.045]",
    kicker: "text-catboost",
    body: "text-ink-2",
  },
  xgboost: {
    wrap: "border-s-2 border-xgboost bg-xgboost/[0.045]",
    kicker: "text-xgboost",
    body: "text-ink-2",
  },
  lightgbm: {
    wrap: "border-s-2 border-lightgbm bg-lightgbm/[0.045]",
    kicker: "text-lightgbm",
    body: "text-ink-2",
  },
  engineered: {
    wrap: "border-s-2 border-engineered bg-engineered/[0.045]",
    kicker: "text-engineered",
    body: "text-ink-2",
  },
  dark: {
    wrap: "border-s-2 border-ink-accent-emerald bg-ink-surface",
    kicker: "text-ink-accent-emerald",
    body: "text-ink-fg-2",
  },
};

export type CalloutProps = HTMLAttributes<HTMLDivElement> & {
  tone?: CalloutTone;
  kicker?: ReactNode;
};

/** Start-ruled editorial note / empirical takeaway block using CSS logical properties. */
export function Callout({
  tone = "ink",
  kicker,
  className,
  children,
  ...rest
}: CalloutProps) {
  const styles = TONE_MAP[tone];
  return (
    <div
      className={cn(
        "rounded-e-sm py-3 ps-4 pe-4 text-sm leading-relaxed",
        styles.wrap,
        className,
      )}
      {...rest}
    >
      {kicker && (
        <div
          className={cn(
            "mb-1 font-mono text-[11px] font-semibold tracking-[0.095em] uppercase",
            styles.kicker,
          )}
        >
          {kicker}
        </div>
      )}
      <div className={styles.body}>{children}</div>
    </div>
  );
}
