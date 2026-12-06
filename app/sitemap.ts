import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";
import { landingPages } from "@/lib/landing-pages";
import { invites } from "@/invites";

// Only indexable, canonical URLs belong here:
// - /demo/{slug} template demos are noindex (fictional people), so they are left out.
// - Real client invitations are noindex (lib/invites.ts), so they are left out.
// - Demo invitations are listed at their canonical /to-{slug}, not the /en alias.
export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => `${siteConfig.url}${path}`;
  return [
    { url: url("/"), changeFrequency: "weekly", priority: 1 },
    ...landingPages.map((p) => ({
      url: url(`/${p.slug}`),
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    { url: url("/pricing"), changeFrequency: "monthly", priority: 0.8 },
    { url: url("/demo"), changeFrequency: "weekly", priority: 0.8 },
    { url: url("/faq"), changeFrequency: "monthly", priority: 0.7 },
    ...Object.entries(invites)
      .filter(([, invite]) => invite.template === "demo")
      .map(([slug]) => ({
        url: url(`/to-${slug}`),
        changeFrequency: "yearly" as const,
        priority: 0.5,
      })),
  ];
}
