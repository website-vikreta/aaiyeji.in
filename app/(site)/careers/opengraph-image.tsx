import { ogCard, ogSize } from "@/components/seo/og-card";

export const alt = "Careers at Aaiyeji";
export const size = ogSize;
export const contentType = "image/png";

export default function OpengraphImage() {
  return ogCard({
    headline: "Careers at Aaiyeji.",
    line1: "OPEN ROLES & INTERNSHIPS · REMOTE / HYBRID",
    line2: "AAIYEJI.IN · BUILD WITH OUR STUDIO",
  });
}
