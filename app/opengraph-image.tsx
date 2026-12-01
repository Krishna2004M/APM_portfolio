import { ImageResponse } from "next/og"

export const alt = "M Krishna — Associate Product Manager"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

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
          padding: 72,
          background: "#f6f5f1",
          color: "#121212",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 26, color: "#5d5c57" }}>
          <div style={{ width: 14, height: 14, borderRadius: 999, background: "#1f8a4c" }} />
          Open to APM, Product Analyst and AI PM roles · Bangalore
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 92, fontWeight: 600, letterSpacing: -4, lineHeight: 1 }}>I turn fuzzy problems</div>
          <div style={{ fontSize: 92, fontWeight: 600, letterSpacing: -4, lineHeight: 1.05, color: "#0b5cad" }}>
            into products people use.
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28 }}>
          <span style={{ fontWeight: 600 }}>M Krishna — Associate Product Manager</span>
          <span style={{ color: "#5d5c57" }}>Airlearn · Emoline · Clearance</span>
        </div>
      </div>
    ),
    size,
  )
}
