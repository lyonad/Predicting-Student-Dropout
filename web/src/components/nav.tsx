"use client";

import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, Search, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { BeaconMark } from "@/components/ui/beacon-mark";
import { EASE_EDITORIAL } from "@/lib/tokens";
import { cn } from "@/lib/utils";

const CHAPTERS = [
  { id: "cohort", num: "01", label: "Cohort", desc: "4,424 entrants & 80/20 split" },
  { id: "students", num: "02", label: "Cases", desc: "16 holdout student dossiers" },
  { id: "arena", num: "03", label: "Models", desc: "Benchmark, ROC & McNemar" },
  { id: "radar", num: "04", label: "Radar", desc: "885-student threshold field" },
  { id: "sandbox", num: "05", label: "Sandbox", desc: "Counterfactual profile test" },
  { id: "drivers", num: "06", label: "Drivers", desc: "41 signals & correlation map" },
  { id: "lab", num: "07", label: "Ablation", desc: "36 raw vs. 41 engineered" },
  { id: "playbook", num: "08", label: "Playbook", desc: "Empirical 4-tier outreach" },
  { id: "stack", num: "09", label: "Methods", desc: "Protocol, paper & 40 sources" },
] as const;

const PRIMARY_ANCHORS: { id: string; label: string; match: ReadonlySet<string> }[] = [
  { id: "arena", label: "Models", match: new Set(["arena", "lab", "drivers"]) },
  { id: "radar", label: "Interactive", match: new Set(["radar", "sandbox", "students"]) },
  { id: "publication", label: "Paper", match: new Set(["stack", "playbook"]) },
];

export function Nav() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [active, setActive] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const [nearFooter, setNearFooter] = useState(false);
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const contentsBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let rafPending = false;
    let currentActive = "";
    let currentScrolled = false;
    let currentPastHero = false;
    let currentNearFooter = false;

    const update = () => {
      rafPending = false;
      const doc = document.documentElement;

      const nextScrolled = window.scrollY > 12;
      if (nextScrolled !== currentScrolled) {
        currentScrolled = nextScrolled;
        setScrolled(nextScrolled);
      }

      const nextPastHero = isHome && window.scrollY > 420;
      if (nextPastHero !== currentPastHero) {
        currentPastHero = nextPastHero;
        setPastHero(nextPastHero);
      }

      const footer = document.querySelector("footer");
      const nextNearFooter = footer ? footer.getBoundingClientRect().top < window.innerHeight * 0.72 : false;
      if (nextNearFooter !== currentNearFooter) {
        currentNearFooter = nextNearFooter;
        setNearFooter(nextNearFooter);
      }

      let next = "";
      if (!isHome) {
        next = "";
      } else if (window.scrollY < 160) {
        next = "";
      } else if (window.innerHeight + window.scrollY >= doc.scrollHeight - 24) {
        next = CHAPTERS[CHAPTERS.length - 1].id;
      } else {
        for (const ch of CHAPTERS) {
          const el = document.getElementById(ch.id);
          if (el && el.getBoundingClientRect().top <= 140) {
            next = ch.id;
          }
        }
      }
      if (next !== currentActive) {
        currentActive = next;
        setActive(next);
      }
    };

    const onScroll = () => {
      if (!rafPending) {
        rafPending = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    window.addEventListener("hashchange", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("hashchange", onScroll);
    };
  }, [isHome]);

  // Keyboard chapter stepping: `[` previous chapter, `]` next chapter (home route only)
  useEffect(() => {
    if (!isHome) return;
    const onChapterKey = (e: KeyboardEvent) => {
      if (e.key !== "[" && e.key !== "]") return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (document.querySelector('[role="dialog"]')) return;
      const t = e.target as HTMLElement | null;
      if (
        t?.tagName === "INPUT" ||
        t?.tagName === "TEXTAREA" ||
        t?.tagName === "SELECT" ||
        t?.isContentEditable
      ) {
        return;
      }
      e.preventDefault();
      const idx = CHAPTERS.findIndex((c) => c.id === active);
      const nextIdx =
        e.key === "]"
          ? idx < 0
            ? 0
            : Math.min(CHAPTERS.length - 1, idx + 1)
          : idx <= 0
            ? -1
            : idx - 1;

      if (nextIdx < 0) {
        if (window.location.hash) window.history.pushState(null, "", "#top");
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        const targetId = CHAPTERS[nextIdx].id;
        const el = document.getElementById(targetId);
        if (el) {
          if (window.location.hash !== `#${targetId}`) {
            window.history.pushState(null, "", `#${targetId}`);
          }
          el.scrollIntoView({ behavior: "smooth", block: "start" });
          el.focus({ preventScroll: true });
        }
      }
    };
    window.addEventListener("keydown", onChapterKey);
    return () => window.removeEventListener("keydown", onChapterKey);
  }, [active, isHome]);

  // Contents drawer keyboard trap, Escape close, and outside-click dismissal
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        contentsBtnRef.current?.focus();
      } else if (e.key === "Tab" && drawerRef.current) {
        const focusables = drawerRef.current.querySelectorAll<HTMLElement>("a[href], button");
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    const onClick = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  const openPalette = () => {
    setOpen(false);
    window.dispatchEvent(new Event("beacon:open-palette"));
  };

  const activeChapter = CHAPTERS.find((c) => c.id === active);

  const brandContent = (
    <>
      <BeaconMark className="h-[22px] w-[25px]" />
      <span className="font-display text-[1.35rem] leading-none font-medium tracking-[-0.025em] text-ink">
        BoostEd
      </span>
      <span className="hidden font-mono text-[11px] tracking-[0.07em] text-ink-3 uppercase sm:inline">
        JISI 2026
      </span>
    </>
  );

  return (
    <>
      <header
        ref={headerRef}
        className={cn(
          "print-hide sticky top-0 z-[var(--z-nav)] border-b bg-bg transition-colors duration-150",
          scrolled || open ? "border-line-strong/75" : "border-line",
        )}
      >
        <nav
          aria-label="Primary"
          className="mx-auto flex h-14 max-w-[1280px] items-center justify-between gap-2 px-4 sm:gap-4 sm:px-6 lg:px-8"
        >
          <div className="flex min-w-0 items-center gap-2 sm:gap-3">
            {isHome ? (
              <a
                href="#top"
                className="inline-flex min-h-11 shrink-0 items-center gap-2 sm:gap-2.5"
                aria-label="BoostEd | home"
              >
                {brandContent}
              </a>
            ) : (
              <Link
                href="/"
                className="inline-flex min-h-11 shrink-0 items-center gap-2 sm:gap-2.5"
                aria-label="BoostEd | return to monograph home"
              >
                {brandContent}
              </Link>
            )}

            {activeChapter && (
              <span className="inline-flex min-w-0 items-center gap-1.5 truncate font-mono text-[11px] text-ink-3">
                <span aria-hidden="true">/</span>
                <span className="shrink-0 font-medium text-ink tnum">§{activeChapter.num}</span>
                <span className="hidden truncate text-ink-2 sm:inline">{activeChapter.label}</span>
              </span>
            )}
          </div>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-4 lg:gap-5">
            <ul className="hidden items-center gap-7 md:flex">
              {PRIMARY_ANCHORS.map((anchor) => {
                const isGroupActive = isHome && active !== "" && anchor.match.has(active);
                const anchorClass = cn(
                  "inline-flex min-h-11 items-center text-[13px] tracking-[-0.005em] underline-offset-[6px] transition-colors hover:text-ink hover:underline sm:min-h-9",
                  isGroupActive ? "font-medium text-ink underline" : "text-ink-2",
                );
                return (
                  <li key={anchor.id}>
                    {isHome ? (
                      <a href={`#${anchor.id}`} className={anchorClass}>
                        {anchor.label}
                      </a>
                    ) : (
                      <Link href={`/#${anchor.id}`} className={anchorClass}>
                        {anchor.label}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>

            <span className="hidden h-3.5 w-px bg-line md:block" aria-hidden="true" />

            <button
              ref={contentsBtnRef}
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls={open ? "contents-drawer" : undefined}
              className={cn(
                "inline-flex min-h-11 cursor-pointer items-center gap-1.5 px-2.5 text-[13px] font-medium transition-colors sm:min-h-9 sm:px-2",
                open ? "text-ink underline underline-offset-[6px]" : "text-ink-2 hover:text-ink",
              )}
            >
              <span>Contents</span>
              {open ? (
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5 text-ink-3" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={openPalette}
              aria-label="Open quick index"
              className="inline-flex h-11 min-w-11 cursor-pointer items-center justify-center gap-2 border border-line-strong bg-transparent px-2.5 text-xs font-medium text-ink transition-colors hover:border-ink hover:bg-ink hover:text-bg sm:h-8 sm:min-w-0 sm:px-3"
            >
              <Search className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Index</span>
              <kbd className="hidden font-mono text-[11px] leading-none opacity-70 sm:inline">
                ⌘K
              </kbd>
            </button>
          </div>
        </nav>

        {/* Sleek editorial Contents drawer overlaid below nav (absolute so opening/closing never shifts scroll targets) */}
        <AnimatePresence>
          {open && (
            <motion.div
              ref={drawerRef}
              id="contents-drawer"
              aria-label="Monograph table of contents"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0, transition: { duration: 0.16, ease: EASE_EDITORIAL } }}
              exit={{ opacity: 0, y: -4, transition: { duration: 0.11, ease: EASE_EDITORIAL } }}
              className="absolute inset-x-0 top-full max-h-[calc(100dvh-3.5rem)] overflow-y-auto overscroll-contain border-t border-line border-b border-b-ink/85 bg-bg"
            >
              <div className="mx-auto max-w-[1280px] px-4 py-6 sm:px-6 lg:px-8">
                <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-2.5 font-mono text-[11px] tracking-[0.08em] text-ink-3 uppercase">
                  <span>Monograph contents · 9 sections</span>
                  <span className="hidden sm:inline">Press [ or ] to step between chapters</span>
                </div>
                <ol className="grid grid-cols-1 gap-x-8 gap-y-1 sm:grid-cols-2 lg:grid-cols-3">
                  {CHAPTERS.map((ch) => {
                    const isCurrent = isHome && active === ch.id;
                    const itemClass = cn(
                      "group flex min-h-11 items-baseline gap-3 border-b border-line/70 py-2.5 transition-colors hover:border-ink",
                      isCurrent && "border-ink",
                    );
                    const inner = (
                      <>
                        <span
                          className={cn(
                            "font-mono text-[11px] tnum",
                            isCurrent ? "font-semibold text-ink" : "text-ink-3 group-hover:text-ink",
                          )}
                        >
                          {ch.num}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span
                            className={cn(
                              "block text-[14px] leading-snug group-hover:text-ink group-hover:underline underline-offset-4",
                              isCurrent ? "font-medium text-ink" : "text-ink-2",
                            )}
                          >
                            {ch.label}
                          </span>
                          <span className="block truncate text-xs text-ink-3">{ch.desc}</span>
                        </span>
                      </>
                    );
                    return (
                      <li key={ch.id}>
                        {isHome ? (
                          <a
                            href={`#${ch.id}`}
                            aria-current={isCurrent ? "true" : undefined}
                            onClick={() => setOpen(false)}
                            className={itemClass}
                          >
                            {inner}
                          </a>
                        ) : (
                          <Link
                            href={`/#${ch.id}`}
                            onClick={() => setOpen(false)}
                            className={itemClass}
                          >
                            {inner}
                          </Link>
                        )}
                      </li>
                    );
                  })}
                </ol>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Minimal scroll side-rail chapter index (hidden on Hero, narrow viewports, and dark Footer) */}
      {isHome && (
        <aside
          aria-label="Section index"
          className={cn(
            "print-hide fixed top-1/2 right-3 z-[var(--z-sticky)] hidden -translate-y-1/2 flex-col items-end gap-0.5 transition-opacity duration-200 min-[1420px]:flex 2xl:right-6",
            pastHero && !nearFooter ? "opacity-100" : "pointer-events-none opacity-0",
          )}
        >
          <ol className="flex flex-col items-end">
            {CHAPTERS.map((ch) => {
              const isCurrent = active === ch.id;
              return (
                <li key={ch.id} className="group relative flex items-center justify-end">
                  <a
                    href={`#${ch.id}`}
                    aria-label={`Section ${ch.num}: ${ch.label}`}
                    aria-current={isCurrent ? "true" : undefined}
                    tabIndex={pastHero && !nearFooter ? 0 : -1}
                    className="flex h-7 items-center gap-2 py-1 ps-2 pe-0.5 text-end"
                  >
                    <span className="pointer-events-none absolute right-full me-2 border border-line bg-bg px-2 py-0.5 font-mono text-[11px] whitespace-nowrap text-ink opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-within:opacity-100">
                      {ch.num} · {ch.label}
                    </span>
                    <span
                      className={cn(
                        "font-mono text-[11px] leading-none tnum transition-colors",
                        isCurrent ? "font-semibold text-ink" : "text-ink-3 group-hover:text-ink",
                      )}
                    >
                      {ch.num}
                    </span>
                    <span
                      aria-hidden="true"
                      className={cn(
                        "block h-px transition-[width,background-color] duration-200",
                        isCurrent
                          ? "w-4 bg-ink"
                          : "w-2 bg-line-strong group-hover:w-3.5 group-hover:bg-ink",
                      )}
                    />
                  </a>
                </li>
              );
            })}
          </ol>
        </aside>
      )}
    </>
  );
}
