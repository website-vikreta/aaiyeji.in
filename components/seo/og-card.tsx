import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { demos } from "@/lib/demos";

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
const bgFor = (slug: string) => demos.find((d) => d.slug === slug)?.bg ?? cream;

/**
 * Three signature invites in phones on the right side of the card (resized & quantized PNGs in og/
 * so the rendered 1200x630 PNG stays under WhatsApp's ~300 KB limit).
 */
const DEFAULT_CENTER = "leena-vijay";

const phoneSlots = (centerSlug?: string) => {
  const safeCenter =
    centerSlug && existsSync(path.join(process.cwd(), "components/seo/og", `${centerSlug}.png`))
      ? centerSlug
      : DEFAULT_CENTER;
  return [
    { slug: "khushbu-jitesh", file: "og/khushbu-jitesh.png", left: 650, top: 315, width: 168, rotate: -8 },
    { slug: "ananya-kabir", file: "og/ananya-kabir.png", left: 990, top: 315, width: 168, rotate: 8 },
    { slug: safeCenter, file: `og/${safeCenter}.png`, left: 822, top: 175, width: 218, rotate: 0 },
  ] as const;
};

/**
 * The Aaiyeji Open Graph card (1200×630 PNG; social crawlers, including WhatsApp, prefer raster).
 * Cream, wine and Bricolage Grotesque like the site, with the logo and three signature invites.
 * Used across marketing and /demo/[slug] pages.
 * The Rupee sign is not in the brand font subset, so keep prices out of the card.
 */
export async function ogCard({
  headline = "A beautiful way to say, you’re invited.",
  line1 = "PERSONALISED DIGITAL INVITATION WEBSITES",
  line2 = "WEDDINGS & LIFE’S SPECIAL CELEBRATIONS",
  centerSlug,
}: { headline?: string; line1?: string; line2?: string; centerSlug?: string } = {}) {
  const phones = phoneSlots(centerSlug);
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
        <div style={{ position: "absolute", left: 625, top: -80, width: 700, height: 700, borderRadius: 999, background: lilac, display: "flex" }} />

        {phones.map((p, i) => {
          const innerW = p.width - 14;
          const isCenter = p.width > 200;
          const islandW = isCenter ? 60 : 44;
          const islandH = isCenter ? 14 : 11;
          const topPad = isCenter ? 24 : 18;
          const screenH = isCenter ? 465 : 335;
          return (
            <div
              key={`${p.file}-${p.left}`}
              style={{
                position: "absolute",
                left: p.left,
                top: p.top,
                width: p.width,
                display: "flex",
                padding: 7,
                borderRadius: 34,
                background: "#241a1d",
                transform: `rotate(${p.rotate}deg)`,
              }}
            >
              <div
                style={{
                  position: "relative",
                  display: "flex",
                  width: innerW,
                  height: screenH,
                  paddingTop: topPad,
                  borderRadius: 27,
                  overflow: "hidden",
                  background: bgFor(p.slug),
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element -- next/og renders plain img */}
                <img
                  src={shots[i] as string}
                  alt=""
                  width={innerW}
                  height={screenH - topPad}
                  style={{ width: innerW, height: screenH - topPad, objectFit: "cover", objectPosition: "top" }}
                />
                {/* Dynamic Island pill matching the site's iPhone frame */}
                <div
                  style={{
                    position: "absolute",
                    top: 8,
                    left: Math.round((innerW - islandW) / 2),
                    width: islandW,
                    height: islandH,
                    borderRadius: 999,
                    background: "#000",
                    display: "flex",
                  }}
                />
              </div>
            </div>
          );
        })}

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
