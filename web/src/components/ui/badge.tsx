import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export type BadgeTone =
  | "neutral"
  | "subtle"
  | "dropout"
  | "enrolled"
  | "graduate"
  | "catboost"
  | "xgboost"
  | "lightgbm"
  | "engineered"
  | "ink"
  | "ink-emerald";

const TONE_STYLES: Record<BadgeTone, string> = {
  neutral: "border-line-strong bg-surface text-ink",
  subtle: "border-line bg-bg-2/80 text-ink-2",
  dropout: "border-dropout/35 bg-dropout/10 text-dropout",
  enrolled: "border-enrolled/35 bg-enrolled/10 text-enrolled",
  graduate: "border-graduate/35 bg-graduate/10 text-graduate",
  catboost: "border-catboost/35 bg-catboost/10 text-catboost",
  xgboost: "border-xgboost/35 bg-xgboost/10 text-xgboost",
  lightgbm: "border-lightgbm/35 bg-lightgbm/10 text-lightgbm",
  engineered: "border-engineered/35 bg-engineered/10 text-engineered",
  ink: "border-ink-border-strong bg-ink-surface text-ink-fg-2",
  "ink-emerald": "border-ink-accent-emerald/45 bg-ink-accent-emerald/15 text-ink-accent-emerald",
};

export type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  tone?: BadgeTone;
  dotColor?: string;
};

export function Badge({
  tone = "subtle",
  dotColor,
  className,
  children,
  ...rest
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-sm border px-2 py-0.5 font-mono text-[11px] leading-tight font-medium tracking-[0.04em] whitespace-nowrap",
        TONE_STYLES[tone],
        className,
      )}
      {...rest}
    >
      {dotColor && (
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 shrink-0 rounded-xs"
          style={{ background: dotColor }}
        />
      )}
      {children}
    </span>
  );
}
