import { ogCard, ogSize } from "@/components/seo/og-card";
import { packages } from "@/lib/pricing";

export const alt = "Aaiyeji invitation website packages";
export const size = ogSize;
export const contentType = "image/png";

// No prices on the card: the brand font has no ₹ sign. Package names and timing come from lib/pricing.
const hours = packages.map((p) => p.deliveryHours);
const timing = `READY IN ${Math.min(...hours)} TO ${Math.max(...hours)} HOURS`;

export default function OpengraphImage() {
  return ogCard({
    headline: "Two packages. One beautiful link.",
    line1: packages.map((p) => p.name.toUpperCase()).join(" · ") + " · VIDEO & CARD INCLUDED",
    line2: `AAIYEJI.IN · ${timing}`,
  });
}
