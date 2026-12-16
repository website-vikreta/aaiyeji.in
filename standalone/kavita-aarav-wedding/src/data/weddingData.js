export const weddingData = {
  couple: {
    bride: 'Kavita',
    groom: 'Aarav',
    displayNames: 'Kavita & Aarav',
    monogram: 'K & A',
    tagline: 'Two Hearts, One Royal Beginning.',
    dateRange: '5th & 6th February 2027',
    city: 'Jaipur, Rajasthan, India',
    farewellQuote: 'Until we meet beneath the palace lights...',
    farewellSignoff: 'With love, Kavita & Aarav',
  },
  story: {
    epigraph: 'Some stories are written in the stars. Ours began with a simple hello.',
    chapters: [
      {
        label: 'I. The First Glance',
        text: 'What began as an unhurried conversation over monsoon chai in Jaipur quietly grew into shared sunsets, handwritten letters, and a promise whispered beneath painted palace arches.',
      },
      {
        label: 'II. The Royal Promise',
        text: 'Surrounded by the warmth of our families and the timeless grace of Rajasthani heritage, we invite you to celebrate two days of music, marigold light, and sacred vows.',
      },
    ],
  },
  eventsByDay: [
    {
      dayNumber: 'Day One',
      date: '5 February 2027',
      subtitle: 'Courtyard Blooms & Evening Melodies',
      events: [
        {
          id: 'mehendi',
          title: 'Mehendi',
          time: '11:00 AM',
          venue: 'The Lotus Verandah',
          attire: 'Pistachio, Marigold & Handloom Silks',
          note: 'Fresh henna, jasmine gajras, folk ballads, and sunlit courtyard sherbets.',
        },
        {
          id: 'sangeet',
          title: 'Sangeet',
          time: '7:00 PM',
          venue: 'Sheesh Mahal Pavilion',
          attire: 'Deep Wine, Antique Gold & Embroidered Velvet',
          note: 'Lantern-lit dances, classical strings, and a royal feast under the winter stars.',
        },
      ],
    },
    {
      dayNumber: 'Day Two',
      date: '6 February 2027',
      subtitle: 'Sacred Vows & Palace Lights',
      events: [
        {
          id: 'haldi',
          title: 'Haldi',
          time: '10:00 AM',
          venue: 'Champa Bagh Terrace',
          attire: 'Saffron, Ivory & Sunlit Cotton',
          note: 'Turmeric blessings, rosewater showers, and morning dholak songs.',
        },
        {
          id: 'wedding',
          title: 'Wedding Ceremony',
          time: '6:00 PM',
          venue: 'The Royal Courtyard Mandap',
          attire: 'Traditional Heritage Silks & Heirloom Gold',
          note: 'The vintage baraat arrival, varmala at twilight, and seven sacred pheras.',
        },
        {
          id: 'reception',
          title: 'Reception',
          time: '8:30 PM',
          venue: 'The Grand Durbar Hall',
          attire: 'Regal Evening Formal',
          note: 'Candlelit toasts, sitar melodies, and heartfelt celebrations into the night.',
        },
      ],
    },
  ],
  gallery: [
    {
      id: 'jharokha',
      src: '/assets/royal-couple-jharokha.webp',
      alt: 'Kavita and Aarav beneath the royal palace jharokha arch',
      caption: 'Beneath the Painted Jharokha',
      year: 'Jaipur, 2027',
    },
    {
      id: 'carriage',
      src: '/assets/royal-vintage-car.webp',
      alt: 'Floral-adorned vintage ivory Ambassador wedding car',
      caption: 'The Ivory Baraat Motorcar',
      year: 'Royal Arrival',
    },
    {
      id: 'brocade',
      src: '/assets/royal-textile-pattern.webp',
      alt: 'Antique burgundy and gold Mughal lotus brocade textile',
      caption: 'Heirloom Zari & Crimson Silk',
      year: 'Atelier Motif',
    },
    {
      id: 'lotus',
      src: '/assets/royal-lotus-botanical.webp',
      alt: 'Hand-illustrated pink lotuses and olive botanical foliage',
      caption: 'Sacred Courtyard Lotuses',
      year: 'Botanical Folio',
    },
  ],
  venue: {
    name: 'The Royal Courtyard Palace',
    address: 'Amer Road, Jaipur, Rajasthan 302002, India',
    description:
      'Set amidst sandstone colonnades, carved jaali corridors, and tranquil lotus pools, The Royal Courtyard Palace welcomes our guests for two unforgettable days of celebration.',
    coordinates: '26.9855° N, 75.8513° E',
    mapUrl: 'https://maps.google.com/?q=Amer+Road+Jaipur+Rajasthan+India',
    highlights: [
      'Valet arrival & vintage motorcar procession at the Eastern Gate',
      '15 minutes from Jaipur Junction & 35 minutes from Jaipur International Airport',
      'Heritage courtyard suites reserved for wedding guests',
    ],
  },
  rsvpEvents: ['Mehendi (5 Feb)', 'Sangeet (5 Feb)', 'Haldi (6 Feb)', 'Wedding Ceremony (6 Feb)', 'Reception (6 Feb)'],
};
