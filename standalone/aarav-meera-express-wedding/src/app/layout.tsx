import type { Metadata, Viewport } from "next";
import "./globals.css";
import { MotionProvider } from "@/components/MotionProvider";
import { railwayData } from "@/data/railway";

const title = `${railwayData.couple.groom} & ${railwayData.couple.bride} | The Indian Railway Love Express`;
const description = `${railwayData.tagline} Board ${railwayData.trainName} to ${railwayData.destination.venue}, ${railwayData.dates.destination} on ${railwayData.dates.weddingDate}.`;

export const metadata: Metadata = {
  metadataBase: new URL("https://aaiyeji.in"),
  alternates: { canonical: "https://aaiyeji.in/to-aarav-meera-express-wedding" },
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
        url: railwayData.assets.stationHero,
        width: 1672,
        height: 941,
        alt: "Heritage Indian railway station platform with vintage train at sunset",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [railwayData.assets.stationHero],
  },
};

export const viewport: Viewport = {
  themeColor: "#234A3A",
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
          href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@400;500;600;700&family=Inter:wght@300;400;500&family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="aged-paper font-sans text-rail-forest antialiased">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
