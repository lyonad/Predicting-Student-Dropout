import type { Metadata, Viewport } from "next";
import { Geist, Newsreader } from "next/font/google";
import { MotionProvider } from "@/components/providers/motion-provider";
import { ToastProvider } from "@/components/ui/toast";
import { getSiteUrl, PUBLICATION } from "@/lib/beacon";
import { SURFACE } from "@/lib/tokens";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  alternates: {
    canonical: "/",
  },
  title: "BoostEd | Student Dropout & Academic Success Benchmark",
  icons: {
    icon: [{ url: "/logo.png", type: "image/png" }],
    apple: "/apple-icon",
  },
  description:
    "Extended interactive research companion to Djuanda & Arifudin (JISI, Vol. 8, No. 6, 2026) comparing XGBoost, LightGBM, and CatBoost on 4,424 undergraduate records from the Polytechnic Institute of Portalegre.",
  authors: PUBLICATION.authors.map((a) => ({ name: a.name })),
  keywords: [
    "student dropout prediction",
    "early warning system",
    "XGBoost",
    "LightGBM",
    "CatBoost",
    "educational data mining",
    "research benchmark",
    "Journal of Information Systems and Informatics",
  ],
  openGraph: {
    siteName: "BoostEd",
    locale: "en_US",
    url: "/",
    title: "BoostEd | Student Dropout & Academic Success Benchmark",
    description:
      "Extended interactive companion to Djuanda & Arifudin (JISI 2026, doi:10.63158/journalisi.v8i6.1963): cohort profiles, holdout cases, ROC/calibration diagnostics, threshold tradeoffs, and intervention tiers.",
    type: "article",
    publishedTime: PUBLICATION.publishedIso,
    authors: PUBLICATION.authors.map((a) => a.name),
  },
  twitter: {
    card: "summary_large_image",
    title: "BoostEd | Student Dropout & Academic Success Benchmark",
    description:
      "Interactive GBDT benchmark of CatBoost, XGBoost, and LightGBM on 4,424 undergraduate records (JISI 2026).",
  },
  other: {
    citation_title: PUBLICATION.title,
    citation_author: PUBLICATION.authors.map((a) => a.name),
    citation_journal_title: PUBLICATION.journal,
    citation_volume: String(PUBLICATION.volume),
    citation_issue: String(PUBLICATION.issue),
    citation_firstpage: PUBLICATION.firstPage,
    citation_lastpage: PUBLICATION.lastPage,
    citation_publication_date: "2026/12/25",
    citation_doi: PUBLICATION.doi,
    citation_pdf_url: PUBLICATION.pdfUrl,
  },
};

export const viewport: Viewport = {
  themeColor: SURFACE.paper,
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${newsreader.variable}`}
    >
      <body className="min-h-screen antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[var(--z-skip)] focus:rounded-none focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-bg"
        >
          Skip to main content
        </a>
        <MotionProvider>
          {children}
          <ToastProvider />
        </MotionProvider>
      </body>
    </html>
  );
}
