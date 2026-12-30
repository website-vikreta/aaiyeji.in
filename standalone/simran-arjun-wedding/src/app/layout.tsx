import type { Metadata, Viewport } from 'next';
import './globals.css';

const SITE_URL = 'https://aaiyeji.in/to-simran-arjun-wedding/';

export const metadata: Metadata = {
  metadataBase: new URL('https://aaiyeji.in'),
  alternates: { canonical: "https://aaiyeji.in/to-simran-arjun-wedding" },
  icons: { icon: "/brand-assets/aaiyeji-favicon.svg" },
  robots: { index: false, follow: true },
  title: 'ਸਿਮਰਨ ਤੇ ਅਰਜੁਨ | ਵਿਆਹ ਦਾ ਸੱਦਾ',
  description:
    'ਗਿੱਲ ਪਰਿਵਾਰ ਤੇ ਸੰਧੂ ਪਰਿਵਾਰ ਵੱਲੋਂ ਸਿਮਰਨ ਕੌਰ ਗਿੱਲ ਤੇ ਅਰਜੁਨ ਸਿੰਘ ਸੰਧੂ ਦੇ ਵਿਆਹ ਦਾ ਪਿਆਰ ਭਰਿਆ ਸੱਦਾ · ਸ਼ਨੀਵਾਰ, ੨੦ ਫ਼ਰਵਰੀ ੨੦੨੭, ਲੁਧਿਆਣਾ।',
  openGraph: {
    type: 'website',
    url: SITE_URL,
    title: 'ਸਿਮਰਨ ਤੇ ਅਰਜੁਨ | ਵਿਆਹ ਦਾ ਸੱਦਾ',
    description: 'Saturday, 20 February 2027 · Phulwari Haveli, Ludhiana',
    images: [
      {
        url: '/to-simran-arjun-wedding/assets/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Simran and Arjun | Punjabi Wedding Invitation',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ਸਿਮਰਨ ਤੇ ਅਰਜੁਨ | ਵਿਆਹ ਦਾ ਸੱਦਾ',
    description: 'Saturday, 20 February 2027 · Phulwari Haveli, Ludhiana',
    images: ['/to-simran-arjun-wedding/assets/og-image.jpg'],
  },
};

export const viewport: Viewport = {
  themeColor: '#D81B60',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pa">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Baloo+Paaji+2:wght@500;600;700&family=Caveat:wght@500;600&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Jost:wght@400;500;600&family=Noto+Sans+Gurmukhi:wght@400;500;600&family=Pinyon+Script&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans bg-cream text-maroon antialiased selection:bg-rani/20">
        {children}
      </body>
    </html>
  );
}
