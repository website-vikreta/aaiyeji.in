import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";
import { invitationDemos } from "@/lib/invitation-demos";
import { clientSites, rutikaSite } from "@/lib/demo-library";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${siteConfig.url}/`,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteConfig.url}/demo`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...invitationDemos.map((demo) => ({
      url: `${siteConfig.url}/demo/${demo.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    {
      url: `${siteConfig.url}${rutikaSite.href}`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    ...clientSites.map((site) => ({
      url: `${siteConfig.url}${site.href}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
