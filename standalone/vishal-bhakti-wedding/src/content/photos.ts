import { LANG } from './wedding';
import engagement800 from '../assets/photos/couple-engagement-800.webp';
import engagement1600 from '../assets/photos/couple-engagement-1600.webp';
import traditional800 from '../assets/photos/couple-traditional-800.webp';
import traditional1600 from '../assets/photos/couple-traditional-1600.webp';

export interface ClientPhoto {
  id: string;
  src800: string;
  src1600: string;
  width: number;
  height: number;
  objectPosition: string;
  alt: string;
  caption: string;
}

/**
 * Add any new client photo here as a single object entry.
 * objectPosition favours faces so portraits are never awkwardly cropped.
 */
export const CLIENT_PHOTOS: ClientPhoto[] = [
  {
    id: 'couple-traditional',
    src800: traditional800,
    src1600: traditional1600,
    width: 720,
    height: 960,
    objectPosition: '50% 24%',
    alt: LANG === 'en' ? 'Vishal and Bhakti together in traditional attire' : 'पारंपरिक पोशाखात विशाल आणि भक्ती',
    caption: LANG === 'en' ? 'Vishal & Bhakti • 26 – 27 December 2026' : 'विशाल & भक्ती • २६ – २७ डिसेंबर २०२६',
  },
  {
    id: 'couple-engagement',
    src800: engagement800,
    src1600: engagement1600,
    width: 639,
    height: 960,
    objectPosition: '50% 22%',
    alt: LANG === 'en' ? 'Vishal and Bhakti smiling together in warm golden sunlight' : 'सोनेरी उन्हात हसणारे विशाल आणि भक्ती',
    caption: LANG === 'en' ? 'Engagement Ceremony • 26 December 2026' : 'साखरपुडा • २६ डिसेंबर २०२६',
  },
];
