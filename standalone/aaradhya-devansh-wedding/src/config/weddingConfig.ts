export interface CelebrationEvent {
  id: string;
  number: string;
  name: string;
  sanskritSubtitle: string;
  date: string;
  time: string;
  venue: string;
  dressCode: string;
  accentColor: string;
  atmosphere: string;
  description: string;
  highlights: string[];
  image: string;
}

export interface StoryChapter {
  id: string;
  chapter: string;
  year: string;
  location: string;
  title: string;
  narrative: string;
  image: string;
}

export interface WeddingUpdate {
  id: string;
  date: string;
  tag: string;
  title: string;
  message: string;
}

export interface WeddingConfig {
  brand: {
    title: string;
    tagline: string;
    openingHeadline: string;
    openingCta: string;
    footerCredit: string;
    footerCreditUrl: string;
  };
  couple: {
    monogramInitials: [string, string];
    bride: {
      firstName: string;
      fullName: string;
      lineage: string;
      city: string;
      portrait: string;
      tribute: string;
    };
    groom: {
      firstName: string;
      fullName: string;
      lineage: string;
      city: string;
      portrait: string;
      tribute: string;
    };
    unionQuote: string;
  };
  weddingDateISO: string;
  seasonDatesLabel: string;
  destination: {
    palaceName: string;
    city: string;
    region: string;
    address: string;
    coordinates: { lat: number; lng: number };
    googleMapsUrl: string;
    googleMapsEmbedUrl: string;
    arrivalNote: string;
    conciergePhone: string;
    heroImage: string;
    corridorImage: string;
  };
  story: StoryChapter[];
  celebrations: CelebrationEvent[];
  updates: WeddingUpdate[];
  dressCodeGuide: {
    title: string;
    subtitle: string;
    note: string;
  };
}

const asset = (path: string) => {
  const base = import.meta.env.BASE_URL;
  return path.startsWith(base) ? path : `${base}${path.replace(/^\//, '')}`;
};

/**
 * Centralized Wedding Content Configuration
 * Replace couple names, portraits, dates, venues, and celebration details here
 * without modifying any layout or animation components.
 */
export const weddingConfig: WeddingConfig = {
  brand: {
    title: 'ETHEREAL MARRIAGE',
    tagline: 'Some celebrations are attended. Others are experienced.',
    openingHeadline: 'An Invitation to Udaipur',
    openingCta: 'Enter the Palace',
    footerCredit: 'Website designed & developed by aaiyeji.in',
    footerCreditUrl: 'https://aaiyeji.in',
  },
  couple: {
    monogramInitials: ['A', 'D'],
    bride: {
      firstName: 'Aaradhya',
      fullName: 'Aaradhya Singhania',
      lineage: 'Daughter of Rajkumari Meera & Thakur Vikramaditya Singhania',
      city: 'Jaipur',
      portrait: asset('/images/bride-portrait.webp'),
      tribute:
        'Raised amidst the sandstone courtyards of Jaipur, carrying grace like heirloom silk and warmth like winter sun.',
    },
    groom: {
      firstName: 'Devansh',
      fullName: 'Devansh Rathore',
      lineage: 'Son of Maharani Gayatri & Kunwar Ranvijay Rathore',
      city: 'Udaipur',
      portrait: asset('/images/groom-portrait.webp'),
      tribute:
        'Rooted in the lakeside heritage of Udaipur, steady in spirit, measured in word, and endlessly devoted.',
    },
    unionQuote:
      'Two storied houses, one timeless horizon — where heritage bows to a new beginning.',
  },
  weddingDateISO: '2027-02-13T19:30:00+05:30',
  seasonDatesLabel: '12 – 14 February 2027 · Udaipur',
  destination: {
    palaceName: 'Jagmandir Island Palace',
    city: 'Udaipur',
    region: 'Rajasthan, India',
    address: 'Lake Pichola, Pichola, Udaipur, Rajasthan 313001',
    coordinates: { lat: 24.5674, lng: 73.6778 },
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Jagmandir+Island+Palace+Udaipur+Rajasthan',
    googleMapsEmbedUrl:
      'https://www.google.com/maps?q=Jagmandir+Island+Palace,Udaipur,Rajasthan&output=embed',
    arrivalNote:
      'Private royal barges depart from Bansi Ghat Jetty every twenty minutes for palace guests.',
    conciergePhone: '+91 294 000 1924',
    heroImage: asset('/images/palace-courtyard.webp'),
    corridorImage: asset('/images/palace-corridor.webp'),
  },
  story: [
    {
      id: 'chapter-01',
      chapter: 'Chapter I',
      year: 'Autumn 2023',
      location: 'City Palace Colonnade, Udaipur',
      title: 'A Chance Crossing Beneath Carved Arches',
      narrative:
        'What began as a quiet conversation during a monsoon art retrospective lingered long after the lanterns were extinguished.',
      image: asset('/images/story-colonnade.webp'),
    },
    {
      id: 'chapter-02',
      chapter: 'Chapter II',
      year: 'Winter 2024',
      location: 'Amer Courtyard, Jaipur',
      title: 'Letters, Jasmine & Shared Silences',
      narrative:
        'Across cities and seasons, they discovered a rare stillness in each other — effortless, unhurried, and unmistakably home.',
      image: asset('/images/story-detail.webp'),
    },
    {
      id: 'chapter-03',
      chapter: 'Chapter III',
      year: 'Spring 2026',
      location: 'Lake Pichola, Udaipur',
      title: 'The Promise by Candlelight',
      narrative:
        'Surrounded by calm waters and ancestral blessings, two families sealed a bond meant to echo for generations.',
      image: asset('/images/palace-courtyard.webp'),
    },
  ],
  celebrations: [
    {
      id: 'haldi',
      number: '01',
      name: 'The Sunlit Haldi',
      sanskritSubtitle: 'Ubtan & Marigold Blessings',
      date: 'Friday, 12 February 2027',
      time: '10:30 AM Onwards',
      venue: 'Zenana Mahal Terrace',
      dressCode: 'Ivory, Saffron & Handloom Silks',
      accentColor: '#D4A843',
      atmosphere: 'Morning sun, brass urlis, and shehnai melodies',
      description:
        'An intimate morning ritual bathed in golden light, where turmeric, rosewater, and marigold petals herald the auspicious beginning.',
      highlights: [
        'Live traditional Rajasthani folk ensemble',
        'Artisanal saffron thandai & heritage brunch',
        'Floral shower beneath sheer ivory canopies',
      ],
      image: asset('/images/event-haldi.webp'),
    },
    {
      id: 'mehendi',
      number: '02',
      name: 'The Emerald Mehendi',
      sanskritSubtitle: 'Henna, Jasmine & Courtyard Soirée',
      date: 'Friday, 12 February 2027',
      time: '03:30 PM – 07:00 PM',
      venue: 'Darikhana Palace Gardens',
      dressCode: 'Deep Emerald, Sage & Antique Gold',
      accentColor: '#1F5C48',
      atmosphere: 'Dappled afternoon shade, velvet bolsters & attar',
      description:
        'An unhurried garden afternoon of intricate heirloom henna, artisanal lac bangles, and acoustic sufi strings.',
      highlights: [
        'Master mehendi artists from Sojat',
        'Bespoke attar & hand-knotted gajra bar',
        'Sunset high tea overlooking Lake Pichola',
      ],
      image: asset('/images/event-mehendi.webp'),
    },
    {
      id: 'sangeet',
      number: '03',
      name: 'The Midnight Sangeet',
      sanskritSubtitle: 'A Symphony of Chandeliers & Dance',
      date: 'Saturday, 13 February 2027',
      time: '08:00 PM Till Late',
      venue: 'Mardana Courtyard Pavilion',
      dressCode: 'Midnight Black, Burgundy & Shimmering Gold',
      accentColor: '#6E1423',
      atmosphere: 'Crystal chandeliers, amber uplighting & royal revelry',
      description:
        'Under a canopy of stars and crystal, both families take the stage for an evening of choreographed storytelling and celebration.',
      highlights: [
        'Grand royal procession & family performances',
        'Candlelit courtyard cocktails & live percussion',
        'After-hours vinyl & palace lounge',
      ],
      image: asset('/images/event-sangeet.webp'),
    },
    {
      id: 'wedding',
      number: '04',
      name: 'The Royal Wedding',
      sanskritSubtitle: 'Varmala, Pheras & Sacred Vows',
      date: 'Sunday, 14 February 2027',
      time: '05:30 PM Barat · 07:30 PM Pheras',
      venue: 'Jagmandir Floating Mandap',
      dressCode: 'Heritage Indian Couture · Crimson, Ivory & Gold',
      accentColor: '#C9A24D',
      atmosphere: 'Floating diyas, Vedic chants & lakeside twilight',
      description:
        'As dusk settles over Lake Pichola, the sacred fire is lit upon a carved marble mandap surrounded by a thousand reflecting flames.',
      highlights: [
        'Royal vintage baraat arrival by lake barge',
        'Vedic pheras accompanied by live sitar & santoor',
        'Blessings beneath a shower of crimson rose petals',
      ],
      image: asset('/images/event-wedding.webp'),
    },
    {
      id: 'reception',
      number: '05',
      name: 'The Grand Reception',
      sanskritSubtitle: 'The Royal Banquet & Finale',
      date: 'Sunday, 14 February 2027',
      time: '09:30 PM Onwards',
      venue: 'Durbar Crystal Banquet Hall',
      dressCode: 'Black Tie · Regal Indo-Western',
      accentColor: '#8C6D46',
      atmosphere: 'Long candlelit tables, crystal stemware & champagne toasts',
      description:
        'A formal banquet celebrating the newlyweds with curated multi-course royal Rajasthani & continental gastronomy.',
      highlights: [
        'Seven-course royal khansama tasting menu',
        'String quartet & champagne tower toast',
        'Midnight fireworks over Lake Pichola',
      ],
      image: asset('/images/event-reception.webp'),
    },
  ],
  updates: [
    {
      id: 'upd-1',
      date: 'Concierge Note',
      tag: 'Transfers',
      title: 'Private Palace Barge Schedule',
      message:
        'Dedicated boats from Bansi Ghat Jetty to Jagmandir Island will operate every 20 minutes starting 12 Feb, 9:00 AM.',
    },
    {
      id: 'upd-2',
      date: 'Attire Advisory',
      tag: 'Weather',
      title: 'February Evenings by the Lake',
      message:
        'Udaipur evenings average 12°C by the water. Pashmina shawls and velvet layers are warmly recommended for Sangeet and Pheras.',
    },
    {
      id: 'upd-3',
      date: 'Hospitality',
      tag: 'Check-In',
      title: 'Digital Invitation Pass',
      message:
        'Please generate your personalised Digital Invitation Pass in the Guest Experience section below for seamless jetty boarding.',
    },
  ],
  dressCodeGuide: {
    title: 'The Royal Wardrobe',
    subtitle: 'Curated silhouettes for each chapter of the celebration',
    note: 'Our hospitality desk can arrange bespoke steaming, saree draping, and safa tying in-suite prior to every ceremony.',
  },
};
