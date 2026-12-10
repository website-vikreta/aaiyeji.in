import ganeshUrl from './ganesh-emblem.webp';
import lotusDiyaUrl from './lotus-diya.webp';

// Small raster props; the venue layers are imported directly by VenueScene.
export const ASSET_MANIFEST = {
  'ganesh-emblem': { src: ganeshUrl },
  'lotus-diya-prop': { src: lotusDiyaUrl },
} as const;
