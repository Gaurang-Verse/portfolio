import { ImageResponse } from "next/og";

export const alt = "Gaurang Kumbhar, AI Engineer and Machine Learning Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#0d0f2e",
          color: "#f3f4ff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 26, color: "#9aa4ff" }}>
          <div style={{ width: 14, height: 14, borderRadius: 14, background: "#ffd93d", display: "flex" }} />
          Open to AI and ML roles · Ireland, Europe, Middle East, India
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 96, fontWeight: 700, letterSpacing: -2, lineHeight: 1.05, display: "flex" }}>
            Gaurang Kumbhar
          </div>
          <div style={{ display: "flex", marginTop: 22, fontSize: 40, color: "#c9ceff" }}>
            AI Engineer · Machine Learning Engineer
          </div>
          <div style={{ display: "flex", marginTop: 10, fontSize: 32, color: "#9aa4ff" }}>
            NLP and Applied AI · Dublin, Ireland
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ width: 120, height: 8, background: "#ffd93d", display: "flex" }} />
          <div style={{ fontSize: 28, color: "#c9ceff", display: "flex" }}>
            Results, how they were evaluated, and the known limits
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
