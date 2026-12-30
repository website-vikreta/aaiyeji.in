import type { Metadata, Viewport } from "next";
import { Cinzel, Cormorant_Garamond, Lato, Pinyon_Script } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/MotionProvider";
import { weddingConfig } from "@/data/wedding";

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

const pinyon = Pinyon_Script({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-pinyon",
  display: "swap",
});

const lato = Lato({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  variable: "--font-lato",
  display: "swap",
});

const title = `${weddingConfig.couple.bride} & ${weddingConfig.couple.groom} | ${weddingConfig.invitation.headline}`;
const description = `Join us at ${weddingConfig.venue.name}, ${weddingConfig.dates.city}, from ${weddingConfig.dates.displayRange} for three days of royal garden celebrations · Haldi, Mehendi, Sangeet & Pheras.`;

export const metadata: Metadata = {
  metadataBase: new URL("https://aaiyeji.in"),
  alternates: { canonical: "https://aaiyeji.in/to-meera-aarav-wedding" },
  icons: { icon: "/brand-assets/aaiyeji-favicon.svg" },
  robots: { index: false, follow: true },
  title,
  description,
  keywords: [
    "Indian wedding invitation",
    "royal garden wedding",
    "Jaipur wedding",
    "Samode Palace",
    "Aaiyeji",
    weddingConfig.couple.brideFull,
    weddingConfig.couple.groomFull,
  ],
  openGraph: {
    title,
    description,
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: weddingConfig.assets.heroArchway,
        width: 1672,
        height: 941,
        alt: `${weddingConfig.couple.bride} & ${weddingConfig.couple.groom} Watercolor Palace Archway`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [weddingConfig.assets.heroArchway],
  },
};

export const viewport: Viewport = {
  themeColor: "#FBF6EE",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${cinzel.variable} ${pinyon.variable} ${lato.variable}`}
    >
      <body className="paper-grain font-serif text-espresso antialiased selection:bg-blush/25">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
