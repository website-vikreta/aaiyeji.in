export interface PunjabiRitual {
  id: string;
  punjabiName: string;
  englishTag: string;
  when: string;
  meaning: string;
  highlight: string;
  accentColor: string;
}

export interface PunjabiEvent {
  id: string;
  dayNumber: string;
  dateTime: string;
  title: string;
  punjabiSubtitle: string;
  venue: string;
  description: string;
  hospitalityNote: string;
  attire: string;
  swatches: { name: string; hex: string }[];
  image: string;
  imageAlt: string;
  ics: {
    start: string;
    end: string;
    location: string;
  };
}

export interface RsvpBlessing {
  id: string;
  name: string;
  side: "Bride · Gill Family" | "Groom · Sandhu Family" | "Yaar & Dost";
  attending: "yes" | "no";
  guests: number;
  ceremonies: string[];
  bhangraTrack?: string;
  message: string;
  createdAt: string;
}

export const PUNJABI_META = {
  brand: "Phulkari & Dhol",
  bride: "Meher",
  groom: "Zorawar",
  brideFull: "Meher Kaur Gill",
  groomFull: "Zorawar Singh Sandhu",
  brideParents: "Daughter of Harpreet Kaur & Gurmeet Singh Gill (Chandigarh)",
  groomParents: "Son of Simran Kaur & Kulwinder Singh Sandhu (Amritsar)",
  datesLabel: "21 – 23 November 2027",
  targetIsoDate: "2027-11-23T10:30:00+05:30",
  venueTitle: "Taj Swarna & The Phulkari Bagh",
  venueSubtitle: "Amritsar · The Heart of Punjab",
  venueAddress: "Plot No. C-3, Outer Circular Road, Basant Avenue, Amritsar, Punjab 143001",
  mapsUrl: "https://maps.google.com/?q=Taj+Swarna+Amritsar",
};

export const PUNJABI_RITUALS: PunjabiRitual[] = [
  {
    id: "roka-shagun",
    punjabiName: "Roka & Shagun",
    englishTag: "Sweet Beginnings",
    when: "Auspicious Welcome",
    meaning:
      "Both families exchange dry-fruit hampers, mithai, and golden shagun envelopes—officially welcoming Zorawar and Meher into each other's hearts and homes.",
    highlight: "Pinnis, badam milk & warm family embraces",
    accentColor: "#C2185B",
  },
  {
    id: "chooda-kalire",
    punjabiName: "Chooda & Kalire",
    englishTag: "21 Bangles & Golden Blessings",
    when: "Morning of Day II",
    meaning:
      "Meher's maternal uncle (Mama Ji) places 21 auspicious red-and-ivory chooda bangles bathed in milk and rosewater onto her wrists, followed by sisters tying shimmering golden kalire.",
    highlight: "Whoever gets a fallen kalira leaf is next to wed!",
    accentColor: "#B71C1C",
  },
  {
    id: "vatna",
    punjabiName: "Vatna (Haldi)",
    englishTag: "Golden Sarson Glow",
    when: "Day II Sunshine",
    meaning:
      "Held under colourful phulkari canopies with traditional folk songs, turmeric, mustard oil, and sandalwood paste are gently applied to bless the bride and groom with radiant warmth.",
    highlight: "Dholki beats, marigold showers & cold kulhad lassi",
    accentColor: "#E09F1F",
  },
  {
    id: "jago",
    punjabiName: "Jago & Boliyan",
    englishTag: "Wake the Night with Diyas",
    when: "Night of Day I",
    meaning:
      "Decorated brass gagars (pots) crowned with lit earthen diyas are balanced on heads as relatives dance through the courtyard singing witty Punjabi boliyan and clapping to the dhol.",
    highlight: "Live dholi, gidda circle & midnight jalebis",
    accentColor: "#1B5E3A",
  },
  {
    id: "milni",
    punjabiName: "Sehra Bandi & Milni",
    englishTag: "The Joyful Union of Families",
    when: "Morning of Day III",
    meaning:
      "Zorawar arrives in a dancing Baraat while his sisters tie the floral sehra; at the palace gate, counterparts from the Gill and Sandhu families exchange marigold garlands and joyful bear-hugs.",
    highlight: "Baraat dhol procession & celebratory Ardaas",
    accentColor: "#8D3B24",
  },
  {
    id: "anand-karaj",
    punjabiName: "Anand Karaj",
    englishTag: "The Blissful Union · Four Laavan",
    when: "23 Nov · 10:30 AM",
    meaning:
      "Seated before Sri Guru Granth Sahib Ji, Meher and Zorawar walk four sacred rounds (Laavan) linked by a pink-and-gold palla—celebrating love as one soul in two bodies.",
    highlight: "Sacred Kirtan followed by Guru Ka Langar",
    accentColor: "#880E4F",
  },
];

export const PUNJABI_EVENTS: PunjabiEvent[] = [
  {
    id: "mehndi-bagh",
    dayNumber: "Day I · Afternoon",
    dateTime: "Sunday, 21 Nov 2027 · 1:30 PM",
    title: "Phulkari Mehndi & Chaat Haat",
    punjabiSubtitle: "Parandas, Henna Art & Sunlit Courtyard",
    venue: "The Phulkari Bagh Lawn",
    description:
      "Step into a colourful bazaar of braided silk parandas, floral kaleere stalls, live folk singers, and intricate bridal henna amidst blooming marigolds.",
    hospitalityNote: "Live Amritsari Chaat, Kulhad Lassi & Golgappe Bar",
    attire: "Paranda Emerald, Mustard & Rani Pink",
    swatches: [
      { name: "Bagh Emerald", hex: "#1B5E3A" },
      { name: "Sarson Gold", hex: "#E09F1F" },
      { name: "Phulkari Pink", hex: "#C2185B" },
    ],
    image: "/images/punjabi-mehndi-kalire.webp",
    imageAlt: "Golden Punjabi kalire, chooda bangles, and parandas on magenta phulkari",
    ics: {
      start: "20271121T133000",
      end: "20271121T170000",
      location: "The Phulkari Bagh Lawn, Taj Swarna, Amritsar",
    },
  },
  {
    id: "jago-sangeet",
    dayNumber: "Day I · Night",
    dateTime: "Sunday, 21 Nov 2027 · 7:30 PM",
    title: "Jago, Gidda & Sangeet Dhol Night",
    punjabiSubtitle: "Lit Copper Pots, Boliyan & Bhangra Till Dawn",
    venue: "The Haveli Peacock Courtyard",
    description:
      "When the copper Jago pots light up the night, everyone joins the circle for classic Punjabi boliyan, family choreography, and high-energy dhol beats.",
    hospitalityNote: "Tandoori Kebabs, Kesar Jalebi & Spiced Chai",
    attire: "Peacock Teal, Jewel Magenta & Mirror-Work",
    swatches: [
      { name: "Jago Teal", hex: "#0F2C2A" },
      { name: "Rani Silk", hex: "#C2185B" },
      { name: "Brass Gold", hex: "#F4B942" },
    ],
    image: "/images/punjabi-jago-night.webp",
    imageAlt: "Glowing Punjabi Jago copper pots with diyas in a teal and magenta courtyard",
    ics: {
      start: "20271121T193000",
      end: "20271122T010000",
      location: "Haveli Peacock Courtyard, Taj Swarna, Amritsar",
    },
  },
  {
    id: "chooda-vatna",
    dayNumber: "Day II · Morning",
    dateTime: "Monday, 22 Nov 2027 · 10:30 AM",
    title: "Chooda, Kalire & Sarson Vatna",
    punjabiSubtitle: "21 Ivory-Red Bangles & Turmeric Showers",
    venue: "Sunlit Terracotta Verandah",
    description:
      "A deeply emotional and joyful morning of traditional Mama Ji blessings, shaking golden kalire over bridesmaids, and celebratory turmeric & rosewater petals.",
    hospitalityNote: "Makki di Roti, Sarson da Saag & Hot Badam Pinni",
    attire: "Sarson Yellow, Khaddar Ivory & Marigold",
    swatches: [
      { name: "Sarson Mustard", hex: "#E09F1F" },
      { name: "Khaddar Cream", hex: "#FCF6EB" },
      { name: "Chooda Red", hex: "#B71C1C" },
    ],
    image: "/images/punjabi-phulkari-hero.webp",
    imageAlt: "Sunlit Punjabi haveli courtyard with marigold garlands and phulkari drapes",
    ics: {
      start: "20271122T103000",
      end: "20271122T143000",
      location: "Sunlit Verandah, Taj Swarna, Amritsar",
    },
  },
  {
    id: "anand-karaj-feast",
    dayNumber: "Day III · Morning & Evening",
    dateTime: "Tuesday, 23 Nov 2027 · 9:30 AM",
    title: "Milni, Anand Karaj & Royal Banquet",
    punjabiSubtitle: "Baraat Arrival, Four Laavan & Candlelit Celebration",
    venue: "The Silk Palki Pavilion & Grand Lawn",
    description:
      "Following the exuberant Baraat and Milni hugs, gather quietly with covered heads for the sacred morning Anand Karaj, culminating in a grand evening feast under chandeliers.",
    hospitalityNote: "Traditional Guru Ka Langar Lunch & Grand Punjabi Dawat Dinner",
    attire: "Chooda Crimson, Pastel Silk & Heirloom Gold (Head scarves provided)",
    swatches: [
      { name: "Chooda Crimson", hex: "#B71C1C" },
      { name: "Blush Rose", hex: "#F4D9DF" },
      { name: "Bagh Emerald", hex: "#1B5E3A" },
    ],
    image: "/images/punjabi-anand-karaj.webp",
    imageAlt: "Sunlit ivory silk and marigold wedding canopy in an emerald Amritsar garden",
    ics: {
      start: "20271123T093000",
      end: "20271123T230000",
      location: "Taj Swarna & The Phulkari Bagh, Amritsar",
    },
  },
];

export const GALLERY_SHOTS = [
  {
    src: "/images/punjabi-couple-anand.webp",
    alt: "Meher and Zorawar smiling in chooda, kalire, and crimson pagri",
    caption: "Chooda, kalire, and a smile that started over monsoon chai.",
    tag: "Meher & Zorawar",
  },
  {
    src: "/images/punjabi-phulkari-hero.webp",
    alt: "Phulkari courtyard with dhol drums and marigold garlands",
    caption: "Where every hand-stitched thread carries a mother's blessing.",
    tag: "Phulkari Bagh",
  },
  {
    src: "/images/punjabi-mehndi-kalire.webp",
    alt: "Golden kalire, red chooda bangles, and parandas on magenta silk",
    caption: "Twenty-one bangles and golden bells waiting for the dance.",
    tag: "Chooda & Kalire",
  },
  {
    src: "/images/punjabi-jago-night.webp",
    alt: "Copper Jago pots lit with diyas in a teal courtyard",
    caption: "Jago diyan laatan—lighting the Amritsar night with songs.",
    tag: "Jago Night",
  },
  {
    src: "/images/punjabi-anand-karaj.webp",
    alt: "Ivory silk and floral wedding pavilion in sunlit garden",
    caption: "Four sacred Laavan uniting two souls in morning sunlight.",
    tag: "Anand Karaj",
  },
  {
    src: "/images/punjabi-baraat-feast.webp",
    alt: "Punjabi wedding banquet lawn glowing with brassware and chandeliers",
    caption: "A royal Punjabi feast served with overflowing love.",
    tag: "Dawat-e-Amritsar",
  },
];

export const INITIAL_BLESSINGS: RsvpBlessing[] = [
  {
    id: "p-1",
    name: "Biji & Darshan Singh Gill",
    side: "Bride · Gill Family",
    attending: "yes",
    guests: 4,
    ceremonies: ["Phulkari Mehndi & Chaat Haat", "Jago, Gidda & Sangeet Dhol Night", "Chooda, Kalire & Sarson Vatna", "Milni, Anand Karaj & Royal Banquet"],
    bhangraTrack: "Gur Naal Ishq Mitha — Bally Sagoo",
    message:
      "Waheguru ji bless Meher & Zorawar with endless joy, laughter, and a home forever bustling with warmth!",
    createdAt: "2026-12-01T11:30:00Z",
  },
  {
    id: "p-2",
    name: "Jasleen & Prabhjot Sandhu",
    side: "Groom · Sandhu Family",
    attending: "yes",
    guests: 3,
    ceremonies: ["Jago, Gidda & Sangeet Dhol Night", "Milni, Anand Karaj & Royal Banquet"],
    bhangraTrack: "Laung Laachi — Mannat Noor",
    message:
      "Already practising our Jago boliyan and Milni hugs—cannot wait to bring the Baraat home to Amritsar!",
    createdAt: "2026-12-03T16:10:00Z",
  },
  {
    id: "p-3",
    name: "Neha, Kabir & College Crew",
    side: "Yaar & Dost",
    attending: "yes",
    guests: 5,
    ceremonies: ["Phulkari Mehndi & Chaat Haat", "Jago, Gidda & Sangeet Dhol Night", "Milni, Anand Karaj & Royal Banquet"],
    bhangraTrack: "Gallan Goodiyaan",
    message:
      "We are coming strictly for the Amritsari kulchas, Zorawar's bhangra, and stealing Meher's juttis—see you on the dance floor!",
    createdAt: "2026-12-05T09:25:00Z",
  },
];
