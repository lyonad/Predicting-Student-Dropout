import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Footer } from "@/components/footer";
import { Nav } from "@/components/nav";
import { MissingFolioMark } from "@/components/ui/beacon-mark";
import { buttonClasses } from "@/components/ui/button";
import { FigurePlate } from "@/components/ui/card";
import { CommandPalette } from "@/components/ui/command-palette";
import { MarginPattern } from "@/components/ui/margin-pattern";
import { PUBLICATION } from "@/lib/beacon";

const QUICK_ROUTES = [
  {
    num: "03",
    title: "Model benchmark",
    desc: "CatBoost, XGBoost & LightGBM holdout parity, ROC curves, and McNemar tests.",
    href: "/#arena",
  },
  {
    num: "04",
    title: "Risk radar",
    desc: "Interactive probability threshold simulator across all 885 held-out students.",
    href: "/#radar",
  },
  {
    num: "09",
    title: "Published article & citations",
    desc: `JISI Vol. ${PUBLICATION.volume}, No. ${PUBLICATION.issue} (${PUBLICATION.year}) · DOI, PDF, and 40 references.`,
    href: "/#publication",
  },
] as const;

export default function NotFound() {
  return (
    <div className="flex min-h-dvh flex-col bg-bg">
      <Nav />
      <CommandPalette />
      <main
        id="main-content"
        className="relative flex flex-1 flex-col justify-center overflow-x-clip"
      >
        <MarginPattern variant="erratum" />
        <div className="relative z-10 mx-auto w-full max-w-[1280px] px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-t border-ink/85 border-b border-line py-2.5 font-mono text-[11px] tracking-[0.08em] text-ink-3 uppercase">
          <div className="flex items-baseline gap-2.5">
            <span className="font-semibold text-dropout">Erratum · HTTP 404</span>
            <span aria-hidden="true" className="text-ink-3">
              /
            </span>
            <span>Missing folio</span>
          </div>
          <span>BoostEd Research Companion</span>
        </div>

        {/* exception: EX-07 | Broadsheet erratum 404 plate preserving open-canvas monograph shell */}
        <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <MissingFolioMark className="mb-5" />
            <h1 className="font-display text-[clamp(2.2rem,4.2vw,3.4rem)] leading-[1.06] font-medium tracking-[-0.028em] text-balance text-ink">
              This folio is not in the monograph.
            </h1>
            <p className="mt-4 max-w-[52ch] text-[15px] leading-[1.66] text-pretty text-ink-2 sm:text-base">
              The route you requested does not exist in this static benchmark edition. Return to
              the main study or jump straight to a section below.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link
                href="/"
                className={buttonClasses({ variant: "primary", size: "md", className: "group" })}
              >
                <ArrowLeft
                  className="h-4 w-4 transition-transform duration-150 group-hover:-translate-x-0.5"
                  aria-hidden="true"
                />
                Return to monograph
              </Link>
              <a
                href={PUBLICATION.doiUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-11 items-center gap-1 text-[13px] font-medium text-ink-2 underline decoration-line-strong underline-offset-[5px] transition-colors hover:text-ink hover:decoration-ink sm:min-h-10"
              >
                Open JISI DOI
                <span className="sr-only"> (opens in new tab)</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <FigurePlate>
              <div className="border-b border-line py-2.5 font-mono text-[11px] font-semibold tracking-[0.085em] text-ink uppercase">
                Suggested destinations
              </div>
              <ul className="divide-y divide-line">
                {QUICK_ROUTES.map((item) => (
                  <li key={item.num}>
                    {/* exception: EX-06 | Inset focus ring on edge-flush plate link */}
                    <Link
                      href={item.href}
                      className="group flex items-start justify-between gap-4 py-4 transition-colors hover:bg-bg-band/60 focus-visible:outline-offset-[-2px]"
                    >
                      <div className="min-w-0">
                        <div className="flex items-baseline gap-2">
                          <span className="font-mono text-[11px] font-semibold text-ink-3 tnum">
                            § {item.num}
                          </span>
                          <span className="font-display text-lg font-normal text-ink group-hover:underline">
                            {item.title}
                          </span>
                        </div>
                        <p className="mt-0.5 text-xs leading-relaxed text-ink-2">{item.desc}</p>
                      </div>
                      <ArrowUpRight
                        className="mt-1 h-4 w-4 shrink-0 text-ink-3 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </FigurePlate>
          </div>
        </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
