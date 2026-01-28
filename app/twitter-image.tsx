import { ImageResponse } from "next/og";

// Image metadata - Twitter uses summary_large_image which needs 2:1 aspect ratio
export const alt = "BinaryPets - AI Agent Boutique";
export const size = {
  width: 1200,
  height: 600,
};
export const contentType = "image/png";

// Image generation - reuses OG image design with Twitter-optimized dimensions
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
            viewBox="0 0 1200 600"
            style={{ position: "absolute" }}
          >
            <path
              d="M 100 80 L 100 250 Q 100 300 150 300 L 350 300"
              stroke="#00d4ff"
              strokeWidth="2"
              fill="none"
            />
            <path
              d="M 1100 80 L 1100 200 Q 1100 250 1050 250 L 850 250"
              stroke="#00d4ff"
              strokeWidth="2"
              fill="none"
            />
            <path
              d="M 200 520 L 400 520 Q 450 520 450 470 L 450 380"
              stroke="#00d4ff"
              strokeWidth="2"
              fill="none"
            />
            <path
              d="M 1000 520 L 800 520 Q 750 520 750 470 L 750 380"
              stroke="#00d4ff"
              strokeWidth="2"
              fill="none"
            />
            <circle cx="100" cy="80" r="5" fill="#00d4ff" />
            <circle cx="350" cy="300" r="5" fill="#00d4ff" />
            <circle cx="1100" cy="80" r="5" fill="#00d4ff" />
            <circle cx="850" cy="250" r="5" fill="#00d4ff" />
          </svg>
        </div>

        {/* Cat mascot */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: 20,
          }}
        >
          <svg width="100" height="100" viewBox="0 0 200 200">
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
            fontSize: 64,
            fontWeight: 700,
            color: "#00d4ff",
            marginBottom: 12,
            letterSpacing: "-2px",
          }}
        >
          BinaryPets
        </div>

        {/* Tagline */}
        <div
          style={{
            fontSize: 28,
            color: "#e0e0e0",
            marginBottom: 16,
          }}
        >
          AI Agent Boutique
        </div>

        {/* Description */}
        <div
          style={{
            fontSize: 20,
            color: "#a0a0a0",
            textAlign: "center",
            maxWidth: 700,
          }}
        >
          Premium AI agents crafted for your business needs
        </div>

        {/* Accent line */}
        <div
          style={{
            position: "absolute",
            bottom: 30,
            display: "flex",
            gap: 10,
            alignItems: "center",
          }}
        >
          <div
            style={{
              width: 50,
              height: 3,
              backgroundColor: "#00d4ff",
              borderRadius: 2,
            }}
          />
          <div
            style={{
              width: 25,
              height: 3,
              backgroundColor: "#ff7f66",
              borderRadius: 2,
            }}
          />
          <div
            style={{
              width: 50,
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
