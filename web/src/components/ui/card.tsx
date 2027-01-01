import type { CSSProperties, HTMLAttributes, ReactNode } from "react";
import { MarginPattern, type MarginPatternVariant } from "@/components/ui/margin-pattern";
import { cn } from "@/lib/utils";

export type CardPadding = "none" | "sm" | "md" | "lg";

const PADDING_MAP: Record<CardPadding, string> = {
  none: "",
  sm: "py-4",
  md: "py-5",
  lg: "py-5 sm:py-6",
};

export type CardProps = HTMLAttributes<HTMLDivElement> & {
  padding?: CardPadding;
};

/** Open-canvas editorial card block | crisp hairline top/bottom rules, zero shadows. */
export function Card({ padding = "none", className, children, ...rest }: CardProps) {
  return (
    <div className={cn("card", PADDING_MAP[padding], className)} {...rest}>
      {children}
    </div>
  );
}

/** Academic figure/table anchor with top ink rule and bottom hairline. */
export function FigurePlate({ className, children, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("figure-frame scroll-mt-6", className)} {...rest}>
      {children}
    </div>
  );
}

export type FigureHeaderProps = {
  label: string;
  title?: ReactNode;
  meta?: ReactNode;
  anchorId?: string;
  className?: string;
};

/** Open-canvas publication header bar for figures and tables | borderless hairline separation. */
export function FigureHeader({ label, title, meta, anchorId, className }: FigureHeaderProps) {
  return (
    <div
      id={anchorId}
      className={cn(
        "flex scroll-mt-6 flex-wrap items-baseline justify-between gap-x-4 gap-y-1.5 border-b border-line py-2.5",
        className,
      )}
    >
      <div className="flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-0.5">
        <span className="font-mono text-[11px] font-semibold tracking-[0.085em] text-ink uppercase">
          {label}.
        </span>
        {title && <span className="text-[13px] text-ink-2">{title}</span>}
      </div>
      {meta && <div className="font-mono text-[11px] text-ink-3 tnum">{meta}</div>}
    </div>
  );
}

export type SectionBandTone = "paper" | "vellum";
export type SectionBandRhythm = "airy" | "balanced" | "tight";

export type SectionBandProps = HTMLAttributes<HTMLElement> & {
  id?: string;
  tone?: SectionBandTone;
  rhythm?: SectionBandRhythm;
  innerClassName?: string;
  compact?: boolean;
};

const RHYTHM_STYLE: Record<SectionBandRhythm, string> = {
  airy: "py-[var(--space-macro-airy)]",
  balanced: "py-[var(--space-macro-balanced)]",
  tight: "py-[var(--space-macro-tight)]",
};

/**
 * Full-bleed horizontal tonal band creating clear chapter separation across
 * desktop and 2560px ultrawide screens while scaling macro vertical rhythm
 * (`airy` / `balanced` / `tight`) to each chapter's boundary and pacing job.
 */
const PAPER_B_IDS = new Set(["arena", "lab"]);

export function SectionBand({
  id,
  tone = "paper",
  rhythm = "balanced",
  compact = false,
  className,
  innerClassName,
  style,
  children,
  ...rest
}: SectionBandProps) {
  const bandStyle = {
    "--band-bg": tone === "vellum" ? "var(--bg-band)" : "var(--bg)",
    ...style,
  } as CSSProperties;

  const patternVariant: MarginPatternVariant =
    tone === "vellum" ? "vellum" : id && PAPER_B_IDS.has(id) ? "paper-b" : "paper-a";

  return (
    <section
      id={id}
      tabIndex={-1}
      data-tone={tone}
      style={bandStyle}
      className={cn(
        "section-frame relative overflow-x-clip focus:outline-none",
        tone === "vellum" ? "border-y border-line/85 bg-bg-band" : "bg-bg",
        compact ? "py-10 sm:py-14" : RHYTHM_STYLE[rhythm],
        className,
      )}
      {...rest}
    >
      <MarginPattern variant={patternVariant} />
      <div className={cn("relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8", innerClassName)}>
        {children}
      </div>
    </section>
  );
}
