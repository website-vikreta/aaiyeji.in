import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

// Same palette and fonts as the site (app/(site)/globals.css, brand-assets/brand-tokens.css).
const cream = "#faf5ef";
const lilac = "#f4e4e1";
const ink = "#3b1518";
const inkSoft = "#775e60";
const wine = "#6e0f1a";
const gold = "#cfa05a";

const read = (file: string) => readFile(path.join(process.cwd(), "components/seo", file));
const dataUri = async (file: string, type: string) => `data:${type};base64,${(await read(file)).toString("base64")}`;

/**
 * Three fictional sample invites (public/site/demos/<slug>.webp), so the card shows what the product is.
 * The PNGs in og/ are those screenshots resized to the exact size drawn here (phone width minus its 14 px bezel)
 * and cut to 48-64 colours: a plain photo made the card 560 KB, and WhatsApp skips share images over ~300 KB.
 * Keep the card under 300 KB if you change the phones.
 */
const phones = [
  { file: "og/meera-kabir.png", left: 650, top: 290, width: 190, rotate: -8 },
  { file: "og/kiara-rohan-jaipur.png", left: 1000, top: 290, width: 190, rotate: 8 },
  { file: "og/saee-atharva.png", left: 825, top: 150, width: 250, rotate: 0 },
] as const;

/**
 * The Aaiyeji Open Graph card (1200×630 PNG; social crawlers, including WhatsApp, prefer raster).
 * Cream, wine and Bricolage Grotesque like the site, with the logo and three sample invites.
 * Used by / and /demo, /faq, /pricing and the occasion pages. Client and demo invites have their own images.
 * The Rupee sign is not in the brand font subset, so keep prices out of the card.
 */
export async function ogCard({
  headline = "A beautiful way to say, you’re invited.",
  line1 = "PERSONALISED DIGITAL INVITATION WEBSITES",
  line2 = "WEDDINGS & LIFE’S SPECIAL CELEBRATIONS",
}: { headline?: string; line1?: string; line2?: string } = {}) {
  const [display500, display700, body400, body600, mark, ...shots] = await Promise.all([
    read("fonts/Bricolage-500.ttf"),
    read("fonts/Bricolage-700.ttf"),
    read("fonts/Instrument-400.ttf"),
    read("fonts/Instrument-600.ttf"),
    dataUri("../../public/brand-assets/aaiyeji-mark.png", "image/png"),
    ...phones.map((p) => dataUri(p.file, "image/png")),
  ]);

  // Long landing-page headlines get a smaller size so they stay inside the left column.
  const size = headline.length <= 42 ? 78 : headline.length <= 64 ? 64 : 52;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          overflow: "hidden",
          background: cream,
          fontFamily: "Instrument",
        }}
      >
        {/* soft blush glow behind the phones, like the homepage hero */}
        <div style={{ position: "absolute", left: 640, top: -80, width: 700, height: 700, borderRadius: 999, background: lilac, display: "flex" }} />

        {phones.map((p, i) => (
          <div
            key={p.file}
            style={{
              position: "absolute",
              left: p.left,
              top: p.top,
              width: p.width,
              display: "flex",
              padding: 7,
              borderRadius: 34,
              background: "#1d1417",
              transform: `rotate(${p.rotate}deg)`,
                          }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- next/og renders plain img */}
            <img src={shots[i] as string} alt="" width={p.width - 14} style={{ width: p.width - 14, borderRadius: 27, objectFit: "cover", objectPosition: "top" }} />
          </div>
        ))}

        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", width: 600, height: "100%", paddingLeft: 72 }}>
          <div style={{ display: "flex", alignItems: "center" }}>
            {/* eslint-disable-next-line @next/next/no-img-element -- next/og renders plain img */}
            <img src={mark as string} alt="" width={56} height={56} style={{ borderRadius: 13 }} />
            <div style={{ marginLeft: 18, fontFamily: "Bricolage", fontWeight: 700, fontSize: 34, letterSpacing: 6, color: wine }}>AAIYEJI</div>
          </div>

          <div
            style={{
              marginTop: 40,
              fontFamily: "Bricolage",
              fontWeight: 500,
              fontSize: size,
              lineHeight: 1.04,
              letterSpacing: -2.5,
              color: ink,
            }}
          >
            {headline}
          </div>

          <div style={{ width: 56, height: 3, borderRadius: 3, background: gold, marginTop: 36, display: "flex" }} />
          <div style={{ marginTop: 22, fontWeight: 600, fontSize: 18, letterSpacing: 2, color: wine }}>{line1}</div>
          <div style={{ marginTop: 10, fontWeight: 400, fontSize: 18, letterSpacing: 1.5, color: inkSoft }}>{line2}</div>
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Bricolage", data: display500, weight: 500, style: "normal" },
        { name: "Bricolage", data: display700, weight: 700, style: "normal" },
        { name: "Instrument", data: body400, weight: 400, style: "normal" },
        { name: "Instrument", data: body600, weight: 600, style: "normal" },
      ],
    },
  );
}
