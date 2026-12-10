import { ImageResponse } from "next/og";
import type { NextRequest } from "next/server";

export const runtime = "edge";

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const title    = searchParams.get("title")    ?? "Neal Daftary";
  const subtitle = searchParams.get("subtitle") ?? "Software & AI Engineer · Merged into Google DeepMind, Hugging Face, OpenCV";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#FFFFFF",
          padding: "72px 80px",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        {/* Top accent bar */}
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div style={{ width: "40px", height: "3px", background: "#BB232B" }} />
          <span style={{ fontSize: "18px", color: "#4B5594", letterSpacing: "4px", textTransform: "uppercase" }}>
            nealdaftary.com
          </span>
        </div>

        {/* Main content */}
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: title.length > 20 ? 68 : 96,
              fontWeight: 900,
              color: "#20309A",
              lineHeight: 1,
              letterSpacing: "-2px",
            }}
          >
            {title}
          </div>
          <div
            style={{
              fontSize: 26,
              color: "#4B5594",
              letterSpacing: "2px",
              textTransform: "uppercase",
              lineHeight: 1.4,
            }}
          >
            {subtitle}
          </div>
        </div>

        {/* Bottom row */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              fontSize: "18px",
              color: "#BB232B",
              letterSpacing: "3px",
              textTransform: "uppercase",
            }}
          >
            <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#BB232B" }} />
            AI · ML · Computer Vision
          </div>
          <div style={{ fontSize: "16px", color: "#6B73A8" }}>Ahmedabad, India</div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
