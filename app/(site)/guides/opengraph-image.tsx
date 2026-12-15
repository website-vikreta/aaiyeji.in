import { ogCard, ogSize } from "@/components/seo/og-card";

export const alt = "Aaiyeji digital wedding invitation guides";
export const size = ogSize;
export const contentType = "image/png";

export default function OpengraphImage() {
  return ogCard({
    headline: "Guides for digital wedding invitations.",
    line1: "WHATSAPP · ETIQUETTE · MUSIC · RSVP",
    line2: "AAIYEJI.IN · PRACTICAL WEDDING GUIDES",
  });
}
