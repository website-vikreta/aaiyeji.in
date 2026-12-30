import type { Metadata, Viewport } from "next";
import "./globals.css";
import { MotionProvider } from "@/components/MotionProvider";
import { premiereData } from "@/data/wedding";

const title = `${premiereData.couple.groom} & ${premiereData.couple.bride} | The Bollywood Wedding Premiere`;
const description = `${premiereData.presentsLine}: ${premiereData.tagline} Coming together on ${premiereData.dates.weddingDate} in ${premiereData.dates.city}.`;

export const metadata: Metadata = {
  metadataBase: new URL("https://aaiyeji.in"),
  alternates: { canonical: "https://aaiyeji.in/to-aarav-meera-bollywood-wedding" },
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
        url: premiereData.assets.couplePortrait,
        width: 1536,
        height: 1024,
        alt: `${premiereData.couple.groom} & ${premiereData.couple.bride} Bollywood Wedding Premiere Portrait`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [premiereData.assets.couplePortrait],
  },
};

export const viewport: Viewport = {
  themeColor: "#130D10",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500&family=Oswald:wght@300;400;500;600&family=Playfair+Display:ital,wght@0,400..700;1,400..600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-cinema font-sans text-ivory antialiased">
        <div className="cinema-grain fixed inset-0 z-[70]" aria-hidden="true" />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
