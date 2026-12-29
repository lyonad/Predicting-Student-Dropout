import type { MetadataRoute } from "next";
import { SURFACE } from "@/lib/tokens";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Beacon | Student Dropout & Academic Success Benchmark",
    short_name: "Beacon",
    description:
      "Interactive GBDT research companion comparing CatBoost, XGBoost, and LightGBM on 4,424 undergraduate records (JISI 2026).",
    start_url: "/",
    display: "browser",
    background_color: SURFACE.paper,
    theme_color: SURFACE.paper,
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
