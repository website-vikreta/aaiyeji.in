import type { Metadata } from 'next';
import WeddingSite from '@/components/WeddingSite';
import { copy } from '@/lib/content';

export const metadata: Metadata = {
  title: { absolute: copy.bn.meta.title },
  description: copy.bn.meta.description,
  alternates: {
    canonical: '/to-rukmini-aritra-wedding/bn/',
    languages: { en: '/to-rukmini-aritra-wedding/', bn: '/to-rukmini-aritra-wedding/bn/', 'x-default': '/to-rukmini-aritra-wedding/' },
  },
  openGraph: {
    type: 'website',
    images: [{ url: '/to-rukmini-aritra-wedding/og-image.jpg', width: 1200, height: 630 }],
    locale: 'bn_IN',
    title: copy.bn.meta.title,
    description: copy.bn.meta.description,
    url: '/to-rukmini-aritra-wedding/bn/',
  },
  twitter: {
    card: 'summary_large_image',
    title: copy.bn.meta.title,
    description: copy.bn.meta.description,
  },
};

export default function BengaliHomePage() {
  return <WeddingSite locale="bn" />;
}
