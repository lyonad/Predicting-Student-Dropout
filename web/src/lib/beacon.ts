/**
 * Presentation-layer metadata layered over the verified, auto-generated
 * `extractedData.ts` (produced by `scripts/export_web_data.py`).
 */
import type { ModelName, OutcomeClass, SpecimenCategory } from "@/data/extractedData";
import { CLASS_INK, DOMAIN_INK, MODEL_INK } from "@/lib/tokens";

export type { ModelName, OutcomeClass, SpecimenCategory };

export const BEACON_ACTION_EVENT = "beacon:action";
export const BEACON_TOAST_EVENT = "beacon:toast";
const BEACON_PENDING_ACTION_KEY = "beacon:pending-action";

let warnedMissingSiteUrl = false;

/** Single source of truth for public origin resolution across metadata, robots, and sitemap. */
export function getSiteUrl(): string {
  const candidates = [
    process.env.NEXT_PUBLIC_SITE_URL?.trim(),
    process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim()
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL.trim()}`
      : undefined,
    process.env.VERCEL_URL?.trim() ? `https://${process.env.VERCEL_URL.trim()}` : undefined,
  ];
  for (const raw of candidates) {
    if (!raw) continue;
    try {
      return new URL(raw).origin;
    } catch {
      // Try next candidate
    }
  }
  if (process.env.NODE_ENV === "production" && !warnedMissingSiteUrl) {
    warnedMissingSiteUrl = true;
    console.warn(
      "[BoostEd] NEXT_PUBLIC_SITE_URL is unset; canonical, sitemap, and OpenGraph URLs fall back to http://localhost:3000.",
    );
  }
  return "http://localhost:3000";
}

export type BeaconSandboxProfile = {
  sem1Enrolled: number;
  sem1Approved: number;
  sem2Enrolled: number;
  sem2Approved: number;
  sem1Grade: number;
  sem2Grade: number;
  tuitionUpToDate: boolean;
  scholarship: boolean;
};

export type BeaconAction =
  | { type: "select-student"; id: string; category?: SpecimenCategory }
  | { type: "select-feature"; feature: string }
  | { type: "load-sandbox"; sourceId: string; profile: BeaconSandboxProfile }
  | { type: "open-references"; query?: string }
  | { type: "open-publication" };

export type BeaconToastTone = "info" | "success" | "error";

export type BeaconToastPayload = {
  message: string;
  detail?: string;
  tone?: BeaconToastTone;
};

export const PUBLICATION = {
  title:
    "Comparison of XGBoost, LightGBM, and CatBoost Algorithms for Student Dropout and Academic Success Prediction",
  authors: [
    {
      name: "Lyon Ambrosio Djuanda",
      role: "First & Corresponding Author",
      affiliation:
        "Informatics Engineering Study Program, Faculty of Mathematics and Natural Sciences, Universitas Negeri Semarang",
      email: "lyonad@students.unnes.ac.id",
    },
    {
      name: "Riza Arifudin",
      role: "Co-Author",
      affiliation:
        "Information Systems Study Program, Faculty of Mathematics and Natural Sciences, Universitas Negeri Semarang",
    },
  ],
  authorsShort: "Lyon Ambrosio Djuanda & Riza Arifudin",
  institution: "Universitas Negeri Semarang",
  journal: "Journal of Information Systems and Informatics",
  journalShort: "JISI",
  publisher: "Asosiasi Doktor Sistem Informasi Indonesia",
  volume: 8,
  issue: 6,
  pages: "7323–7354",
  firstPage: "7323",
  lastPage: "7354",
  year: 2026,
  month: "December",
  publishedIso: "2026-12-25",
  publishedDisplay: "December 25, 2026",
  receivedDisplay: "September 11, 2026",
  revisedDisplay: "September 22, 2026",
  acceptedDisplay: "October 24, 2026",
  issnPrint: "2656-5935",
  issnOnline: "2656-4882",
  license: "CC BY 4.0",
  doi: "10.63158/journalisi.v8i6.1963",
  doiUrl: "https://doi.org/10.63158/journalisi.v8i6.1963",
  articleUrl: "https://journal-isi.org/index.php/isi/article/view/1963",
  pdfUrl: "https://journal-isi.org/index.php/isi/article/download/1963/1116",
  citations: {
    apa: "Djuanda, L. A., & Arifudin, R. (2026). Comparison of XGBoost, LightGBM, and CatBoost Algorithms for Student Dropout and Academic Success Prediction. Journal of Information Systems and Informatics, 8(6), 7323–7354. https://doi.org/10.63158/journalisi.v8i6.1963",
    ieee: 'L. A. Djuanda and R. Arifudin, "Comparison of XGBoost, LightGBM, and CatBoost Algorithms for Student Dropout and Academic Success Prediction," Journal of Information Systems and Informatics, vol. 8, no. 6, pp. 7323–7354, Dec. 2026, doi: 10.63158/journalisi.v8i6.1963.',
    bibtex: `@article{djuanda2026comparison,
  author  = {Djuanda, Lyon Ambrosio and Arifudin, Riza},
  title   = {Comparison of XGBoost, LightGBM, and CatBoost Algorithms for Student Dropout and Academic Success Prediction},
  journal = {Journal of Information Systems and Informatics},
  volume  = {8},
  number  = {6},
  pages   = {7323--7354},
  month   = dec,
  year    = {2026},
  issn    = {2656-4882},
  doi     = {10.63158/journalisi.v8i6.1963},
  url     = {https://journal-isi.org/index.php/isi/article/view/1963}
}`,
  },
} as const;

export function dispatchBeaconAction(action: BeaconAction): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent<BeaconAction>(BEACON_ACTION_EVENT, { detail: action }));
}

export function onBeaconAction(handler: (action: BeaconAction) => void): () => void {
  if (typeof window === "undefined") return () => {};
  const listener = (e: Event) => {
    const detail = (e as CustomEvent<BeaconAction>).detail;
    if (detail) handler(detail);
  };
  window.addEventListener(BEACON_ACTION_EVENT, listener);
  return () => window.removeEventListener(BEACON_ACTION_EVENT, listener);
}

export function showBeaconToast(payload: BeaconToastPayload): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent<BeaconToastPayload>(BEACON_TOAST_EVENT, { detail: payload }));
}

/**
 * Persists a one-shot action across client-side route transitions (e.g. from /404 back to /).
 * Safe under private browsing or restricted sessionStorage environments.
 */
export function queueBeaconAction(action: BeaconAction, toast?: BeaconToastPayload): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(BEACON_PENDING_ACTION_KEY, JSON.stringify({ action, toast }));
  } catch {
    // Ignore storage quota / privacy mode errors; hash anchor navigation still succeeds.
  }
}

export function consumeQueuedBeaconAction(): {
  action: BeaconAction;
  toast?: BeaconToastPayload;
} | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(BEACON_PENDING_ACTION_KEY);
    if (!raw) return null;
    window.sessionStorage.removeItem(BEACON_PENDING_ACTION_KEY);
    const parsed = JSON.parse(raw) as { action?: BeaconAction; toast?: BeaconToastPayload };
    if (!parsed?.action || typeof parsed.action.type !== "string") return null;
    return { action: parsed.action, toast: parsed.toast };
  } catch {
    return null;
  }
}

export const MODELS: ModelName[] = ["CatBoost", "XGBoost", "LightGBM"];
export const CLASSES: OutcomeClass[] = ["Dropout", "Enrolled", "Graduate"];

export const MODEL_META: Record<
  ModelName,
  { color: string; tagline: string; superpower: string; blurb: string }
> = {
  CatBoost: {
    color: MODEL_INK.CatBoost,
    tagline: "Symmetric oblivious trees",
    superpower: "0.0026 ms / student",
    blurb:
      "Uniform split conditions across each tree level make batch scoring branch-free and predictable.",
  },
  XGBoost: {
    color: MODEL_INK.XGBoost,
    tagline: "Regularized level-wise trees",
    superpower: "0.8950 macro ROC-AUC",
    blurb:
      "Exact histogram splitting with L1/L2 penalties edges the benchmark on one-vs-rest ranking quality.",
  },
  LightGBM: {
    color: MODEL_INK.LightGBM,
    tagline: "Leaf-wise histogram trees",
    superpower: "0.14 s full retrain",
    blurb:
      "Best-first leaf growth with gradient histograms retrains roughly nine times faster than XGBoost.",
  },
};

export const CLASS_META: Record<OutcomeClass, { color: string; label: string; verb: string }> = {
  Dropout: { color: CLASS_INK.Dropout, label: "Dropout", verb: "leaves before finishing" },
  Enrolled: { color: CLASS_INK.Enrolled, label: "Still enrolled", verb: "is still on the way" },
  Graduate: { color: CLASS_INK.Graduate, label: "Graduate", verb: "crosses the finish line" },
};

const FEATURE_LABELS: Record<string, string> = {
  overall_pass_rate: "Overall pass rate",
  approval_rate_sem1: "Sem-1 approval rate",
  approval_rate_sem2: "Sem-2 approval rate",
  grade_improvement: "Grade momentum (Δ)",
  total_approved: "Total units approved",
  "Tuition fees up to date": "Tuition up to date",
  "Age at enrollment": "Age at enrollment",
  "Admission grade": "Admission grade",
  "Previous qualification (grade)": "Previous qualification grade",
  "Scholarship holder": "Scholarship holder",
  "Debtor": "Debtor",
  "Course": "Course of study",
  "Application mode": "Application mode",
  "Application order": "Application order",
  "Unemployment rate": "Unemployment rate",
  "Inflation rate": "Inflation rate",
  "GDP": "GDP",
  "Mother's qualification": "Mother's qualification",
  "Father's qualification": "Father's qualification",
  "Mother's occupation": "Mother's occupation",
  "Father's occupation": "Father's occupation",
};

export function prettyFeature(raw: string): string {
  if (FEATURE_LABELS[raw]) return FEATURE_LABELS[raw];
  const m = raw.match(/^Curricular units (1st|2nd) sem \((.+)\)$/);
  if (m) return `${m[1] === "1st" ? "Sem-1" : "Sem-2"} units ${m[2]}`;
  return raw;
}

export const DOMAIN_COLORS: Record<string, string> = DOMAIN_INK;
