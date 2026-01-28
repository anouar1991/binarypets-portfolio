import { ImageResponse } from "next/og";

// Image metadata
export const alt = "BinaryPets - AI Agent Boutique";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

// Image generation
export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "linear-gradient(135deg, #0a1628 0%, #0d1f3c 50%, #0a1628 100%)",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "system-ui, sans-serif",
          position: "relative",
        }}
      >
        {/* Circuit pattern decoration */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            opacity: 0.15,
            display: "flex",
          }}
        >
          <svg
            width="100%"
            height="100%"
            viewBox="0 0 1200 630"
            style={{ position: "absolute" }}
          >
            <path
              d="M 100 100 L 100 300 Q 100 350 150 350 L 400 350"
              stroke="#00d4ff"
              strokeWidth="2"
              fill="none"
            />
            <path
              d="M 1100 100 L 1100 250 Q 1100 300 1050 300 L 800 300"
              stroke="#00d4ff"
              strokeWidth="2"
              fill="none"
            />
            <path
              d="M 200 530 L 400 530 Q 450 530 450 480 L 450 400"
              stroke="#00d4ff"
              strokeWidth="2"
              fill="none"
            />
            <path
              d="M 1000 530 L 800 530 Q 750 530 750 480 L 750 400"
              stroke="#00d4ff"
              strokeWidth="2"
              fill="none"
            />
            <circle cx="100" cy="100" r="6" fill="#00d4ff" />
            <circle cx="400" cy="350" r="6" fill="#00d4ff" />
            <circle cx="1100" cy="100" r="6" fill="#00d4ff" />
            <circle cx="800" cy="300" r="6" fill="#00d4ff" />
            <circle cx="200" cy="530" r="6" fill="#00d4ff" />
            <circle cx="1000" cy="530" r="6" fill="#00d4ff" />
          </svg>
        </div>

        {/* Cat mascot simple representation */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: 30,
          }}
        >
          <svg width="120" height="120" viewBox="0 0 200 200">
            {/* Ears */}
            <path d="M35 85 L55 25 L85 70 Z" fill="#00d4ff" />
            <path d="M45 75 L55 40 L75 68 Z" fill="#1a3a5c" />
            <path d="M165 85 L145 25 L115 70 Z" fill="#00d4ff" />
            <path d="M155 75 L145 40 L125 68 Z" fill="#1a3a5c" />
            {/* Head */}
            <ellipse cx="100" cy="115" rx="70" ry="65" fill="#1a3a5c" stroke="#00d4ff" strokeWidth="3" />
            {/* Eyes */}
            <ellipse cx="70" cy="100" rx="18" ry="20" fill="white" />
            <circle cx="70" cy="100" r="10" fill="#0a1628" />
            <ellipse cx="130" cy="100" rx="18" ry="20" fill="white" />
            <circle cx="130" cy="100" r="10" fill="#0a1628" />
            {/* Nose */}
            <path d="M100 130 L94 142 L106 142 Z" fill="#ff7f66" />
            {/* Circuit accent */}
            <circle cx="100" cy="75" r="4" fill="#00d4ff" />
            <line x1="85" y1="75" x2="97" y2="75" stroke="#00d4ff" strokeWidth="2" />
            <line x1="103" y1="75" x2="115" y2="75" stroke="#00d4ff" strokeWidth="2" />
          </svg>
        </div>

        {/* Brand name */}
        <div
          style={{
            fontSize: 72,
            fontWeight: 700,
            color: "#00d4ff",
            marginBottom: 16,
            letterSpacing: "-2px",
          }}
        >
          BinaryPets
        </div>

        {/* Tagline */}
        <div
          style={{
            fontSize: 32,
            color: "#e0e0e0",
            marginBottom: 24,
          }}
        >
          AI Agent Boutique
        </div>

        {/* Description */}
        <div
          style={{
            fontSize: 22,
            color: "#a0a0a0",
            textAlign: "center",
            maxWidth: 800,
          }}
        >
          Premium AI agents crafted for your business needs
        </div>

        {/* Accent line */}
        <div
          style={{
            position: "absolute",
            bottom: 40,
            display: "flex",
            gap: 12,
            alignItems: "center",
          }}
        >
          <div
            style={{
              width: 60,
              height: 3,
              backgroundColor: "#00d4ff",
              borderRadius: 2,
            }}
          />
          <div
            style={{
              width: 30,
              height: 3,
              backgroundColor: "#ff7f66",
              borderRadius: 2,
            }}
          />
          <div
            style={{
              width: 60,
              height: 3,
              backgroundColor: "#00d4ff",
              borderRadius: 2,
            }}
          />
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
