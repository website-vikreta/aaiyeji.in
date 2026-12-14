import type { Metadata, Viewport } from "next";
import {
  Cinzel,
  Cormorant_Garamond,
  Great_Vibes,
  Tiro_Devanagari_Hindi,
} from "next/font/google";
import "./globals.css";
import "./sections.css";

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-great-vibes",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-cinzel",
  display: "swap",
});

const tiro = Tiro_Devanagari_Hindi({
  subsets: ["devanagari", "latin"],
  weight: "400",
  variable: "--font-tiro",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Aditya & Sanika · A Royal Wedding Invitation",
  description:
    "Aditya & Sanika invite you to four days of celebration at The Leela Palace, Udaipur — 18 to 20 December 2026. An Aayeji Signature invitation.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
  applicationName: "Aayeji Weddings",
  authors: [{ name: "Aayeji Weddings" }],
  keywords: [
    "Aditya weds Sanika",
    "royal wedding invitation",
    "Udaipur wedding",
    "Aayeji Weddings",
  ],
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#050818",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${greatVibes.variable} ${cormorant.variable} ${cinzel.variable} ${tiro.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
