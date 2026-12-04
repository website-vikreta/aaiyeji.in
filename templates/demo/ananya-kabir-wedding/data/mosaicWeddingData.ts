export type MosaicMoodKey = "sapphire" | "peacock" | "bronze" | "limestone";

export interface MosaicMood {
  key: MosaicMoodKey;
  label: string;
  subtitle: string;
  swatchColor: string;
  accentColor: string;
  surfaceClass: string;
  isLight: boolean;
}

export interface CelebrationEvent {
  id: string;
  indexLabel: string;
  title: string;
  sanskritSub: string;
  dateText: string;
  timeText: string;
  courtyard: string;
  attire: string;
  attireSwatches: { name: string; hex: string }[];
  poeticNote: string;
  details: string;
  moodKey: MosaicMoodKey;
  image: string;
  imageAlt: string;
}

export interface LanternRsvp {
  id: string;
  name: string;
  relation: string;
  attending: "yes" | "no";
  guests: number;
  events: string[];
  dietary?: string;
  blessing: string;
  createdAt: string;
}

export const WEDDING_META = {
  brideFirst: "Ananya",
  brideFull: "Ananya Sen",
  brideParents: "Daughter of Smt. Madhavi & Shri Soumyajit Sen",
  brideCity: "Jaipur",
  groomFirst: "Kabir",
  groomFull: "Kabir Varma",
  groomParents: "Son of Smt. Anjali & Shri Vikramaditya Varma",
  groomCity: "New Delhi",
  datesShort: "14 – 16 January 2028",
  venueTitle: "The Amber Baradari & Mehrab Gardens",
  venueAddress: "Amer Road · Jaipur, Rajasthan 302002",
  muhuratIso: "2028-01-16T18:45:00+05:30",
  invocation: "|| श्री गणेशाय नमः ||  ·  शुभ विवाह",
  subtitleQuote:
    "Two families, three winter nights beneath Jaipur’s starry domes, and seven sacred vows lit by brass lanterns.",
};

export const MOSAIC_MOODS: MosaicMood[] = [
  {
    key: "sapphire",
    label: "Midnight Sapphire",
    subtitle: "8-Point Lapis Star Tile",
    swatchColor: "#0B1D36",
    accentColor: "#DFB164",
    surfaceClass: "mosaic-sapphire-surface",
    isLight: false,
  },
  {
    key: "peacock",
    label: "Peacock Jade",
    subtitle: "Jaipur Teal Trellis",
    swatchColor: "#0C343D",
    accentColor: "#63C7C0",
    surfaceClass: "mosaic-peacock-surface",
    isLight: false,
  },
  {
    key: "bronze",
    label: "Hammered Bronze",
    subtitle: "Copper Octagon Inlay",
    swatchColor: "#241610",
    accentColor: "#E09C5C",
    surfaceClass: "mosaic-bronze-surface",
    isLight: false,
  },
  {
    key: "limestone",
    label: "Carved Alabaster",
    subtitle: "Pale Sandstone Rosette",
    swatchColor: "#EAE2D3",
    accentColor: "#274463",
    surfaceClass: "mosaic-limestone-surface",
    isLight: true,
  },
];

export const CELEBRATIONS: CelebrationEvent[] = [
  {
    id: "mehendi",
    indexLabel: "CELEBRATION I",
    title: "Mehfil-e-Mehendi",
    sanskritSub: "Henna, Dholak & Winter Jasmine",
    dateText: "Friday, 14 January 2028",
    timeText: "2:30 PM Onwards",
    courtyard: "The Cyan Tile Veranda",
    attire: "Peacock Teal, Pistachio & Raw Silk",
    attireSwatches: [
      { name: "Peacock", hex: "#145B63" },
      { name: "Celadon", hex: "#6F9B8C" },
      { name: "Ivory", hex: "#EFE7D8" },
      { name: "Brass", hex: "#D4A356" },
    ],
    poeticNote:
      "Afternoon tea by the fountains as heirloom henna patterns meet folk rhythms and fresh mogra garlands.",
    details:
      "Warm kahwa counters, hand-painted bangle artisans, and unhurried portraits beneath the blue jharokhas.",
    moodKey: "peacock",
    image: "/invite/ananya-kabir-wedding/images/ceremony-mehendi.jpg",
    imageAlt: "Ananya and Kabir family Mehendi gathering in Jaipur garden",
  },
  {
    id: "sangeet",
    indexLabel: "CELEBRATION II",
    title: "Sangeet Under the Dome",
    sanskritSub: "Starlight Choruses & Midnight Toast",
    dateText: "Friday, 14 January 2028",
    timeText: "8:00 PM Onwards",
    courtyard: "Mehrab Rooftop Colonnade",
    attire: "Midnight Indigo, Velvet & Shimmer",
    attireSwatches: [
      { name: "Sapphire", hex: "#11284B" },
      { name: "Slate Blue", hex: "#43618C" },
      { name: "Antique Gold", hex: "#DFB164" },
      { name: "Obsidian", hex: "#09111E" },
    ],
    poeticNote:
      "Family choreographies, classical fusion under painted arches, and dancing until the cold desert mist rolls in.",
    details:
      "Winter velvet shawls will be draped at every seat around heated copper sigris.",
    moodKey: "sapphire",
    image: "/invite/ananya-kabir-wedding/images/ceremony-sangeet.jpg",
    imageAlt: "Evening Sangeet celebration under illuminated palace domes",
  },
  {
    id: "haldi",
    indexLabel: "CELEBRATION III",
    title: "Haldi in the Limestone Court",
    sanskritSub: "Turmeric, Rosewater & Morning Sun",
    dateText: "Saturday, 15 January 2028",
    timeText: "10:30 AM – 2:00 PM",
    courtyard: "Alabaster Fountain Pavilion",
    attire: "Sunlit Marigold, Chalk White & Flax",
    attireSwatches: [
      { name: "Limestone", hex: "#EFE9DE" },
      { name: "Saffron", hex: "#E3A735" },
      { name: "Terracotta", hex: "#9E5334" },
      { name: "Sandstone", hex: "#B7A68E" },
    ],
    poeticNote:
      "Barefoot blessings over cool marble tiles with sandalwood paste, marigold showers, and courtyard sweets.",
    details:
      "Followed by a seated Rajasthani & Bengali heritage lunch in the sunlit pergola.",
    moodKey: "limestone",
    image: "/invite/ananya-kabir-wedding/images/ceremony-haldi.jpg",
    imageAlt: "Sunlit Haldi ritual with marigold petals and brass vessels",
  },
  {
    id: "pheras",
    indexLabel: "CELEBRATION IV",
    title: "Baraat & Midnight Pheras",
    sanskritSub: "Sacred Fire, Seven Vows & Brass Diyas",
    dateText: "Sunday, 16 January 2028",
    timeText: "Baraat 6:00 PM · Muhurat 6:45 PM",
    courtyard: "The Candlelit Amber Baradari",
    attire: "Heritage Red, Champagne Tissue & Zari",
    attireSwatches: [
      { name: "Hammered Bronze", hex: "#8F502F" },
      { name: "Champagne", hex: "#EBDCC5" },
      { name: "Syndoor", hex: "#98272B" },
      { name: "Burnished Gold", hex: "#DDA954" },
    ],
    poeticNote:
      "As three hundred brass diyas reflect across the lotus pool, Ananya & Kabir walk seven circles around the sacred agni.",
    details:
      "Followed immediately by the royal family feast in the Inner Courtyard under starlit skies.",
    moodKey: "bronze",
    image: "/invite/ananya-kabir-wedding/images/mandap-candlelight.jpg",
    imageAlt: "Candlelit pheras mandap inside sandstone Jaipur baradari",
  },
];

export const STORY_CHAPTERS = [
  {
    chapter: "01 · JAIPUR & DELHI",
    heading: "A shared table over old architectural sketches",
    caption:
      "Both Ananya and Kabir arrived separately at a winter conservation talk in Jaipur — and spent three hours arguing politely over the best tea stall near Hawa Mahal.",
    image: "/invite/ananya-kabir-wedding/images/couple-veranda.jpg",
    imageAlt: "Ananya and Kabir smiling together in a sunlit limestone veranda",
  },
  {
    chapter: "02 · FOUR MONSOONS",
    heading: "Two cities bridged by midnight calls & family kitchens",
    caption:
      "From Durga Pujo pandals with the Sens to Diwali card nights with the Varmas, our two homes grew into one long before we picked a date.",
    image: "/invite/ananya-kabir-wedding/images/couple-twilight-hero.jpg",
    imageAlt: "Ananya and Kabir dressed for evening festivities in an indigo mosaic arch",
  },
  {
    chapter: "03 · JANUARY 2028",
    heading: "Returning where it started — beneath Amber’s arches",
    caption:
      "We wanted our wedding to feel like walking into our families’ favorite candlelit courtyard: unhurried, deeply traditional, and glowing with loved ones.",
    image: "/invite/ananya-kabir-wedding/images/mandap-candlelight.jpg",
    imageAlt: "Amber Baradari mandap lit by hundreds of brass diyas at dusk",
  },
];

export const COURTYARD_NOTES = [
  {
    label: "CONCIERGE & TRAVEL",
    title: "Jaipur International Airport (JAI) · 35 Minutes",
    body: "Chauffeured vintage ambassadors and hotel transfers meet every arrival from 14 January morning. Share flight details in your RSVP or contact the family hospitality desk.",
  },
  {
    label: "JANUARY EVENINGS",
    title: "Crisp Desert Dusk · 11°C – 22°C",
    body: "Afternoon celebrations bathe in warm Jaipur winter sun; once dusk settles over the Baradari, pashmina wraps and copper fire-braziers keep every courtyard snug.",
  },
  {
    label: "FAMILY BLESSINGS",
    title: "Gifts & Presence",
    body: "Your presence from across cities and oceans is the brightest lamp in our courtyard. Kindly honor us with your blessings alone—no boxed gifts, please.",
  },
];

export const INITIAL_LANTERNS: LanternRsvp[] = [
  {
    id: "l-1",
    name: "Meera & Arvind Chatterjee",
    relation: "Kolkata · Maternal Aunt & Uncle",
    attending: "yes",
    guests: 3,
    events: ["Mehendi", "Sangeet", "Haldi", "Pheras"],
    dietary: "Traditional Vegetarian",
    blessing: "May every threshold you cross together be as luminous as this Jaipur winter night.",
    createdAt: "18 Nov 2027",
  },
  {
    id: "l-2",
    name: "Devika Malhotra",
    relation: "New Delhi · Childhood Friend of the Groom",
    attending: "yes",
    guests: 2,
    events: ["Sangeet", "Haldi", "Pheras"],
    dietary: "No Restrictions",
    blessing: "Counting down the days till Kabir cries first at the Varmala!",
    createdAt: "24 Nov 2027",
  },
  {
    id: "l-3",
    name: "Prof. Shyamal & Indrani Bose",
    relation: "Bengaluru · Family Mentors",
    attending: "yes",
    guests: 2,
    events: ["Haldi", "Pheras"],
    dietary: "Jain / Saatvik",
    blessing: "With eternal love and ashish for Ananya and Kabir’s new home.",
    createdAt: "29 Nov 2027",
  },
];
