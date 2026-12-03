export interface WeddingEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  venue: string;
  city: string;
  description: string;
  attire: string;
  illustration: string;
  mapsQuery: string;
  isoStart: string;
  isoEnd: string;
  staircaseLevel: string;
}

export const WEDDING_DATA = {
  couple: {
    bride: 'Aarohi',
    groom: 'Arjun',
    brideFull: 'Aarohi Sharma',
    groomFull: 'Arjun Mehta',
    weddingDateDisplay: '11 October 2026',
    targetDateIso: '2026-10-11T19:00:00+05:30',
    city: 'Jaipur, Rajasthan',
  },

  hero: {
    preTitle: 'Together with their families',
    requestLine: 'Request the pleasure of your company',
    date: '11 October 2026',
    scrollPrompt: 'Scroll to explore their story',
  },

  announcement: {
    headline: 'Two families, two hearts, one beautiful beginning.',
    subtext:
      'In the timeless courtyards of Jaipur, beneath antique chandeliers and marigold garlands, two lineages unite in celebration.',
  },

  families: {
    brideFamily: {
      title: "Bride's Family",
      parents: ['Mr. Rajesh Sharma', 'Mrs. Meera Sharma'],
      blessings: 'With boundless love & ancestral blessings',
    },
    groomFamily: {
      title: "Groom's Family",
      parents: ['Mr. Vikram Mehta', 'Mrs. Kavita Mehta'],
      blessings: 'Welcoming Aarohi into the Mehta household',
    },
  },

  coupleStory: {
    title: 'Aarohi & Arjun',
    quote:
      'Some stories are written in the stars. Ours began with a simple conversation and grew into a lifetime of love.',
    caption: 'On the Grand Staircase of The Royal Palace',
  },

  invitation: {
    title: 'The Royal Wedding Invitation',
    message:
      'With the blessings of our elders and the love of our families, we invite you to celebrate the beginning of our forever.',
    date: 'Sunday, 11 October 2026',
    venue: 'The Royal Palace, Jaipur',
  },

  closing: {
    message: 'Your presence will make our celebration complete.',
    signoff: 'With warmth and gratitude, Aarohi & Arjun',
  },

  events: [
    {
      id: 'mehendi',
      title: 'Mehendi',
      date: '9 October 2026',
      time: '4:00 PM',
      venue: 'The Royal Courtyard, Jaipur',
      city: 'Jaipur, Rajasthan',
      description:
        'An intimate afternoon of henna artistry, folk melodies, rose-petal urlis, and warm palace hospitality.',
      attire: 'Heritage Greens & Antique Gold',
      illustration: '/invite/aarohi-arjun-wedding/images/event-mehendi.jpg',
      mapsQuery: 'https://www.google.com/maps/search/?api=1&query=The+Royal+Courtyard+Jaipur+Rajasthan',
      isoStart: '20261009T160000',
      isoEnd: '20261009T200000',
      staircaseLevel: 'First Landing · Courtyard Wing',
    },
    {
      id: 'haldi',
      title: 'Haldi',
      date: '10 October 2026',
      time: '11:00 AM',
      venue: 'The Palace Garden, Jaipur',
      city: 'Jaipur, Rajasthan',
      description:
        'Morning sunlight filtering through sandstone jharokhas, cascading marigolds, and sacred turmeric blessings.',
      attire: 'Marigold Yellow & Ivory',
      illustration: '/invite/aarohi-arjun-wedding/images/event-haldi.jpg',
      mapsQuery: 'https://www.google.com/maps/search/?api=1&query=The+Palace+Garden+Jaipur+Rajasthan',
      isoStart: '20261010T110000',
      isoEnd: '20261010T140000',
      staircaseLevel: 'Second Terrace · Sunlit Pavilion',
    },
    {
      id: 'sangeet',
      title: 'Sangeet',
      date: '10 October 2026',
      time: '7:00 PM',
      venue: 'The Grand Ballroom, Jaipur',
      city: 'Jaipur, Rajasthan',
      description:
        'An enchanted evening under crystal chandeliers with classical rhythms, family performances, and candlelight.',
      attire: 'Deep Burgundy & Champagne Gold',
      illustration: '/invite/aarohi-arjun-wedding/images/event-sangeet.jpg',
      mapsQuery: 'https://www.google.com/maps/search/?api=1&query=The+Grand+Ballroom+Jaipur+Rajasthan',
      isoStart: '20261010T190000',
      isoEnd: '20261010T233000',
      staircaseLevel: 'Third Gallery · Ballroom Balcony',
    },
    {
      id: 'wedding',
      title: 'Wedding Ceremony',
      date: '11 October 2026',
      time: '7:00 PM',
      venue: 'The Royal Palace, Jaipur',
      city: 'Jaipur, Rajasthan',
      description:
        'Sacred Vedic vows beneath a carved gold and crimson-rose mandap as two families become one.',
      attire: 'Traditional Royal Indian',
      illustration: '/invite/aarohi-arjun-wedding/images/event-wedding.jpg',
      mapsQuery: 'https://www.google.com/maps/search/?api=1&query=The+Royal+Palace+Jaipur+Rajasthan',
      isoStart: '20261011T190000',
      isoEnd: '20261011T233000',
      staircaseLevel: 'Grand Sanctum · Royal Mandap',
    },
    {
      id: 'reception',
      title: 'Reception',
      date: '12 October 2026',
      time: '8:00 PM',
      venue: 'The Grand Palace, Jaipur',
      city: 'Jaipur, Rajasthan',
      description:
        'A regal banquet celebrating the newlyweds amidst warm candlelight, music, and timeless heritage.',
      attire: 'Evening Regal Formal',
      illustration: '/invite/aarohi-arjun-wedding/images/event-reception.jpg',
      mapsQuery: 'https://www.google.com/maps/search/?api=1&query=The+Grand+Palace+Jaipur+Rajasthan',
      isoStart: '20261012T200000',
      isoEnd: '20261012T235900',
      staircaseLevel: 'Upper Promenade · Grand Hall',
    },
  ] as WeddingEvent[],
};
