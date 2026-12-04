export interface PlaylistTrack {
  id: string;
  number: string;
  title: string;
  artist: string;
  duration: string;
  durationSec: number;
  notes: [number, number, number];
  mood: string;
}

export interface StoryTrack {
  id: string;
  trackNo: string;
  title: string;
  year: string;
  annotation: string;
  story: string;
  image: string;
  imageAlt: string;
}

export interface MotionPictureEvent {
  id: string;
  sceneNo: string;
  name: string;
  tagline: string;
  date: string;
  time: string;
  venue: string;
  address: string;
  dressCode: string;
  description: string;
  image: string;
  paletteBg: string;
  paletteAccent: string;
  mapsUrl: string;
  isoStart: string;
  isoEnd: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  filmFrame: string;
  span?: 'tall' | 'wide' | 'square';
}

export const WEDDING_ALBUM_DATA = {
  couple: {
    bride: 'Kiara Malhotra',
    groom: 'Rohan Kapoor',
    brideFirst: 'Kiara',
    groomFirst: 'Rohan',
    families: 'The Malhotra & Kapoor Families',
    weddingDate: '21 February 2027',
    targetDateIso: '2027-02-21T18:30:00+05:30',
    city: 'Udaipur, Rajasthan',
  },

  albumCover: {
    edition: 'LIMITED EDITION · SIDE A / SIDE B',
    subtitle: 'A story written in the stars, played on repeat.',
    title: 'OUR LOVE, ON REPEAT',
    ctaLabel: 'Open Invitation',
    coverImage: '/invite/kiara-rohan-wedding/images/hero-cover.jpg',
  },

  playlist: [
    {
      id: 'track-1',
      number: '01',
      title: 'Monsoon in Bandra (Acoustic)',
      artist: 'Kiara & Rohan · Side A',
      duration: '03:24',
      durationSec: 204,
      notes: [261.63, 329.63, 392.0],
      mood: 'Warm Indie Acoustic',
    },
    {
      id: 'track-2',
      number: '02',
      title: 'Late Night Vinyl & Chai',
      artist: 'Kiara & Rohan · Side A',
      duration: '04:08',
      durationSec: 248,
      notes: [293.66, 369.99, 440.0],
      mood: 'Nostalgic Lo-Fi',
    },
    {
      id: 'track-3',
      number: '03',
      title: 'Letters to Udaipur',
      artist: 'Kiara & Rohan · Side B',
      duration: '03:52',
      durationSec: 232,
      notes: [220.0, 277.18, 329.63],
      mood: 'Romantic Instrumental',
    },
    {
      id: 'track-4',
      number: '04',
      title: 'Our Favourite Song (Reprise)',
      artist: 'Kiara & Rohan · Finale',
      duration: '04:15',
      durationSec: 255,
      notes: [246.94, 311.13, 369.99],
      mood: 'Evening Waltz',
    },
  ] as PlaylistTrack[],

  sideAStory: [
    {
      id: 's1',
      trackNo: '01',
      title: 'The First Hello',
      year: 'Autumn 2022',
      annotation: '♩ 78 BPM · Vinyl Shop, Mumbai',
      story:
        'We reached for the exact same vintage Kishore Kumar record on a rainy Saturday afternoon—and neither of us wanted to let go.',
      image: '/invite/kiara-rohan-wedding/images/story-1.jpg',
      imageAlt: 'Vintage vinyl turntable spinning in warm light',
    },
    {
      id: 's2',
      trackNo: '02',
      title: 'The Unexpected Connection',
      year: 'Winter 2022',
      annotation: '♫ Acoustic Interlude',
      story:
        'One shared masala chai turned into a four-hour conversation about old cinema, midnight playlists, and places we dreamed of seeing.',
      image: '/invite/kiara-rohan-wedding/images/story-2.jpg',
      imageAlt: 'Warm evening tea and snacks',
    },
    {
      id: 's3',
      trackNo: '03',
      title: 'A Thousand Little Memories',
      year: '2023 – 2024',
      annotation: '◉ 35mm Film Roll #14',
      story:
        'Weekend road trips with windows rolled down, handwritten postcards tucked into luggage, and a camera roll full of quiet mornings.',
      image: '/invite/kiara-rohan-wedding/images/story-3.jpg',
      imageAlt: 'Vintage 35mm film camera',
    },
    {
      id: 's4',
      trackNo: '04',
      title: 'The Favourite Person',
      year: 'Spring 2025',
      annotation: '♪ Candlelight Ballad',
      story:
        'Somewhere between burnt toast Sundays and long airport goodbyes, we realized home was never a city—it was each other.',
      image: '/invite/kiara-rohan-wedding/images/story-4.jpg',
      imageAlt: 'Romantic candlelight dinner table',
    },
    {
      id: 's5',
      trackNo: '05',
      title: 'Forever Begins Here',
      year: 'February 2027',
      annotation: '♡ Grand Finale · Side B',
      story:
        'Under the twilight skies of Udaipur, we press play on our favourite chapter yet—surrounded by everyone we love.',
      image: '/invite/kiara-rohan-wedding/images/story-5.jpg',
      imageAlt: 'Blush and sage wedding florals',
    },
  ] as StoryTrack[],

  events: [
    {
      id: 'mehendi',
      sceneNo: 'REEL 01',
      name: 'Mehendi',
      tagline: 'Afternoon Ragas & Henna',
      date: '19 February 2027',
      time: '3:30 PM onwards',
      venue: 'Chunda Courtyard',
      address: 'Haridasji Ki Magri, Udaipur, Rajasthan 313001',
      dressCode: 'Sage Green & Blush Florals',
      description:
        'An intimate afternoon of botanical henna, acoustic folk melodies, and sunlit courtyard conversations.',
      image: '/invite/kiara-rohan-wedding/images/event-mehendi.jpg',
      paletteBg: '#D8E4D2',
      paletteAccent: '#304D3C',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Udaipur+Rajasthan+India',
      isoStart: '20270219T153000',
      isoEnd: '20270219T193000',
    },
    {
      id: 'haldi',
      sceneNo: 'REEL 02',
      name: 'Haldi',
      tagline: 'Marigolds & Morning Sunshine',
      date: '20 February 2027',
      time: '10:30 AM onwards',
      venue: 'The Terracotta Verandah',
      address: 'Lake Pichola Promenade, Udaipur, Rajasthan 313001',
      dressCode: 'Warm Ivory & Marigold',
      description:
        'Golden morning light, cascading marigold strings, turmeric blessings, and joyful laughter by the water.',
      image: '/invite/kiara-rohan-wedding/images/event-haldi.jpg',
      paletteBg: '#F8F1E8',
      paletteAccent: '#783F52',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Lake+Pichola+Udaipur+Rajasthan',
      isoStart: '20270220T103000',
      isoEnd: '20270220T133000',
    },
    {
      id: 'sangeet',
      sceneNo: 'REEL 03',
      name: 'Sangeet',
      tagline: 'Vintage Bollywood Under the Stars',
      date: '20 February 2027',
      time: '7:30 PM onwards',
      venue: 'Darbar Lawn & Pavilion',
      address: 'Fateh Sagar Road, Udaipur, Rajasthan 313001',
      dressCode: 'Muted Berry & Forest Emerald',
      description:
        'A retro cinema-inspired evening of vinyl classics, family choreographies, and dancing beneath warm fairy lights.',
      image: '/invite/kiara-rohan-wedding/images/event-sangeet.jpg',
      paletteBg: '#783F52',
      paletteAccent: '#F5DDE2',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Fateh+Sagar+Udaipur+Rajasthan',
      isoStart: '20270220T193000',
      isoEnd: '20270220T235900',
    },
    {
      id: 'wedding',
      sceneNo: 'REEL 04 · THE PREMIERE',
      name: 'Wedding Ceremony',
      tagline: 'Two Hearts, One Forever',
      date: '21 February 2027',
      time: '6:30 PM onwards',
      venue: 'Heritage Lake Palace Courtyard',
      address: 'Pichola Island, Udaipur, Rajasthan 313001',
      dressCode: 'Traditional Indian Heritage',
      description:
        'Sacred pheras at dusk beside the lake, framed by blush roses, olive foliage, and timeless vows.',
      image: '/invite/kiara-rohan-wedding/images/event-wedding.jpg',
      paletteBg: '#F5DDE2',
      paletteAccent: '#304D3C',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=City+Palace+Udaipur+Rajasthan',
      isoStart: '20270221T183000',
      isoEnd: '20270221T223000',
    },
    {
      id: 'reception',
      sceneNo: 'REEL 05 · ENCORE',
      name: 'Reception',
      tagline: 'Candlelight & Closing Chorus',
      date: '22 February 2027',
      time: '8:00 PM onwards',
      venue: 'The Conservatory Ballroom',
      address: 'Aravalli Hills Estate, Udaipur, Rajasthan 313001',
      dressCode: 'Formal Evening Elegance',
      description:
        'An unhurried candlelight supper with live jazz-sitar fusion, toasts, and our final dance of the weekend.',
      image: '/invite/kiara-rohan-wedding/images/event-reception.jpg',
      paletteBg: '#304D3C',
      paletteAccent: '#F8F1E8',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Udaipur+Rajasthan+India',
      isoStart: '20270222T200000',
      isoEnd: '20270222T235900',
    },
  ] as MotionPictureEvent[],

  gallery: [
    {
      id: 'g1',
      src: '/invite/kiara-rohan-wedding/images/story-1.jpg',
      alt: 'Vintage vinyl record spinning',
      caption: 'Where our first playlist began',
      filmFrame: 'FRAME 01A',
      span: 'tall',
    },
    {
      id: 'g2',
      src: '/invite/kiara-rohan-wedding/images/event-mehendi.jpg',
      alt: 'Intricate henna artistry and flowers',
      caption: 'Afternoon details in sage & blush',
      filmFrame: 'FRAME 02A',
      span: 'square',
    },
    {
      id: 'g3',
      src: '/invite/kiara-rohan-wedding/images/story-3.jpg',
      alt: '35mm analog film camera',
      caption: 'Captured on 35mm film',
      filmFrame: 'FRAME 03A',
      span: 'square',
    },
    {
      id: 'g4',
      src: '/invite/kiara-rohan-wedding/images/event-haldi.jpg',
      alt: 'Marigold garlands in sunlight',
      caption: 'Golden hour marigolds',
      filmFrame: 'FRAME 04A',
      span: 'wide',
    },
    {
      id: 'g5',
      src: '/invite/kiara-rohan-wedding/images/story-5.jpg',
      alt: 'Wedding floral arrangement',
      caption: 'Soft eucalyptus & blush blooms',
      filmFrame: 'FRAME 05A',
      span: 'square',
    },
    {
      id: 'g6',
      src: '/invite/kiara-rohan-wedding/images/venue-palace.jpg',
      alt: 'Udaipur palace courtyard architecture',
      caption: 'Our Udaipur backdrop',
      filmFrame: 'FRAME 06A',
      span: 'wide',
    },
  ] as GalleryPhoto[],

  bigDay: {
    date: '21 February 2027',
    venue: 'Heritage Lake Palace Courtyard, Udaipur',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=City+Palace+Udaipur+Rajasthan',
    bgImage: '/invite/kiara-rohan-wedding/images/venue-palace.jpg',
    isoStart: '20270221T183000',
    isoEnd: '20270221T223000',
  },

  closing: {
    quote: 'And just like that, our favourite song becomes forever.',
    signoff: 'Kiara Malhotra & Rohan Kapoor',
    date: '21 February 2027 · Udaipur',
  },
};
