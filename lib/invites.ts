import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { invites } from "@/invites";
import { siteConfig } from "@/lib/site-config";
import { templates } from "@/templates";

// aaiyeji.in/to-{slug} shows an invite's first language, /to-{slug}/{lang} any other one.
// Every page is static HTML built at deploy time.

/** Every page to build: [{ slug, lang: [] }, { slug, lang: ["en"] }, ...] */
export const allPages = () =>
  Object.entries(invites).flatMap(([slug, invite]) => {
    const langs = Object.keys(invite.langs);
    const pages = langs.map((lang, i) => ({ slug, lang: i ? [lang] : [] }));
    // The demo prototypes are English-only but keep their original /en link working.
    if (invite.template === "demo" && langs[0] === "en") pages.push({ slug, lang: ["en"] });
    return pages;
  });

export function getPage(slug: string, langParam?: string) {
  const invite = invites[slug];
  const langs = invite ? Object.keys(invite.langs) : [];
  const lang = langParam ?? langs[0];
  const isDemoEnAlias = invite?.template === "demo" && langParam === "en" && langs[0] === "en";
  if (!invite || !langs.includes(lang) || (langParam === langs[0] && !isDemoEnAlias)) notFound();
  const url = (l: string) => (l === langs[0] ? `/to-${slug}` : `/to-${slug}/${l}`);
  const other = langs.find((l) => l !== lang);
  return {
    invite,
    lang,
    langs,
    url,
    text: (invite.langs as Record<string, { title: string; desc: string; ogImage: string; switchLabel: string }>)[lang],
    template: templates[invite.template],
    base: `/invite/${slug}`,
    other: other ? { href: url(other), lang: other } : null,
  };
}

export function inviteMetadata(slug: string, langParam?: string): Metadata {
  const { text, lang, langs, url, base, template, invite } = getPage(slug, langParam);
  const image = text.ogImage.startsWith("/") ? text.ogImage : `${base}/${text.ogImage}`;
  const icon = "icon" in invite && invite.icon ? invite.icon : `${base}/${template.icon}`;
  return {
    metadataBase: new URL(siteConfig.url),
    title: text.title,
    description: text.desc,
    alternates: { canonical: url(lang), languages: Object.fromEntries(langs.map((l) => [l, url(l)])) },
    // Real client invitations carry real names, venues and dates: shareable by link,
    // never listed in search. Demo invitations (fictional) stay indexable.
    ...(invite.template === "demo" ? {} : { robots: { index: false, follow: false } }),
    icons: { icon },
    openGraph: { type: "website", locale: `${lang}_IN`, url: url(lang), title: text.title, description: text.desc, images: [{ url: image, alt: text.title }] },
    twitter: { card: "summary_large_image", title: text.title, description: text.desc, images: [image] },
  };
}
