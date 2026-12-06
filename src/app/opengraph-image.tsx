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
          backgroundColor: "#101B2D",
          color: "#F5F7FA",
          padding: "64px",
          border: "1px solid #253348",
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
                backgroundColor: "#18212F",
                border: "1px solid #3898EC",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#3898EC",
                fontSize: "20px",
                fontWeight: 700,
              }}
            >
              BA
            </div>
            <div
              style={{
                fontSize: "20px",
                color: "#8B95A5",
                letterSpacing: "0.06em",
              }}
            >
              ENGINEERING PORTFOLIO
            </div>
          </div>
          <div
            style={{
              fontSize: "18px",
              color: "#3898EC",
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
              color: "#FFFFFF",
            }}
          >
            {profileData.name}
          </div>
          <div
            style={{
              fontSize: "26px",
              lineHeight: 1.4,
              color: "#CBD5E1",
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
            borderTop: "1px solid #253348",
            paddingTop: "24px",
            fontSize: "18px",
            color: "#8B95A5",
          }}
        >
          <span>Software Architecture · RAG &amp; LLMs · PropTech · Data</span>
          <span style={{ color: "#3898EC" }}>{profileData.contact.email}</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
