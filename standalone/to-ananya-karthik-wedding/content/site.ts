export interface TempleEvent {
  id: string;
  tamilName: string;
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
    bride: 'Ananya',
    groom: 'Karthik',
    brideFull: 'Ananya Sundaram',
    groomFull: 'Karthik Subramanian',
    initials: 'A & K',
    namesCombined: 'Ananya & Karthik',
    tamilNames: 'அனன்யா & கார்த்திக்',
    weddingDate: '14 May 2027',
    weddingTime: '7:30 AM – 9:00 AM (Subha Muhurtham)',
    city: 'Chennai, Tamil Nadu',
  },

  // 2. Bilingual Copy (Swap strings & font in layout.tsx for Telugu/Kannada/Malayalam)
  copy: {
    splashButton: 'திறக்க / Open',
    openingLine: 'திருமண அழைப்பிதழ்',
    openingEnglish: 'Wedding Invitation',
    tagline: 'Two souls, sacred vows, one eternal blessing.',
    blessingTamil: 'சுபமுகூர்த்தம்',
    blessingEnglish: 'Subha Muhurtham',
    welcome:
      'With the blessings of our elders and the grace of the temple bells, we joyfully invite you to celebrate our sacred union.',
    wedsLabel: 'weds',
    eventsHeadingTamil: 'திருமண நிகழ்வுகள்',
    eventsHeading: 'Sacred Ceremonies',
    galleryHeadingTamil: 'மங்களக் காட்சிகள்',
    galleryHeading: 'Temple Details',
    venueHeadingTamil: 'திருமண மண்டபம்',
    rsvpHeadingTamil: 'வருகை பதிவு',
    rsvpHeading: 'RSVP via WhatsApp',
    rsvpSubheading: 'Kindly confirm your presence — opens WhatsApp directly.',
    footerLine: 'Made with love by Aaiyeji',
    footerBlessing: 'சுபம் · Subhamastu',
  },

  // 3. Family Names
  families: {
    brideFamily: 'Smt. Lakshmi & Sri Sundaram Iyer',
    groomFamily: 'Smt. Revathi & Sri Subramanian Natarajan',
  },

  // 4. Venue & Maps (Chennai)
  venue: {
    name: 'Sri Kapaleeshwarar Heritage Mandapam',
    address: 'Mylapore Tank Road, Chennai, Tamil Nadu 600004',
    mapsLink:
      'https://www.google.com/maps/search/?api=1&query=Kapaleeshwarar+Temple+Mylapore+Chennai',
    mapsEmbedUrl:
      'https://www.google.com/maps?q=Kapaleeshwarar+Temple+Mylapore+Chennai&output=embed',
  },

  // 5. Events Array
  events: [
    {
      id: 'nalangu',
      tamilName: 'நலங்கு & சங்கீதம்',
      name: 'Nalangu & Sangeet',
      date: '13 May 2027',
      time: '6:00 PM onwards',
      venue: 'Mylapore Courtyard Pavilion, Chennai',
      description:
        'An evening of turmeric blessings, Carnatic melodies, nadaswaram notes, and joyful family warmth.',
      bgKey: 'mood',
      isoStart: '20270513T180000',
      isoEnd: '20270513T213000',
    },
    {
      id: 'muhurtham',
      tamilName: 'சுபமுகூர்த்தம்',
      name: 'Muhurtham & Thirumangalyam',
      date: '14 May 2027',
      time: '7:30 AM – 9:00 AM',
      venue: 'Sri Kapaleeshwarar Heritage Mandapam, Chennai',
      description:
        'Kashi Yatra, Oonjal, and the sacred tying of the Thaali amidst Vedic chants and jasmine garlands.',
      bgKey: 'mandap',
      isoStart: '20270514T073000',
      isoEnd: '20270514T110000',
    },
    {
      id: 'virundhu',
      tamilName: 'கல்யாண விருந்து',
      name: 'Kalyana Virundhu (Feast)',
      date: '14 May 2027',
      time: '11:30 AM onwards',
      venue: 'Mandapam Dining Hall, Mylapore, Chennai',
      description:
        'A traditional South Indian banana-leaf feast served with warm hospitality and sweet payasam.',
      bgKey: 'mood',
      isoStart: '20270514T113000',
      isoEnd: '20270514T143000',
    },
  ] as TempleEvent[],

  // 6. WhatsApp RSVP Number (Country code + digits, no '+')
  rsvp: {
    whatsappNumber: '919876543210',
  },

  // 7. Music Configuration
  music: {
    title: 'Nadaswaram & Veena Instrumental',
    // No licensed track is bundled; the control stays hidden until one is added.
    src: '',
    volume: 0.5,
  },
};
