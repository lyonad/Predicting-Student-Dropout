import type { MetadataRoute } from "next";
import { SURFACE } from "@/lib/tokens";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "BoostEd | Student Dropout & Academic Success Benchmark",
    short_name: "BoostEd",
    description:
      "Interactive GBDT research companion comparing CatBoost, XGBoost, and LightGBM on 4,424 undergraduate records (JISI 2026).",
    start_url: "/",
    display: "browser",
    background_color: SURFACE.paper,
    theme_color: SURFACE.paper,
    icons: [
      {
        src: "/logo.png",
        sizes: "814x722",
        type: "image/png",
      },
    ],
  };
}
