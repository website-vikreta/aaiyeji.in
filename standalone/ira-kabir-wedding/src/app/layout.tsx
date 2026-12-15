import type { Metadata } from "next";
import {
  Cinzel_Decorative,
  Cormorant_Garamond,
  Great_Vibes,
  Playfair_Display,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";

const cinzelDecorative = Cinzel_Decorative({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-crest-google",
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display-google",
  display: "swap",
});

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-editorial-google",
  display: "swap",
});

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-script-google",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans-google",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ira & Kabir — Noor-e-Ishq | Royal Porcelain & Rose Wedding Folio",
  description:
    "Celebrate the romantic royal union of Ira Kapoor & Kabir Malhotra at Taj Falaknuma Palace, Hyderabad (14–16 February 2027).",
  openGraph: {
    title: "Ira & Kabir — Noor-e-Ishq | Royal Wedding Invitation",
    description: "14 – 16 February 2027 • Taj Falaknuma Palace, Hyderabad",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cinzelDecorative.variable} ${playfairDisplay.variable} ${cormorantGaramond.variable} ${greatVibes.variable} ${plusJakartaSans.variable}`}
    >
      <body className="antialiased selection:bg-amethyst selection:text-porcelain">
        {children}
      </body>
    </html>
  );
}
