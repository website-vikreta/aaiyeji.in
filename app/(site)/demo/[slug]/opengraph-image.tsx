import { ogCard, ogSize } from "@/components/seo/og-card";
import { demos, demoOccasion, demoTier } from "@/lib/demos";
import { getPackage } from "@/lib/pricing";
import { getInvitationDemo, invitationDemos } from "@/lib/invitation-demos";

export const alt = "Aaiyeji wedding invitation design";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return [...demos.map((d) => ({ slug: d.slug })), ...invitationDemos.map((d) => ({ slug: d.slug }))];
}

export default async function OpengraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const d = demos.find((x) => x.slug === slug);
  if (d) {
    const label = d.kind === "client" ? d.couple : d.name;
    return ogCard({
      headline: `${label}: ${d.culture} ${demoOccasion(d)} invitation.`,
      line1: `${getPackage(demoTier(d))?.name.toUpperCase() ?? ""} · ${d.culture.toUpperCase()} · ${d.lang.toUpperCase()}`,
      line2: "AAIYEJI.IN · OPEN THE LIVE INVITATION",
      centerSlug: d.slug,
    });
  }
  const legacy = getInvitationDemo(slug);
  return ogCard({
    headline: legacy?.seo.title,
    line1: "AAIYEJI SAMPLE INVITATION",
    line2: "AAIYEJI.IN · DIGITAL INVITATION WEBSITES",
  });
}
