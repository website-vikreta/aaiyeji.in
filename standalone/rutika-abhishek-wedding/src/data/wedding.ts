/**
 * Single source of truth for the invitation.
 * Every visible string, date, link and image path lives here.
 * UI components contain no copy of their own.
 */

/** Change this one value to move the Pritibhoj (Dinner) to another day. */
const pritibhojDate = '2026-12-27';

const names = {
  groom: 'Abhishek Chaudhari',
  bride: 'Rutika Patil',
  groomFirst: 'Abhishek',
  brideFirst: 'Rutika',
  couple: 'Abhishek & Rutika',
  monogram: 'AR',
} as const;

const family = {
  /** The invitation is extended by the bride's parents. */
  invitedBy: 'Patil & Chaudhari',
  brideParents: 'Ashok & Vijaya Patil',
  /** Editable groom's-parent placeholder. */
  groomParents: 'Rajendra & Priti Chaudhari',
  closingFamilies: 'Patil & Chaudhari',
} as const;

const venue = {
  name: 'Star Lawns, Bhusawal',
  city: 'Bhusawal',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Star%20Lawns%2C%20Bhusawal',
} as const;

const date = {
  display: '27 · 12 · 2026',
  day: '27',
  month: 'DEC',
  weekday: 'SUN',
  year: '2026',
  line: '27 · 12 · 2026 · Bhusawal',
} as const;

/** Formats a date-only value as e.g. "Sunday, 27 December 2026". */
function longDate(isoDate: string): string {
  return new Intl.DateTimeFormat('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${isoDate}T12:00:00Z`));
}

export type EventIcon = 'turmeric' | 'kalash' | 'thali';

export type WeddingEvent = {
  id: 'haldi' | 'wedding' | 'pritibhoj';
  name: string;
  when: string;
  time: string;
  /** ISO local date-time with Asia/Kolkata offset. */
  start: string;
  end: string;
  icon: EventIcon;
};

const events: WeddingEvent[] = [
  {
    id: 'haldi',
    name: 'Haldi',
    when: 'Saturday, 26 December 2026',
    time: '4:00 PM',
    start: '2026-12-26T16:00:00+05:30',
    end: '2026-12-26T18:00:00+05:30',
    icon: 'turmeric',
  },
  {
    id: 'wedding',
    name: 'Wedding',
    when: 'Sunday, 27 December 2026',
    time: '6:45 PM',
    start: '2026-12-27T18:45:00+05:30',
    end: '2026-12-27T20:45:00+05:30',
    icon: 'kalash',
  },
  {
    id: 'pritibhoj',
    name: 'Pritibhoj (Dinner)',
    when: longDate(pritibhojDate),
    time: '6:00 PM to 11:00 PM',
    start: `${pritibhojDate}T18:00:00+05:30`,
    end: `${pritibhojDate}T23:00:00+05:30`,
    icon: 'thali',
  },
];

const copy = {
  decorativeLine: 'Shree Ganesh',
  showDecorativeLine: true,
  brand: {
    mark: names.monogram,
    names: names.couple,
    date: date.display,
    label: 'The wedding of',
    home: 'Back to the beginning',
  },
  opener: {
    eyebrow: 'YOU ARE INVITED',
    names: names.couple,
    dateLine: date.line,
    cta: 'Open the Invitation',
    hint: 'Tap to part the marigold curtain',
    sound: 'Best with sound on',
    alt: 'A curtain of marigold garlands hanging before a glowing wedding mandap',
  },

  hero: {
    eyebrow: 'TOGETHER · A BEAUTIFUL BEGINNING',
    kicker: 'THE WEDDING OF',
    names: names.couple,
    nameLines: [names.groomFirst, `& ${names.brideFirst}`],
    date: date.line,
    venue: venue.name,
    scroll: 'Scroll to unfold',
    alt: 'An ornate carved wedding mandap arch glowing with chandeliers',
  },
  union: {
    eyebrow: 'THE SACRED UNION',
    title: 'With every step, a promise',
    quote:
      'As two families become one, we invite you to witness the vows that begin forever.',
    when: `${events[1].when} · ${events[1].time}`,
    where: venue.name,
    caption: 'The mandap · Star Lawns, Bhusawal',
    imageLabel: 'THE MANDAP',
    imageIndex: '01',
    alt: 'A bride’s mehendi hands with red chooda bangles and rings',
  },
  invitation: {
    sectionEyebrow: 'THE INVITATION',
    eyebrow: 'CORDIAL INVITATION',
    welcome: 'Padharo Sa',
    salutation: 'Dear Beloved Guest,',
    blessing: 'With the blessings of our families',
    hosts: family.invitedBy,
    request: 'invite you to grace our royal wedding celebrations',
    bride: names.brideFirst,
    brideParents: `daughter of ${family.brideParents}`,
    with: 'with',
    groom: names.groomFirst,
    groomParents: `son of ${family.groomParents}`,
    dateLabels: { day: 'DATE', month: 'MONTH', year: 'YEAR' },
    dateValues: { day: date.day, month: date.month, year: date.year },
    altArch: 'Gold arch frame with the couple’s feet and rose petals',
    altKalash: 'Mehendi-adorned hands resting on a yellow saree with marigold bangles',
    note: 'A celebration of love, family and tradition',
    sideTitle: 'Shubh Vivah',
  },
  celebrations: {
    eyebrow: 'THE CELEBRATIONS',
    title: 'The Celebrations',
    intro: 'Three moments, one unforgettable beginning.',
    addToCalendar: 'Add to Calendar',
    altArt: 'An evening wedding aisle lit by a canopy of fairy lights',
    iconAlt: {
      turmeric: 'Turmeric bowl illustration',
      kalash: 'Mandap and kalash illustration',
      thali: 'Thali illustration',
    } satisfies Record<EventIcon, string>,
  },
  calendar: {
    title: 'Add to calendar',
    close: 'Close',
    google: 'Google Calendar',
    apple: 'Apple / Outlook (.ics)',
    note: 'A reminder is set for one day before.',
    summarySuffix: `— ${names.couple}`,
    details: `${venue.name}. Reminder one day before.`,
    alarm: 'Tomorrow',
  },
  venue: {
    eyebrow: 'THE VENUE',
    name: venue.name,
    region: 'Bhusawal · Maharashtra',
    button: 'View Location',
    closingEyebrow: 'SEE YOU THERE',
    closing: "We can't wait to celebrate with you.",
    names: names.couple,
    footer: `With love, the ${family.closingFamilies} families`,
    altHands: 'The groom’s hand holding the bride’s mehendi hand beside a red and white rose garland',
    altAisle: 'Wedding aisle with peach drapes, flowers and warm light',
    altLamp: 'Heaps of fresh orange marigolds',
    invite: 'Join us amid marigolds, music and the warm glow of fairy lights.',
  },
  closing: {
    eyebrow: 'SEE YOU THERE',
    line: "We can't wait to celebrate with you.",
    note: 'Your presence is the blessing we cherish most.',
    alt: 'A wall of pink, red and ivory roses',
  },
  rsvp: {
    label: 'RSVP on WhatsApp',
    message: `Hello! We're delighted to celebrate the wedding of ${names.bride} and ${names.groom} on 27 December 2026 at ${venue.name}. Looking forward to it!`,
  },
  credit: {
    prefix: 'Designed with',
    suffix: 'by',
    label: 'aaiyeji.in',
    href: 'https://aaiyeji.in',
  },
  audio: {
    title: 'Kudmayi',
    on: 'Pause Kudmayi',
    off: 'Play Kudmayi',
    onState: 'On',
    offState: 'Off',
  },
} as const;

export const wedding = {
  language: 'en',
  timezone: 'Asia/Kolkata',
  pritibhojDate,
  names,
  family,
  venue,
  date,
  events,
  copy,
  images: {
    /** High-res photography (Unsplash, 1290px wide — 3x a phone screen). */
    mandapArch: `${import.meta.env.BASE_URL}images/mandap-arch.webp`,
    mehndiMarigold: `${import.meta.env.BASE_URL}images/mehndi-marigold.webp`,
    bridalHands: `${import.meta.env.BASE_URL}images/bridal-hands.webp`,
    aisleLights: `${import.meta.env.BASE_URL}images/aisle-lights.webp`,
    marigold: `${import.meta.env.BASE_URL}images/marigold.webp`,
    roseWall: `${import.meta.env.BASE_URL}images/rose-wall.webp`,
    maroonPattern: `${import.meta.env.BASE_URL}images/maroon-pattern.webp`,
    cornerFlourish: `${import.meta.env.BASE_URL}images/corner-flourish.svg`,
    lotusDivider: `${import.meta.env.BASE_URL}images/lotus-divider.svg`,
    lotusWatermark: `${import.meta.env.BASE_URL}images/lotus-watermark.svg`,
    ogCover: `${import.meta.env.BASE_URL}images/og-cover.webp`,
  },

  /** Leave empty to hide the optional RSVP button. */
  rsvp: {
    number: '',
    message: copy.rsvp.message,
  },
  /** Kudmayi track supplied in public/audio; change the path to swap the song. */
  audio: {
    src: `${import.meta.env.BASE_URL}audio/kudmayi.mp3`,
  },
};

export type WeddingConfig = typeof wedding;
