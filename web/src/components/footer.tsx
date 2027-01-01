import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { BeaconMark } from "@/components/ui/beacon-mark";
import { buttonClasses } from "@/components/ui/button";
import { MarginPattern } from "@/components/ui/margin-pattern";
import { PUBLICATION } from "@/lib/beacon";

export function Footer() {
  return (
    /* exception: EX-07 | Inverted dark archival colophon closing bookending the light monograph */
    <footer className="ink-climax relative overflow-x-clip border-t border-ink-border bg-ink-bg text-ink-fg">
      <MarginPattern variant="dark" />
      <div className="relative z-10 mx-auto max-w-[1280px] px-4 pt-16 pb-14 sm:px-6 sm:pt-20 lg:px-8">
        <div className="grid gap-8 border-b border-ink-border pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <div className="mb-3 flex items-center gap-2.5 font-mono text-[11px] tracking-[0.09em] text-ink-fg-muted uppercase">
              <BeaconMark variant="dark" className="h-5 w-[22px]" />
              <span>Colophon · BoostEd Research Companion</span>
            </div>
            <h2 className="font-display font-display-tight text-[clamp(2rem,1.5rem+1.65vw,3rem)] leading-[1.07] font-medium tracking-[-0.025em] text-balance text-ink-fg">
              Scores flag risk; advisors change outcomes.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink-fg-2 sm:text-[15px]">
              Statistical rankings tell institutions where to open a conversation first. Retention
              decisions belong with faculty advisors, counsellors, and students.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 lg:col-span-4 lg:justify-end">
            <Link
              href="/#radar"
              className={buttonClasses({ variant: "ink-primary", size: "md", className: "group" })}
            >
              Return to Risk Radar
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
            <a
              href={PUBLICATION.doiUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-11 items-center gap-1 text-[13px] font-medium text-ink-fg-2 underline decoration-ink-border-strong underline-offset-[5px] transition-colors hover:text-ink-fg hover:decoration-ink-fg sm:min-h-10"
            >
              JISI DOI
              <span className="sr-only"> (opens in new tab)</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        <div className="mt-10 grid gap-8 text-[13px] text-ink-fg-muted md:grid-cols-3">
          <div>
            <div className="mb-2 font-mono text-[11px] font-semibold tracking-[0.095em] text-ink-fg uppercase">
              Published article
            </div>
            <p className="leading-relaxed">
              {PUBLICATION.authorsShort} ({PUBLICATION.year}).{" "}
              <em className="text-ink-fg-2">{PUBLICATION.journal}</em>, Vol.&nbsp;
              {PUBLICATION.volume}, No.&nbsp;{PUBLICATION.issue}, pp.&nbsp;{PUBLICATION.pages}.{" "}
              <a
                className="text-ink-accent-blue underline underline-offset-2 hover:text-ink-fg"
                href={PUBLICATION.doiUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                doi:{PUBLICATION.doi}
                <span className="sr-only"> (opens in new tab)</span>
              </a>{" "}
              <span aria-hidden="true">·</span>{" "}
              <Link
                className="inline-flex min-h-8 items-center px-0.5 text-ink-fg-2 underline underline-offset-2 hover:text-ink-fg"
                href="/#publication"
              >
                Cite
              </Link>
            </p>
          </div>
          <div>
            <div className="mb-2 font-mono text-[11px] font-semibold tracking-[0.095em] text-ink-fg uppercase">
              Primary dataset
            </div>
            <p className="leading-relaxed">
              Realinho, V., Vieira Martins, M., Machado, J., &amp; Baptista, L. (2021).{" "}
              <em className="text-ink-fg-2">
                Predict Students&apos; Dropout and Academic Success
              </em>
              . UCI Machine Learning Repository.{" "}
              <a
                className="text-ink-accent-blue underline underline-offset-2 hover:text-ink-fg"
                href="https://doi.org/10.24432/C5MC89"
                target="_blank"
                rel="noopener noreferrer"
              >
                doi:10.24432/C5MC89
                <span className="sr-only"> (opens in new tab)</span>
              </a>{" "}
              (CC&nbsp;BY&nbsp;4.0).
            </p>
          </div>
          <div>
            <div className="mb-2 font-mono text-[11px] font-semibold tracking-[0.095em] text-ink-fg uppercase">
              Provenance &amp; stack
            </div>
            <p className="leading-relaxed">
              Static interactive research monograph built with Next.js 16, React 19, TypeScript,
              Tailwind CSS v4, Motion, and D3. All metrics, curves, and 885 holdout probabilities
              are verified directly against trained artifacts.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-ink-border pt-6 font-mono text-[11px] text-ink-fg-muted">
          <span>
            Privacy &amp; telemetry: 100% static client-only edition · zero cookies, zero tracking,
            zero personal data collected.
          </span>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <a
              href="https://creativecommons.org/licenses/by/4.0/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-8 items-center py-1 text-ink-fg-2 underline underline-offset-2 hover:text-ink-fg"
            >
              Open Access ({PUBLICATION.license})
              <span className="sr-only"> (opens in new tab)</span>
            </a>
            <span aria-hidden="true">·</span>
            <Link
              href="/#boundaries"
              className="inline-flex min-h-8 items-center py-1 text-ink-fg-2 underline underline-offset-2 hover:text-ink-fg"
            >
              Scope &amp; terms of use
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
