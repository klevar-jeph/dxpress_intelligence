import { ImageResponse } from "next/og";
import { siteUrl } from "@/lib/seo/metadata";

export const alt = "DXPRESS Intelligence — Workforce Risk Intelligence";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#0B1F33",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              background: "#0D9488",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#071827",
              fontSize: 32,
              fontWeight: 700,
            }}
          >
            D
          </div>
          <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: -1 }}>
            DXPRESS Intelligence
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.05, letterSpacing: -3, maxWidth: 960 }}>
            Workforce Risk Intelligence
          </div>
          <div style={{ fontSize: 30, color: "#94A3B8", maxWidth: 900, lineHeight: 1.4 }}>
            Anticipate emerging workforce concerns and protect operational continuity.
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 14, color: "#2DD4BF", fontSize: 22, fontWeight: 600 }}>
          <div style={{ width: 40, height: 4, background: "#0D9488", borderRadius: 2 }} />
          {new URL(siteUrl).host}
        </div>
      </div>
    ),
    { ...size },
  );
}
