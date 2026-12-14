import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Manrope,
  Noto_Serif_Devanagari,
} from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
});

const devanagari = Noto_Serif_Devanagari({
  subsets: ["devanagari", "latin"],
  weight: ["400", "500", "600"],
  variable: "--font-devanagari",
});

export const metadata: Metadata = {
  title: "Meera & Siddharth — Romantic Maharashtrian Wedding Invitation",
  description:
    "An illustrated romantic wedding fairytale. Join Meera Deshmukh & Siddharth Joshi beneath the mogra vines and lantern light in Pune.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${manrope.variable} ${devanagari.variable}`}
    >
      <body className="bg-[#102D25] text-[#F1E8D9] antialiased selection:bg-[#C5A36A]/30 selection:text-[#F1E8D9]">
        {children}
      </body>
    </html>
  );
}
