export type EventItem = {
  id: string
  name: string
  dateLabel: string
  timeLabel: string
  start: string
  end: string
  venue: string
  note: string
  dress: string
  image: string
  textPlacement: 'top' | 'center' | 'bottom'
  imagePosition: string
}

export const wedding = {
  couple: {
    groom: 'Kabir Mehra',
    bride: 'Ananya Sharma',
    groomShort: 'Kabir',
    brideShort: 'Ananya',
    monogram: 'K & A',
    hashtag: '#KabirWedsAnanya',
  },
  parents: {
    groom: 'Rajeev & Alka Mehra',
    bride: 'Sanjay & Nandini Sharma',
  },
  hosts: 'The Mehra & Sharma families',
  venue: {
    name: 'The Ashok',
    area: 'Chanakyapuri',
    city: 'New Delhi',
    full: 'The Ashok, Chanakyapuri, New Delhi',
    address: '50-B, Chanakyapuri, New Delhi 110021',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=The+Ashok+Chanakyapuri+New+Delhi',
  },
  dates: {
    display: '12 – 14 February 2027',
    wedding: 'Saturday, 13 February 2027',
    haldi: 'Friday, 12 February 2027',
    sangeet: 'Friday, 12 February 2027',
    reception: 'Sunday, 14 February 2027',
  },
  timezone: 'Asia/Kolkata',
  city: 'New Delhi',
  auspicious: '॥ शुभ विवाह ॥',
  images: {
    envelope: '/images/09-green-leaf-frame.webp',
    hero: '/images/05-couple-red-lehenga.webp',
    story: '/images/03-couple-sitting-floral-arch.webp',
    venue: '/images/04-palace-gazebo-peacocks.webp',
    blessings: '/images/01-gau-mata-garden.webp',
    haldi: '/images/02-haldi-mandap.webp',
    sangeet: '/images/06-couple-pink-lehenga.webp',
    wedding: '/images/08-marigold-arch-stage.webp',
    reception: '/images/07-evening-lantern-aisle.webp',
    rsvp: '/images/09-green-leaf-frame.webp',
  },
  events: [
    {
      id: 'haldi',
      name: 'Haldi',
      dateLabel: 'Friday, 12 February 2027',
      timeLabel: '11:00 AM',
      start: '2027-02-12T11:00:00+05:30',
      end: '2027-02-12T14:00:00+05:30',
      venue: 'The Ashok Lawns, New Delhi',
      note: 'A sunlit morning of turmeric, marigolds, and blessings.',
      dress: 'Shades of yellow',
      image: '/images/02-haldi-mandap.webp',
      textPlacement: 'top',
      imagePosition: 'center 28%',
    },
    {
      id: 'sangeet',
      name: 'Sangeet',
      dateLabel: 'Friday, 12 February 2027',
      timeLabel: '7:00 PM',
      start: '2027-02-12T19:00:00+05:30',
      end: '2027-02-12T23:00:00+05:30',
      venue: 'The Ashok Ballroom, New Delhi',
      note: 'An evening of music, dancing, and happy tears.',
      dress: 'Indian festive',
      image: '/images/06-couple-pink-lehenga.webp',
      textPlacement: 'bottom',
      imagePosition: 'center 20%',
    },
    {
      id: 'wedding',
      name: 'Wedding',
      dateLabel: 'Saturday, 13 February 2027',
      timeLabel: '7:00 PM',
      start: '2027-02-13T19:00:00+05:30',
      end: '2027-02-13T23:30:00+05:30',
      venue: 'The Ashok Lawns, New Delhi',
      note: 'The sacred pheras under a marigold sky.',
      dress: 'Traditional & regal',
      image: '/images/08-marigold-arch-stage.webp',
      textPlacement: 'center',
      imagePosition: 'center 46%',
    },
    {
      id: 'reception',
      name: 'Reception',
      dateLabel: 'Sunday, 14 February 2027',
      timeLabel: '7:30 PM',
      start: '2027-02-14T19:30:00+05:30',
      end: '2027-02-14T23:30:00+05:30',
      venue: 'The Ashok Gardens, New Delhi',
      note: 'Lanterns, dinner, and a little dancing under the stars.',
      dress: 'Cocktail or festive',
      image: '/images/07-evening-lantern-aisle.webp',
      textPlacement: 'top',
      imagePosition: 'center 24%',
    },
  ] as EventItem[],
  rsvpPhone: '919876543210', // Demo WhatsApp number
  shareUrl: '', // Falls back to the current invitation URL
  copy: {
    welcome: 'A garden wedding in the heart of Delhi',
    storyTitle: 'A Delhi love story',
    storyBody:
      'Two families, one celebration. Join us in the garden where our forever begins — beneath the neem trees, with marigolds, music, and the people we love most.',
    eventsTitle: 'The celebrations',
    eventsBody: 'Four beautiful moments across three days. Come for one, stay for all.',
    venueTitle: 'The venue',
    venueBody: 'A quiet garden address in Chanakyapuri, ready for a weekend of joy.',
    blessingsTitle: 'With the blessings of our families',
    blessingsBody: 'Our parents have filled this day with love, wisdom, and a lifetime of good wishes.',
    rsvpTitle: 'Will you join us?',
    rsvpBody: 'Your presence would make our celebration complete.',
    rsvpButton: 'Send RSVP on WhatsApp',
    mapButton: 'Open in Google Maps',
    calendarButton: 'Add to Calendar',
    guestDefault: 'our dear guest',
    envelopeHint: 'Tap the golden seal to open',
    skip: 'Skip animation',
    footerGuest: 'With love, from Delhi',
  },
  footer: 'Made with ❤️ by aaiyeji.in',
} as const

export type WeddingConfig = typeof wedding
