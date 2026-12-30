"use client";

import { Check, Link2 } from "lucide-react";
import { useState, type CSSProperties, type HTMLAttributes, type ReactNode } from "react";
import { showBeaconToast } from "@/lib/beacon";
import { cn } from "@/lib/utils";

export type CardPadding = "none" | "sm" | "md" | "lg";

const PADDING_MAP: Record<CardPadding, string> = {
  none: "",
  sm: "p-4",
  md: "p-4 sm:p-5",
  lg: "p-4 sm:p-6 lg:p-7",
};

export type CardProps = HTMLAttributes<HTMLDivElement> & {
  padding?: CardPadding;
};

/** Archival paper card | crisp 1px border, subtle print elevation. */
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
    <div className={cn("figure-frame scroll-mt-20", className)} {...rest}>
      {children}
    </div>
  );
}

/** Quiet scholarly permalink button for copying deterministic #fig-XX / #table-XX URLs. */
export function FigurePermalink({ anchorId, label }: { anchorId: string; label: string }) {
  const [copied, setCopied] = useState(false);

  const copyLink = async () => {
    const url = `${window.location.origin}${window.location.pathname}#${anchorId}`;
    try {
      await navigator.clipboard.writeText(url);
      window.history.replaceState(null, "", `#${anchorId}`);
      setCopied(true);
      showBeaconToast({
        message: `Copied permalink for ${label}`,
        detail: `#${anchorId}`,
        tone: "success",
      });
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.hash = anchorId;
      showBeaconToast({
        message: `Updated URL to #${anchorId}`,
        detail: "Copy the address bar to share this figure.",
        tone: "info",
      });
    }
  };

  return (
    <button
      type="button"
      onClick={copyLink}
      aria-label={`Copy permalink to ${label}`}
      title={`Copy link (#${anchorId})`}
      className="print-hide tactile-press inline-grid h-11 w-11 shrink-0 cursor-pointer place-items-center rounded-sm text-ink-3 transition-colors hover:bg-bg-2 hover:text-ink sm:h-7 sm:w-7"
    >
      {copied ? (
        <Check className="h-3.5 w-3.5 text-graduate" aria-hidden="true" />
      ) : (
        <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
      )}
    </button>
  );
}

export type FigureHeaderProps = {
  label: string;
  title?: ReactNode;
  meta?: ReactNode;
  anchorId?: string;
  className?: string;
};

/** Standardized header bar for figures and tables | wraps cleanly on 320px viewports. */
export function FigureHeader({ label, title, meta, anchorId, className }: FigureHeaderProps) {
  return (
    <div
      id={anchorId}
      className={cn(
        "flex scroll-mt-20 flex-wrap items-center justify-between gap-x-4 gap-y-1.5 border-b border-line bg-bg-2/45 px-4 py-2 sm:px-5",
        className,
      )}
    >
      <div className="flex min-w-0 flex-wrap items-baseline gap-x-2.5 gap-y-0.5 py-0.5">
        <span className="font-mono text-[11px] font-semibold tracking-[0.095em] text-ink uppercase">
          {label}
        </span>
        {title && <span className="text-xs font-medium text-ink-2">{title}</span>}
      </div>
      <div className="flex items-center gap-2">
        {meta && <div className="font-mono text-[11px] text-ink-3 tnum">{meta}</div>}
        {anchorId && <FigurePermalink anchorId={anchorId} label={label} />}
      </div>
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

  return (
    <section
      id={id}
      data-tone={tone}
      style={bandStyle}
      className={cn(
        "section-frame scroll-mt-16",
        tone === "vellum" ? "border-y border-line/85 bg-bg-band" : "bg-bg",
        compact ? "py-10 sm:py-14" : RHYTHM_STYLE[rhythm],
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
