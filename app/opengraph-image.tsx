import { ImageResponse } from "next/og";

export const alt = "Posh Beauty Aesthetics, Birmingham";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(180deg, #faf6f1 0%, #ead9cb 100%)",
        color: "#1f1b19",
        fontFamily: "serif",
      }}
    >
      <div style={{ display: "flex", fontSize: 104, letterSpacing: 22, fontWeight: 300 }}>POSH BEAUTY</div>
      <div style={{ display: "flex", width: 90, height: 2, background: "#c4a46c", margin: "34px 0" }} />
      <div style={{ display: "flex", fontSize: 30, letterSpacing: 12, color: "#7f6034" }}>AESTHETICS · BIRMINGHAM</div>
    </div>,
    size,
  );
}
