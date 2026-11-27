import { ImageResponse } from "next/og";

export const runtime = "nodejs";
export const alt = "BUILTWITH — Built With Vision. Driven by Innovation.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "linear-gradient(135deg, #04100f 0%, #050b0c 45%, #062622 100%)",
          color: "#f1fffd",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 76,
              height: 76,
              borderRadius: 22,
              border: "2px solid rgba(45,212,191,0.6)",
              background: "rgba(20,184,166,0.16)",
              fontSize: 44,
              fontWeight: 700,
              color: "#5eead4",
            }}
          >
            B
          </div>
          <div style={{ display: "flex", fontSize: 34, fontWeight: 700, letterSpacing: 8 }}>
            BUILTWITH
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ display: "flex", fontSize: 66, fontWeight: 700, lineHeight: 1.06, letterSpacing: -2 }}>
            We Build Websites
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 66,
              fontWeight: 700,
              lineHeight: 1.06,
              letterSpacing: -2,
              color: "#5eead4",
            }}
          >
            that grow your Business
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.14)",
            paddingTop: 24,
            fontSize: 22,
            color: "#9fc4bf",
            letterSpacing: 2,
          }}
        >
          <span>BUILT WITH VISION. DRIVEN BY INNOVATION.</span>
          <span style={{ color: "#5eead4" }}>builtwith</span>
        </div>
      </div>
    ),
    size,
  );
}
