import { ImageResponse } from "next/og";

export const alt = "Khoirul Fazri Nurrokhman - Portfolio";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 64px",
          background:
            "radial-gradient(ellipse 75% 55% at 15% 0%, #27272a 0%, #09090b 62%, #050507 100%)",
          color: "#fafafa",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "44px 52px",
            borderRadius: "20px",
            background: "rgba(255, 255, 255, 0.05)",
            border: "1px solid rgba(255, 255, 255, 0.14)",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
              }}
            >
              <div
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "10px",
                  background: "rgba(255, 255, 255, 0.08)",
                  border: "1px solid rgba(255, 255, 255, 0.18)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "17px",
                  fontWeight: 700,
                  color: "#ffffff",
                }}
              >
                KF
              </div>
              <span style={{ fontSize: "20px", color: "#a1a1aa", fontWeight: 500 }}>
                Khoirul Fazri / S.Kom
              </span>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                padding: "7px 16px",
                borderRadius: "999px",
                background: "rgba(255, 255, 255, 0.07)",
                border: "1px solid rgba(255, 255, 255, 0.18)",
                color: "#e4e4e7",
                fontSize: "17px",
              }}
            >
              Open to Full-Time Roles
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div
              style={{
                fontSize: "58px",
                fontWeight: 800,
                letterSpacing: "-0.035em",
                lineHeight: 1.06,
                color: "#ffffff",
              }}
            >
              Khoirul Fazri Nurrokhman
            </div>
            <div
              style={{
                fontSize: "26px",
                color: "#d4d4d8",
                fontWeight: 500,
              }}
            >
              IT Business Analyst, Data Analyst &amp; Junior Full-Stack Developer
            </div>
            <div
              style={{
                fontSize: "20px",
                color: "#a1a1aa",
                maxWidth: "880px",
                lineHeight: 1.45,
              }}
            >
              Informatics Engineering (GPA 3.80/4.00) - Enterprise BA specs, BI dashboards, ML
              models, and Next.js / Flask / Rust web apps.
            </div>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderTop: "1px solid rgba(255, 255, 255, 0.12)",
              paddingTop: "20px",
              color: "#a1a1aa",
              fontSize: "18px",
            }}
          >
            <span>Jakarta, Indonesia</span>
            <span>github.com/KhoirulFazri</span>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
