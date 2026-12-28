import type { CSSProperties, HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

export type CardPadding = "none" | "sm" | "md" | "lg";

const PADDING_MAP: Record<CardPadding, string> = {
  none: "",
  sm: "p-4",
  md: "p-5",
  lg: "p-6 sm:p-7",
};

export type CardProps = HTMLAttributes<HTMLDivElement> & {
  padding?: CardPadding;
};

/** Archival paper card — crisp 1px border, subtle print elevation. */
export function Card({ padding = "none", className, children, ...rest }: CardProps) {
  return (
    <div className={cn("card", PADDING_MAP[padding], className)} {...rest}>
      {children}
    </div>
  );
}

/** Academic figure/table plate with 2px top ink rule and hairline frame. */
export function FigurePlate({ className, children, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("figure-frame", className)} {...rest}>
      {children}
    </div>
  );
}

export type FigureHeaderProps = {
  label: string;
  title?: ReactNode;
  meta?: ReactNode;
  className?: string;
};

/** Standardized header bar for figures and tables — wraps cleanly on 390px viewports. */
export function FigureHeader({ label, title, meta, className }: FigureHeaderProps) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1.5 border-b border-line bg-bg-2/40 px-4 py-2.5 sm:px-5",
        className,
      )}
    >
      <div className="flex min-w-0 flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
        <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-ink uppercase">
          {label}
        </span>
        {title && (
          <span className="text-xs font-medium text-ink-2">{title}</span>
        )}
      </div>
      {meta && (
        <div className="font-mono text-[11px] text-ink-3 tnum">{meta}</div>
      )}
    </div>
  );
}

export type SectionBandTone = "paper" | "vellum";

export type SectionBandProps = HTMLAttributes<HTMLElement> & {
  id?: string;
  tone?: SectionBandTone;
  innerClassName?: string;
  compact?: boolean;
};

/**
 * Full-bleed horizontal tonal band creating clear chapter separation across
 * desktop and 1920px ultrawide screens while keeping `--band-bg` synchronized
 * for nested `.double-rule` section headers.
 */
export function SectionBand({
  id,
  tone = "paper",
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

  return (
    <section
      id={id}
      style={bandStyle}
      className={cn(
        "section-frame scroll-mt-16",
        tone === "vellum"
          ? "border-y border-line/85 bg-bg-band"
          : "bg-bg",
        compact ? "py-10 sm:py-14" : "py-16 sm:py-22 lg:py-24",
        className,
      )}
      {...rest}
    >
      <div className={cn("mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8", innerClassName)}>
        {children}
      </div>
    </section>
  );
}
