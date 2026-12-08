import type { Metadata } from "next";
import {
  Bodoni_Moda,
  Great_Vibes,
  Jost,
  Rozha_One,
} from "next/font/google";
import "./globals.css";

const bodoni = Bodoni_Moda({
  variable: "--font-bodoni",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const greatVibes = Great_Vibes({
  variable: "--font-great-vibes",
  subsets: ["latin"],
  weight: ["400"],
});

const rozha = Rozha_One({
  variable: "--font-rozha",
  subsets: ["devanagari", "latin"],
  weight: ["400"],
});

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Saee & Atharva • शुभमंगल सोहळा • Mulshi, Pune",
  description:
    "Sasneh Nimantran — Saee Deshpande & Atharva Kulkarni invite you to celebrate their traditional Marathi Lagna Sohala in Mulshi, Pune (11–12 Dec 2027).",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bodoni.variable} ${greatVibes.variable} ${rozha.variable} ${jost.variable} antialiased`}
    >
      <body className="min-h-screen bg-honey-ivory text-espresso-ink selection:bg-rani-magenta selection:text-honey-ivory">
        {/* Not metadata.alternates: trailingSlash would append "/" to the canonical */}
        <link rel="canonical" href="https://aaiyeji.in/to-saee-atharva-wedding" />
        {children}
      </body>
    </html>
  );
}
