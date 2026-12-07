export interface StorybookEvent {
  id: string;
  title: string;
  marathiTag: string;
  dateLabel: string;
  timeLabel: string;
  venueArea: string;
  description: string;
  attire: string;
  swatches: string[];
  accentColor: string;
  motif: "halad" | "mehendi" | "muhurtham" | "feast";
  startIso: string;
  endIso: string;
}

export interface SaptapadiVow {
  step: number;
  sanskrit: string;
  title: string;
  meaning: string;
}

export interface StorybookBlessing {
  id: string;
  name: string;
  relation: string;
  attending: "yes" | "no";
  guests: number;
  blessing: string;
  createdAt: string;
}

export const STORYBOOK_COUPLE = {
  groom: "Aarav",
  groomFull: "Aarav Prakash Deshmukh",
  groomParents: "Smt. Sunanda & Shri Prakash Deshmukh",
  bride: "Swanandi",
  brideFull: "Swanandi Milind Kulkarni",
  brideParents: "Smt. Ashwini & Shri Milind Kulkarni",
  families: "Deshmukh & Kulkarni",
  dateShort: "14 · 02 · 2027",
  dateLong: "Sunday, 14 February 2027",
  timeLong: "10:27 AM · Abhijit Muhurtham",
  muhurthamIso: "2027-02-14T10:27:00+05:30",
  city: "Pune",
  venueName: "Sahyadri Heritage Lawns",
  venueCity: "Kothrud, Pune · Maharashtra",
  venueNote:
    "Set beside mango groves and sandstone archways — arrive hungry for modak, shehnai melodies, and golden evening diyas.",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Kothrud+Pune+Maharashtra",
  quote:
    "“Two roots, one banyan — from sunlit Pune mornings to seven sacred steps around the fire.”",
};

export const SAPTAPADI_VOWS: SaptapadiVow[] = [
  {
    step: 1,
    sanskrit: "एकमिषे विष्णुस्त्वा",
    title: "Nourishment & Shared Table",
    meaning: "To care for each other's well-being and keep a warm, abundant kitchen for all who enter.",
  },
  {
    step: 2,
    sanskrit: "ऊर्जे द्वे",
    title: "Strength in Every Season",
    meaning: "To stand beside one another in courage, joy, and quiet patience through every turn of life.",
  },
  {
    step: 3,
    sanskrit: "रायस्पोषाय त्रीणि",
    title: "Grace & Prosperity",
    meaning: "To build a generous home rooted in gratitude, shared dreams, and purposeful work.",
  },
  {
    step: 4,
    sanskrit: "मयोभवाय चत्वारि",
    title: "Laughter & Harmony",
    meaning: "To protect tenderness, humor, and honest listening even on the busiest days.",
  },
  {
    step: 5,
    sanskrit: "प्रजाभ्यः पञ्च",
    title: "Blessings for Family",
    meaning: "To honor our elders and nurture future generations with warmth and curiosity.",
  },
  {
    step: 6,
    sanskrit: "ऋतुभ्यः षट्",
    title: "Health Across All Seasons",
    meaning: "To walk gently through monsoons and summers alike, celebrating simple moments together.",
  },
  {
    step: 7,
    sanskrit: "सखे सप्तपदा भव",
    title: "Lifelong Friendship",
    meaning: "With this seventh step, we remain best friends and companions for seven lifetimes.",
  },
];

export const STORYBOOK_EVENTS: StorybookEvent[] = [
  {
    id: "halad-devkarya",
    title: "Halad & Devkarya",
    marathiTag: "हळद समारंभ",
    dateLabel: "Saturday, 13 February 2027",
    timeLabel: "10:30 AM Onwards",
    venueArea: "Mango-Grove Courtyard",
    description:
      "Turmeric blessings, mango-leaf sprinkles, folk dholki songs, and marigold showers beneath the morning sun.",
    attire: "Turmeric Yellow & Parrot Green",
    swatches: ["#FACC15", "#F97316", "#16A34A"],
    accentColor: "#D97706",
    motif: "halad",
    startIso: "20270213T050000Z",
    endIso: "20270213T083000Z",
  },
  {
    id: "mehendi-sangeet",
    title: "Mehendi & Sangeet",
    marathiTag: "मेहंदी व संगीत संध्या",
    dateLabel: "Saturday, 13 February 2027",
    timeLabel: "6:30 PM Onwards",
    venueArea: "Banyan Fairy-Light Lawns",
    description:
      "Intricate henna artistry, glowing brass diyas, acoustic Marathi-Hindi classics, and joyous family dances.",
    attire: "Emerald Green & Peacock Teal",
    swatches: ["#15803D", "#0F766E", "#FBBF24"],
    accentColor: "#15803D",
    motif: "mehendi",
    startIso: "20270213T130000Z",
    endIso: "20270213T173000Z",
  },
  {
    id: "shubh-muhurtham",
    title: "Antarpat & Vivah",
    marathiTag: "अंतरपाट व सप्तपदी",
    dateLabel: "Sunday, 14 February 2027",
    timeLabel: "10:27 AM · Subha Muhurtham",
    venueArea: "Sandstone Mandapam",
    description:
      "Traditional Mangalashtak chants, lowering of the silk Antarpat, Varmala garland exchange, and seven sacred pheras.",
    attire: "Paithani Silks, Kumkum & Kurta",
    swatches: ["#9F1239", "#F59E0B", "#15803D"],
    accentColor: "#9F1239",
    motif: "muhurtham",
    startIso: "20270214T033000Z",
    endIso: "20270214T070000Z",
  },
  {
    id: "pangat-reception",
    title: "Kalyana Pangat & Feast",
    marathiTag: "स्नेहभोजन व आशीर्वाद",
    dateLabel: "Sunday, 14 February 2027",
    timeLabel: "1:00 PM Onwards",
    venueArea: "Courtyard Pavilion",
    description:
      "Festive Marathi wedding feast featuring puran poli, masala bhaat, kothimbir vadi, and warm family blessings.",
    attire: "Marigold Saffron & Rani Pink",
    swatches: ["#EA580C", "#A21CAF", "#FDE047"],
    accentColor: "#C2410C",
    motif: "feast",
    startIso: "20270214T073000Z",
    endIso: "20270214T113000Z",
  },
];

export const INITIAL_STORYBOOK_BLESSINGS: StorybookBlessing[] = [
  {
    id: "sb-1",
    name: "Kaka & Kaki Deshmukh",
    relation: "Pune Family",
    attending: "yes",
    guests: 4,
    blessing:
      "Shubh Mangal! May Lord Ganesha shower Aarav & Swanandi with endless laughter, warmth, and lifelong togetherness.",
    createdAt: "29 Nov 2026",
  },
  {
    id: "sb-2",
    name: "Pranav & Mugdha Joshi",
    relation: "Friends · Nashik",
    attending: "yes",
    guests: 2,
    blessing:
      "Bringing our brightest yellow kurtas and green Paithanis! Cannot wait for Halad and the Antarpat reveal.",
    createdAt: "01 Dec 2026",
  },
];
