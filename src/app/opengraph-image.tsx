import { ImageResponse } from "next/og";
import { profileData } from "@/data/profile";

export const alt = `${profileData.name} — Full-Stack Developer, Applied AI & Software Engineer, AutoCAD Technical Draughtsman`;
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
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#141517",
          color: "#F3F4F6",
          padding: "64px",
          border: "1px solid #2E3037",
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
              gap: "14px",
            }}
          >
            <div
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "8px",
                backgroundColor: "#1D1E22",
                border: "1px solid #B05BFF",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#C480FF",
                fontSize: "20px",
                fontWeight: 700,
              }}
            >
              BA
            </div>
            <div
              style={{
                fontSize: "20px",
                color: "#9CA3AF",
                letterSpacing: "0.06em",
              }}
            >
              ENGINEERING PORTFOLIO
            </div>
          </div>
          <div
            style={{
              fontSize: "18px",
              color: "#C480FF",
            }}
          >
            Full-Stack · Applied AI · AutoCAD
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "18px",
          }}
        >
          <div
            style={{
              fontSize: "52px",
              fontWeight: 700,
              lineHeight: 1.15,
              color: "#F3F4F6",
            }}
          >
            {profileData.name}
          </div>
          <div
            style={{
              fontSize: "26px",
              lineHeight: 1.4,
              color: "#D1D5DB",
              maxWidth: "960px",
            }}
          >
            {profileData.tagline}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid #2E3037",
            paddingTop: "24px",
            fontSize: "18px",
            color: "#9CA3AF",
          }}
        >
          <span>Software Architecture · RAG &amp; LLMs · PropTech · Data</span>
          <span style={{ color: "#C480FF" }}>{profileData.contact.email}</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
