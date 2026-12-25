import fs from "node:fs";
import path from "node:path";
import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";
import { careers } from "@/lib/careers";
import { landingPages } from "@/lib/landing-pages";
import { clientSites } from "@/lib/client-sites";
import { demos } from "@/lib/demos";
import { guides } from "@/lib/guides";

// Only indexable, canonical URLs belong here:
// - /demo/{slug} template demos (royal, floral, minimal) are noindex, so they are left out.
// - Real client invitations are noindex (standalone/{slug}), so they are left out.
// - Demo invitations are listed at their canonical URL (/to-{slug}/, with the slash), not the /en alias.
// - Any demo invitation whose built page says noindex is left out.
const isIndexable = (invite: string) =>
  !/<meta[^>]+robots[^>]+noindex/i.test(fs.readFileSync(path.join(process.cwd(), "public", invite, "index.html"), "utf8"));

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
    { url: url("/how-it-works"), changeFrequency: "monthly", priority: 0.8 },
    { url: url("/features"), changeFrequency: "monthly", priority: 0.8 },
    { url: url("/contact"), changeFrequency: "monthly", priority: 0.8 },
    { url: url("/get-in-touch"), changeFrequency: "monthly", priority: 0.7 },
    { url: url("/demo"), changeFrequency: "weekly", priority: 0.8 },
    ...demos.map((d) => ({
      url: url(`/demo/${d.slug}`),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    { url: url("/wedding-invite-wording"), changeFrequency: "monthly", priority: 0.8 },
    { url: url("/guides"), changeFrequency: "monthly", priority: 0.7 },
    ...guides.map((g) => ({
      url: url(`/guides/${g.slug}`),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    { url: url("/faq"), changeFrequency: "monthly", priority: 0.7 },
    { url: url("/careers"), changeFrequency: "monthly", priority: 0.6 },
    ...careers.map((role) => ({
      url: url(`/careers/${role.slug}`),
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
    ...clientSites.map((site) => site.href.replace(/\/en$/, "")).filter(isIndexable).map((href) => ({
      url: url(`${href}/`),
      changeFrequency: "yearly" as const,
      priority: 0.5,
    })),
  ];
}
