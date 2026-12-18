import { ogCard, ogSize } from "@/components/seo/og-card";

export const alt = "Aaiyeji digital invitation questions";
export const size = ogSize;
export const contentType = "image/png";

export default function OpengraphImage() {
  return ogCard({
    headline: "Questions about digital invites, answered.",
    line1: "PRICE · TIMING · RSVP · SHARING",
    line2: "AAIYEJI.IN · FREQUENTLY ASKED QUESTIONS",
  });
}
