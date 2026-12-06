import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";

// AI search and assistant crawlers, named so it is explicit that Aaiyeji wants to
// be found and cited by ChatGPT, Claude, Perplexity, Gemini, Apple and Copilot.
const aiCrawlers = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "Bingbot",
];

export default function robots(): MetadataRoute.Robots {
  // Pages that must stay out of search (demo templates with fictional people,
  // real client invitations) use a noindex meta tag instead of a Disallow here:
  // a crawler has to fetch a page to see its noindex.
  const rule = { allow: "/", disallow: "/api/" };
  return {
    rules: [
      { userAgent: "*", ...rule },
      { userAgent: aiCrawlers, ...rule },
    ],
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
