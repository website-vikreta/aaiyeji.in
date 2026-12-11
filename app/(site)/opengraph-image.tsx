import { ogCard, ogSize } from "@/components/seo/og-card";

export const alt = "Aaiyeji | a beautiful way to say, you’re invited.";
export const size = ogSize;
export const contentType = "image/png";

export default async function OpengraphImage() {
  return ogCard();
}
