import { ImageResponse } from "next/og";
import { CLASS_INK, INK, SURFACE } from "@/lib/tokens";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** 180x180 iOS home-screen touch icon on solid warm archival paper (no black-transparency halo). */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: SURFACE.paper,
          padding: 20,
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 16,
            padding: "0 24px",
            border: `7px solid ${INK.primary}`,
            background: SURFACE.paper,
          }}
        >
          {/* Exact Portalegre cohort distribution: 49.9% Graduate / 17.9% Enrolled / 32.1% Dropout */}
          <div style={{ width: 84, height: 16, background: CLASS_INK.Graduate }} />
          <div style={{ width: 34, height: 16, background: CLASS_INK.Enrolled }} />
          <div style={{ width: 58, height: 16, background: CLASS_INK.Dropout }} />
        </div>
      </div>
    ),
    { ...size },
  );
}
