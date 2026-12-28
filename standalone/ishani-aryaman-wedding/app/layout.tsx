import type { ReactNode } from 'react';
import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, Hind_Siliguri, Jost, Noto_Serif_Bengali } from 'next/font/google';
import './globals.css';
import './styles/sections.css';
import './styles/interactive.css';
import './styles/responsive.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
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
  title: 'ইশানী ও আর্যমান · রাজকীয় শুভ বিবাহ',
  description:
    'A royal bilingual Bengali wedding invitation for Ishani SenGupta & Aryaman Thakur, 11 to 13 February 2027 at Cooch Behar Palace, West Bengal.',
  applicationName: 'Royal Shubho Bibaho · Ishani & Aryaman',
  keywords: [
    'Bengali wedding',
    'royal Bengali wedding',
    'Shubho Bibaho',
    'Cooch Behar Palace wedding',
    'Ishani and Aryaman',
    'রাজকীয় শুভ বিবাহ',
    'বাংলা বিয়ের নিমন্ত্রণপত্র',
  ],
  authors: [{ name: 'Ishani & Aryaman' }],
  openGraph: {
    type: 'website',
    siteName: 'Royal Shubho Bibaho · Ishani & Aryaman',
    locale: 'bn_IN',
  },
  twitter: { card: 'summary_large_image' },
  icons: { icon: '/brand-assets/aaiyeji-favicon.svg' },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: '#2a0711',
  width: 'device-width',
  initialScale: 1,
};

const gateScript = `try{if(sessionStorage.getItem('royal-bibaho-gate-v1')==='1'){document.documentElement.classList.add('royal-invite-opened')}}catch(e){}`;

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html
      lang="bn"
      suppressHydrationWarning
      className={`${cormorant.variable} ${jost.variable} ${notoSerifBengali.variable} ${hindSiliguri.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: gateScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
