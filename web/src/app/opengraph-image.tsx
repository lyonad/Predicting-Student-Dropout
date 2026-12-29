import { ImageResponse } from "next/og";
import { PUBLICATION } from "@/lib/beacon";
import { CLASS_INK, INK, MODEL_INK, SURFACE } from "@/lib/tokens";
import { CLASS_DISTRIBUTION, MASTER_METRICS, TIER_EMPIRICAL } from "@/data/extractedData";

export const alt =
  "Beacon | Student Dropout & Academic Success Benchmark (Djuanda & Arifudin, JISI 2026)";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  const cat = MASTER_METRICS.CatBoost;
  const xgb = MASTER_METRICS.XGBoost;
  const fullTotal = CLASS_DISTRIBUTION.full.total;
  const totalDropouts = TIER_EMPIRICAL.reduce((sum, tier) => sum + tier.dropout, 0);
  const flaggedDropouts = TIER_EMPIRICAL.filter((tier) => tier.id !== "low_risk").reduce(
    (sum, tier) => sum + tier.dropout,
    0,
  );
  const capturePct = totalDropouts > 0 ? (flaggedDropouts / totalDropouts) * 100 : 0;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: SURFACE.paper,
          color: INK.primary,
          padding: "56px 64px",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        {/* Top masthead rule */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: `3px solid ${INK.primary}`,
            borderBottom: `1px solid ${INK.line}`,
            padding: "14px 0",
            fontSize: 17,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: INK.muted,
          }}
        >
          <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                gap: 3,
                width: 26,
                height: 26,
                padding: 4,
                border: `2px solid ${INK.primary}`,
                background: SURFACE.paper,
              }}
            >
              <div style={{ width: 15, height: 3, background: CLASS_INK.Graduate }} />
              <div style={{ width: 6, height: 3, background: CLASS_INK.Enrolled }} />
              <div style={{ width: 10, height: 3, background: CLASS_INK.Dropout }} />
            </div>
            <span style={{ fontWeight: 700, color: INK.primary }}>BEACON</span>
            <span>·</span>
            <span>{`${PUBLICATION.journalShort} VOL. ${PUBLICATION.volume}, NO. ${PUBLICATION.issue} (${PUBLICATION.year})`}</span>
          </div>
          <span>{`N = ${fullTotal.toLocaleString("en-US")} · PORTALEGRE COHORT`}</span>
        </div>

        {/* Center editorial thesis */}
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div
            style={{
              display: "flex",
              fontSize: 62,
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              color: INK.primary,
              maxWidth: 880,
            }}
          >
            {"Predicting student dropout before\u00A0year\u00A0two."}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 23,
              lineHeight: 1.45,
              color: INK.secondary,
              maxWidth: 960,
            }}
          >
            {`Interactive GBDT benchmark of CatBoost, XGBoost, and LightGBM across 4,424 undergraduate records · ${PUBLICATION.authorsShort}`}
          </div>

          {/* 3-class proportion bar */}
          <div style={{ display: "flex", height: 10, width: "100%", marginTop: 8 }}>
            <div style={{ width: "49.9%", background: CLASS_INK.Graduate }} />
            <div style={{ width: "18.0%", background: CLASS_INK.Enrolled }} />
            <div style={{ width: "32.1%", background: CLASS_INK.Dropout }} />
          </div>
        </div>

        {/* Bottom 4-column key findings ledger */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: `2px solid ${INK.primary}`,
            paddingTop: 22,
            gap: 28,
          }}
        >
          {[
            {
              label: "TOP ACCURACY",
              value: `${(cat.accuracy * 100).toFixed(2)}%`,
              sub: "CatBoost · McNemar p ≥ 0.28",
              color: MODEL_INK.CatBoost,
            },
            {
              label: "PEAK ROC-AUC",
              value: xgb.rocAuc.toFixed(4),
              sub: "XGBoost · OvR macro",
              color: MODEL_INK.XGBoost,
            },
            {
              label: "BATCH LATENCY",
              value: `${cat.inferTimeMean.toFixed(4)} ms`,
              sub: "Per student · 2.8× vs XGB",
              color: MODEL_INK.LightGBM,
            },
            {
              label: "TIER 1–3 CAPTURE",
              value: `${capturePct.toFixed(1)}%`,
              sub: `${flaggedDropouts} of ${totalDropouts} holdout dropouts`,
              color: CLASS_INK.Graduate,
            },
          ].map((k) => (
            <div key={k.label} style={{ display: "flex", flexDirection: "column", flex: 1 }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  fontSize: 13,
                  fontWeight: 600,
                  letterSpacing: "0.08em",
                  color: INK.muted,
                }}
              >
                <span style={{ width: 8, height: 8, background: k.color }} />
                <span>{k.label}</span>
              </div>
              <div
                style={{
                  display: "flex",
                  fontSize: 38,
                  fontWeight: 700,
                  letterSpacing: "-0.025em",
                  marginTop: 6,
                  color: INK.primary,
                }}
              >
                {k.value}
              </div>
              <div style={{ fontSize: 14, color: INK.muted, marginTop: 2 }}>{k.sub}</div>
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size },
  );
}
