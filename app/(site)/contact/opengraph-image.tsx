import { ogCard, ogSize } from "@/components/seo/og-card";

export const alt = "Contact Aaiyeji for your invitation";
export const size = ogSize;
export const contentType = "image/png";

export default function OpengraphImage() {
  return ogCard({
    headline: "Tell us about your celebration.",
    line1: "CLEAR QUOTE · REPLY ON WHATSAPP",
    line2: "AAIYEJI.IN · GET IN TOUCH",
  });
}
