"use client";

import { AnimatePresence, motion } from "motion/react";
import { Activity, ArrowRight, BookOpen, Compass, Search, User, X } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { EmptyState } from "@/components/ui/empty-state";
import {
  CLASS_META,
  DOMAIN_COLORS,
  dispatchBeaconAction,
  prettyFeature,
  queueBeaconAction,
  showBeaconToast,
  type OutcomeClass,
  type SpecimenCategory,
} from "@/lib/beacon";
import { EASE_EDITORIAL, INK } from "@/lib/tokens";
import { FEATURE_IMPORTANCES, HOLDOUT_SPECIMENS } from "@/data/extractedData";
import { FULL_REFERENCES } from "@/data/referencesData";
import { cn } from "@/lib/utils";

type PaletteGroup = "Sections" | "Holdout cases" | "Predictive signals" | "References";

type PaletteItem = {
  id: string;
  group: PaletteGroup;
  label: string;
  meta: string;
  href: string;
  color?: string;
  rawId?: string;
  category?: SpecimenCategory;
  rawFeature?: string;
  refQuery?: string;
};

const GROUP_ORDER: PaletteGroup[] = [
  "Sections",
  "Holdout cases",
  "Predictive signals",
  "References",
];

const SECTIONS: PaletteItem[] = [
  { id: "sec-cohort", group: "Sections", label: "01 · The cohort", meta: "4,424 students & waffle chart", href: "#cohort" },
  { id: "sec-students", group: "Sections", label: "02 · Holdout cases", meta: "16 case studies (15 unique students)", href: "#students" },
  { id: "sec-arena", group: "Sections", label: "03 · Model benchmark", meta: "Metrics, ROC, McNemar & Vo et al. (2026)", href: "#arena" },
  { id: "sec-radar", group: "Sections", label: "04 · Risk radar", meta: "Threshold simulator & tradeoff curve", href: "#radar" },
  { id: "sec-sandbox", group: "Sections", label: "05 · Counterfactual sandbox", meta: "Test a custom student trajectory", href: "#sandbox" },
  { id: "sec-drivers", group: "Sections", label: "06 · Feature drivers", meta: "41 signals & Pearson r heatmap", href: "#drivers" },
  { id: "sec-lab", group: "Sections", label: "07 · Feature ablation", meta: "36 vs. 41 feature comparison", href: "#lab" },
  { id: "sec-playbook", group: "Sections", label: "08 · Intervention playbook", meta: "3-tier empirical outreach rules", href: "#playbook" },
  { id: "sec-stack", group: "Sections", label: "09 · Methods & sources", meta: "Pipeline, configs & limitations", href: "#stack" },
  {
    id: "sec-publication",
    group: "Sections",
    label: "09a · Published paper & citation",
    meta: "JISI Vol. 8 No. 6 · Djuanda & Arifudin (2026) · DOI, PDF, APA/IEEE/BibTeX",
    href: "#publication",
  },
  {
    id: "sec-references",
    group: "Sections",
    label: "09b · Literature & citations",
    meta: "40 peer-reviewed references & DOIs",
    href: "#references",
  },
];

const STUDENT_ITEMS: PaletteItem[] = HOLDOUT_SPECIMENS.map((s) => ({
  id: `stu-${s.category}-${s.id}`,
  group: "Holdout cases",
  label: `Student ${s.id}`,
  meta: `${s.category} · Actual: ${s.trueClass}`,
  href: "#students",
  color: CLASS_META[s.trueClass as OutcomeClass].color,
  rawId: s.id,
  category: s.category,
}));

const FEATURE_ITEMS: PaletteItem[] = [...FEATURE_IMPORTANCES]
  .sort((a, b) => b.consensusGain - a.consensusGain)
  .map((f, idx) => ({
    id: `feat-${f.feature}`,
    group: "Predictive signals",
    label: prettyFeature(f.feature),
    meta: `#${idx + 1} · ${(f.consensusGain * 100).toFixed(1)}% consensus gain`,
    href: "#drivers",
    color: DOMAIN_COLORS[f.domain] ?? INK.muted,
    rawFeature: f.feature,
  }));

const REFERENCE_ITEMS: PaletteItem[] = FULL_REFERENCES.map((r) => ({
  id: `ref-${r.num}`,
  group: "References",
  label: `${r.tag} ${r.text.slice(0, 74)}${r.text.length > 74 ? "…" : ""}`,
  meta: `${r.year || "ref"} · ${r.category.toUpperCase()}${r.doi ? ` · doi:${r.doi}` : ""}`,
  href: "#references",
  refQuery: r.tag,
}));

const ALL_ITEMS: PaletteItem[] = [
  ...SECTIONS,
  ...STUDENT_ITEMS,
  ...FEATURE_ITEMS,
  ...REFERENCE_ITEMS,
];

const SUGGESTED_QUERIES = ["H-0808", "tuition", "McNemar", "Vo", "radar"];

export function CommandPalette() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [cursor, setCursor] = useState(0);
  const listboxId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const itemRefs = useRef<Map<number, HTMLButtonElement>>(new Map());
  const prevFocusRef = useRef<HTMLElement | null>(null);
  const jumpedRef = useRef(false);

  const openPalette = () => {
    prevFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    jumpedRef.current = false;
    setQuery("");
    setCursor(0);
    setOpen(true);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const inField =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.tagName === "SELECT" ||
        target?.isContentEditable;

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => {
          if (!v) {
            prevFocusRef.current =
              document.activeElement instanceof HTMLElement ? document.activeElement : null;
            jumpedRef.current = false;
            setQuery("");
            setCursor(0);
          }
          return !v;
        });
      } else if (e.key === "/" && !inField && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        openPalette();
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    const onOpenEvent = () => openPalette();

    window.addEventListener("keydown", onKey);
    window.addEventListener("beacon:open-palette", onOpenEvent);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("beacon:open-palette", onOpenEvent);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const id = window.setTimeout(() => inputRef.current?.focus(), 20);
    return () => {
      window.clearTimeout(id);
      document.body.style.overflow = prevOverflow;
      if (!jumpedRef.current) {
        prevFocusRef.current?.focus();
      }
      jumpedRef.current = false;
    };
  }, [open]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [...SECTIONS, ...STUDENT_ITEMS.slice(0, 4), ...FEATURE_ITEMS.slice(0, 5)];
    return ALL_ITEMS.filter(
      (it) =>
        it.label.toLowerCase().includes(q) ||
        it.meta.toLowerCase().includes(q) ||
        it.group.toLowerCase().includes(q) ||
        (it.rawFeature?.toLowerCase().includes(q) ?? false),
    );
  }, [query]);

  const grouped = useMemo(() => {
    let flatIndex = 0;
    return GROUP_ORDER.map((group) => {
      const items = filtered
        .filter((it) => it.group === group)
        .map((item) => ({ item, index: flatIndex++ }));
      return { group, items };
    }).filter((g) => g.items.length > 0);
  }, [filtered]);

  const flatOrdered = useMemo(
    () => grouped.flatMap((g) => g.items.map((x) => x.item)),
    [grouped],
  );
  const safeCursor = Math.min(cursor, Math.max(0, flatOrdered.length - 1));
  const activeOptionId = flatOrdered[safeCursor]
    ? `${listboxId}-opt-${flatOrdered[safeCursor].id}`
    : undefined;

  useEffect(() => {
    if (!open) return;
    const el = itemRefs.current.get(safeCursor);
    el?.scrollIntoView({ block: "nearest" });
  }, [open, safeCursor]);

  const focusDestination = (selector: string) => {
    const target = document.querySelector<HTMLElement>(selector);
    if (!target) return;
    if (!target.hasAttribute("tabindex")) {
      target.setAttribute("tabindex", "-1");
    }
    target.focus({ preventScroll: true });
  };

  const syncHash = (hash: string) => {
    if (typeof window !== "undefined" && hash.startsWith("#") && window.location.hash !== hash) {
      window.history.pushState(null, "", hash);
    }
  };

  const go = (item: PaletteItem) => {
    jumpedRef.current = true;
    setOpen(false);
    const onHome = pathname === "/";

    if (item.group === "Holdout cases" && item.rawId) {
      const action = {
        type: "select-student" as const,
        id: item.rawId,
        category: item.category,
      };
      const toast = { message: `Jumped to Student ${item.rawId}`, detail: item.meta };
      if (!onHome) {
        queueBeaconAction(action, toast);
        router.push(`/${item.href}`);
        return;
      }
      syncHash(item.href);
      dispatchBeaconAction(action);
      showBeaconToast(toast);
      window.requestAnimationFrame(() => focusDestination(item.href));
      return;
    }
    if (item.group === "Predictive signals" && item.rawFeature) {
      const action = { type: "select-feature" as const, feature: item.rawFeature };
      const toast = { message: `Selected signal: ${item.label}`, detail: item.meta };
      if (!onHome) {
        queueBeaconAction(action, toast);
        router.push(`/${item.href}`);
        return;
      }
      syncHash(item.href);
      dispatchBeaconAction(action);
      showBeaconToast(toast);
      window.requestAnimationFrame(() => focusDestination(item.href));
      return;
    }
    if (item.group === "References") {
      const action = { type: "open-references" as const, query: item.refQuery };
      const toast = {
        message: `Filtered bibliography for ${item.refQuery ?? "references"}`,
      };
      if (!onHome) {
        queueBeaconAction(action, toast);
        router.push(`/${item.href}`);
        return;
      }
      syncHash(item.href);
      dispatchBeaconAction(action);
      showBeaconToast(toast);
      window.requestAnimationFrame(() => focusDestination(item.href));
      return;
    }
    if (item.href === "#publication") {
      const action = { type: "open-publication" as const };
      if (!onHome) {
        queueBeaconAction(action);
        router.push("/#publication");
        return;
      }
      syncHash("#publication");
      dispatchBeaconAction(action);
      window.requestAnimationFrame(() => focusDestination("#publication"));
      return;
    }
    if (item.href === "#references") {
      const action = { type: "open-references" as const };
      if (!onHome) {
        queueBeaconAction(action);
        router.push("/#references");
        return;
      }
      syncHash("#references");
      dispatchBeaconAction(action);
      window.requestAnimationFrame(() => focusDestination("#references"));
      return;
    }
    if (!onHome) {
      router.push(`/${item.href}`);
      return;
    }
    syncHash(item.href);
    const target = document.querySelector<HTMLElement>(item.href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      window.requestAnimationFrame(() => focusDestination(item.href));
    }
  };

  const handleDialogKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "Tab" || !dialogRef.current) return;
    const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
      'input:not([disabled]), button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
    );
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
  };

  const handleInputKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setCursor((c) => (flatOrdered.length ? (c + 1) % flatOrdered.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setCursor((c) =>
        flatOrdered.length ? (c - 1 + flatOrdered.length) % flatOrdered.length : 0,
      );
    } else if (e.key === "Home" && !query && flatOrdered.length > 0) {
      e.preventDefault();
      setCursor(0);
    } else if (e.key === "End" && !query && flatOrdered.length > 0) {
      e.preventDefault();
      setCursor(flatOrdered.length - 1);
    } else if (e.key === "Enter" && flatOrdered[safeCursor]) {
      e.preventDefault();
      go(flatOrdered[safeCursor]);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Quick index"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { duration: 0.16 } }}
          exit={{ opacity: 0, transition: { duration: 0.1 } }}
          className="fixed inset-0 z-[var(--z-modal)] flex items-start justify-center bg-ink/40 px-4 pt-[min(8dvh,2.5rem)] backdrop-blur-[2px] sm:pt-[min(12dvh,6rem)]"
          onClick={() => setOpen(false)}
          onKeyDown={handleDialogKeyDown}
        >
          <motion.div
            ref={dialogRef}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.18, ease: EASE_EDITORIAL } }}
            exit={{ opacity: 0, y: -5, transition: { duration: 0.11, ease: EASE_EDITORIAL } }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-md border border-line-strong border-t-2 border-t-ink bg-surface shadow-modal"
          >
            <div className="flex items-center gap-3 border-b border-line px-4 py-3 transition-colors focus-within:border-ink">
              <Search className="h-4 w-4 shrink-0 text-ink-3" aria-hidden="true" />
              <input
                ref={inputRef}
                role="combobox"
                aria-expanded={open}
                aria-controls={listboxId}
                aria-autocomplete="list"
                aria-activedescendant={activeOptionId}
                enterKeyHint="search"
                autoComplete="off"
                spellCheck={false}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setCursor(0);
                }}
                onKeyDown={handleInputKey}
                placeholder="Jump to section, case (H-0808), signal, or citation…"
                aria-label="Search sections, holdout cases, features, or references"
                className="w-full bg-transparent text-base text-ink placeholder:text-ink-3 focus:outline-none focus-visible:outline-none sm:text-sm"
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close index"
                className="grid h-11 w-11 shrink-0 cursor-pointer place-items-center rounded-sm border border-line text-ink-3 transition-colors hover:border-ink hover:bg-bg-2 hover:text-ink sm:h-8 sm:w-8"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div
              id={listboxId}
              className="max-h-[min(55dvh,calc(100dvh-10rem))] overflow-y-auto overscroll-contain p-2"
              role="listbox"
              aria-label="Index results"
            >
              {grouped.length === 0 ? (
                <div className="p-2">
                  <EmptyState
                    title={`No matches for “${query.trim().length > 48 ? `${query.trim().slice(0, 48)}…` : query.trim()}”`}
                    description="Search across 9 sections, 16 holdout cases, 41 predictive signals, and 40 peer-reviewed citations."
                    suggestions={SUGGESTED_QUERIES}
                    onSelectSuggestion={(s) => {
                      setQuery(s);
                      setCursor(0);
                      inputRef.current?.focus();
                    }}
                    onReset={() => {
                      setQuery("");
                      setCursor(0);
                      inputRef.current?.focus();
                    }}
                    resetLabel="Clear search"
                  />
                </div>
              ) : (
                <div role="presentation" className="space-y-3">
                  {grouped.map(({ group, items }) => (
                    <div
                      key={group}
                      role="group"
                      aria-label={group}
                      className="flex flex-col gap-0.5"
                    >
                      <div
                        role="presentation"
                        className="px-3 pt-1 pb-1 font-mono text-[11px] font-semibold tracking-[0.095em] text-ink-3 uppercase"
                      >
                        {group}
                      </div>
                      {items.map(({ item, index }) => {
                        const active = index === safeCursor;
                        const Icon =
                          item.href === "#references" || item.href === "#publication"
                            ? BookOpen
                            : item.group === "Sections"
                              ? Compass
                              : item.group === "Holdout cases"
                                ? User
                                : Activity;
                        return (
                          <button
                            key={item.id}
                            id={`${listboxId}-opt-${item.id}`}
                            ref={(el) => {
                              if (el) itemRefs.current.set(index, el);
                              else itemRefs.current.delete(index);
                            }}
                            type="button"
                            role="option"
                            aria-selected={active}
                            onPointerEnter={() => setCursor(index)}
                            onClick={() => go(item)}
                            className={cn(
                              "flex w-full cursor-pointer items-center gap-3 rounded-sm px-3 py-2 text-start transition-colors",
                              active ? "bg-bg-2 text-ink" : "text-ink-2 hover:bg-bg-2/45",
                            )}
                          >
                            <span
                              aria-hidden="true"
                              className="grid h-5 w-5 shrink-0 place-items-center text-ink-3"
                              style={item.color ? { color: item.color } : undefined}
                            >
                              <Icon className="h-3.5 w-3.5" strokeWidth={1.75} />
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="block truncate text-sm font-medium text-ink">
                                {item.label}
                              </span>
                              <span className="block truncate text-xs text-ink-3">
                                {item.meta}
                              </span>
                            </span>
                            {active && (
                              <ArrowRight
                                className="h-3.5 w-3.5 shrink-0 text-ink"
                                aria-hidden="true"
                              />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line bg-bg-2/45 px-4 py-2 font-mono text-[11px] text-ink-3">
              <span className="sr-only" aria-live="polite" aria-atomic="true">
                {flatOrdered.length} {flatOrdered.length === 1 ? "result" : "results"} available
              </span>
              <span>↑↓ navigate · Enter open · [ ] chapters · Esc close</span>
              <span>⌘K · /</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
