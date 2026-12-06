import { ImageResponse } from "next/og";

export const alt =
  "Sunkanmi Olowonishaye — Construction Software Engineer, CTO & Enterprise Systems Architect";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#09090b",
          backgroundImage:
            "radial-gradient(circle at 85% 20%, rgba(245, 158, 11, 0.22), transparent 45%), radial-gradient(circle at 15% 85%, rgba(6, 182, 212, 0.14), transparent 40%)",
          padding: "64px 72px",
          fontFamily: "sans-serif",
          color: "#f4f4f5",
        }}
      >
        {/* Top bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <div
              style={{
                width: "60px",
                height: "60px",
                borderRadius: "14px",
                backgroundColor: "#f4f4f5",
                color: "#09090b",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "26px",
                fontWeight: 800,
                letterSpacing: "2px",
              }}
            >
              SO
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span
                style={{
                  fontSize: "22px",
                  fontWeight: 700,
                  color: "#fafafa",
                }}
              >
                Sunkanmi Olowonishaye
              </span>
              <span style={{ fontSize: "16px", color: "#a1a1aa" }}>
                CTO &amp; Systems Architect • Upwork &amp; SK PROJECTS
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              borderRadius: "9999px",
              border: "1px solid rgba(245, 158, 11, 0.45)",
              backgroundColor: "rgba(245, 158, 11, 0.12)",
              padding: "10px 20px",
              fontSize: "16px",
              fontWeight: 600,
              color: "#fcd34d",
            }}
          >
            sunkanmiolowonishaye.dev
          </div>
        </div>

        {/* Center Headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "54px",
              fontWeight: 800,
              lineHeight: 1.12,
              letterSpacing: "-0.02em",
              color: "#ffffff",
            }}
          >
            Construction Intelligence Platforms &amp; Enterprise Systems.
          </div>
          <div
            style={{
              fontSize: "24px",
              lineHeight: 1.4,
              color: "#a1a1aa",
              maxWidth: "960px",
            }}
          >
            IoT Telemetry (Trimble Connect, PUNDIT PL 200, GPR) • WhatsApp/Telegram
            Field Bots • Technical Project Management • Construction Branding
          </div>
        </div>

        {/* Bottom Pillars */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #27272a",
            paddingTop: "24px",
          }}
        >
          <div style={{ display: "flex", gap: "16px" }}>
            {[
              "Construction Systems",
              "Construction Branding",
              "Project Management",
            ].map((pill) => (
              <div
                key={pill}
                style={{
                  borderRadius: "8px",
                  border: "1px solid #27272a",
                  backgroundColor: "#18181b",
                  padding: "8px 16px",
                  fontSize: "16px",
                  fontWeight: 600,
                  color: "#e4e4e7",
                }}
              >
                {pill}
              </div>
            ))}
          </div>
          <span style={{ fontSize: "16px", color: "#fbbf24", fontWeight: 600 }}>
            Lagos, Nigeria • Global Delivery
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
