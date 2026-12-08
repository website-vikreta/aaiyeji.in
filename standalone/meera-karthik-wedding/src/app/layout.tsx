import type { Metadata } from "next";
import {
  Playfair_Display,
  Cormorant_Garamond,
  Plus_Jakarta_Sans,
  Noto_Serif_Devanagari,
} from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  variable: "--font-display",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-editorial",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
});

const devanagari = Noto_Serif_Devanagari({
  subsets: ["devanagari", "latin"],
  weight: ["500", "700"],
  variable: "--font-devanagari",
});

export const metadata: Metadata = {
  title: "Meera & Karthik — Subha Muhurtham · Mylapore Wedding Invitation",
  description:
    "With the blessings of Smt. Padma & Shri Natarajan Subramanian and Smt. Vasundhara & Shri Venkataraman Raghavan, join us 18–20 February 2028 in Mylapore, Chennai.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${cormorant.variable} ${jakarta.variable} ${devanagari.variable}`}
    >
      <body className="antialiased selection:bg-[#F59E0B]/30 selection:text-[#2C100B]">
        {/* Not metadata.alternates: trailingSlash would append "/" to the canonical */}
        <link rel="canonical" href="https://aaiyeji.in/to-meera-karthik-wedding" />
        {children}
      </body>
    </html>
  );
}
