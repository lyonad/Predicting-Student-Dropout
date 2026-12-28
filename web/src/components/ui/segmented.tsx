"use client";

import { motion } from "motion/react";
import { useId, useRef } from "react";
import { EASE_EDITORIAL } from "@/lib/tokens";
import { cn } from "@/lib/utils";

type Option<T extends string> = { value: T; label: React.ReactNode; color?: string };

type Props<T extends string> = {
  value: T;
  onChange: (v: T) => void;
  options: Option<T>[];
  className?: string;
  size?: "sm" | "md";
  ariaLabel?: string;
};

/**
 * Editorial tablist with WAI-ARIA roving tabindex, Arrow/Home/End keys,
 * and a crisp sliding ink indicator.
 */
export function Segmented<T extends string>({
  value,
  onChange,
  options,
  className,
  size = "md",
  ariaLabel,
}: Props<T>) {
  const groupId = useId();
  const btnRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    const last = options.length - 1;
    let nextIdx: number | null = null;
    if (e.key === "ArrowRight") nextIdx = idx === last ? 0 : idx + 1;
    else if (e.key === "ArrowLeft") nextIdx = idx === 0 ? last : idx - 1;
    else if (e.key === "Home") nextIdx = 0;
    else if (e.key === "End") nextIdx = last;
    if (nextIdx === null) return;
    e.preventDefault();
    onChange(options[nextIdx].value);
    btnRefs.current[nextIdx]?.focus();
  };

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={cn(
        "inline-flex max-w-full flex-wrap gap-0.5 rounded-sm border border-line bg-bg-2/90 p-0.5",
        className,
      )}
    >
      {options.map((o, idx) => {
        const active = o.value === value;
        return (
          <button
            key={o.value}
            ref={(el) => {
              btnRefs.current[idx] = el;
            }}
            type="button"
            role="tab"
            tabIndex={active ? 0 : -1}
            aria-selected={active}
            data-active={active ? "true" : undefined}
            onClick={() => onChange(o.value)}
            onKeyDown={(e) => handleKeyDown(e, idx)}
            className={cn(
              "tactile-press relative inline-flex min-w-11 cursor-pointer items-center justify-center gap-1.5 rounded-sm font-medium whitespace-nowrap transition-colors duration-150 sm:min-w-0",
              size === "sm"
                ? "min-h-10 px-2.5 py-1.5 text-xs sm:min-h-8 sm:py-1"
                : "min-h-11 px-3.5 py-2 text-[13px] sm:min-h-9 sm:py-1.5",
              active ? "text-bg" : "text-ink-2 hover:text-ink",
            )}
          >
            {active && (
              <motion.span
                layoutId={`seg-ink-${groupId}`}
                aria-hidden="true"
                transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
                className="absolute inset-0 rounded-sm bg-ink shadow-sm"
              />
            )}
            <span className="relative z-10 inline-flex items-center gap-1.5">
              {o.color && (
                <span
                  aria-hidden="true"
                  className={cn(
                    "inline-flex shrink-0 items-center justify-center rounded-xs",
                    active ? "bg-surface p-[1.5px]" : "",
                  )}
                >
                  <span
                    className={cn("block rounded-xs", active ? "h-1.5 w-1.5" : "h-2 w-2")}
                    style={{ background: o.color }}
                  />
                </span>
              )}
              {o.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
