import type { Metadata, Viewport } from "next";
import { Cinzel, Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/MotionProvider";
import { weddingData } from "@/data/wedding";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cinzel",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-inter",
  display: "swap",
});

const title = `${weddingData.couple.bride} & ${weddingData.couple.groom} | The Cinematic Indian Fairytale`;
const description = `Enter ${weddingData.venue.name}, ${weddingData.dates.city}, from ${weddingData.dates.range} for a three-night royal wedding celebration beneath a thousand palace lanterns.`;

export const metadata: Metadata = {
  metadataBase: new URL("https://aaiyeji.in"),
  alternates: { canonical: "https://aaiyeji.in/to-rhea-kabir-wedding" },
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
        url: weddingData.assets.heroPalace,
        width: 1672,
        height: 941,
        alt: `${weddingData.couple.bride} & ${weddingData.couple.groom} illuminated royal palace at night`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [weddingData.assets.heroPalace],
  },
};

export const viewport: Viewport = {
  themeColor: "#080E1C",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${cinzel.variable} ${inter.variable}`}>
      <body className="bg-navy font-serif text-ivory antialiased">
        <div className="film-grain fixed inset-0 z-[70]" aria-hidden="true" />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
