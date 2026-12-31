import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { SURFACE } from "@/lib/tokens";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** 180x180 iOS home-screen touch icon rendering the exclusive BoostEd logo on solid archival paper. */
export default async function AppleIcon() {
  const logoBytes = await readFile(path.join(process.cwd(), "public", "logo.png"));
  const logoSrc = `data:image/png;base64,${logoBytes.toString("base64")}`;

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
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={logoSrc}
          alt="BoostEd"
          width={140}
          height={124}
          style={{ objectFit: "contain" }}
        />
      </div>
    ),
    { ...size },
  );
}
