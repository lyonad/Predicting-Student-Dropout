import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero/hero";
import { Marquee } from "@/components/sections/marquee";
import { Cohort } from "@/components/sections/cohort";
import { Students } from "@/components/sections/students";
import { Arena } from "@/components/sections/arena";
import { Radar } from "@/components/sections/radar";
import { Simulator } from "@/components/sections/simulator";
import { Drivers } from "@/components/sections/drivers";
import { Lab } from "@/components/sections/lab";
import { Playbook } from "@/components/sections/playbook";
import { Stack } from "@/components/sections/stack";
import { BackToTop } from "@/components/ui/back-to-top";
import { CommandPalette } from "@/components/ui/command-palette";
import { PUBLICATION, getSiteUrl } from "@/lib/beacon";

const SITE_URL = getSiteUrl();

const SCHOLARLY_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "ScholarlyArticle",
  headline: PUBLICATION.title,
  name: "BoostEd | Student Dropout & Academic Success Benchmark",
  description:
    "Extended interactive research companion comparing XGBoost, LightGBM, and CatBoost across 4,424 undergraduate records from the Polytechnic Institute of Portalegre.",
  inLanguage: "en",
  isAccessibleForFree: true,
  datePublished: PUBLICATION.publishedIso,
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": `${SITE_URL}/`,
  },
  identifier: {
    "@type": "PropertyValue",
    propertyID: "DOI",
    value: PUBLICATION.doi,
  },
  sameAs: PUBLICATION.doiUrl,
  url: PUBLICATION.articleUrl,
  license: "https://creativecommons.org/licenses/by/4.0/",
  pageStart: PUBLICATION.firstPage,
  pageEnd: PUBLICATION.lastPage,
  keywords: [
    "student dropout prediction",
    "early warning system",
    "XGBoost",
    "LightGBM",
    "CatBoost",
    "educational data mining",
  ],
  publisher: {
    "@type": "Organization",
    name: PUBLICATION.publisher,
  },
  author: PUBLICATION.authors.map((a) => ({
    "@type": "Person",
    name: a.name,
    affiliation: {
      "@type": "Organization",
      name: a.affiliation,
    },
  })),
  isPartOf: {
    "@type": "PublicationIssue",
    issueNumber: String(PUBLICATION.issue),
    isPartOf: {
      "@type": "PublicationVolume",
      volumeNumber: String(PUBLICATION.volume),
      isPartOf: {
        "@type": "Periodical",
        name: PUBLICATION.journal,
        issn: PUBLICATION.issnOnline,
      },
    },
  },
  isBasedOn: {
    "@type": "Dataset",
    name: "Predict Students' Dropout and Academic Success",
    identifier: "https://doi.org/10.24432/C5MC89",
    license: "https://creativecommons.org/licenses/by/4.0/",
  },
};

export default function Home() {
  const jsonLdString = JSON.stringify(SCHOLARLY_JSON_LD).replace(/</g, "\\u003c");
  return (
    <>
      <script type="application/ld+json">{jsonLdString}</script>
      <Nav />
      <CommandPalette />
      <main id="main-content">
        <Hero />
        <Marquee />
        <Cohort />
        <Students />
        <Arena />
        <Radar />
        <Simulator />
        <Drivers />
        <Lab />
        <Playbook />
        <Stack />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
