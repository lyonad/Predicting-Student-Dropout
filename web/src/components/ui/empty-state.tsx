"use client";

import { RotateCcw } from "lucide-react";
import { EmptyPlateMark } from "@/components/ui/beacon-mark";
import { Button, FilterChip } from "@/components/ui/button";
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
        "flex min-w-0 max-w-full flex-col items-center justify-center overflow-hidden border-y border-dashed border-line-strong bg-transparent px-5 py-9 text-center",
        className,
      )}
    >
      <EmptyPlateMark className="mb-3" />
      <p className="max-w-full text-sm font-medium break-words [overflow-wrap:anywhere] text-ink">
        {title}
      </p>
      {description && (
        <p className="mt-1 max-w-md text-xs leading-relaxed break-words [overflow-wrap:anywhere] text-ink-3">
          {description}
        </p>
      )}

      {suggestions && suggestions.length > 0 && onSelectSuggestion && (
        <div className="mt-4 flex flex-wrap items-center justify-center gap-1.5">
          <span className="me-1 font-mono text-[11px] text-ink-3">Try:</span>
          {suggestions.map((s) => (
            <FilterChip key={s} onClick={() => onSelectSuggestion(s)}>
              {s}
            </FilterChip>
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
