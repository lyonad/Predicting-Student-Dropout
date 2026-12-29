"use client";

import { AnimatePresence, motion } from "motion/react";
import { Menu, Search, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { BeaconMark } from "@/components/ui/beacon-mark";
import { buttonClasses } from "@/components/ui/button";
import { EASE_EDITORIAL } from "@/lib/tokens";
import { cn } from "@/lib/utils";

const LINKS = [
  { id: "cohort", num: "01", label: "Cohort" },
  { id: "students", num: "02", label: "Cases" },
  { id: "arena", num: "03", label: "Models" },
  { id: "radar", num: "04", label: "Radar" },
  { id: "sandbox", num: "05", label: "Sandbox" },
  { id: "drivers", num: "06", label: "Drivers" },
  { id: "lab", num: "07", label: "Ablation" },
  { id: "playbook", num: "08", label: "Playbook" },
  { id: "stack", num: "09", label: "Methods" },
];

export function Nav() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [active, setActive] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let rafPending = false;
    let currentActive = "";
    let currentScrolled = false;
    const update = () => {
      rafPending = false;
      const doc = document.documentElement;

      const nextScrolled = window.scrollY > 12;
      if (nextScrolled !== currentScrolled) {
        currentScrolled = nextScrolled;
        setScrolled(nextScrolled);
      }

      let next = "";
      if (!isHome) {
        next = "";
      } else if (window.scrollY < 160) {
        next = "";
      } else if (window.innerHeight + window.scrollY >= doc.scrollHeight - 24) {
        next = LINKS[LINKS.length - 1].id;
      } else {
        for (const l of LINKS) {
          const el = document.getElementById(l.id);
          if (el && el.getBoundingClientRect().top <= 140) {
            next = l.id;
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
      const idx = LINKS.findIndex((l) => l.id === active);
      const nextIdx =
        e.key === "]"
          ? idx < 0
            ? 0
            : Math.min(LINKS.length - 1, idx + 1)
          : idx <= 0
            ? -1
            : idx - 1;

      if (nextIdx < 0) {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        const el = document.getElementById(LINKS[nextIdx].id);
        el?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };
    window.addEventListener("keydown", onChapterKey);
    return () => window.removeEventListener("keydown", onChapterKey);
  }, [active, isHome]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuBtnRef.current?.focus();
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
    const mqDesktop = window.matchMedia("(min-width: 1280px)");
    const onDesktopEnter = (e: MediaQueryListEvent) => {
      if (e.matches) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onClick);
    mqDesktop.addEventListener("change", onDesktopEnter);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onClick);
      mqDesktop.removeEventListener("change", onDesktopEnter);
    };
  }, [open]);

  const openPalette = () => {
    window.dispatchEvent(new Event("beacon:open-palette"));
  };

  const activeLink = LINKS.find((l) => l.id === active);

  return (
    <header
      ref={headerRef}
      className={cn(
        "print-hide sticky top-0 z-[var(--z-nav)] border-b bg-bg/95 backdrop-blur-xs transition-[border-color,box-shadow] duration-200",
        scrolled ? "border-line-strong/80 shadow-xs" : "border-line",
      )}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-14 max-w-[1280px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8"
      >
        <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
          {isHome ? (
            <a
              href="#top"
              className="group inline-flex min-h-11 shrink-0 items-center gap-2"
              aria-label="Beacon | home"
            >
              <BeaconMark className="h-[19px] w-[19px] transition-transform duration-150 group-hover:scale-[1.03]" />
              <span className="font-display text-[1.32rem] leading-none font-medium tracking-[-0.025em] text-ink">
                Beacon
              </span>
              <span
                className="hidden h-3 w-px bg-line-strong sm:inline-block"
                aria-hidden="true"
              />
              <span className="hidden font-mono text-[11px] tracking-[0.095em] text-ink-3 uppercase sm:inline">
                JISI 2026 · Portalegre
              </span>
            </a>
          ) : (
            <Link
              href="/"
              className="group inline-flex min-h-11 shrink-0 items-center gap-2"
              aria-label="Beacon | return to monograph home"
            >
              <BeaconMark className="h-[19px] w-[19px] transition-transform duration-150 group-hover:scale-[1.03]" />
              <span className="font-display text-[1.32rem] leading-none font-medium tracking-[-0.025em] text-ink">
                Beacon
              </span>
              <span
                className="hidden h-3 w-px bg-line-strong sm:inline-block"
                aria-hidden="true"
              />
              <span className="hidden font-mono text-[11px] tracking-[0.095em] text-ink-3 uppercase sm:inline">
                JISI 2026 · Portalegre
              </span>
            </Link>
          )}

          {/* Live chapter indicator on mobile & tablet */}
          {activeLink && (
            <span className="inline-flex items-center gap-1.5 truncate rounded-sm border border-line bg-surface px-2 py-0.5 font-mono text-[11px] text-ink-2 xl:hidden">
              <span className="font-semibold text-ink tnum">§{activeLink.num}</span>
              <span className="truncate">{activeLink.label}</span>
            </span>
          )}
        </div>

        <ul className="hidden items-center gap-0.5 xl:flex">
          {LINKS.map((l) => {
            const isActive = isHome && active === l.id;
            const linkClass = cn(
              "relative inline-flex h-14 items-center gap-1 px-2.5 text-xs whitespace-nowrap transition-colors duration-150",
              isActive ? "font-medium text-ink" : "text-ink-3 hover:text-ink",
            );
            const content = (
              <>
                <span
                  className={cn(
                    "font-mono text-[11px] tnum transition-colors",
                    isActive ? "text-ink" : "text-ink-3",
                  )}
                >
                  {l.num}
                </span>
                <span>{l.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="beacon-nav-active"
                    aria-hidden="true"
                    transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
                    className="absolute right-2 bottom-0 left-2 h-[2px] bg-ink"
                  />
                )}
              </>
            );
            return (
              <li key={l.id} className="relative">
                {isHome ? (
                  <a
                    href={`#${l.id}`}
                    aria-current={isActive ? "true" : undefined}
                    className={linkClass}
                  >
                    {content}
                  </a>
                ) : (
                  <Link href={`/#${l.id}`} className={linkClass}>
                    {content}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={openPalette}
            aria-label="Open quick index"
            className={buttonClasses({
              variant: "secondary",
              size: "touch",
              className: "h-11 min-w-11 px-2.5 sm:h-9 sm:min-w-0 sm:px-3",
            })}
          >
            <Search className="h-4 w-4 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Index</span>
            <kbd className="hidden rounded-xs border border-line bg-bg px-1.5 py-0.5 font-mono text-[11px] leading-none text-ink-3 sm:inline">
              ⌘K
            </kbd>
          </button>
          <button
            ref={menuBtnRef}
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls={open ? "mobile-nav" : undefined}
            className={buttonClasses({
              variant: "icon",
              size: "touch",
              className: "h-11 w-11 text-ink xl:hidden",
            })}
          >
            {open ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            ref={drawerRef}
            id="mobile-nav"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.18, ease: EASE_EDITORIAL } }}
            exit={{ opacity: 0, y: -4, transition: { duration: 0.11, ease: EASE_EDITORIAL } }}
            className="max-h-[calc(100dvh-3.75rem)] overflow-y-auto overscroll-contain border-t border-line bg-surface shadow-md xl:hidden"
          >
            <ul className="mx-auto grid max-w-[1280px] grid-cols-2 gap-px bg-line sm:grid-cols-3">
              {LINKS.map((l, idx) => (
                <li
                  key={l.id}
                  className={cn(
                    "bg-surface",
                    idx === LINKS.length - 1 && LINKS.length % 2 === 1 && "col-span-2 sm:col-span-1",
                  )}
                >
                  {isHome ? (
                    <a
                      href={`#${l.id}`}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "flex min-h-11 items-center gap-2 px-4 py-3 text-sm transition-colors sm:px-5",
                        active === l.id
                          ? "bg-bg-2 font-medium text-ink"
                          : "text-ink-2 hover:bg-bg-2/45 hover:text-ink",
                      )}
                    >
                      <span className="font-mono text-[11px] text-ink-3 tnum">{l.num}</span>
                      <span>{l.label}</span>
                    </a>
                  ) : (
                    <Link
                      href={`/#${l.id}`}
                      onClick={() => setOpen(false)}
                      className="flex min-h-11 items-center gap-2 px-4 py-3 text-sm text-ink-2 transition-colors hover:bg-bg-2/45 hover:text-ink sm:px-5"
                    >
                      <span className="font-mono text-[11px] text-ink-3 tnum">{l.num}</span>
                      <span>{l.label}</span>
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
