import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Beacon | Student Dropout & Academic Success Benchmark",
    short_name: "Beacon",
    description:
      "Interactive GBDT research companion comparing CatBoost, XGBoost, and LightGBM on 4,424 undergraduate records (JISI 2026).",
    start_url: "/",
    display: "browser",
    background_color: "#f5f2eb",
    theme_color: "#f5f2eb",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
