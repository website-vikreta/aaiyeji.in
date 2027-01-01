import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { SiteAnalytics } from "@/components/analytics/site-analytics";
import { DemoDialog } from "@/components/site/demo-dialog";
import { siteConfig } from "@/lib/site-config";
import { JsonLd } from "@/components/seo/json-ld";
import { graph, organizationNode, siteRobots, websiteNode } from "@/lib/seo";

// Self-hosted (app/fonts) so builds never depend on Google Fonts being reachable.
const display = localFont({
  src: "./fonts/bricolage-grotesque-latin.woff2",
  weight: "400 800",
  variable: "--font-bricolage",
  display: "swap",
});

const body = localFont({
  src: "./fonts/instrument-sans-latin.woff2",
  weight: "400 700",
  variable: "--font-instrument",
  display: "swap",
});

const accent = localFont({
  src: [
    { path: "./fonts/instrument-serif-latin.woff2", weight: "400", style: "normal" },
    { path: "./fonts/instrument-serif-latin-italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-instrument-serif",
  display: "swap",
  preload: false,
});

const devanagari = localFont({
  src: "./fonts/noto-serif-devanagari.woff2",
  weight: "100 900",
  variable: "--font-notodev",
  display: "swap",
  preload: false,
});

// Invitation-card faces of the new site design (self-hosted like the rest).
const fraunces = localFont({
  src: [
    { path: "./fonts/fraunces-latin.woff2", weight: "100 900", style: "normal" },
    { path: "./fonts/fraunces-latin-italic.woff2", weight: "100 900", style: "italic" },
  ],
  variable: "--font-fraunces",
  display: "swap",
  preload: false,
});

const tiro = localFont({
  src: "./fonts/tiro-devanagari-hindi.woff2",
  weight: "400",
  variable: "--font-tiro",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | ${siteConfig.tagline}`,
    template: `%s · ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [
    "digital invitation",
    "wedding invitation website",
    "Indian wedding invite",
    "personalised invitation link",
    "WhatsApp wedding invitation",
    "Aaiyeji",
  ],
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    title: `${siteConfig.name} | ${siteConfig.tagline}`,
    description: siteConfig.description,
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | ${siteConfig.tagline}`,
    description: siteConfig.description,
  },
  // Google wants a favicon whose size is a multiple of 48px, plus a crawlable /favicon.ico.
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-48.png", type: "image/png", sizes: "48x48" },
      { url: "/favicon-192.png", type: "image/png", sizes: "192x192" },
    ],
  },
  robots: siteRobots,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${display.variable} ${body.variable} ${accent.variable} ${devanagari.variable} ${fraunces.variable} ${tiro.variable}`}>
      <body className="bg-ivory font-body text-ink antialiased">
        <SiteAnalytics />
        <JsonLd data={graph(organizationNode(), websiteNode())} />
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        {children}
        <DemoDialog />
      </body>
    </html>
  );
}
