import { ogCard, ogSize } from "@/components/seo/og-card";
import { caseStudies, getCaseStudy } from "@/lib/case-studies";
import { demoTier } from "@/lib/demos";
import { getPackage } from "@/lib/pricing";

export const alt = "Aaiyeji case study: a real wedding invitation";
export const size = ogSize;
export const contentType = "image/png";

export const generateStaticParams = () => caseStudies.map((c) => ({ slug: c.slug }));

export default async function OpengraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const c = getCaseStudy((await params).slug);
  const d = c?.demo;
  return ogCard({
    headline: d ? `${d.couple}: how we made their invite.` : "Real weddings, real invitations.",
    line1: d ? `CASE STUDY · ${getPackage(demoTier(d))?.name.toUpperCase() ?? ""} · ${d.lang.toUpperCase()}` : "CASE STUDY",
    line2: `AAIYEJI.IN${c?.reel?.relation ? ` · ${c.reel.relation.toUpperCase()}` : ""}`,
    centerSlug: d?.slug,
  });
}
