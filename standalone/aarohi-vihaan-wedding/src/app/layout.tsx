import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, Tiro_Devanagari_Hindi, Inter } from 'next/font/google';
import './globals.css';
import { SITE_CONTENT } from '@/../content/site';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
});

const tiroHindi = Tiro_Devanagari_Hindi({
  subsets: ['devanagari', 'latin'],
  weight: ['400'],
  style: ['normal', 'italic'],
  variable: '--font-tiro-hindi',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-inter',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#0B1437',
};

export const metadata: Metadata = {
  title: `${SITE_CONTENT.couple.namesCombined} — ${SITE_CONTENT.copy.openingHindi} | Aaiyeji`,
  description: SITE_CONTENT.copy.welcome,
  openGraph: {
    title: `${SITE_CONTENT.couple.namesCombined} — ${SITE_CONTENT.couple.weddingDate}`,
    description: SITE_CONTENT.copy.welcome,
    images: [{ url: '/images/hero.webp', width: 1200, height: 630 }],
  },
  icons: {
    icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='16' fill='%230B1437'/%3E%3Cpath d='M38 14 A18 18 0 1 0 50 42 A14 14 0 1 1 38 14 Z' fill='%23E3C98B'/%3E%3Ccircle cx='46' cy='20' r='2.5' fill='%23F4F1E8'/%3E%3C/svg%3E",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="hi"
      className={`${cormorant.variable} ${tiroHindi.variable} ${inter.variable}`}
    >
      <body className="bg-[#0B1437] text-[#F4F1E8] font-sans text-base antialiased selection:bg-[#E3C98B]/30 selection:text-[#F4F1E8]">
        {children}
      </body>
    </html>
  );
}
