import type { Metadata, Viewport } from "next";
import { Bebas_Neue, Playfair_Display, Poppins } from "next/font/google";
import { SITE_CONFIG } from "@/content/site";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["400", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

const bebas = Bebas_Neue({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-bebas",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const SVG_FAVICON =
  "data:image/svg+xml," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#0D0A0F"/><rect x="5" y="5" width="54" height="54" rx="10" fill="none" stroke="#FFC83D" stroke-width="3"/><circle cx="32" cy="32" r="14" fill="#9B111E"/><path d="M26 24l14 8-14 8z" fill="#FFC83D"/></svg>'
  );

export const metadata: Metadata = {
  title: SITE_CONFIG.meta.title,
  description: SITE_CONFIG.meta.description,
  icons: {
    icon: SVG_FAVICON,
  },
  openGraph: {
    title: SITE_CONFIG.meta.title,
    description: SITE_CONFIG.meta.description,
    images: [{ url: "/images/hero.webp", width: 1200, height: 675 }],
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: SITE_CONFIG.meta.themeColor,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${bebas.variable} ${poppins.variable}`}
    >
      <body className="font-poppins antialiased">{children}</body>
    </html>
  );
}
