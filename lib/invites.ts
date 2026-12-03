import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { invites } from "@/invites";
import { siteConfig } from "@/lib/site-config";
import { templates } from "@/templates";

// aaiyeji.in/to-{slug} shows an invite's first language, /to-{slug}/{lang} any other one.
// Every page is static HTML built at deploy time.

/** Every page to build: [{ slug, lang: [] }, { slug, lang: ["en"] }, ...] */
export const allPages = () =>
  Object.entries(invites).flatMap(([slug, invite]) => Object.keys(invite.langs).map((l, i) => ({ slug, lang: i ? [l] : [] })));

export function getPage(slug: string, langParam?: string) {
  const invite = invites[slug];
  const langs = invite ? Object.keys(invite.langs) : [];
  const lang = langParam ?? langs[0];
  if (!invite || !langs.includes(lang) || langParam === langs[0]) notFound();
  const url = (l: string) => (l === langs[0] ? `/to-${slug}` : `/to-${slug}/${l}`);
  const other = langs.find((l) => l !== lang);
  return {
    invite,
    lang,
    langs,
    url,
    text: invite.langs[lang],
    template: templates[invite.template],
    base: `/invite/${slug}`,
    other: other ? { href: url(other), lang: other } : null,
  };
}

export function inviteMetadata(slug: string, langParam?: string): Metadata {
  const { text, lang, langs, url, base, template } = getPage(slug, langParam);
  const image = `${base}/${text.ogImage}`;
  return {
    metadataBase: new URL(siteConfig.url),
    title: text.title,
    description: text.desc,
    robots: { index: false, follow: false },
    alternates: { canonical: url(lang), languages: Object.fromEntries(langs.map((l) => [l, url(l)])) },
    icons: { icon: `${base}/${template.icon}` },
    openGraph: { type: "website", locale: `${lang}_IN`, url: url(lang), title: text.title, description: text.desc, images: [{ url: image, alt: text.title }] },
    twitter: { card: "summary_large_image", title: text.title, description: text.desc, images: [image] },
  };
}
