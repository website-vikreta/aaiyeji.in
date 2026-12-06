import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

/**
 * The Aaiyeji Open Graph card (1200×630 PNG; social crawlers, including
 * WhatsApp, prefer raster). Master concept: brand-assets/social/og-cover.svg.
 * Every site page renders its share image through this one design.
 */
export function ogCard({
  headline = "A beautiful way to say, you’re invited.",
  line1 = "PERSONALISED DIGITAL INVITATION WEBSITES",
  line2 = "WEDDINGS & LIFE’S SPECIAL CELEBRATIONS",
}: { headline?: string; line1?: string; line2?: string } = {}) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          background: "#351824",
          padding: "90px",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 24,
            left: 24,
            right: 24,
            bottom: 24,
            border: "2px solid #C99B50",
            display: "flex",
          }}
        />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 96, color: "#FBF7F0", letterSpacing: 14, fontFamily: "serif" }}>
            AAIYEJI
          </div>
          <div style={{ width: 540, height: 2, background: "#C99B50", marginTop: 26, display: "flex" }} />
          <div
            style={{
              fontSize: 42,
              color: "#E4C98F",
              fontStyle: "italic",
              marginTop: 30,
              fontFamily: "serif",
            }}
          >
            {headline}
          </div>
          <div style={{ fontSize: 23, color: "#FBF7F0", letterSpacing: 3, marginTop: 34, opacity: 0.85 }}>
            {line1}
          </div>
          <div style={{ fontSize: 23, color: "#FBF7F0", letterSpacing: 3, marginTop: 12, opacity: 0.6 }}>
            {line2}
          </div>
        </div>
      </div>
    ),
    { ...ogSize }
  );
}
