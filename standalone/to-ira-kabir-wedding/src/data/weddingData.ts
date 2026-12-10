export interface LoveChapter {
  id: string;
  chapterNumber: string;
  dateLabel: string;
  title: string;
  subtitle: string;
  iraNote: string;
  kabirNote: string;
  image: string;
  imageAlt: string;
}

export interface LoveVow {
  number: string;
  sanskritOrUrdu: string;
  title: string;
  promise: string;
}

export interface CelebrationEvent {
  id: string;
  dayTag: string;
  dateTime: string;
  title: string;
  poeticName: string;
  venue: string;
  description: string;
  attireTitle: string;
  attireNote: string;
  swatches: { name: string; hex: string }[];
  image: string;
  imageAlt: string;
  paletteVariant: "silk" | "wine" | "blush" | "midnight";
  ics: {
    start: string;
    end: string;
    location: string;
  };
}

export interface GalleryFrame {
  id: string;
  src: string;
  alt: string;
  caption: string;
  tag: string;
  span: "tall" | "wide" | "square";
}

export interface RsvpBlessing {
  id: string;
  name: string;
  side: "Bride · Kapoor" | "Groom · Malhotra" | "Cherished Friends";
  attending: "yes" | "no";
  guests: number;
  ceremonies: string[];
  songRequest?: string;
  message: string;
  createdAt: string;
}

export const WEDDING_META = {
  brand: "Noor-e-Ishq",
  bride: "Ira",
  groom: "Kabir",
  brideFull: "Ira Kapoor",
  groomFull: "Kabir Malhotra",
  brideParents: "Daughter of Meenakshi & Vikramaditya Kapoor",
  groomParents: "Son of Nandini & Rajveer Malhotra",
  datesLabel: "14 – 16 February 2027",
  targetIsoDate: "2027-02-16T17:30:00+05:30",
  venueTitle: "Taj Falaknuma Palace",
  venueSubtitle: "The Mirror of the Sky · Hyderabad",
  venueAddress: "Engine Bowli, Falaknuma, Hyderabad, Telangana 500053",
  mapsUrl: "https://maps.google.com/?q=Taj+Falaknuma+Palace+Hyderabad",
  conciergeEmail: "concierge@iraandkabir.royal",
  conciergePhone: "+91 98204 14227",
};

export const LOVE_CHAPTERS: LoveChapter[] = [
  {
    id: "first-glance",
    chapterNumber: "Chapter I",
    dateLabel: "October 2023 · Jaipur",
    title: "The Unfinished Book & Rose Sharbat",
    subtitle: "Where a borrowed pen became a three-hour conversation",
    iraNote:
      "I walked into the palace library courtyard looking for quiet rain and found Kabir sketching the arches on a napkin. When he offered me his fountain pen and a glass of chilled rose sharbat, the whole evening felt painted in gold.",
    kabirNote:
      "The moment she smiled over the rim of her tea book, every arch in Jaipur felt secondary. I kept pretending my sketch needed another line just so she wouldn't leave the table before dusk.",
    image: "/images/story-first-glance.webp",
    imageAlt: "Dusk palace courtyard table with two glasses of rose sharbat and brass lanterns",
  },
  {
    id: "monsoon-letters",
    chapterNumber: "Chapter II",
    dateLabel: "July 2024 – May 2025 · Mumbai & London",
    title: "Wax-Sealed Letters Across Time Zones",
    subtitle: "Two cities, handwritten pages, and midnight phone calls",
    iraNote:
      "While I restored heritage textiles in London and Kabir led architectural restorations in Mumbai, we wrote each other real letters—folded with pressed jasmine and sealed in burgundy wax.",
    kabirNote:
      "Every envelope smelled faintly of mogra and rosewater. Distance never felt empty because her words arrived before sunrise, reminding me home was a person, not a pin on a map.",
    image: "/images/love-letter-wax-seal.webp",
    imageAlt: "Handmade ivory love letters sealed with antique gold wax, blush roses, and pearls",
  },
  {
    id: "starlit-proposal",
    chapterNumber: "Chapter III",
    dateLabel: "14 February 2026 · Hyderabad",
    title: "A Thousand Candles Under the Crescent Moon",
    subtitle: "The evening she said yes beneath the Falaknuma sky",
    iraNote:
      "A trail of Damask rose petals led me onto the marble terrace overlooking all of Hyderabad. He didn't recite a speech—he simply held my hands, trembling and smiling, and asked for every lifetime.",
    kabirNote:
      "My heart beat louder than the city below. When she whispered 'always' before I even opened the velvet ring box, the entire sky seemed to exhale in candlelight.",
    image: "/images/story-starlit-proposal.webp",
    imageAlt: "Starlit royal palace rooftop terrace with rose petal aisle and glowing candles",
  },
];

export const SEVEN_LOVE_VOWS: LoveVow[] = [
  {
    number: "01",
    sanskritOrUrdu: "Pehla Vaada",
    title: "To Keep Wonder Alive",
    promise:
      "We promise to never grow too hurried to notice morning light on your face, shared coffee on quiet Sundays, or the quiet magic of ordinary days.",
  },
  {
    number: "02",
    sanskritOrUrdu: "Doosra Vaada",
    title: "To Be Each Other's Sanctuary",
    promise:
      "In every storm of doubt or distance, my hand will remain the gentlest place yours can rest—listening with patience before speaking in haste.",
  },
  {
    number: "03",
    sanskritOrUrdu: "Teesra Vaada",
    title: "To Celebrate Every Triumph",
    promise:
      "To cheer loudest in the room for your dreams, protect your peace fiercely, and hold space for who you are still becoming.",
  },
  {
    number: "04",
    sanskritOrUrdu: "Chautha Vaada",
    title: "To Laugh Without Reserve",
    promise:
      "To dance in candlelit halls and bare kitchens alike, forgiving clumsy steps and finding humor even when plans go gloriously awry.",
  },
  {
    number: "05",
    sanskritOrUrdu: "Panchva Vaada",
    title: "To Honor Both Families",
    promise:
      "To weave the warmth, stories, and blessings of Kapoor and Malhotra homes into one generous table where everyone belongs.",
  },
  {
    number: "06",
    sanskritOrUrdu: "Chhatha Vaada",
    title: "To Speak Love Out Loud",
    promise:
      "To never leave tenderness unspoken—leaving little notes in coat pockets, kissing foreheads at doorsteps, and choosing kindness daily.",
  },
  {
    number: "07",
    sanskritOrUrdu: "Saatva Vaada",
    title: "To Choose Forever, Every Morning",
    promise:
      "Not merely on one rose-strewn evening in February, but across wrinkled hands, silver hair, and every season our hearts are granted.",
  },
];

export const CELEBRATION_EVENTS: CelebrationEvent[] = [
  {
    id: "gulab-mehendi",
    dayTag: "Day I · Valentine's Afternoon",
    dateTime: "Sunday, 14 Feb 2027 · 3:00 PM",
    title: "Gulab-e-Mehfil",
    poeticName: "Welcome High Tea & Royal Rose Mehendi",
    venue: "The Rose Verandah & Marble Fountain Courtyard",
    description:
      "Arrive to chilled rosewater spritzers, fresh mogra gajras, heirloom henna artisans, and soulful sitar melodies drifting across the sunlit rose garden.",
    attireTitle: "Blush Silk & Champagne",
    attireNote: "Flowy floral organza, pastel chanderi, or linen bandhgalas",
    swatches: [
      { name: "Damask Blush", hex: "#E8B4BC" },
      { name: "Rosewater Ivory", hex: "#F7E8E3" },
      { name: "Champagne Gold", hex: "#D4AF6A" },
    ],
    image: "/images/event-rose-mehendi.webp",
    imageAlt: "Sunlit royal rose courtyard with marble fountain and floating pink petals",
    paletteVariant: "blush",
    ics: {
      start: "20270214T150000",
      end: "20270214T183000",
      location: "The Rose Verandah, Taj Falaknuma Palace, Hyderabad",
    },
  },
  {
    id: "shab-e-ishq",
    dayTag: "Day I · Valentine's Evening",
    dateTime: "Sunday, 14 Feb 2027 · 7:30 PM",
    title: "Shab-e-Ishq",
    poeticName: "Candlelit Sangeet & Sufi Soirée",
    venue: "The Grand Durbar Chandelier Hall",
    description:
      "Beneath glittering Venetian chandeliers and deep wine velvet drapes, families take the stage in joyful choreography followed by Sufi strings and midnight cocktails.",
    attireTitle: "Royal Wine & Velvet Gold",
    attireNote: "Deep burgundy, plum velvet, antique zardozi, or midnight tuxedos",
    swatches: [
      { name: "Imperial Wine", hex: "#4A0E1E" },
      { name: "Velvet Rose", hex: "#9E3B52" },
      { name: "Heirloom Gold", hex: "#C99A49" },
    ],
    image: "/images/event-sangeet-durbar.webp",
    imageAlt: "Opulent candlelit palace Durbar hall with crystal chandeliers and roses",
    paletteVariant: "wine",
    ics: {
      start: "20270214T193000",
      end: "20270215T003000",
      location: "The Durbar Hall, Taj Falaknuma Palace, Hyderabad",
    },
  },
  {
    id: "haldi-phoolon",
    dayTag: "Day II · Morning Sunshine",
    dateTime: "Monday, 15 Feb 2027 · 10:30 AM",
    title: "Haldi & Phoolon Ki Holi",
    poeticName: "Golden Turmeric Blessings & Petal Showers",
    venue: "The Sunlit Rajasthani Courtyard",
    description:
      "A radiant morning of sandalwood, turmeric, brass urlis brimming with blossoms, and joyous showers of rose and marigold petals under open skies.",
    attireTitle: "Ivory, Saffron & Rose",
    attireNote: "Breezy sunlit yellows, ivory cotton-silk, and floral dupattas",
    swatches: [
      { name: "Saffron Honey", hex: "#E5B25D" },
      { name: "Warm Ivory", hex: "#FDF6F2" },
      { name: "Tea Rose", hex: "#D67A89" },
    ],
    image: "/images/story-first-glance.webp",
    imageAlt: "Sunlit heritage palace arches adorned with flowers and brass lanterns",
    paletteVariant: "silk",
    ics: {
      start: "20270215T103000",
      end: "20270215T140000",
      location: "Rajasthani Courtyard, Taj Falaknuma Palace, Hyderabad",
    },
  },
  {
    id: "royal-vivah",
    dayTag: "Day III · The Union of Hearts",
    dateTime: "Tuesday, 16 Feb 2027 · 5:30 PM",
    title: "Noor-e-Ishq Vivah",
    poeticName: "Royal Baraat, Sunset Varmala & Starlit Reception",
    venue: "The 101-Dining Marble Terrace & Palace Lawn",
    description:
      "As twilight paints the palace in rose-gold, Kabir arrives amidst shehnai melodies to meet Ira under a pearl-and-rose mandap, followed by seven sacred pheras and a royal candlelit feast.",
    attireTitle: "Crimson, Ivory & Pearls",
    attireNote: "Classic Indian couture—sindoor crimson, ivory tissue, or royal pastels",
    swatches: [
      { name: "Royal Crimson", hex: "#63152A" },
      { name: "Pearl Ivory", hex: "#FAF0E6" },
      { name: "Champagne Zari", hex: "#D4AF6A" },
    ],
    image: "/images/event-royal-mandap.webp",
    imageAlt: "Twilight royal palace lawn with crimson rose and pearl mandap",
    paletteVariant: "midnight",
    ics: {
      start: "20270216T173000",
      end: "20270216T233000",
      location: "Palace Lawn & Marble Terrace, Taj Falaknuma Palace, Hyderabad",
    },
  },
];

export const GALLERY_FRAMES: GalleryFrame[] = [
  {
    id: "g-couple",
    src: "/images/couple-royal-embrace.webp",
    alt: "Ira and Kabir forehead-to-forehead beneath a carved sandstone palace arch",
    caption: "“In all the world, there is no heart for me like yours.”",
    tag: "Golden Hour Portrait",
    span: "tall",
  },
  {
    id: "g-hero",
    src: "/images/hero-palace-rose-arch.webp",
    alt: "Marble palace arch draped in crimson and blush Damask roses at twilight",
    caption: "Where Damask roses frame the evening sky over Hyderabad.",
    tag: "The Rose Verandah",
    span: "wide",
  },
  {
    id: "g-letters",
    src: "/images/love-letter-wax-seal.webp",
    alt: "Handwritten cotton-rag love letters with gold wax seal and garden roses",
    caption: "Every letter sealed with pressed jasmine and a quiet promise.",
    tag: "Keepsake Letters",
    span: "square",
  },
  {
    id: "g-proposal",
    src: "/images/story-starlit-proposal.webp",
    alt: "Candlelit rooftop aisle of rose petals under a crescent moon",
    caption: "A thousand candles burning for a single whispered yes.",
    tag: "The Proposal Terrace",
    span: "square",
  },
  {
    id: "g-sangeet",
    src: "/images/event-sangeet-durbar.webp",
    alt: "Chandelier Durbar hall set with wine velvet and roses",
    caption: "Crystal chandeliers ready for music, laughter, and timeless dances.",
    tag: "Durbar Hall",
    span: "wide",
  },
  {
    id: "g-mandap",
    src: "/images/event-royal-mandap.webp",
    alt: "Pearl and crimson rose wedding mandap under dusk palace sky",
    caption: "Four pillars of pearl, jasmine, and eternal devotion.",
    tag: "The Mandap",
    span: "tall",
  },
];

export const INITIAL_BLESSINGS: RsvpBlessing[] = [
  {
    id: "b-1",
    name: "Aanya & Devansh Kapoor",
    side: "Bride · Kapoor",
    attending: "yes",
    guests: 2,
    ceremonies: ["Gulab-e-Mehfil", "Shab-e-Ishq", "Haldi & Phoolon Ki Holi", "Noor-e-Ishq Vivah"],
    songRequest: "Afreen Afreen — Coke Studio",
    message:
      "Watching you two look at each other is pure poetry. Counting every day till we dance under the chandeliers for you both!",
    createdAt: "2026-12-01T14:20:00Z",
  },
  {
    id: "b-2",
    name: "Maharajkumari Gayatri & Arjun Singh",
    side: "Groom · Malhotra",
    attending: "yes",
    guests: 4,
    ceremonies: ["Shab-e-Ishq", "Noor-e-Ishq Vivah"],
    songRequest: "Laal Ishq — Arijit Singh",
    message:
      "May your home always smell of fresh roses, warm laughter, and unhurried mornings. Endless love and blessings from Jaipur.",
    createdAt: "2026-12-02T10:15:00Z",
  },
  {
    id: "b-3",
    name: "Rhea & Siddharth Verma",
    side: "Cherished Friends",
    attending: "yes",
    guests: 2,
    ceremonies: ["Gulab-e-Mehfil", "Shab-e-Ishq", "Haldi & Phoolon Ki Holi", "Noor-e-Ishq Vivah"],
    songRequest: "Tere Bina — A.R. Rahman",
    message:
      "From three-hour coffee chats in Jaipur to a palace wedding on Valentine's weekend—nobody deserves this fairytale more than Ira & Kabir!",
    createdAt: "2026-12-04T18:45:00Z",
  },
];
