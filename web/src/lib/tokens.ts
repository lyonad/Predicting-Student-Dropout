/**
 * Single programmatic source of truth mirroring `globals.css` design tokens
 * for HTML5 <canvas>, D3 SVG attributes, and inline style bindings.
 */
import type { ModelName, OutcomeClass } from "@/data/extractedData";

export const SURFACE = {
  paper: "#f5f2eb",
  band: "#ede8dc",
  card: "#fbf9f4",
  chart: "#f7f4ec",
  canvas: "#f2ede3",
} as const;

export const INK = {
  primary: "#171614",
  secondary: "#44413b",
  muted: "#5d584f",
  line: "#d6cebe",
  lineStrong: "#b0a693",
  grid: "rgba(23,22,20,0.085)",
  gridSoft: "rgba(23,22,20,0.05)",
  axis: "rgba(23,22,20,0.28)",
  guide: "rgba(23,22,20,0.32)",
} as const;

export const DARK_ACCENT = {
  emerald: "#6cd3a8",
  blue: "#90baf7",
  amber: "#f2c679",
  crimson: "#e46c60",
  orange: "#e6895b",
  muted: "#5d584f",
} as const;

export const MODEL_INK: Record<ModelName, string> = {
  CatBoost: "#224a8a",
  XGBoost: "#b5471a",
  LightGBM: "#116f75",
};

export const DARK_MODEL_INK: Record<ModelName, string> = {
  CatBoost: DARK_ACCENT.blue,
  XGBoost: DARK_ACCENT.orange,
  LightGBM: DARK_ACCENT.emerald,
};

export const CLASS_INK: Record<OutcomeClass, string> = {
  Dropout: "#b83227",
  Enrolled: "#945c07",
  Graduate: "#196b4d",
};

export const CLASS_RGB: Record<OutcomeClass, string> = {
  Dropout: "184,50,39",
  Enrolled: "148,92,7",
  Graduate: "25,107,77",
};

export const DOMAIN_INK: Record<string, string> = {
  "Engineered Velocity": "#6b3465",
  "Academic Performance": "#224a8a",
  "Socio-Economic": "#945c07",
  Demographic: "#b5471a",
  "Academic Path": "#116f75",
  Macroeconomic: "#5d584f",
};

export const ENGINEERED_INK = "#6b3465";
export const LIGHTGBM_SPLIT_INK = "#4b979c";

export const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export function hexWithAlpha(hex: string, alpha: number): string {
  const n = parseInt(hex.slice(1), 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
}
