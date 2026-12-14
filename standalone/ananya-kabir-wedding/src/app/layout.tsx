import type { Metadata } from "next";
import { Cinzel, Lora, DM_Sans } from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
});

const lora = Lora({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-editorial",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Ananya & Kabir — Shab-e-Noor · Jaipur Wedding Invitation",
  description:
    "With the blessings of Smt. Madhavi & Shri Soumyajit Sen and Smt. Anjali & Shri Vikramaditya Varma, join us 14–16 January 2028 at The Amber Baradari, Jaipur.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cinzel.variable} ${lora.variable} ${dmSans.variable}`}
    >
      <body className="antialiased selection:bg-[#DFB164]/30 selection:text-[#F5EFE3]">
        {/* Not metadata.alternates: trailingSlash would append "/" to the canonical */}
        <link rel="canonical" href="https://aaiyeji.in/to-ananya-kabir-wedding" />
        {children}
      </body>
    </html>
  );
}
