export type MarginPatternVariant =
  | "paper-a"
  | "paper-b"
  | "vellum"
  | "marquee"
  | "dark"
  | "erratum";

/**
 * Full-bleed architectural outer-gutter pattern that extends BoostEd's
 * drafting-sheet language consistently across every chapter, marquee,
 * colophon footer, and 404 erratum page.
 *
 * Strictly masked outside the 1280px reading column (`hero-outer-bold-mask`)
 * and hidden below 1400px so text, charts, tables, and interactive canvases
 * always sit on clean, undisturbed archival paper/vellum.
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
      {/* Subtle full-height 1280px reading-sheet vertical guide rails on wide screens */}
      <div className="absolute inset-y-0 left-1/2 hidden w-[1280px] -translate-x-1/2 min-[1400px]:block">
        <span
          className="absolute inset-y-0 left-0 w-px opacity-55"
          style={{ backgroundColor: railStroke }}
        />
        <span
          className="absolute inset-y-0 right-0 w-px opacity-55"
          style={{ backgroundColor: railStroke }}
        />
      </div>

      {/* Erratum 404 keeps a whisper-soft base grid across the canvas like the Hero */}
      {variant === "erratum" && <div className="hero-blueprint-grid absolute inset-0" />}

      {/* Bold varied-weight architectural motifs strictly masked to outer empty gutters */}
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

        {variant === "paper-a" && (
          <svg
            viewBox="0 0 1920 960"
            preserveAspectRatio="xMidYMin slice"
            fill="none"
            className="absolute inset-0 h-full w-full"
          >
            {/* Left-margin varied-weight drafting lines & sweeping orbital compass */}
            <line x1="0" y1="192" x2="264" y2="192" stroke="var(--ink-3)" strokeWidth="2.2" opacity="0.34" />
            <line x1="0" y1="576" x2="240" y2="576" stroke="var(--line-strong)" strokeWidth="1.4" opacity="0.58" />
            <line x1="96" y1="0" x2="96" y2="960" stroke="var(--ink-3)" strokeWidth="1.9" opacity="0.26" />
            <rect x="48" y="144" width="48" height="48" fill="var(--line)" opacity="0.44" />
            <rect x="144" y="624" width="48" height="48" fill="var(--line-strong)" opacity="0.2" />

            <circle cx="72" cy="430" r="184" stroke="var(--line-strong)" strokeWidth="1.4" opacity="0.62" />
            <circle
              cx="72"
              cy="430"
              r="276"
              stroke="var(--ink-3)"
              strokeWidth="2.4"
              strokeDasharray="16 10 3 10"
              opacity="0.4"
            />
            <circle cx="72" cy="430" r="360" stroke="var(--line-strong)" strokeWidth="1.1" opacity="0.44" />

            {/* Restrained right-margin accents (quiet near mid-height to keep side-rail 01-09 crisp) */}
            <line x1="1680" y1="144" x2="1920" y2="144" stroke="var(--ink-3)" strokeWidth="2.4" opacity="0.32" />
            <line x1="1728" y1="0" x2="1728" y2="960" stroke="var(--line-strong)" strokeWidth="1.3" opacity="0.45" />
            <rect x="1776" y="96" width="48" height="48" fill="var(--line)" opacity="0.38" />
            <path d="M144 282v14M137 289h14" stroke="var(--ink-3)" strokeWidth="2" opacity="0.46" />
            <path d="M1776 234v14M1769 241h14" stroke="var(--ink-3)" strokeWidth="1.8" opacity="0.4" />
          </svg>
        )}

        {variant === "paper-b" && (
          <svg
            viewBox="0 0 1920 960"
            preserveAspectRatio="xMidYMin slice"
            fill="none"
            className="absolute inset-0 h-full w-full"
          >
            {/* Left-margin asymmetric drafting ticks & micro-tiles */}
            <line x1="0" y1="240" x2="250" y2="240" stroke="var(--ink-3)" strokeWidth="2.6" opacity="0.32" />
            <line x1="0" y1="720" x2="270" y2="720" stroke="var(--line-strong)" strokeWidth="1.5" opacity="0.55" />
            <line x1="144" y1="0" x2="144" y2="960" stroke="var(--line-strong)" strokeWidth="1.3" opacity="0.5" />
            <rect x="96" y="240" width="48" height="48" fill="var(--line)" opacity="0.42" />
            <rect x="48" y="672" width="48" height="48" fill="var(--line-strong)" opacity="0.18" />

            {/* Right-margin upper/lower orbital compass sweep */}
            <line x1="1660" y1="192" x2="1920" y2="192" stroke="var(--ink-3)" strokeWidth="2.1" opacity="0.34" />
            <line x1="1824" y1="0" x2="1824" y2="960" stroke="var(--ink-3)" strokeWidth="2" opacity="0.24" />
            <circle cx="1860" cy="210" r="196" stroke="var(--line-strong)" strokeWidth="1.5" opacity="0.54" />
            <circle
              cx="1860"
              cy="210"
              r="292"
              stroke="var(--ink-3)"
              strokeWidth="2.5"
              strokeDasharray="24 14 4 14"
              opacity="0.36"
            />
            <path d="M96 184v16M88 192h16" stroke="var(--ink-3)" strokeWidth="2.2" opacity="0.48" />
            <path d="M1776 760v14M1769 767h14" stroke="var(--ink-3)" strokeWidth="1.8" opacity="0.4" />
            <circle cx="144" cy="240" r="2.8" fill="var(--ink-3)" opacity="0.42" />
          </svg>
        )}

        {variant === "vellum" && (
          <svg
            viewBox="0 0 1920 960"
            preserveAspectRatio="xMidYMin slice"
            fill="none"
            className="absolute inset-0 h-full w-full"
          >
            {/* Restrained architectural corner brackets & varied coordinate ticks on vellum bands */}
            <line x1="0" y1="144" x2="216" y2="144" stroke="var(--ink-3)" strokeWidth="2.2" opacity="0.3" />
            <line x1="1704" y1="144" x2="1920" y2="144" stroke="var(--ink-3)" strokeWidth="1.6" opacity="0.32" />
            <line x1="96" y1="96" x2="96" y2="336" stroke="var(--ink-3)" strokeWidth="2.4" opacity="0.28" />
            <line x1="1824" y1="624" x2="1824" y2="864" stroke="var(--ink-3)" strokeWidth="2.2" opacity="0.26" />
            <rect x="48" y="480" width="48" height="48" fill="var(--line-strong)" opacity="0.18" />
            <rect x="1776" y="192" width="48" height="48" fill="var(--line-strong)" opacity="0.16" />
            <path d="M144 136v16M136 144h16" stroke="var(--ink-3)" strokeWidth="2" opacity="0.44" />
            <path d="M144 760v14M137 767h14" stroke="var(--ink-3)" strokeWidth="1.5" opacity="0.4" />
            <path d="M1776 760v16M1768 768h16" stroke="var(--ink-3)" strokeWidth="2" opacity="0.38" />
          </svg>
        )}

        {variant === "marquee" && (
          <svg
            viewBox="0 0 1920 260"
            preserveAspectRatio="xMidYMid slice"
            fill="none"
            className="absolute inset-0 h-full w-full"
          >
            <line x1="0" y1="130" x2="240" y2="130" stroke="var(--ink-3)" strokeWidth="2" opacity="0.32" />
            <line x1="1680" y1="130" x2="1920" y2="130" stroke="var(--ink-3)" strokeWidth="2" opacity="0.32" />
            <path d="M144 123v14M137 130h14" stroke="var(--ink-3)" strokeWidth="1.8" opacity="0.46" />
            <path d="M1776 123v14M1769 130h14" stroke="var(--ink-3)" strokeWidth="1.8" opacity="0.46" />
          </svg>
        )}

        {variant === "dark" && (
          <svg
            viewBox="0 0 1920 640"
            preserveAspectRatio="xMidYMid slice"
            fill="none"
            className="absolute inset-0 h-full w-full"
          >
            {/* Inverted obsidian colophon orbital bookend */}
            <line x1="0" y1="192" x2="260" y2="192" stroke="var(--ink-border-strong)" strokeWidth="2.2" opacity="0.55" />
            <line x1="1660" y1="432" x2="1920" y2="432" stroke="var(--ink-border-strong)" strokeWidth="2.4" opacity="0.52" />
            <rect x="96" y="144" width="48" height="48" fill="var(--ink-surface-2)" opacity="0.72" />
            <rect x="1776" y="384" width="48" height="48" fill="var(--ink-surface-2)" opacity="0.72" />

            <circle cx="88" cy="340" r="176" stroke="var(--ink-border-strong)" strokeWidth="1.4" opacity="0.5" />
            <circle
              cx="88"
              cy="340"
              r="264"
              stroke="var(--ink-fg-muted)"
              strokeWidth="2.2"
              strokeDasharray="12 10 3 10"
              opacity="0.32"
              className="hero-orbit-cw"
            />
            <circle cx="1832" cy="280" r="168" stroke="var(--ink-border-strong)" strokeWidth="1.5" opacity="0.5" />
            <circle
              cx="1832"
              cy="280"
              r="268"
              stroke="var(--ink-fg-muted)"
              strokeWidth="2.4"
              strokeDasharray="18 12 3 12"
              opacity="0.3"
              className="hero-orbit-ccw"
            />
            <path d="M144 185v14M137 192h14" stroke="var(--ink-fg-muted)" strokeWidth="1.8" opacity="0.48" />
            <path d="M1776 425v14M1769 432h14" stroke="var(--ink-fg-muted)" strokeWidth="1.8" opacity="0.48" />
          </svg>
        )}

        {variant === "erratum" && (
          <svg
            viewBox="0 0 1920 760"
            preserveAspectRatio="xMidYMid slice"
            fill="none"
            className="absolute inset-0 h-full w-full"
          >
            <line x1="0" y1="240" x2="264" y2="240" stroke="var(--ink-3)" strokeWidth="2.2" opacity="0.36" />
            <line x1="1656" y1="480" x2="1920" y2="480" stroke="var(--ink-3)" strokeWidth="2.4" opacity="0.34" />
            <circle cx="96" cy="380" r="220" stroke="var(--line-strong)" strokeWidth="1.5" opacity="0.6" />
            <circle
              cx="96"
              cy="380"
              r="310"
              stroke="var(--ink-3)"
              strokeWidth="2.2"
              strokeDasharray="10 8 2 8"
              opacity="0.45"
              className="hero-orbit-cw"
            />
            <circle cx="1824" cy="380" r="210" stroke="var(--line-strong)" strokeWidth="1.5" opacity="0.58" />
            <circle
              cx="1824"
              cy="380"
              r="305"
              stroke="var(--ink-3)"
              strokeWidth="2.2"
              strokeDasharray="14 9 3 9"
              opacity="0.42"
              className="hero-orbit-ccw"
            />
            <path d="M144 233v14M137 240h14" stroke="var(--ink-3)" strokeWidth="2" opacity="0.5" />
            <path d="M1776 473v14M1769 480h14" stroke="var(--ink-3)" strokeWidth="2" opacity="0.5" />
          </svg>
        )}
      </div>
    </div>
  );
}
