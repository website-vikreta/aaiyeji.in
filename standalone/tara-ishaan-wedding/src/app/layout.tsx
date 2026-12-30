import type { Metadata, Viewport } from "next";
import { Caveat, DM_Sans, Fraunces } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/MotionProvider";
import { journalData } from "@/data/wedding";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-caveat",
  display: "swap",
});

const title = `${journalData.couple.bride} & ${journalData.couple.groom} | ${journalData.publication}`;
const description = `${journalData.issue}: Join us at ${journalData.details.venueName}, ${journalData.dates.city} (${journalData.dates.range}) for three vibrant days of art, craft, music, and vows.`;

export const metadata: Metadata = {
  metadataBase: new URL("https://aaiyeji.in"),
  alternates: { canonical: "https://aaiyeji.in/to-tara-ishaan-wedding" },
  icons: { icon: "/brand-assets/aaiyeji-favicon.svg" },
  robots: { index: false, follow: true },
  title,
  description,
  openGraph: {
    title,
    description,
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: journalData.assets.coverPalace,
        width: 1672,
        height: 941,
        alt: `${journalData.couple.bride} & ${journalData.couple.groom} Illustrated Magazine Cover`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [journalData.assets.coverPalace],
  },
};

export const viewport: Viewport = {
  themeColor: "#F5EBDD",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${dmSans.variable} ${caveat.variable}`}>
      <body className="handmade-cream font-sans text-ink antialiased">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
