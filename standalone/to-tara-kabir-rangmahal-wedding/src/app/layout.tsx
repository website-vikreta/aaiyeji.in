import type { Metadata } from "next";
import {
  Noto_Serif_Devanagari,
  Playfair_Display,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
});

const jakarta = Plus_Jakarta_Sans({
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
  title: "Tara & Kabir — Sunlit Udaipur Wedding Invitation",
  description:
    "Join Tara Suryavanshi & Kabir Rathore for a vibrant sunset celebration of colour, music, and royal heritage at Rangmahal Lake Palace, Udaipur.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${jakarta.variable} ${devanagari.variable}`}
    >
      <body className="bg-[#064245] text-[#FFF7EC] antialiased selection:bg-[#EE9B00]/35 selection:text-[#1B2347]">
        {children}
      </body>
    </html>
  );
}
