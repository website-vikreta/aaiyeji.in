import { ogCard, ogSize } from "@/components/seo/og-card";

export const alt = "Aaiyeji case studies: real wedding invitations";
export const size = ogSize;
export const contentType = "image/png";

export default function OpengraphImage() {
  return ogCard({
    headline: "Real weddings, real invitations.",
    line1: "CASE STUDIES · WHAT WE BUILT · HOW IT WENT",
    line2: "AAIYEJI.IN · REAL COUPLES",
  });
}
