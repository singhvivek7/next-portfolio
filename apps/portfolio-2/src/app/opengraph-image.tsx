import { ImageResponse } from "next/og";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export const alt = `${PORTFOLIO_DATA.identity.name} — ${PORTFOLIO_DATA.identity.subRole}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
  const { identity } = PORTFOLIO_DATA;
  const host = identity.portfolioUrl.replace(/^https?:\/\//, "").toUpperCase();

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0B0B0B",
          padding: "56px 68px",
          fontFamily: "sans-serif",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Ambient #FF6A00 Radial Glow behind Chronometer Gyro */}
        <div
          style={{
            position: "absolute",
            right: "40px",
            top: "55px",
            width: "520px",
            height: "520px",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(255, 106, 0, 0.22) 0%, rgba(255, 106, 0, 0.05) 45%, rgba(11, 11, 11, 0) 72%)",
            display: "flex",
          }}
        />

        {/* Stylized Chronometer Gyro Graphic on the Right */}
        <svg
          width="500"
          height="500"
          viewBox="0 0 500 500"
          style={{
            position: "absolute",
            right: "44px",
            top: "65px",
          }}
        >
          {/* Outer Metallic Gimbal Ring + Caliper Nodes */}
          <g transform="rotate(-28 250 250)">
            <ellipse
              cx="250"
              cy="250"
              rx="210"
              ry="135"
              fill="none"
              stroke="rgba(217, 217, 217, 0.22)"
              strokeWidth="3"
            />
            <rect x="35" y="245" width="10" height="10" fill="#D9D9D9" />
            <rect x="455" y="245" width="10" height="10" fill="#D9D9D9" />
          </g>
          {/* Secondary Silver Ring */}
          <ellipse
            cx="250"
            cy="250"
            rx="168"
            ry="205"
            transform="rotate(24 250 250)"
            fill="none"
            stroke="rgba(217, 217, 217, 0.35)"
            strokeWidth="2.5"
          />
          {/* Inner Primary #FF6A00 Gimbal Ring + Caliper Nodes */}
          <g transform="rotate(-14 250 250)">
            <ellipse
              cx="250"
              cy="250"
              rx="116"
              ry="152"
              fill="none"
              stroke="#FF6A00"
              strokeWidth="6"
            />
            <rect x="244" y="92" width="12" height="12" fill="#FF6A00" />
            <rect x="244" y="396" width="12" height="12" fill="#FF6A00" />
          </g>
          {/* Wireframe Cube Outer Core */}
          <polygon
            points="250,155 335,250 250,345 165,250"
            fill="none"
            stroke="rgba(217, 217, 217, 0.42)"
            strokeWidth="2"
          />
          {/* Inner Octahedral #FF6A00 Diamond Core */}
          <polygon
            points="250,185 308,250 250,315 192,250"
            fill="#FF6A00"
          />
        </svg>

        {/* Top Header Row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            paddingBottom: "24px",
            borderBottom: "1px solid rgba(217, 217, 217, 0.12)",
            position: "relative",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div
              style={{
                display: "flex",
                alignItems: "baseline",
                fontSize: "30px",
                fontWeight: 800,
                color: "#D9D9D9",
                letterSpacing: "-1px",
              }}
            >
              <span>vivek</span>
              <span style={{ color: "#FF6A00" }}>.</span>
            </div>
            <div
              style={{
                display: "flex",
                padding: "4px 10px",
                borderRadius: "3px",
                backgroundColor: "rgba(255, 106, 0, 0.14)",
                border: "1px solid rgba(255, 106, 0, 0.35)",
                color: "#FF6A00",
                fontSize: "13px",
                fontWeight: 700,
                letterSpacing: "2px",
              }}
            >
              SYSTEMS
            </div>
          </div>

          <div
            style={{
              display: "flex",
              fontSize: "15px",
              fontWeight: 600,
              letterSpacing: "2.5px",
              color: "#777777",
            }}
          >
            {host}
          </div>
        </div>

        {/* Center Hero Typography */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "6px",
            position: "relative",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: "18px",
              fontWeight: 700,
              letterSpacing: "4px",
              color: "#FF6A00",
              textTransform: "uppercase",
              marginBottom: "6px",
            }}
          >
            {identity.subRole.toUpperCase()}
          </div>

          <div
            style={{
              display: "flex",
              fontSize: "112px",
              fontWeight: 900,
              color: "#D9D9D9",
              letterSpacing: "-4px",
              lineHeight: 0.9,
              textTransform: "uppercase",
            }}
          >
            VIVEK
          </div>

          <div
            style={{
              display: "flex",
              fontSize: "136px",
              fontWeight: 900,
              color: "rgba(217, 217, 217, 0.24)",
              letterSpacing: "-4px",
              lineHeight: 0.86,
              textTransform: "uppercase",
            }}
          >
            SINGH
          </div>
        </div>

        {/* Bottom Architectural Footer Bar */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%",
            paddingTop: "24px",
            borderTop: "1px solid rgba(217, 217, 217, 0.12)",
            position: "relative",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: "20px",
              color: "#9A9A9A",
              letterSpacing: "-0.3px",
            }}
          >
            Designing dependable backend systems and clean web products.
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              fontSize: "15px",
              fontWeight: 700,
              letterSpacing: "2px",
              color: "#D9D9D9",
            }}
          >
            <div
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                backgroundColor: "#FF6A00",
                display: "flex",
              }}
            />
            <span>DISTRIBUTED SYSTEMS</span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
