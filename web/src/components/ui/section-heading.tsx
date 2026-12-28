import { cn } from "@/lib/utils";

type Props = {
  id: string;
  index: string;
  kicker: string;
  folio?: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  className?: string;
};

/**
 * Full-width broadsheet section opener:
 * - Double top rule spans the full reading grid (index / kicker on left, scope folio on right)
 * - Asymmetric 12-column spread pairs Newsreader display headline (7 cols) with
 *   a hairline-ruled editorial deck (5 cols).
 */
export function SectionHeading({
  id,
  index,
  kicker,
  folio,
  title,
  lead,
  className,
}: Props) {
  return (
    <header className={cn("w-full", className)}>
      <div className="double-rule flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1.5 pt-3.5 pb-4 font-mono text-[11px] tracking-[0.095em] text-ink-3 uppercase">
        <div className="flex min-w-0 items-baseline gap-2.5">
          <span
            className="inline-block h-1.5 w-1.5 shrink-0 -translate-y-[1px] bg-ink"
            aria-hidden="true"
          />
          <span className="shrink-0 font-semibold whitespace-nowrap text-ink tnum">§ {index}</span>
          <span aria-hidden="true" className="shrink-0 text-ink-3">
            /
          </span>
          <span id={id} className="min-w-0">
            {kicker}
          </span>
        </div>
        {folio && (
          <span className="font-mono text-[11px] tracking-[0.075em] text-ink-3 tnum">
            {folio}
          </span>
        )}
      </div>

      <div className="mt-3 grid items-start gap-5 lg:grid-cols-12 lg:gap-10">
        <div className={lead ? "lg:col-span-7" : "lg:col-span-10"}>
          <h2 className="font-display font-display-tight text-[length:var(--text-h2)] leading-[1.08] font-normal tracking-[-0.022em] text-balance text-ink">
            {title}
          </h2>
        </div>

        {lead && (
          <div className="lg:col-span-5 lg:pt-1">
            <p className="border-line text-[15px] leading-[1.64] text-pretty text-ink-2 sm:text-base lg:border-s lg:ps-6">
              {lead}
            </p>
          </div>
        )}
      </div>
    </header>
  );
}
