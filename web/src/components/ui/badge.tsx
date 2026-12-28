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

/* Passive semantic highlight tag | border-transparent preserves forced-colors frame while separating visually from bordered interactive Buttons & FilterChips */
const TONE_STYLES: Record<BadgeTone, string> = {
  neutral: "border-transparent bg-bg-2 text-ink",
  subtle: "border-transparent bg-bg-2/80 text-ink-2",
  dropout: "border-transparent bg-dropout/[0.09] text-dropout",
  enrolled: "border-transparent bg-enrolled/[0.08] text-enrolled",
  graduate: "border-transparent bg-graduate/[0.09] text-graduate",
  catboost: "border-transparent bg-catboost/[0.09] text-catboost",
  xgboost: "border-transparent bg-xgboost/[0.09] text-xgboost",
  lightgbm: "border-transparent bg-lightgbm/[0.09] text-lightgbm",
  engineered: "border-transparent bg-engineered/[0.09] text-engineered",
  ink: "border-transparent bg-ink-surface-2 text-ink-fg-2",
  "ink-emerald": "border-transparent bg-ink-accent-emerald/15 text-ink-accent-emerald",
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
        "inline-flex items-center gap-1.5 rounded-xs border px-1.5 py-0.5 font-mono text-[11px] leading-tight font-medium tracking-[0.04em] whitespace-nowrap",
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
