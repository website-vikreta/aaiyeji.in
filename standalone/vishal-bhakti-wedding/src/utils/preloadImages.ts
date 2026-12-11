import { CLIENT_PHOTOS } from '../content/photos';

// Farman faces mount only when they come into view, so their images would otherwise start
// downloading mid-scroll and pop in. Fetch and decode them all at low priority on page open.
const CARD_ART = import.meta.glob('../assets/{ceremony,farman}/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>;

// Walk layers: the browser picks AVIF when it can (flag set in index.html), else WebP.
const WALK = import.meta.glob('../assets/walk/walk-*.{avif,webp}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>;

const keep: HTMLImageElement[] = [];

export function preloadImages() {
  const avif = (window as unknown as { __avifOk?: boolean }).__avifOk === true;
  const wide = window.matchMedia('(min-width: 1024px)').matches;
  const urls = [
    ...Object.values(CARD_ART),
    ...Object.entries(WALK)
      .filter(([path]) => !path.includes('walk-sky') && path.endsWith(avif ? '.avif' : '.webp'))
      .map(([, url]) => url),
    wide ? CLIENT_PHOTOS[1].src1600 : CLIENT_PHOTOS[1].src800,
  ];
  for (const src of urls) {
    const img = new Image();
    img.fetchPriority = 'low';
    img.decoding = 'async';
    img.src = src;
    img.decode().catch(() => {});
    keep.push(img);
  }
}
