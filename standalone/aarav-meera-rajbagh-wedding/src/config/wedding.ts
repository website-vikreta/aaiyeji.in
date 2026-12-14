export type EventItem = {
  id: 'haldi' | 'wedding' | 'pritibhoj';
  name: string;
  dateLabel: string;
  timeLabel: string;
  /** ISO local start in Asia/Kolkata (used for calendar) */
  start: string;
  /** ISO local end in Asia/Kolkata (used for calendar) */
  end: string;
  venue: string;
  mapUrl: string;
  dress: string;
  note: string;
  image: string;
  accent: string;
};

export const asset = (path: string) => {
  const base = import.meta.env.BASE_URL;
  return path.startsWith(base) ? path : `${base}${path.replace(/^\//, '')}`;
};

export const wedding = {
  /** === PLACEHOLDERS / TO CONFIRM (fill before sharing) === */
  rsvpPhone: '+91XXXXXXXXXX', // TODO: replace with host WhatsApp number (country code + number, no spaces)
  shareUrl: 'https://YOUR-DEPLOYED-URL.example.com', // TODO: replace with deployed URL
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=The+Rajbagh+Palace+Jaipur', // confirm exact map pin
  /** Optional live wishes backend. Leave empty to use WhatsApp fallback (no fake shared state). */
  supabase: {
    url: '', // TODO: e.g. https://xxxx.supabase.co
    anonKey: '', // TODO: public anon key
    table: 'wishes',
  },
  firebase: {
    apiKey: '',
    authDomain: '',
    projectId: '',
    appId: '',
    collection: 'wishes',
  },
  /** Optional hosted audio file (mp3). Leave empty to use built-in Web Audio ambient music. */
  audioUrl: '',

  couple: {
    groom: 'Aarav Rathore',
    bride: 'Meera Chauhan',
    groomShort: 'Aarav',
    brideShort: 'Meera',
    monogram: 'A & M',
    hashtag: '#AaravWedsMeera', // optional
  },
  family: {
    invitationFrom: 'Pratap Singh Rathore & Sunita Rathore',
    invitationLine: 'With the blessings of our families',
    hostName: 'Pratap Singh Rathore & Sunita Rathore',
  },
  venue: {
    name: 'The Rajbagh Palace',
    city: 'Jaipur',
    full: 'The Rajbagh Palace, Jaipur',
    addressLine: 'The Rajbagh Palace, Jaipur, Rajasthan', // confirm full address
  },
  timezone: 'Asia/Kolkata',
  displayDate: '14 – 15 February 2027',
  dateReveal: { day1: '14', day2: '15', month: 'February', year: '2027' },
  /** Auspicious opening line (a small Sanskrit touch) */
  auspicious: '|| Shree Ganeshaya Namah ||',
  blessingsLine: 'Your presence and blessings will make our celebration complete.',

  events: [
    {
      id: 'haldi',
      name: 'Haldi',
      dateLabel: 'Sunday, 14 February 2027',
      timeLabel: '11:00 AM onwards',
      start: '2027-02-14T11:00:00+05:30',
      end: '2027-02-14T14:00:00+05:30',
      venue: 'The Rajbagh Palace, Jaipur',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=The+Rajbagh+Palace+Jaipur',
      dress: 'Shades of yellow & sunshine smiles',
      note: 'A joyful morning of turmeric, laughter, and blessings.',
      image: asset('/assets/photos/01_ceremonial_feet_and_rangoli.webp'),
      accent: '#D9A321',
    },
    {
      id: 'wedding',
      name: 'Wedding',
      dateLabel: 'Sunday, 14 February 2027',
      timeLabel: '7:30 PM',
      start: '2027-02-14T19:30:00+05:30',
      end: '2027-02-14T23:00:00+05:30',
      venue: 'The Rajbagh Palace, Jaipur',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=The+Rajbagh+Palace+Jaipur',
      dress: 'Traditional & regal',
      note: 'The sacred vows, under flowers and starlight.',
      image: asset('/assets/photos/04_sunset_wedding_mandap.webp'),
      accent: '#B8892E',
    },
    {
      id: 'pritibhoj',
      name: 'Reception',
      dateLabel: 'Monday, 15 February 2027',
      timeLabel: '7:00 PM to 11:00 PM',
      start: '2027-02-15T19:00:00+05:30',
      end: '2027-02-15T23:00:00+05:30',
      venue: 'The Rajbagh Palace, Jaipur',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=The+Rajbagh+Palace+Jaipur',
      dress: 'Come as you are, dressed to celebrate',
      note: 'An evening of food, warmth, and togetherness.',
      image: asset('/assets/photos/03_wedding_reception_stage.webp'),
      accent: '#C45A3A',
    },
  ] as EventItem[],

  images: {
    /** Real-world online images (royalty-free). Used for atmosphere; no fake couple faces. */
    palaceHero:
      'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1600&q=80', // Taj Mahal / Mughal architecture warm
    palaceDoors:
      'https://images.unsplash.com/photo-1567157577867-05ccb1388e66?auto=format&fit=crop&w=1600&q=80', // ornate Indian door
    nightSky:
      'https://images.unsplash.com/photo-1475274047050-1d0c0975c63e?auto=format&fit=crop&w=1600&q=80', // starry night
    lanterns:
      'https://images.unsplash.com/photo-1508672019048-805c876b67e2?auto=format&fit=crop&w=1600&q=80', // lanterns
    /** Local brand assets (priority) */
    maroonPattern: asset('/assets/generated/maroon-pattern.webp'),
    maroonPatternSvg: asset('/assets/generated/maroon-pattern.svg'),
    lotusDivider: asset('/assets/generated/lotus-divider.svg'),
    lotusWatermark: asset('/assets/generated/lotus-watermark.svg'),
    cornerFlourish: asset('/assets/generated/corner-flourish.svg'),
    envelopeEmboss: asset('/assets/generated/envelope-emboss.svg'),
    templeSkyline: asset('/assets/generated/temple-skyline.svg'),
    heroArch: asset('/assets/generated/hero-arch.webp'),
    ogCover: asset('/assets/generated/og-cover.webp'),
    petalsAndDiyas: asset('/assets/photos/05_rose_petals_and_diyas.webp'),
    jasmineLamp: asset('/assets/photos/06_jasmine_brass_lamp_decor.webp'),
    kalash: asset('/assets/photos/02_kalash_and_banana_leaf_decor.webp'),
    handsGarland: asset('/assets/photos/hands-garland.webp'),
    heroFeet: asset('/assets/photos/hero-feet.webp'),
    aisleDrapes: asset('/assets/photos/aisle-drapes.webp'),
  },

  theme: {
    sindoor: '#8B1E2D',
    maroon: '#5C1020',
    maroonDeep: '#3D0A14',
    gold: '#C8A24A',
    goldSoft: '#E3C87A',
    ivory: '#FBF4E8',
    paper: '#F6EBDD',
    ink: '#2A1612',
    emerald: '#1F6A4A',
    navy: '#10182B',
  },

  copy: {
    introSeal: 'Touch and hold the royal seal to open',
    introSub: 'A wedding invitation',
    guestDefault: 'Dear Guest',
    coupleKicker: 'Two hearts. One promise.',
    coupleTap: 'Tap anywhere to shower blessings',
    dateKicker: 'The day we begin forever',
    scratchTitle: 'Scratch to reveal our date',
    scratchFallback: 'Tap to reveal',
    eventsKicker: 'The celebrations',
    venueKicker: 'Where to join us',
    rsvpTitle: 'Will you grace us with your presence?',
    rsvpSend: 'Send RSVP on WhatsApp',
    rsvpShare: 'Share invitation on WhatsApp',
    calendar: 'Add to Calendar',
    map: 'Open in Maps',
    wishTitle: 'Light a diya, leave a wish',
    wishPlaceholder: 'Write a warm wish for the couple...',
    wishNamePlaceholder: 'Your name',
    wishSend: 'Release your lantern',
    wishWhatsapp: 'Send wish on WhatsApp',
    finaleThanks: 'Thank you for being part of our beginning.',
    musicOn: 'Music on',
    musicOff: 'Music off',
    skip: 'Skip animation',
  },

  footer: 'Create with ❤️ by aaiyeji.in',
} as const;

export type WeddingConfig = typeof wedding;
