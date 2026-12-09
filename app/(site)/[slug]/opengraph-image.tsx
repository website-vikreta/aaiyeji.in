import { ogCard, ogSize } from "@/components/seo/og-card";
import { getLandingPage, landingPages } from "@/lib/landing-pages";

export const alt = "Aaiyeji digital invitation websites";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return landingPages.map((p) => ({ slug: p.slug }));
}

/** Share card with the page's own headline, so a WhatsApp preview says what the page is. */
export default async function OpengraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const page = getLandingPage((await params).slug);
  return ogCard({
    headline: page?.h1,
    line1: page?.eyebrow.toUpperCase(),
    line2: "AAIYEJI.IN · DIGITAL INVITATION WEBSITES",
  });
}
