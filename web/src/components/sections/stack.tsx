"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Check, Copy, Download, FileText, Printer } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button, buttonClasses } from "@/components/ui/button";
import { Callout } from "@/components/ui/callout";
import { FigureHeader, FigurePlate, SectionBand } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { SearchInput } from "@/components/ui/input";
import { SectionHeading } from "@/components/ui/section-heading";
import { Segmented } from "@/components/ui/segmented";
import {
  MODELS,
  MODEL_META,
  PUBLICATION,
  onBeaconAction,
  showBeaconToast,
  type ModelName,
} from "@/lib/beacon";
import { CLASS_INK, DARK_MODEL_INK, EASE_EDITORIAL, MODEL_INK } from "@/lib/tokens";
import { COMPLETE_CONFIGS, CONFUSION_MATRICES, SYSTEM_ENVIRONMENT } from "@/data/extractedData";
import { FULL_REFERENCES, type ReferenceCategory } from "@/data/referencesData";
import { cn } from "@/lib/utils";

const STEPS = [
  { n: "01", t: "Load", d: "4,424 students × 36 raw attributes. Zero missing values." },
  {
    n: "02",
    t: "Split first",
    d: "Stratified 80 / 20 (seed 42): 3,539 train, 885 sealed holdout before feature engineering.",
  },
  {
    n: "03",
    t: "Engineer",
    d: "Five row-wise progression ratios. No cohort statistics, eliminating leakage.",
  },
  {
    n: "04",
    t: "Tune",
    d: "Optuna TPE: 50 trials × 5 folds per model, restricted to training data.",
  },
  { n: "05", t: "Validate", d: "Stratified 5-fold cross-validation optimizing weighted F1." },
  {
    n: "06",
    t: "Evaluate once",
    d: "Single holdout pass: 11 metrics, McNemar, bootstrap CIs, Brier reliability.",
  },
  {
    n: "07",
    t: "Benchmark speed",
    d: "10 timed repetitions + 2 warm-ups for training and batch scoring latency.",
  },
];

const CB_MISS_PCT = (CONFUSION_MATRICES.CatBoost.dropoutAsGraduateRate * 100).toFixed(1);

const LIMITS = [
  {
    n: "01",
    t: "Post-first-year, not first-semester",
    d: "Models consume second-semester outcomes, making this a year-two retention diagnostic rather than a week-six warning.",
  },
  {
    n: "02",
    t: "Enrolled class ambiguity",
    d: "Still-enrolled students plateau near F1 ≈ 50. Registry records alone cannot distinguish slow progress from quiet withdrawal.",
  },
  {
    n: "03",
    t: "High-grade blind spots",
    d: `CatBoost classifies ${CB_MISS_PCT}% of observed dropouts as graduates: students with strong grades who withdrew for unobserved reasons.`,
  },
  {
    n: "04",
    t: "Single-institution scope",
    d: "Trained on Portuguese grading, tuition, and degree rules. Retrain and recalibrate locally before applying elsewhere.",
  },
];

type RefFilter = "all" | ReferenceCategory;

const REF_CATS: { value: RefFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "edm", label: "EDM" },
  { value: "gbdt", label: "GBDT" },
  { value: "optimization", label: "Optimization" },
  { value: "campus", label: "Smart Campus" },
];

const REF_CAT_META: Record<ReferenceCategory, { label: string; color: string }> = {
  edm: { label: "EDM", color: MODEL_INK.LightGBM },
  gbdt: { label: "GBDT", color: MODEL_INK.CatBoost },
  optimization: { label: "Optimization", color: CLASS_INK.Enrolled },
  campus: { label: "Smart Campus", color: CLASS_INK.Graduate },
};

const REF_SUGGESTIONS = ["CatBoost", "Optuna", "Vo", "2026"];

function ConfigPanel() {
  const [m, setM] = useState<ModelName>("CatBoost");
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<number | null>(null);
  const rawConfig = COMPLETE_CONFIGS[m];
  const entries = Object.entries(rawConfig).filter(([k]) => k !== "note_on_leaves");
  const note = "note_on_leaves" in rawConfig ? String(rawConfig.note_on_leaves) : null;

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  const copyJson = async () => {
    try {
      const payload = JSON.stringify(Object.fromEntries(entries), null, 2);
      await navigator.clipboard.writeText(payload);
      setCopied(true);
      showBeaconToast({
        message: `Copied ${m} hyperparameters`,
        detail: `${entries.length} Optuna-tuned parameters (JSON)`,
        tone: "success",
      });
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      showBeaconToast({
        message: "Clipboard access blocked",
        detail: "Select and copy the JSON block manually.",
        tone: "error",
      });
    }
  };

  return (
    <FigurePlate className="pt-2.5 pb-5 sm:pt-3 sm:pb-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-3">
        <div>
          <div className="font-mono text-[11px] tracking-[0.085em] text-ink-3 uppercase">
            Selected hyperparameters
          </div>
          <h3 className="font-display mt-1 text-2xl font-normal text-ink">
            Final Optuna TPE configuration
          </h3>
        </div>
        <Segmented
          size="sm"
          ariaLabel="Model"
          value={m}
          onChange={(next) => {
            setM(next);
            setCopied(false);
          }}
          options={MODELS.map((x) => ({ value: x, label: x, color: MODEL_META[x].color }))}
        />
      </div>

      <div className="mt-5 overflow-hidden border border-ink-border bg-ink-surface text-ink-fg">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink-border px-4 py-2">
          <div className="flex items-center gap-2.5 font-mono text-[11px]">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-xs"
              style={{ background: DARK_MODEL_INK[m] }}
            />
            <span className="font-medium text-ink-fg">{m.toLowerCase()}.config.json</span>
            <span className="text-ink-fg-muted">· {entries.length} params</span>
          </div>
          <Button
            variant="ink-outline"
            size="sm"
            onClick={copyJson}
            className="print-hide min-h-11 px-2.5 py-1 font-mono text-[11px] sm:min-h-7"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 text-ink-accent-emerald" aria-hidden="true" />
            ) : (
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            {copied ? "Copied" : "Copy JSON"}
          </Button>
        </div>
        <AnimatePresence mode="wait">
          <motion.pre
            key={m}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.15, ease: EASE_EDITORIAL } }}
            exit={{ opacity: 0, transition: { duration: 0.09, ease: EASE_EDITORIAL } }}
            className="overflow-x-auto py-4 pr-5 pl-3 font-mono text-[12.5px] leading-6"
          >
            <div className="flex">
              <span
                aria-hidden="true"
                className="mr-4 inline-block w-6 shrink-0 text-right text-[11px] text-ink-fg-muted/85 select-none"
              >
                01
              </span>
              <span className="text-ink-fg-muted">{"{"}</span>
            </div>
            {entries.map(([k, v], i) => (
              <div key={k} className="flex">
                <span
                  aria-hidden="true"
                  className="mr-4 inline-block w-6 shrink-0 text-right text-[11px] text-ink-fg-muted/85 select-none"
                >
                  {String(i + 2).padStart(2, "0")}
                </span>
                <span>
                  {"  "}
                  <span className="text-ink-accent-blue">&quot;{k}&quot;</span>
                  <span className="text-ink-fg-muted">: </span>
                  <span
                    className={
                      typeof v === "string" ? "text-ink-accent-emerald" : "text-ink-accent-amber"
                    }
                  >
                    {typeof v === "string" ? `"${v}"` : String(v)}
                  </span>
                  {i < entries.length - 1 && <span className="text-ink-fg-muted">,</span>}
                </span>
              </div>
            ))}
            <div className="flex">
              <span
                aria-hidden="true"
                className="mr-4 inline-block w-6 shrink-0 text-right text-[11px] text-ink-fg-muted/85 select-none"
              >
                {String(entries.length + 2).padStart(2, "0")}
              </span>
              <span className="text-ink-fg-muted">{"}"}</span>
            </div>
          </motion.pre>
        </AnimatePresence>
      </div>

      {note && (
        <Callout tone="lightgbm" kicker="Implementation note" className="mt-4">
          {note}
        </Callout>
      )}
    </FigurePlate>
  );
}

type CiteFormat = "apa" | "ieee" | "bibtex";

const CITE_FORMATS: { value: CiteFormat; label: string }[] = [
  { value: "apa", label: "APA" },
  { value: "ieee", label: "IEEE" },
  { value: "bibtex", label: "BibTeX" },
];

function PublicationPanel() {
  const [fmt, setFmt] = useState<CiteFormat>("apa");
  const [copied, setCopied] = useState(false);
  const [flash, setFlash] = useState(false);
  const timerRef = useRef<number | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const off = onBeaconAction((action) => {
      if (action.type !== "open-publication") return;
      setFlash(true);
      if (timerRef.current) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setFlash(false), 1600);
      document
        .getElementById("publication")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    return () => {
      off();
      if (timerRef.current) window.clearTimeout(timerRef.current);
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  const citationText = PUBLICATION.citations[fmt];

  const copyCitation = async () => {
    try {
      await navigator.clipboard.writeText(citationText);
      setCopied(true);
      showBeaconToast({
        message: `Copied ${fmt.toUpperCase()} citation`,
        detail: `doi:${PUBLICATION.doi}`,
        tone: "success",
      });
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      showBeaconToast({
        message: "Clipboard access blocked",
        detail: "Select and copy the citation text manually.",
        tone: "error",
      });
    }
  };

  const downloadBib = () => {
    const blob = new Blob([`${PUBLICATION.citations.bibtex}\n`], {
      type: "application/x-bibtex;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "djuanda2026comparison.bib";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showBeaconToast({
      message: "Downloaded djuanda2026comparison.bib",
      detail: "Ready for Zotero / Overleaf import",
      tone: "success",
    });
  };

  return (
    <div id="publication" className="mt-10 scroll-mt-6">
      <FigurePlate
        className={cn(
          "pt-3 pb-5 transition-shadow duration-200 sm:pt-3.5 sm:pb-6",
          flash && "ring-2 ring-catboost/60",
        )}
      >
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line pb-5">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] tracking-[0.08em] text-ink-3 uppercase">
              <Badge tone="graduate" className="uppercase">
                Published · Version of Record
              </Badge>
              <span>
                {PUBLICATION.journalShort} · Vol. {PUBLICATION.volume}, No. {PUBLICATION.issue} ·
                pp. {PUBLICATION.pages}
              </span>
              <span aria-hidden="true">·</span>
              <span>{PUBLICATION.license}</span>
            </div>
            <h3 className="font-display mt-3.5 text-2xl leading-[1.15] font-normal text-ink sm:text-[1.75rem]">
              {PUBLICATION.title}
            </h3>
            <p className="mt-1.5 text-sm text-ink-2">
              <strong className="font-medium text-ink">{PUBLICATION.authorsShort}</strong>{" "}
              <span aria-hidden="true">·</span> {PUBLICATION.journal}, {PUBLICATION.month}{" "}
              {PUBLICATION.year}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={PUBLICATION.doiUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClasses({ variant: "primary", size: "sm" })}
            >
              Open DOI
              <span className="sr-only"> (opens in new tab)</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={PUBLICATION.pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClasses({ variant: "secondary", size: "sm" })}
            >
              <FileText className="h-3.5 w-3.5 text-ink-2" aria-hidden="true" />
              Article PDF
              <span className="sr-only"> (opens in new tab)</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => window.print()}
              className="print-hide"
              title="Print or save monograph as PDF"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              Print
            </Button>
          </div>
        </div>

        <div className="mt-5 grid gap-6 border-b border-line pb-5 md:grid-cols-2 md:gap-8">
          <div>
            <div className="mb-2.5 font-mono text-[11px] font-semibold tracking-[0.095em] text-ink-3 uppercase">
              Authors &amp; affiliations
            </div>
            <div className="divide-y divide-line border-y border-line">
              {PUBLICATION.authors.map((a) => (
                <div key={a.name} className="py-3">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="text-sm font-medium text-ink">{a.name}</span>
                    <span className="font-mono text-[11px] text-ink-3">{a.role}</span>
                  </div>
                  <p className="mt-0.5 text-xs leading-relaxed text-ink-2">{a.affiliation}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-2.5 font-mono text-[11px] font-semibold tracking-[0.095em] text-ink-3 uppercase">
              Journal record
            </div>
            <dl className="divide-y divide-line border-y border-line text-xs">
              {[
                ["DOI", PUBLICATION.doi],
                [
                  "Published",
                  `${PUBLICATION.publishedDisplay} (Accepted ${PUBLICATION.acceptedDisplay})`,
                ],
                [
                  "Issue & pages",
                  `Vol. ${PUBLICATION.volume}, No. ${PUBLICATION.issue} · pp. ${PUBLICATION.pages}`,
                ],
                ["ISSN", `p-ISSN ${PUBLICATION.issnPrint} · e-ISSN ${PUBLICATION.issnOnline}`],
                ["Publisher", PUBLICATION.publisher],
              ].map(([k, v]) => (
                <div key={k} className="flex flex-wrap items-baseline justify-between gap-2 py-2.5">
                  <dt className="font-mono text-[11px] text-ink-3 uppercase">{k}</dt>
                  <dd className="font-mono text-[11px] text-ink tnum">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="mt-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="font-mono text-[11px] font-semibold tracking-[0.095em] text-ink-3 uppercase">
              Cite this article
            </div>
            <Segmented
              size="sm"
              ariaLabel="Citation format"
              value={fmt}
              onChange={(next) => {
                setFmt(next);
                setCopied(false);
              }}
              options={CITE_FORMATS}
            />
          </div>

          <div className="mt-3 overflow-hidden border border-ink-border bg-ink-surface text-ink-fg">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink-border px-4 py-2">
              <span className="font-mono text-[11px] text-ink-fg-muted">
                {fmt === "bibtex" ? "djuanda2026comparison.bib" : `citation.${fmt}.txt`}
              </span>
              <div className="print-hide flex items-center gap-1.5">
                <Button
                  variant="ink-outline"
                  size="sm"
                  onClick={downloadBib}
                  aria-label="Download BibTeX citation file djuanda2026comparison.bib"
                  className="min-h-11 px-2.5 py-1 font-mono text-[11px] sm:min-h-7"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  .bib
                </Button>
                <Button
                  variant="ink-outline"
                  size="sm"
                  onClick={copyCitation}
                  className="min-h-11 px-2.5 py-1 font-mono text-[11px] sm:min-h-7"
                >
                  {copied ? (
                    <Check className="h-3.5 w-3.5 text-ink-accent-emerald" aria-hidden="true" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  {copied ? "Copied" : "Copy citation"}
                </Button>
              </div>
            </div>
            <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed whitespace-pre-wrap text-ink-fg-2">
              {citationText}
            </pre>
          </div>
        </div>

        <Callout tone="catboost" kicker="Extended Companion Note" className="mt-5 text-xs sm:text-[13px]">
          All core holdout metrics (accuracy 78.53% / 77.85% / 77.51%, macro F1 71.79%, ROC-AUC
          0.8950, per-class scores, 5-fold CV, confusion matrices, and McNemar 2×2 tests) match the
          published JISI Version of Record identically. As an extended interactive companion, BoostEd
          additionally includes follow-up diagnostic analyses completed after the September 2026
          typeset revision: the 36-vs-41 feature ablation, 95% bootstrap equivalence intervals
          (±2.5%), 10-bin Brier calibration curves, 10-run mean ± SD timing benchmarks (the
          published PDF reports single-run 0.15 s / 1.17 s / 0.57 s alongside Wilcoxon signed-rank
          p = 0.4375), and the identical-cohort comparison against Vo et al. (2026) (the published
          PDF Table 8 compares against Arini et al., 2026 and cites Bettahi et al., 2025 as [31]).
        </Callout>
      </FigurePlate>
    </div>
  );
}

function LiteraturePanel() {
  const [cat, setCat] = useState<RefFilter>("all");
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState(false);
  const [flash, setFlash] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    const off = onBeaconAction((action) => {
      if (action.type !== "open-references") return;
      setCat("all");
      setQuery(action.query ?? "");
      setExpanded(true);
      setFlash(true);
      if (timerRef.current) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setFlash(false), 1600);
      document.getElementById("references")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    return () => {
      off();
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FULL_REFERENCES.filter((r) => {
      if (cat !== "all" && r.category !== cat) return false;
      if (!q) return true;
      return (
        r.text.toLowerCase().includes(q) ||
        r.year.includes(q) ||
        r.doi.toLowerCase().includes(q) ||
        r.tag.toLowerCase().includes(q)
      );
    });
  }, [cat, query]);

  const INITIAL_COUNT = 6;
  const shown = expanded || query.trim() ? filtered : filtered.slice(0, INITIAL_COUNT);

  return (
    <div id="references" className="mt-10 scroll-mt-6">
      <FigurePlate
        className={cn(
          "pt-2.5 pb-5 transition-shadow duration-200 sm:pt-3 sm:pb-6",
          flash && "ring-2 ring-catboost/60",
        )}
      >
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-3">
          <div>
            <div className="font-mono text-[11px] tracking-[0.095em] text-ink-3 uppercase">
              Bibliography · {FULL_REFERENCES.length} peer-reviewed sources
            </div>
            <h3 className="font-display mt-1 text-2xl font-normal text-ink sm:text-3xl">
              References &amp; citations
            </h3>
          </div>
          <SearchInput
            value={query}
            onChange={setQuery}
            placeholder="Search author, title, year, DOI…"
            ariaLabel="Search references"
            className="print-hide w-full sm:w-72"
          />
        </div>

        <div className="print-hide mt-4 flex flex-wrap items-center justify-between gap-3">
          <Segmented
            size="sm"
            ariaLabel="Reference category"
            value={cat}
            onChange={setCat}
            options={REF_CATS}
          />
          <span aria-live="polite" aria-atomic="true" className="font-mono text-[11px] text-ink-3 tnum">
            {filtered.length} matching
          </span>
        </div>

        {shown.length === 0 ? (
          <div className="mt-5">
            <EmptyState
              title="No references match your search"
              description={`Zero entries found in ${cat === "all" ? "all 40 citations" : cat.toUpperCase()} for “${query.trim().length > 48 ? `${query.trim().slice(0, 48)}…` : query.trim()}”.`}
              suggestions={REF_SUGGESTIONS}
              onSelectSuggestion={(s) => {
                setCat("all");
                setQuery(s);
              }}
              onReset={() => {
                setCat("all");
                setQuery("");
              }}
            />
          </div>
        ) : (
          <ul className="mt-5 divide-y divide-line border-y border-line">
            {shown.map((r) => {
              const meta = REF_CAT_META[r.category];
              return (
                <li
                  key={r.num}
                  className="flex flex-col gap-2 py-4 transition-colors hover:bg-bg-2/45 sm:flex-row sm:items-start sm:gap-5 sm:px-2"
                >
                  <div className="flex shrink-0 items-center gap-2 sm:w-28 sm:flex-col sm:items-start sm:gap-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-semibold text-ink tnum">
                        {r.tag}
                      </span>
                      <span className="font-mono text-[11px] text-ink-3 tnum">{r.year}</span>
                    </div>
                    <span
                      className="font-mono text-[11px] font-medium tracking-[0.07em] uppercase"
                      style={{ color: meta.color }}
                    >
                      {meta.label}
                    </span>
                  </div>
                  <div className="min-w-0 flex-1 text-xs leading-relaxed text-ink-2 sm:text-[13px]">
                    <p>{r.text}</p>
                    {r.doi && (
                      /* exception: EX-05 | Inline bibliography DOI link uses 24px WCAG 2.2 AA target spacing */
                      <a
                        href={`https://doi.org/${r.doi}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-0.5 inline-flex min-h-6 items-center gap-1 py-1 font-mono text-[11px] text-catboost [overflow-wrap:anywhere] underline-offset-4 hover:underline"
                      >
                        doi:{r.doi}
                        <span className="sr-only"> (opens in new tab)</span>
                        <ArrowUpRight className="h-3 w-3 shrink-0" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        )}

        {!query.trim() && filtered.length > INITIAL_COUNT && (
          <div className="print-hide mt-4 flex justify-center">
            <Button variant="secondary" size="sm" onClick={() => setExpanded((v) => !v)}>
              {expanded ? "Collapse references" : `Show all ${filtered.length} references`}
            </Button>
          </div>
        )}
      </FigurePlate>
    </div>
  );
}

export function Stack() {
  const env = SYSTEM_ENVIRONMENT;
  const runtimeSpecs = [
    ["Python", env.Python],
    ["XGBoost", env.XGBoost],
    ["LightGBM", env.LightGBM],
    ["CatBoost", env.CatBoost],
    ["Optuna", env.Optuna],
    ["scikit-learn", env["scikit-learn"]],
    ["pandas", env.Pandas],
    ["NumPy", env.NumPy],
  ];

  return (
    <SectionBand id="stack" tone="paper" rhythm="airy" aria-labelledby="stack-title">
      <SectionHeading
        id="stack-title"
        index="09"
        kicker="Methods & sources"
        folio="7-Step Protocol · VoR JISI 2026 · 40 References"
        title="Pipeline, hyperparameters, and limitations."
        lead="Reproducible leak-free protocol, exact tuned configurations, runtime environment specifications, and a plain statement of scope boundaries."
      />

      {/* Hairline-grid pipeline */}
      <div className="mt-10">
        <FigurePlate>
          <FigureHeader
            anchorId="protocol"
            label="Protocol"
            title="7-step leak-free experimental pipeline"
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s, i) => (
              <div
                key={s.n}
                className={cn(
                  "py-5",
                  i < 6 && "border-b border-line",
                  i === 6 && "border-b border-line sm:border-b-0",
                  i >= 4 && "lg:border-b-0",
                  i % 2 === 0 ? "sm:border-e sm:border-line sm:pe-5" : "sm:ps-5",
                  i % 4 !== 3 && "lg:border-e lg:border-line lg:pe-5",
                  i % 4 !== 0 && "lg:ps-5",
                )}
              >
                <div className="font-mono text-[11px] font-semibold text-ink-3 tnum">{s.n}</div>
                <div className="font-display mt-1 text-lg font-medium text-ink">{s.t}</div>
                <p className="mt-1 text-xs leading-relaxed text-ink-2 sm:text-[13px]">{s.d}</p>
              </div>
            ))}
            <div className="flex flex-col justify-center bg-bg-band/60 p-5">
              <div className="mb-2.5 font-mono text-[11px] font-semibold tracking-[0.09em] text-ink-3 uppercase">
                Verified runtime
              </div>
              <dl className="grid grid-cols-2 gap-x-3 gap-y-1 font-mono text-[11px] tnum lg:grid-cols-1 xl:grid-cols-2">
                {runtimeSpecs.map(([k, v]) => (
                  <div
                    key={k}
                    className="flex items-baseline justify-between gap-1 border-b border-line/70 pb-1"
                  >
                    <dt className="text-ink-3">{k}</dt>
                    <dd className="font-medium text-ink">{v}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-2.5 font-mono text-[11px] leading-relaxed text-ink-3">
                <div>{env.CPU_Model}</div>
                <div>
                  {env.RAM} · {env.OS}
                </div>
              </div>
            </div>
          </div>
        </FigurePlate>
      </div>

      <div className="mt-10">
        <ConfigPanel />
      </div>

      <div className="mt-10">
        <FigurePlate>
          <FigureHeader
            anchorId="boundaries"
            label="Boundaries"
            title="Scope & known limitations"
            meta="4 empirical caveats"
          />
          <div className="grid sm:grid-cols-2">
            {LIMITS.map((l, i) => (
              <div
                key={l.t}
                className={cn(
                  "py-6",
                  i < 2 && "border-b border-line",
                  i === 2 && "border-b border-line sm:border-b-0",
                  i % 2 === 0 ? "sm:border-e sm:border-line sm:pe-7" : "sm:ps-7",
                )}
              >
                <div className="font-mono text-[11px] font-semibold tracking-[0.09em] text-dropout uppercase">
                  Limitation {l.n}
                </div>
                <h3 className="font-display mt-3.5 text-xl font-normal text-ink">{l.t}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-2">{l.d}</p>
              </div>
            ))}
          </div>
        </FigurePlate>
      </div>

      <PublicationPanel />

      <LiteraturePanel />
    </SectionBand>
  );
}
