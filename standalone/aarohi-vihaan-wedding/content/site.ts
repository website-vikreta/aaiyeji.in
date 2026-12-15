export interface MidnightEvent {
  id: string;
  hindiName: string;
  name: string;
  date: string;
  time: string;
  venue: string;
  description: string;
  bgKey: 'mandap' | 'mood';
  isoStart: string;
  isoEnd: string;
}

export const SITE_CONTENT = {
  // 1. Couple & Wedding Identity (Placeholder — edit per client)
  couple: {
    bride: 'Aarohi',
    groom: 'Vihaan',
    brideFull: 'Aarohi Sharma',
    groomFull: 'Vihaan Singhania',
    initials: 'A & V',
    namesCombined: 'Aarohi & Vihaan',
    hindiNames: 'आरोही एवं विहान',
    weddingDate: '27 November 2027',
    weddingTime: '7:30 PM onwards',
    city: 'Jaipur, Rajasthan',
  },

  // 2. Bilingual Copy (Hindi + English)
  copy: {
    splashButton: 'आमंत्रण खोलें / Open Invitation',
    openingHindi: 'शुभ विवाह',
    invitedLineHindi: 'आप सादर आमंत्रित हैं',
    tagline: 'Written in the stars, celebrated beneath the Jaipur moon.',
    welcome:
      'With the blessings of our elders and the quiet magic of a starlit winter evening, we invite you to share in our sacred beginning.',
    andLabel: 'and',
    constellationCaption: 'Our Constellation · 27 November 2027',
    eventsHeadingHindi: 'मंगल कार्यक्रम',
    eventsHeading: 'The Celebrations',
    galleryHeadingHindi: 'मधुर झलकियाँ',
    galleryHeading: 'Midnight Details',
    venueHeadingHindi: 'विवाह स्थल',
    rsvpHeadingHindi: 'सादर उत्तर',
    rsvpHeading: 'RSVP via WhatsApp',
    rsvpSubheading: 'Confirm your presence — opens WhatsApp directly.',
    footerLine: 'Made with love by Aaiyeji',
    footerBlessing: 'शुभम् भवतु · Written in the Stars',
  },

  // 3. Family Names
  families: {
    brideFamily: 'Smt. Vandana & Sri Rajeev Sharma',
    groomFamily: 'Smt. Meenakshi & Sri Harshvardhan Singhania',
  },

  // 4. Venue & Maps (Jaipur)
  venue: {
    name: 'Chandramahal Heritage Haveli',
    address: 'Amer Road, Jaipur, Rajasthan 302002',
    mapsLink:
      'https://www.google.com/maps/search/?api=1&query=Amer+Road+Jaipur+Rajasthan+302002',
    mapsEmbedUrl:
      'https://www.google.com/maps?q=Amer+Road+Jaipur+Rajasthan+302002&output=embed',
  },

  // 5. Events Array
  events: [
    {
      id: 'mehfil',
      hindiName: 'तारों भरी महफ़िल',
      name: 'Sangeet & Sky Lanterns',
      date: '26 November 2027',
      time: '7:30 PM onwards',
      venue: 'Chandramahal Terrace, Jaipur',
      description:
        'An evening of sitar melodies, family dances, and glowing sky lanterns rising into the midnight sky.',
      bgKey: 'mood',
      isoStart: '20271126T193000',
      isoEnd: '20271126T233000',
    },
    {
      id: 'pheras',
      hindiName: 'शुभ विवाह एवं फेरे',
      name: 'Midnight Pheras & Wedding',
      date: '27 November 2027',
      time: '7:30 PM onwards',
      venue: 'Starlit Mandap Courtyard, Jaipur',
      description:
        'Sacred Vedic vows beneath a navy-and-silver mandap draped in white orchids and warm candlelight.',
      bgKey: 'mandap',
      isoStart: '20271127T193000',
      isoEnd: '20271127T235900',
    },
    {
      id: 'reception',
      hindiName: 'आशीर्वाद एवं प्रीतिभोज',
      name: 'Moonlight Reception',
      date: '28 November 2027',
      time: '8:00 PM onwards',
      venue: 'Marble Lakeside Pavilion, Jaipur',
      description:
        'A regal dinner beside the reflecting pool under the full Jaipur moon.',
      bgKey: 'mood',
      isoStart: '20271128T200000',
      isoEnd: '20271128T235900',
    },
  ] as MidnightEvent[],

  // 6. WhatsApp RSVP Number (Country code + digits, no '+')
  rsvp: {
    whatsappNumber: '919876543210',
  },

  // 7. Music Configuration
  music: {
    title: 'Sitar & Flute Instrumental',
    // No licensed track is bundled; the control stays hidden until one is added.
    src: '',
    volume: 0.5,
  },
};
