import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, Tiro_Tamil, Mukta } from 'next/font/google';
import './globals.css';
import { SITE_CONTENT } from '@/../content/site';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
});

const tiroTamil = Tiro_Tamil({
  subsets: ['tamil', 'latin'],
  weight: ['400'],
  style: ['normal', 'italic'],
  variable: '--font-tiro-tamil',
});

const mukta = Mukta({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-mukta',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#5A0F1E',
};

export const metadata: Metadata = {
  title: `${SITE_CONTENT.couple.namesCombined} — ${SITE_CONTENT.copy.openingEnglish} | Aaiyeji`,
  description: SITE_CONTENT.copy.welcome,
  openGraph: {
    title: `${SITE_CONTENT.couple.namesCombined} — ${SITE_CONTENT.couple.weddingDate}`,
    description: SITE_CONTENT.copy.welcome,
    images: [{ url: '/images/hero.webp', width: 1200, height: 630 }],
  },
  icons: {
    icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='16' fill='%235A0F1E'/%3E%3Cpath d='M32 10 L40 24 H24 Z' fill='%23D4A537'/%3E%3Crect x='22' y='26' width='20' height='8' fill='%23D4A537'/%3E%3Crect x='18' y='36' width='28' height='16' fill='%23FFF8E7'/%3E%3Crect x='28' y='40' width='8' height='12' fill='%235A0F1E'/%3E%3C/svg%3E",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ta"
      className={`${cormorant.variable} ${tiroTamil.variable} ${mukta.variable}`}
    >
      <body className="bg-[#5A0F1E] text-[#FFF8E7] font-sans text-base antialiased selection:bg-[#D4A537]/30 selection:text-[#FFF8E7]">
        {children}
      </body>
    </html>
  );
}
