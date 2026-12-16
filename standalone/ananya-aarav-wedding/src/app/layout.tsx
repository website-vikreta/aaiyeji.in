import type { Metadata, Viewport } from "next";
import { Cinzel, Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import { EXHIBITION_CONFIG } from "@/config/exhibitionConfig";
import "./globals.css";

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cinzel",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${EXHIBITION_CONFIG.museum.name} — ${EXHIBITION_CONFIG.couple.displayNames}`,
  description: `${EXHIBITION_CONFIG.museum.exhibitionTitle}. ${EXHIBITION_CONFIG.museum.subtitle} — ${EXHIBITION_CONFIG.couple.weddingWeekendDisplay} in ${EXHIBITION_CONFIG.couple.weddingCityDisplay}.`,
  keywords: [
    "The Royal Museum of Love",
    "An Exhibition of Forever",
    "Luxury Wedding Invitation",
    EXHIBITION_CONFIG.couple.brideFullName,
    EXHIBITION_CONFIG.couple.groomFullName,
  ],
  openGraph: {
    title: `${EXHIBITION_CONFIG.museum.name} — ${EXHIBITION_CONFIG.museum.exhibitionTitle}`,
    description: `${EXHIBITION_CONFIG.couple.displayNames} · ${EXHIBITION_CONFIG.couple.weddingDateDisplay}`,
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#26372F",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cinzel.variable} ${cormorant.variable} ${plusJakarta.variable}`}
    >
      <body className="museum-grain antialiased selection:bg-[#B49A70]/30">
        {children}
      </body>
    </html>
  );
}
