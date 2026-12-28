import type { ReactNode } from 'react';
import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, Hind_Siliguri, Jost, Noto_Serif_Bengali } from 'next/font/google';
import './globals.css';
import './styles/chrome.css';
import './styles/hero.css';
import './styles/lower.css';
import './styles/responsive.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const jost = Jost({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jost',
  display: 'swap',
});

const notoSerifBengali = Noto_Serif_Bengali({
  subsets: ['bengali'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-noto-serif-bn',
  display: 'swap',
});

const hindSiliguri = Hind_Siliguri({
  subsets: ['bengali', 'latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-hind',
  display: 'swap',
});

const siteUrl = 'https://aaiyeji.in';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Rukmini & Aritra · Shubho Bibaho',
  description:
    'A bilingual Bengali wedding invitation for Rukmini Chatterjee & Aritra Mukhopadhyay, 5 to 7 February 2027 at Chandrachur Rajbari, Bishnupur.',
  applicationName: 'Shubho Bibaho · Rukmini & Aritra',
  keywords: [
    'Bengali wedding invitation',
    'Shubho Bibaho',
    'Bishnupur wedding',
    'Rukmini and Aritra',
    'বাংলা বিয়ের নিমন্ত্রণপত্র',
  ],
  authors: [{ name: 'Rukmini & Aritra' }],
  openGraph: {
    type: 'website',
    siteName: 'Shubho Bibaho · Rukmini & Aritra',
    locale: 'en_IN',
  },
  twitter: { card: 'summary_large_image' },
  icons: { icon: '/brand-assets/aaiyeji-favicon.svg' },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: '#f7efe1',
  width: 'device-width',
  initialScale: 1,
};

const inviteScript = `try{if(sessionStorage.getItem('shubho-bibaho-invite-opened')==='1'){document.documentElement.classList.add('invite-opened')}}catch(e){}`;

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${cormorant.variable} ${jost.variable} ${notoSerifBengali.variable} ${hindSiliguri.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: inviteScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
