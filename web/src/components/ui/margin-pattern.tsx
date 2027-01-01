export type MarginPatternVariant =
  | "paper-a"
  | "paper-b"
  | "vellum"
  | "marquee"
  | "dark"
  | "erratum";

/**
 * Restrained Swiss editorial margin texture for wide viewports (1400px+):
 * - Continuous 1280px vertical column hairlines framing the reading sheet
 * - Pure 64px hairline grid on paper & obsidian bands; 24px dot matrix on vellum bands
 * - Zero ornamental circles, crosshairs, or busy HUD elements
 */
export function MarginPattern({ variant }: { variant: MarginPatternVariant }) {
  const isDark = variant === "dark";
  const isVellum = variant === "vellum" || variant === "marquee";
  const railStroke = isDark ? "var(--ink-border)" : "var(--line)";

  return (
    <div
      aria-hidden="true"
      className="print-hide pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Continuous 1280px reading-sheet vertical margin hairlines */}
      <div className="absolute inset-y-0 left-1/2 hidden w-[1280px] -translate-x-1/2 min-[1400px]:block">
        <span
          className="absolute inset-y-0 left-0 w-px opacity-45"
          style={{ backgroundColor: railStroke }}
        />
        <span
          className="absolute inset-y-0 right-0 w-px opacity-45"
          style={{ backgroundColor: railStroke }}
        />
      </div>

      {variant === "erratum" && <div className="hero-blueprint-grid absolute inset-0" />}

      {/* Wider soft-pattern collar around the 1280px reading column */}
      <div className="monograph-soft-mask absolute inset-0 hidden min-[1400px]:block">
        <div
          className={
            isDark
              ? "monograph-gutter-dark absolute inset-0"
              : isVellum
                ? "monograph-gutter-dots absolute inset-0"
                : "monograph-gutter-grid absolute inset-0"
          }
        />
      </div>

      {/* Crisper outer-edge band positioned further out than the soft zone */}
      <div className="hero-outer-bold-mask absolute inset-0 hidden min-[1400px]:block">
        <div
          className={
            isDark
              ? "monograph-gutter-dark absolute inset-0"
              : isVellum
                ? "monograph-gutter-dots absolute inset-0"
                : "monograph-gutter-grid absolute inset-0"
          }
        />
      </div>
    </div>
  );
}
