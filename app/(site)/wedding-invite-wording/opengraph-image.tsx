import { ogCard, ogSize } from "@/components/seo/og-card";

export const alt = "Aaiyeji wedding invite wording and WhatsApp message templates";
export const size = ogSize;
export const contentType = "image/png";

export default function OpengraphImage() {
  return ogCard({
    headline: "Wedding invite wording & WhatsApp messages.",
    line1: "FRIENDS · BOSS · PARENTS · HINDI · MARATHI",
    line2: "AAIYEJI.IN · READY-TO-COPY TEMPLATES",
  });
}
