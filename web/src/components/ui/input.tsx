"use client";

import { Search, X } from "lucide-react";
import { useRef } from "react";
import { cn } from "@/lib/utils";

export type SearchInputProps = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  ariaLabel: string;
  className?: string;
  id?: string;
};

/** Editorial search field with clear button and Escape-to-clear shortcut. */
export function SearchInput({
  value,
  onChange,
  placeholder = "Filter…",
  ariaLabel,
  className,
  id,
}: SearchInputProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <div
      className={cn(
        "relative flex min-h-9 items-center rounded-sm border border-line-strong bg-surface transition-colors focus-within:border-ink focus-within:ring-1 focus-within:ring-ink/20",
        className,
      )}
    >
      <Search
        aria-hidden="true"
        className="pointer-events-none ml-3 h-3.5 w-3.5 shrink-0 text-ink-3"
      />
      <input
        ref={inputRef}
        id={id}
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Escape" && value) {
            e.preventDefault();
            onChange("");
          }
        }}
        placeholder={placeholder}
        aria-label={ariaLabel}
        className="w-full bg-transparent py-1.5 pr-9 pl-2.5 text-sm text-ink placeholder:text-ink-3 focus:outline-none focus-visible:outline-none [&::-webkit-search-cancel-button]:hidden"
      />
      {value && (
        <button
          type="button"
          onClick={() => {
            onChange("");
            inputRef.current?.focus();
          }}
          aria-label="Clear filter"
          className="absolute right-1 grid h-7 w-7 cursor-pointer place-items-center rounded-sm text-ink-3 transition-colors hover:bg-bg-2 hover:text-ink"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  );
}
