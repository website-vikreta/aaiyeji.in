import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";
import { careers } from "@/lib/careers";
import { landingPages } from "@/lib/landing-pages";
import { clientSites } from "@/lib/client-sites";

// Only indexable, canonical URLs belong here:
// - /demo/{slug} template demos are noindex (fictional people), so they are left out.
// - Real client invitations are noindex (standalone/{slug}), so they are left out.
// - Demo invitations are listed at their canonical URL (/to-{slug}), not the /en alias.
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
    { url: url("/careers"), changeFrequency: "monthly", priority: 0.6 },
    ...careers.map((role) => ({
      url: url(`/careers/${role.slug}`),
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
    ...clientSites.map((site) => ({
      url: url(site.href.replace(/\/en$/, "")),
      changeFrequency: "yearly" as const,
      priority: 0.5,
    })),
  ];
}
