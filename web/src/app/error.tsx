"use client";

import Link from "next/link";
import { ArrowLeft, RotateCcw } from "lucide-react";
import { useEffect } from "react";
import { BeaconMark } from "@/components/ui/beacon-mark";
import { Button, buttonClasses } from "@/components/ui/button";
import { Callout } from "@/components/ui/callout";
import { FigurePlate } from "@/components/ui/card";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("BoostEd render error:", error);
  }, [error]);

  return (
    <main
      id="main-content"
      className="flex min-h-dvh items-center justify-center bg-bg px-4 py-16 sm:px-6"
    >
      <div className="w-full max-w-xl">
        <div className="double-rule flex items-baseline justify-between gap-2 pt-3 pb-3.5 font-mono text-[11px] tracking-[0.09em] text-ink-3 uppercase">
          <span className="flex items-center gap-2 font-semibold text-ink">
            <span className="inline-block h-1.5 w-1.5 bg-dropout" aria-hidden="true" />
            Runtime recovery
          </span>
          <span className="inline-flex items-center gap-1.5 text-ink">
            <BeaconMark className="h-4 w-[18px]" />
            BoostEd
          </span>
        </div>

        <FigurePlate className="mt-3 p-6 sm:p-8">
          <h1 className="font-display text-3xl leading-[1.1] font-normal tracking-[-0.02em] text-balance text-ink">
            A visualization failed to render cleanly.
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-pretty text-ink-2 sm:text-[15px]">
            No data was lost; BoostEd is a fully static research companion. Retry rendering this
            view or return to the top of the monograph.
          </p>

          {error.digest && (
            <Callout tone="dropout" kicker="Diagnostic reference" className="mt-4 text-xs">
              <span className="font-mono">Digest: {error.digest}</span>
            </Callout>
          )}

          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            <Button variant="primary" size="md" onClick={reset} className="group">
              <RotateCcw
                className="h-4 w-4 transition-transform duration-200 group-hover:-rotate-45"
                aria-hidden="true"
              />
              Retry view
            </Button>
            <Link
              href="/"
              className={buttonClasses({ variant: "secondary", size: "md", className: "group" })}
            >
              <ArrowLeft
                className="h-4 w-4 transition-transform duration-150 group-hover:-translate-x-0.5"
                aria-hidden="true"
              />
              Return home
            </Link>
          </div>
        </FigurePlate>
      </div>
    </main>
  );
}
