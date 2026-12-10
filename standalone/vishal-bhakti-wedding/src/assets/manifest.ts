import ganeshUrl from './ganesh-emblem.webp';
import kalashUrl from './kalash.webp';

// Small raster props; the venue layers are imported directly by VenueScene.
export const ASSET_MANIFEST = {
  'ganesh-emblem': { src: ganeshUrl },
  kalash: { src: kalashUrl },
} as const;
