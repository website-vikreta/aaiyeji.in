import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  INVITE_CONFIG,
  SUPPORTED_LANGS,
  type Lang,
} from "@/content/invite.config";

export function generateStaticParams() {
  return SUPPORTED_LANGS.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!SUPPORTED_LANGS.includes(lang as Lang)) {
    return {};
  }

  const locale = INVITE_CONFIG.locales[lang as Lang];

  return {
    title: locale.meta.title,
    description: locale.meta.description,
    openGraph: {
      title: locale.meta.title,
      description: locale.meta.description,
      images: [
        {
          url: INVITE_CONFIG.images.og,
          width: 1200,
          height: 630,
          alt: locale.meta.title,
        },
      ],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: locale.meta.title,
      description: locale.meta.description,
      images: [INVITE_CONFIG.images.og],
    },
  };
}

export default async function LangLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}>) {
  const { lang } = await params;
  if (!SUPPORTED_LANGS.includes(lang as Lang)) {
    notFound();
  }

  return <>{children}</>;
}
