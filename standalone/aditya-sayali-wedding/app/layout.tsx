import type { Metadata, Viewport } from "next";
import {
  Cormorant_Garamond,
  Great_Vibes,
  Noto_Serif_Devanagari,
  Yatra_One,
} from "next/font/google";
import { INVITE_CONFIG } from "@/content/invite.config";
import "./globals.css";

const scriptEn = Great_Vibes({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-script-en",
  display: "swap",
});

const scriptMr = Yatra_One({
  subsets: ["devanagari", "latin"],
  weight: ["400"],
  variable: "--font-script-mr",
  display: "swap",
});

const serifEn = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif-en",
  display: "swap",
});

const serifMr = Noto_Serif_Devanagari({
  subsets: ["devanagari", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-serif-mr",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://aaiyeji.in"),
  title: INVITE_CONFIG.locales.mr.meta.title,
  description: INVITE_CONFIG.locales.mr.meta.description,
  openGraph: {
    title: INVITE_CONFIG.locales.mr.meta.title,
    description: INVITE_CONFIG.locales.mr.meta.description,
    images: [
      {
        url: INVITE_CONFIG.images.og,
        width: 1200,
        height: 630,
        alt: INVITE_CONFIG.locales.mr.meta.title,
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: INVITE_CONFIG.locales.mr.meta.title,
    description: INVITE_CONFIG.locales.mr.meta.description,
    images: [INVITE_CONFIG.images.og],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: INVITE_CONFIG.themeColor,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="mr"
      className={`${scriptEn.variable} ${scriptMr.variable} ${serifEn.variable} ${serifMr.variable}`}
    >
      <body className="antialiased">{children}</body>
    </html>
  );
}
