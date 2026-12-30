import type { Metadata } from 'next';
import WeddingSite from '@/components/WeddingSite';
import { copy } from '@/lib/content';

export const metadata: Metadata = {
  title: { absolute: copy.en.meta.title },
  description: copy.en.meta.description,
  alternates: {
    canonical: '/to-ishani-aryaman-wedding/en/',
    languages: { bn: '/to-ishani-aryaman-wedding/', en: '/to-ishani-aryaman-wedding/en/', 'x-default': '/to-ishani-aryaman-wedding/' },
  },
  openGraph: {
    type: 'website',
    images: [{ url: '/to-ishani-aryaman-wedding/og-image.jpg', width: 1200, height: 630 }],
    locale: 'en_IN',
    title: copy.en.meta.title,
    description: copy.en.meta.description,
    url: '/to-ishani-aryaman-wedding/en/',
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
