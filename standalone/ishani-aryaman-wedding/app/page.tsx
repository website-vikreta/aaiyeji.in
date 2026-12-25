import type { Metadata } from 'next';
import WeddingSite from '@/components/WeddingSite';
import { copy } from '@/lib/content';

export const metadata: Metadata = {
  title: { absolute: copy.bn.meta.title },
  description: copy.bn.meta.description,
  alternates: {
    canonical: '/to-ishani-aryaman-wedding/',
    languages: { bn: '/to-ishani-aryaman-wedding/', en: '/to-ishani-aryaman-wedding/en/', 'x-default': '/to-ishani-aryaman-wedding/' },
  },
  openGraph: {
    type: 'website',
    images: [{ url: '/to-ishani-aryaman-wedding/og-image.jpg', width: 1200, height: 630 }],
    locale: 'bn_IN',
    title: copy.bn.meta.title,
    description: copy.bn.meta.description,
    url: '/to-ishani-aryaman-wedding/',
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
