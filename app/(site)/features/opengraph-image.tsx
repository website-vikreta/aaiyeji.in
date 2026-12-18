import { ogCard, ogSize } from "@/components/seo/og-card";

export const alt = "Aaiyeji invitation website features";
export const size = ogSize;
export const contentType = "image/png";

export default function OpengraphImage() {
  return ogCard({
    headline: "Everything your invite needs.",
    line1: "FUNCTIONS · MAPS · RSVP · MUSIC · LANGUAGES",
    line2: "AAIYEJI.IN · DIGITAL INVITATION WEBSITES",
  });
}
