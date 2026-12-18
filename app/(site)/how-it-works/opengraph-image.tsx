import { ogCard, ogSize } from "@/components/seo/og-card";
import { packages } from "@/lib/pricing";

export const alt = "How Aaiyeji makes your invitation website";
export const size = ogSize;
export const contentType = "image/png";

const hours = packages.map((p) => p.deliveryHours);
const timing = `READY IN ${Math.min(...hours)} TO ${Math.max(...hours)} HOURS`;

export default function OpengraphImage() {
  return ogCard({
    headline: "Pick a design. We do the rest.",
    line1: "PICK · SHARE DETAILS · REVIEW · SEND",
    line2: `AAIYEJI.IN · ${timing}`,
  });
}
