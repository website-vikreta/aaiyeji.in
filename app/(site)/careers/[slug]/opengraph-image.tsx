import { ogCard, ogSize } from "@/components/seo/og-card";
import { careers, getCareerRole } from "@/lib/careers";

export const alt = "Aaiyeji career opportunity";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return careers.map((role) => ({ slug: role.slug }));
}

export default async function OpengraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const role = getCareerRole((await params).slug);
  return ogCard({
    headline: role?.title ?? "Careers at Aaiyeji.",
    line1: role ? `${role.type.toUpperCase()} · ${role.duration.toUpperCase()} · ${role.location.toUpperCase()}` : "AAIYEJI CAREERS",
    line2: "AAIYEJI.IN · APPLY IN TWO MINUTES",
  });
}
