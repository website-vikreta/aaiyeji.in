import type { Metadata } from "next";
import {
  Abril_Fatface,
  Great_Vibes,
  Lora,
  Space_Mono,
} from "next/font/google";
import "./globals.css";

const abril = Abril_Fatface({
  variable: "--font-abril",
  subsets: ["latin"],
  weight: ["400"],
});

const greatVibes = Great_Vibes({
  variable: "--font-great-vibes",
  subsets: ["latin"],
  weight: ["400"],
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "Naina & Aditya • Shubh Vivah • Mohabbat Express, Udaipur",
  description:
    "With blessings of both families — Naina Kapoor & Aditya Khurana invite you to celebrate their wedding weekend at Suryakoti Palace, Udaipur (18–19 Dec 2027).",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${abril.variable} ${greatVibes.variable} ${lora.variable} ${spaceMono.variable} antialiased`}
    >
      <body className="min-h-screen bg-cinema-cream text-reel-ink selection:bg-poster-red selection:text-cinema-cream">
        {/* Not metadata.alternates: trailingSlash would append "/" to the canonical */}
        <link rel="canonical" href="https://aaiyeji.in/to-naina-aditya-wedding" />
        {children}
      </body>
    </html>
  );
}
