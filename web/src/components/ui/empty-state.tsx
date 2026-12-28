"use client";

import { RotateCcw, SearchX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export type EmptyStateProps = {
  title: string;
  description?: string;
  suggestions?: string[];
  onSelectSuggestion?: (value: string) => void;
  onReset?: () => void;
  resetLabel?: string;
  className?: string;
};

/** Structured editorial empty state with optional query chips and 1-click reset. */
export function EmptyState({
  title,
  description,
  suggestions,
  onSelectSuggestion,
  onReset,
  resetLabel = "Reset filters",
  className,
}: EmptyStateProps) {
  return (
    <div
      role="status"
      className={cn(
        "flex flex-col items-center justify-center rounded-sm border border-dashed border-line-strong bg-bg-2/35 px-5 py-9 text-center",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="mb-3 grid h-9 w-9 place-items-center rounded-sm border border-line-strong bg-surface text-ink-3"
      >
        <SearchX className="h-4 w-4" />
      </span>
      <p className="text-sm font-medium text-ink">{title}</p>
      {description && (
        <p className="mt-1 max-w-md text-xs leading-relaxed text-ink-3">{description}</p>
      )}

      {suggestions && suggestions.length > 0 && onSelectSuggestion && (
        <div className="mt-4 flex flex-wrap items-center justify-center gap-1.5">
          <span className="mr-1 font-mono text-[11px] text-ink-3">Try:</span>
          {suggestions.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => onSelectSuggestion(s)}
              className="tactile-press cursor-pointer rounded-sm border border-line-strong bg-surface px-2.5 py-1 font-mono text-[11px] text-ink transition-colors hover:border-ink hover:bg-bg-2"
            >
              {s}
            </button>
          ))}
        </div>
      )}

      {onReset && (
        <div className="mt-4">
          <Button variant="secondary" size="sm" onClick={onReset}>
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            {resetLabel}
          </Button>
        </div>
      )}
    </div>
  );
}
