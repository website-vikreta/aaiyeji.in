import type { Metadata } from 'next';
import WeddingSite from '@/components/WeddingSite';
import { copy } from '@/lib/content';

export const metadata: Metadata = {
  title: { absolute: copy.en.meta.title },
  description: copy.en.meta.description,
  alternates: {
    canonical: '/to-rukmini-aritra-wedding/',
    languages: { en: '/to-rukmini-aritra-wedding/', bn: '/to-rukmini-aritra-wedding/bn/', 'x-default': '/to-rukmini-aritra-wedding/' },
  },
  openGraph: {
    type: 'website',
    images: [{ url: '/to-rukmini-aritra-wedding/og-image.jpg', width: 1200, height: 630 }],
    locale: 'en_IN',
    title: copy.en.meta.title,
    description: copy.en.meta.description,
    url: '/to-rukmini-aritra-wedding/',
  },
  twitter: {
    card: 'summary_large_image',
    title: copy.en.meta.title,
    description: copy.en.meta.description,
  },
};

export default function EnglishHomePage() {
  return <WeddingSite locale="en" />;
}
