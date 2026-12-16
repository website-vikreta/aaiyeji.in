import { ogCard, ogSize } from "@/components/seo/og-card";
import { guides, getGuide } from "@/lib/guides";

export const alt = "Aaiyeji wedding invitation guide";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export default async function OpengraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const guide = getGuide((await params).slug);
  return ogCard({
    headline: guide?.title,
    line1: guide?.eyebrow.toUpperCase(),
    line2: "AAIYEJI.IN · WEDDING INVITATION GUIDE",
  });
}
