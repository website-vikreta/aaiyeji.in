import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Great_Vibes,
  Playfair_Display,
  Plus_Jakarta_Sans,
  Rozha_One,
} from "next/font/google";
import "./globals.css";

const rozhaOne = Rozha_One({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-festive-google",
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
  title: "Meher & Zorawar — Phulkari & Dhol | Punjabi Wedding Invitation",
  description:
    "Sat Sri Akal! Join the Gill & Sandhu families in Amritsar (21–23 November 2027) for the Chooda, Jago, Anand Karaj & Royal Punjabi Celebrations of Meher & Zorawar.",
  openGraph: {
    title: "Meher & Zorawar — Phulkari & Dhol | Punjabi Wedding Invitation",
    description: "21 – 23 November 2027 • Taj Swarna & Phulkari Bagh, Amritsar",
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
      className={`${rozhaOne.variable} ${playfairDisplay.variable} ${cormorantGaramond.variable} ${greatVibes.variable} ${plusJakartaSans.variable}`}
    >
      <body className="antialiased selection:bg-phulkari selection:text-khaddar">
        {children}
      </body>
    </html>
  );
}
