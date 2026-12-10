import type { Metadata, Viewport } from 'next';
import {
  Cormorant_Garamond,
  Great_Vibes,
  Noto_Serif_Devanagari,
  Tiro_Devanagari_Marathi,
} from 'next/font/google';
import { BASE_PATH } from '@/lib/basePath';
import './globals.css';

const greatVibes = Great_Vibes({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-script',
  display: 'swap',
});

const cormorant = Cormorant_Garamond({
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
});

const tiroMarathi = Tiro_Devanagari_Marathi({
  weight: ['400'],
  subsets: ['devanagari'],
  variable: '--font-marathi-heading',
  display: 'swap',
});

const notoMarathi = Noto_Serif_Devanagari({
  weight: ['400', '500', '600', '700'],
  subsets: ['devanagari'],
  variable: '--font-marathi-body',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://aaiyeji.in'),
  title: 'आरव & तन्वी · Puneri Wedding Invitation',
  description:
    'A hand-painted Puneri wedding invitation for Aarav & Tanvi — Sunday, 14 February 2027 in Pune.',
  robots: { index: false, follow: false },
  openGraph: {
    title: 'Aarav & Tanvi · Puneri Wedding Invitation',
    description: 'Sunday, 14 February 2027 · Vishrambaug Heritage Wada, Pune',
    images: [{ url: `${BASE_PATH}/images/hero-scene.webp`, width: 941, height: 1672 }],
  },
  icons: {
    icon: `${BASE_PATH}/images/seal-envelope.webp`,
  },
};

export const viewport: Viewport = {
  themeColor: '#4a1d5c',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="mr"
      className={`${greatVibes.variable} ${cormorant.variable} ${tiroMarathi.variable} ${notoMarathi.variable}`}
    >
      <body className="antialiased selection:bg-magenta/25 selection:text-plumDeep">
        {children}
      </body>
    </html>
  );
}
