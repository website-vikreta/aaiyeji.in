import { ogCard, ogSize } from "@/components/seo/og-card";

// The design list gets its own share card (same look as the home page card, saying what this page is).
// /demo/<design> pages have their own file and keep the original card.
export const alt = "Aaiyeji designs: open a live invitation";
export const size = ogSize;
export const contentType = "image/png";

export default async function OpengraphImage() {
  return ogCard({
    headline: "Open a live invitation.",
    line1: "REAL DESIGNS, EACH ONE LIVE",
    line2: "SEE HOW YOURS COULD FEEL",
  });
}
