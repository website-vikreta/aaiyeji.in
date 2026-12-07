import type { Metadata, Viewport } from "next";
import "./globals.css";

const url = "https://aaiyeji.in/preview/to-ragi-saurabh-wedding";
const title = "Ragi & Saurabh · A Bollywood Wedding Premiere — Aaiyeji preview";
const description =
  "A love story, now showing. Join Ragi Nandha and Saurabh Singh for a Bollywood-inspired wedding celebration in Rajkot on 17 January 2027 — vows, vintage glamour and a little movie magic.";
const image = "https://aaiyeji.in/preview/to-ragi-saurabh-wedding/images/2.webp";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  icons: { icon: "/preview/to-ragi-saurabh-wedding/favicon.svg" },
  openGraph: { type: "website", locale: "en_IN", url, title, description, images: [{ url: image, alt: title }] },
  twitter: { card: "summary_large_image", title, description, images: [image] },
};

export const viewport: Viewport = { viewportFit: "cover", themeColor: "#7A0F2E" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Great+Vibes&family=Montserrat:wght@300;400;500;600&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&display=swap"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
