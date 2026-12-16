export type PortalDestinationId =
  | 'entry'
  | 'hub'
  | 'universes'
  | 'story'
  | 'destination'
  | 'celebrations'
  | 'invitation'
  | 'rsvp';

export interface PortalDefinition {
  id: Exclude<PortalDestinationId, 'entry' | 'hub'>;
  code: string;
  emoji: string;
  title: string;
  subtitle: string;
  description: string;
  accentColor: string;
  secondaryColor: string;
  position: [number, number, number];
}

export interface StoryMilestone {
  id: string;
  emoji: string;
  phase: string;
  dateLabel: string;
  title: string;
  location: string;
  summary: string;
  image: string;
  crystalColor: string;
}

export interface CelebrationEvent {
  id: string;
  emoji: string;
  worldName: string;
  eventName: string;
  date: string;
  time: string;
  venue: string;
  dressCode: string;
  description: string;
  primaryColor: string;
  accentColor: string;
}

export interface PalaceHotspot {
  id: string;
  title: string;
  category: 'virtual' | 'real-venue';
  position: [number, number, number];
  summary: string;
  details: string;
}

/**
 * Central editable wedding configuration.
 * Replace the sample couple, date, venue, and story entries below
 * with your actual wedding details before publishing.
 */
export const weddingConfig = {
  projectTag: 'V6-NEEL // ROYAL METAVERSE WEDDING',
  headline: 'AN INVITATION BEYOND REALITY',
  mantra: 'TWO SOULS. ONE UNIVERSE. AN INFINITE JOURNEY.',
  promiseQuote: 'TWO LIVES. ONE PROMISE.',
  isSampleConfig: true,

  couple: {
    partnerA: {
      name: 'Aarav Mehta',
      monogram: 'A',
      universeName: 'Universe Alpha — Surya Mandala',
      origin: 'Mumbai, India',
      essence: 'Architect of quiet horizons, nocturnal stargazer, and seeker of timeless design.',
      portrait: '/assets/universe-a.svg',
      color: '#e88424',
      glow: '#e5c17b',
    },
    partnerB: {
      name: 'Kiara Sharma',
      monogram: 'K',
      universeName: 'Universe Omega — Chandra Mahal',
      origin: 'Udaipur, India',
      essence: 'Curator of light, classical melodies, and luminous spaces where stories live.',
      portrait: '/assets/universe-b.svg',
      color: '#b91c48',
      glow: '#e5c17b',
    },
    combinedMonogram: 'A & K',
    hashtag: '#AaravKiaraInfinite',
  },

  weddingDateISO: '2027-02-14T18:30:00+05:30',
  timezoneLabel: 'IST (UTC+05:30)',
  displayDate: 'February 14, 2027',
  displayTime: '6:30 PM IST onwards',

  realVenue: {
    name: 'Taj Lake Palace & Jagmandir Island',
    address: 'Pichola, Udaipur, Rajasthan 313001, India',
    city: 'Udaipur, Rajasthan',
    directions:
      'Private boat transfers depart from Bansi Ghat Jetty every 20 minutes starting 5:00 PM IST. Nearest airport: Maharana Pratap Airport (UDR), 24 km.',
    mapsUrl: 'https://maps.google.com/?q=Taj+Lake+Palace+Udaipur',
  },

  portals: [
    {
      id: 'universes',
      code: '01',
      emoji: '🪐',
      title: 'Our Universes',
      subtitle: 'Two Celestial Spheres Merging',
      description: 'Witness two family traditions and worlds gravitate together into one.',
      accentColor: '#e88424',
      secondaryColor: '#e5c17b',
      position: [-6.6, 1.8, -3.2],
    },
    {
      id: 'story',
      code: '02',
      emoji: '🪷',
      title: 'Our Love Story',
      subtitle: 'Sacred Memory Constellation',
      description: 'Explore floating memory crystals preserving the milestones of our journey.',
      accentColor: '#d45079',
      secondaryColor: '#e5c17b',
      position: [-4.2, 2.2, -6.2],
    },
    {
      id: 'destination',
      code: '03',
      emoji: '🏰',
      title: 'Wedding Destination',
      subtitle: 'Royal Palace & VR Darshan',
      description: 'Explore the royal wedding palace in real-time 3D or optional WebXR VR.',
      accentColor: '#e5c17b',
      secondaryColor: '#b91c48',
      position: [0, 2.6, -7.4],
    },
    {
      id: 'celebrations',
      code: '04',
      emoji: '🎶',
      title: 'Celebration Worlds',
      subtitle: '💍 Engagement • ✋ Mehendi • 🎶 Sangeet • 💑 Vows',
      description: 'Travel through Engagement, Mehendi, Sangeet, Wedding Vows, and Reception.',
      accentColor: '#268c5e',
      secondaryColor: '#e88424',
      position: [4.2, 2.2, -6.2],
    },
    {
      id: 'invitation',
      code: '05',
      emoji: '💍',
      title: 'Wedding Ring & Patrika',
      subtitle: 'Ring, Capsule & Guest Pass',
      description: 'Interact with the 3D wedding ring, unlock the digital patrika, and claim your pass.',
      accentColor: '#e5c17b',
      secondaryColor: '#e88424',
      position: [6.6, 1.8, -3.2],
    },
    {
      id: 'rsvp',
      code: '06',
      emoji: '🙏🏽',
      title: 'RSVP & Blessings',
      subtitle: 'Confirm Presence & Ashirwad',
      description: 'Confirm your attendance and leave your blessings in our digital guestbook.',
      accentColor: '#d45079',
      secondaryColor: '#e5c17b',
      position: [0, 1.5, 4.6],
    },
  ] as PortalDefinition[],

  storyMilestones: [
    {
      id: 'first-meeting',
      emoji: '✨',
      phase: '01 // FIRST CONTACT',
      dateLabel: 'October 2022',
      title: 'First Meeting Beneath Glass',
      location: 'Mumbai Observatory Atrium',
      summary: 'A chance conversation during an autumn architecture symposium turned into four hours of uninterrupted dialogue.',
      image: '/assets/memory-1.svg',
      crystalColor: '#e88424',
    },
    {
      id: 'first-conversation',
      emoji: '🎶',
      phase: '02 // RESONANCE',
      dateLabel: 'January 2023',
      title: 'Midnight Coffee & Classical Melodies',
      location: 'Marine Drive, Mumbai',
      summary: 'Discovering a shared love for classical ragas, heritage architecture, and quiet coastal nights.',
      image: '/assets/nebula-skybox.svg',
      crystalColor: '#d45079',
    },
    {
      id: 'journey-together',
      emoji: '🪷',
      phase: '03 // ORBIT',
      dateLabel: 'November 2024',
      title: 'Journey Across Horizons',
      location: 'Ladakh High-Altitude Observatory',
      summary: 'Watching the Perseids together at 11,500 feet — the moment two parallel paths locked into a shared orbit.',
      image: '/assets/palace-backdrop.svg',
      crystalColor: '#268c5e',
    },
    {
      id: 'proposal',
      emoji: '💍',
      phase: '04 // ENGAGEMENT & PROMISE',
      dateLabel: 'December 2025',
      title: 'The Ring on Lake Pichola',
      location: 'Udaipur, Rajasthan',
      summary: 'Under twin reflections of diya light and water, exchanging rings united two universes forever.',
      image: '/assets/memory-3.svg',
      crystalColor: '#e5c17b',
    },
  ] as StoryMilestone[],

  celebrations: [
    {
      id: 'engagement',
      emoji: '💍',
      worldName: 'Engagement World — Ring Pavilion',
      eventName: '💍 Engagement & Ring Ceremony',
      date: 'February 12, 2027',
      time: '6:30 PM IST',
      venue: 'Sunset Terrace, Udaipur',
      dressCode: 'Royal Ivory & Champagne Gold',
      description: 'An intimate twilight ring exchange with floral garlands, warm lighting, and welcome blessings.',
      primaryColor: '#e5c17b',
      accentColor: '#e88424',
    },
    {
      id: 'mehendi',
      emoji: '🌿✋',
      worldName: 'Mehendi World — Emerald Courtyard',
      eventName: '🌿✋ Mehendi & Henna Afternoon',
      date: 'February 13, 2027',
      time: '12:30 PM IST',
      venue: 'Bagh-e-Bahar Courtyard, Udaipur',
      dressCode: 'Mehendi Green, Marigold Yellow & Florals',
      description: 'Traditional henna artistry on hands, marigold canopies, folk melodies, and festive treats.',
      primaryColor: '#268c5e',
      accentColor: '#e88424',
    },
    {
      id: 'sangeet',
      emoji: '🎶',
      worldName: 'Sangeet World — Symphony Stage',
      eventName: '🎶 Sangeet & Musical Gala',
      date: 'February 13, 2027',
      time: '8:00 PM IST',
      venue: 'Darbar Crystal Hall, Udaipur',
      dressCode: 'Rani Pink, Maroon & Festive Shimmer',
      description: 'Family song and dance performances, dhol beats, and live classical-contemporary music.',
      primaryColor: '#d45079',
      accentColor: '#e5c17b',
    },
    {
      id: 'ceremony',
      emoji: '🪔💑',
      worldName: 'Wedding World — Sacred Mandap',
      eventName: '🪔💑 Shubh Vivah & Sacred Vows',
      date: 'February 14, 2027',
      time: '6:30 PM IST',
      venue: 'Taj Lake Palace & Jagmandir Island',
      dressCode: 'Traditional Crimson, Gold & Heritage Silk',
      description: 'Baraat welcome, Varmala, and sacred Saat Pheras vows exchanged around the ceremonial fire.',
      primaryColor: '#b91c48',
      accentColor: '#e5c17b',
    },
    {
      id: 'reception',
      emoji: '✨',
      worldName: 'Reception World — Royal Banquet',
      eventName: '✨ Grand Reception Dinner',
      date: 'February 15, 2027',
      time: '8:00 PM IST',
      venue: 'Grand Glass Pavilion, Udaipur',
      dressCode: 'Royal Velvet & Gold',
      description: 'A celebratory banquet evening honoring the newlyweds with family and friends.',
      primaryColor: '#e88424',
      accentColor: '#e5c17b',
    },
  ] as CelebrationEvent[],

  palaceHotspots: [
    {
      id: 'entrance',
      title: 'Toran Welcome Gateway',
      category: 'virtual',
      position: [0, 2.2, 11],
      summary: 'Virtual Arrival Promenade',
      details: 'Guests arrive along the warm gold-lit causeway welcoming the Baraat and families.',
    },
    {
      id: 'stage',
      title: 'Sacred Mandap Stage',
      category: 'virtual',
      position: [0, 3.2, 0],
      summary: 'Virtual Vows Centerpiece',
      details: 'An elevated ceremonial mandap crowned with golden arches and the A & K wedding emblem.',
    },
    {
      id: 'ballroom',
      title: 'Darbar Glass Towers',
      category: 'virtual',
      position: [-7.5, 4.2, -4],
      summary: 'Virtual Sangeet & Banquet Wing',
      details: 'Translucent architectural spires hosting suspended celebratory terraces overlooking the lake.',
    },
    {
      id: 'gardens',
      title: 'Lotus & Diya Gardens',
      category: 'virtual',
      position: [7.5, 2.0, 3.5],
      summary: 'Virtual Mehendi Sanctuary',
      details: 'Floating golden rings and serene mirror pools inspired by Udaipur’s Lake Pichola.',
    },
    {
      id: 'real-venue',
      title: 'Real-World Venue Coordinates',
      category: 'real-venue',
      position: [0, 2.4, -9.5],
      summary: 'Taj Lake Palace & Jagmandir Island, Udaipur',
      details: 'Actual wedding venue on Lake Pichola, Udaipur. Boat transfers from Bansi Ghat Jetty begin at 5:00 PM IST on Feb 14, 2027.',
    },
  ] as PalaceHotspot[],

  rsvp: {
    endpointUrl: '',
  },
};
