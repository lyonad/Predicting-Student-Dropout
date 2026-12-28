import { cn } from "@/lib/utils";

/**
 * Ownable data-honest brand mark matching app/icon.svg:
 * Three horizontal lithographic bars encode the exact Portalegre cohort outcome mix
 * (Graduate 49.9%, Still enrolled 17.9%, Dropout 32.1%) inside an archival monograph frame.
 */
export function BeaconMark({
  variant = "light",
  className,
}: {
  variant?: "light" | "dark";
  className?: string;
}) {
  const isDark = variant === "dark";
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      aria-hidden="true"
      className={cn("shrink-0", className)}
    >
      <rect
        x="1"
        y="1"
        width="22"
        height="22"
        rx="1.5"
        fill={isDark ? "var(--ink-surface)" : "var(--bg)"}
        stroke={isDark ? "var(--ink-fg)" : "var(--ink)"}
        strokeWidth="1.5"
      />
      {/* 49.9% Graduate */}
      <rect
        x="4.5"
        y="5.5"
        width="14.5"
        height="2.75"
        fill={isDark ? "var(--ink-accent-emerald)" : "var(--graduate)"}
      />
      {/* 17.9% Still enrolled */}
      <rect
        x="4.5"
        y="10.625"
        width="5.75"
        height="2.75"
        fill={isDark ? "var(--ink-accent-amber)" : "var(--enrolled)"}
      />
      {/* 32.1% Dropout */}
      <rect
        x="4.5"
        y="15.75"
        width="9.5"
        height="2.75"
        fill={isDark ? "var(--ink-accent-crimson)" : "var(--dropout)"}
      />
    </svg>
  );
}

/**
 * Restrained geometric spot mark for zero-result search/filter states.
 * Echoes BeaconMark's 3-bar cohort index as unfilled hairline tracks with a quiet null rule.
 */
export function EmptyPlateMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 44 32"
      width="44"
      height="32"
      fill="none"
      aria-hidden="true"
      className={cn("shrink-0", className)}
    >
      <rect
        x="1"
        y="1"
        width="42"
        height="30"
        fill="var(--surface)"
        stroke="var(--line-strong)"
        strokeWidth="1"
      />
      <line x1="1" y1="2" x2="43" y2="2" stroke="var(--ink)" strokeWidth="1.5" />
      <rect x="8" y="9" width="22" height="3" fill="var(--line)" />
      <rect x="8" y="15" width="11" height="3" fill="var(--line)" />
      <rect x="8" y="21" width="16" height="3" fill="var(--line)" />
      <line
        x1="34"
        y1="8"
        x2="18"
        y2="24"
        stroke="var(--ink-3)"
        strokeWidth="1.25"
        strokeDasharray="2 2"
      />
    </svg>
  );
}

/**
 * Editorial missing-folio spot diagram for HTTP 404 / Erratum plate.
 * Depicts indexed monograph leaves with one dashed uncatalogued folio.
 */
export function MissingFolioMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 72 44"
      width="72"
      height="44"
      fill="none"
      aria-hidden="true"
      className={cn("shrink-0", className)}
    >
      <rect x="1" y="6" width="20" height="32" fill="var(--surface)" stroke="var(--line-strong)" strokeWidth="1" />
      <line x1="5" y1="13" x2="17" y2="13" stroke="var(--line-strong)" strokeWidth="1.5" />
      <line x1="5" y1="18" x2="14" y2="18" stroke="var(--line)" strokeWidth="1.5" />
      <line x1="5" y1="23" x2="16" y2="23" stroke="var(--line)" strokeWidth="1.5" />

      <rect
        x="26"
        y="2"
        width="20"
        height="40"
        fill="var(--bg)"
        stroke="var(--dropout)"
        strokeWidth="1.25"
        strokeDasharray="3 2.5"
      />
      <line x1="33" y1="19" x2="39" y2="25" stroke="var(--dropout)" strokeWidth="1.25" />
      <line x1="39" y1="19" x2="33" y2="25" stroke="var(--dropout)" strokeWidth="1.25" />

      <rect x="51" y="6" width="20" height="32" fill="var(--surface)" stroke="var(--line-strong)" strokeWidth="1" />
      <line x1="55" y1="13" x2="67" y2="13" stroke="var(--line-strong)" strokeWidth="1.5" />
      <line x1="55" y1="18" x2="64" y2="18" stroke="var(--line)" strokeWidth="1.5" />
      <line x1="55" y1="23" x2="66" y2="23" stroke="var(--line)" strokeWidth="1.5" />
    </svg>
  );
}
