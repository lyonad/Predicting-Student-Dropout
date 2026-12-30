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
        "relative flex min-h-11 items-center border-b border-line-strong bg-transparent transition-colors focus-within:border-ink sm:min-h-9",
        className,
      )}
    >
      <Search
        aria-hidden="true"
        className="pointer-events-none h-3.5 w-3.5 shrink-0 text-ink-3"
      />
      <input
        ref={inputRef}
        id={id}
        type="search"
        enterKeyHint="search"
        autoComplete="off"
        spellCheck={false}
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
        className="min-h-11 w-full bg-transparent py-2 pe-9 ps-2.5 text-base text-ink placeholder:text-ink-3 focus:outline-none focus-visible:outline-none sm:min-h-9 sm:py-1.5 sm:text-sm [&::-webkit-search-cancel-button]:hidden"
      />
      {value && (
        <button
          type="button"
          onClick={() => {
            onChange("");
            inputRef.current?.focus();
          }}
          aria-label="Clear filter"
          className="absolute end-0 grid h-9 w-9 cursor-pointer place-items-center text-ink-3 transition-colors hover:text-ink sm:h-7 sm:w-7"
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
