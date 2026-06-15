import { ImageResponse } from "next/og";

export const alt = "KeyRouter — Your AI keys. One endpoint. Zero downtime.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "white",
          fontFamily: "Inter, system-ui, sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 4,
            background: "#FF6600",
          }}
        />
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 48 }}>
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: 6,
              background: "#FF6600",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span style={{ color: "white", fontSize: 22, fontWeight: 700 }}>K</span>
          </div>
          <span style={{ fontSize: 22, fontWeight: 600, color: "#111" }}>KeyRouter</span>
        </div>
        <div style={{ fontSize: 56, fontWeight: 700, color: "#111", lineHeight: 1.15, letterSpacing: -2 }}>
          Your AI keys.
        </div>
        <div style={{ fontSize: 56, fontWeight: 700, color: "#FF6600", lineHeight: 1.15, letterSpacing: -2 }}>
          One endpoint.
        </div>
        <div style={{ fontSize: 56, fontWeight: 700, color: "#111", lineHeight: 1.15, letterSpacing: -2 }}>
          Zero downtime.
        </div>
        <div style={{ fontSize: 20, color: "#6b6b6b", marginTop: 24 }}>
          Route requests to 7 AI providers. Automatic failover on rate limits.
        </div>
      </div>
    ),
    { ...size }
  );
}
