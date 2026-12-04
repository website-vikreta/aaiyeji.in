export interface CeremonyEvent {
  id: string;
  number: string;
  title: string;
  sanskritTag: string;
  dateLabel: string;
  timeLabel: string;
  venueArea: string;
  description: string;
  attire: string;
  swatches: { name: string; hex: string }[];
  motif: "haldi" | "mehendi" | "muhurtham" | "virundhu";
  bgAccent: string;
  startIso: string;
  endIso: string;
}

export interface BlessingEntry {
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

export const COUPLE = {
  bride: "Meera",
  brideFull: "Meera Subramanian",
  groom: "Karthik",
  groomFull: "Karthik Raghavan",
  brideParents: "Smt. Padma & Shri Natarajan Subramanian",
  groomParents: "Smt. Vasundhara & Shri Venkataraman Raghavan",
  weddingDates: "18 – 20 February 2028",
  muhurthamIso: "2028-02-20T10:18:00+05:30",
  muhurthamDisplay: "Sunday, 20 February 2028 · 10:18 AM IST",
  venueName: "Dakshin Heritage Courtyard",
  venueNeighborhood: "Mylapore, Chennai, Tamil Nadu",
  venueAddress: "14, Luz Church Road, Mylapore, Chennai 600004",
  mapsUrl: "https://maps.google.com/?q=Mylapore+Chennai+Tamil+Nadu",
  hashtag: "#MeeraWedsKarthik",
};

export const CEREMONIES: CeremonyEvent[] = [
  {
    id: "nalangu-haldi",
    number: "01",
    title: "Nalangu & Manjal Neerattu",
    sanskritTag: "हरिद्रा · Turmeric & Laughter",
    dateLabel: "Friday, 18 February 2028",
    timeLabel: "10:00 AM – 1:30 PM",
    venueArea: "Mango-Grove Mandapam",
    description:
      "A sunlit morning of sacred turmeric, rosewater, folk songs, and playful Nalangu games beneath cascading garlands of fresh genda phool and mango leaves.",
    attire: "Turmeric Yellow, Parrot Green & Crisp Cotton-Silks",
    swatches: [
      { name: "Haldi Gold", hex: "#FACC15" },
      { name: "Mango Leaf", hex: "#16A34A" },
      { name: "Jasmine", hex: "#FEF9C3" },
    ],
    motif: "haldi",
    bgAccent: "haldi",
    startIso: "20280218T043000Z",
    endIso: "20280218T080000Z",
  },
  {
    id: "mehendi-sandhya",
    number: "02",
    title: "Mehendi & Nadaswaram Sandhya",
    sanskritTag: "संध्या राग · Twilight Melodies",
    dateLabel: "Friday, 18 February 2028",
    timeLabel: "5:30 PM – 9:30 PM",
    venueArea: "Athangudi Veranda & Courtyard",
    description:
      "As brass Kuthuvilakku lamps flicker awake at dusk, henna artists weave lotus motifs while live Nadaswaram, Carnatic fusion, and filter-kaapi tarts flow into the night.",
    attire: "Emerald Green, Peacock Teal & Festive Silks",
    swatches: [
      { name: "Banana Leaf", hex: "#15803D" },
      { name: "Peacock Teal", hex: "#0F766E" },
      { name: "Temple Gold", hex: "#F59E0B" },
    ],
    motif: "mehendi",
    bgAccent: "emerald",
    startIso: "20280218T120000Z",
    endIso: "20280218T160000Z",
  },
  {
    id: "subha-muhurtham",
    number: "03",
    title: "Kashi Yatra, Oonjal & Subha Muhurtham",
    sanskritTag: "मांगल्य तन्तुनानेन · Seven Sacred Steps",
    dateLabel: "Sunday, 20 February 2028",
    timeLabel: "8:30 AM – 12:00 PM (Muhurtham 10:18 AM)",
    venueArea: "Sri Kapaleeshwarar Stone Pavilion",
    description:
      "Beginning with the playful Kashi Yatra procession, garland exchange (Maalai Maatral), gentle Oonjal swing songs, Kanyadaanam, and the sacred Mangalya Dharanam around Agni.",
    attire: "Traditional Kanjeevaram Sarees, Madisar, Veshti & Angavastram",
    swatches: [
      { name: "Kumkum Red", hex: "#B91C1C" },
      { name: "Zari Gold", hex: "#FBBF24" },
      { name: "Sandal Ivory", hex: "#FFFBEB" },
    ],
    motif: "muhurtham",
    bgAccent: "kumkum",
    startIso: "20280220T030000Z",
    endIso: "20280220T063000Z",
  },
  {
    id: "kalyana-virundhu",
    number: "04",
    title: "Kalyana Virundhu & Starlight Reception",
    sanskritTag: "उत्सव · Feast & Celebrations",
    dateLabel: "Sunday, 20 February 2028",
    timeLabel: "7:00 PM Onwards",
    venueArea: "Banyan Colonnade & Lotus Lawn",
    description:
      "An abundant twenty-four-course banana-leaf sadya feast followed by an open-air evening of violin duets, joyous dancing, and warm wishes under strings of jasmine and marigold.",
    attire: "Rani Magenta, Royal Crimson & Evening Zari",
    swatches: [
      { name: "Kanjeevaram Rani", hex: "#A21CAF" },
      { name: "Marigold Flame", hex: "#EA580C" },
      { name: "Brass Gold", hex: "#FDE047" },
    ],
    motif: "virundhu",
    bgAccent: "magenta",
    startIso: "20280220T133000Z",
    endIso: "20280220T173000Z",
  },
];

export const STORY_MILESTONES = [
  {
    year: "Dec 2023 · Mylapore",
    title: "December Season & Filter Kaapi",
    text: "Introduced between morning kutcheris outside Kapaleeshwarar Temple over two brass tumblers of frothy degree coffee and an endless debate about Ilaiyaraaja ragas.",
  },
  {
    year: "Aug 2025 · Pondicherry",
    title: "Monsoon Walks by the Bay",
    text: "What started as shared playlists and Sunday drives along East Coast Road turned into a quiet certainty beneath monsoon skies and jasmine-scented verandas.",
  },
  {
    year: "Feb 2028 · Chennai",
    title: "Agni Sakshi & Saptapadi",
    text: "Now, surrounded by both families, temple bells, and the fragrance of turmeric and mallipoo, we step around the sacred fire as one home.",
  },
];

export const GALLERY_MOMENTS = [
  {
    src: "/invite/meera-karthik-wedding/images/hero-mandapam.jpg",
    alt: "Meera and Karthik beneath the marigold mandapam",
    caption: "Beneath the Marigold Mandapam",
    sub: "Golden hour in Mylapore",
    frame: "arch" as const,
  },
  {
    src: "/invite/meera-karthik-wedding/images/couple-jaimala.jpg",
    alt: "Exchanging fragrant jasmine and rose garlands",
    caption: "Maalai Maatral",
    sub: "Jasmine & crimson roses",
    frame: "oval" as const,
  },
  {
    src: "/invite/meera-karthik-wedding/images/ceremony-nalangu.jpg",
    alt: "Morning Haldi and Nalangu celebrations with turmeric and petals",
    caption: "Manjal & Marigold Rain",
    sub: "Morning Nalangu laughter",
    frame: "scallop" as const,
  },
  {
    src: "/invite/meera-karthik-wedding/images/ceremony-muhurtham.jpg",
    alt: "Sacred Agni fire and glowing brass kuthuvilakku oil lamps",
    caption: "Agni & Kuthuvilakku",
    sub: "The sacred Muhurtham altar",
    frame: "arch" as const,
  },
  {
    src: "/invite/meera-karthik-wedding/images/venue-courtyard.jpg",
    alt: "Heritage Chettinad courtyard pavilion with teak pillars and kolam",
    caption: "Athangudi & Kolam Courtyard",
    sub: "Dakshin Heritage Pavilion",
    frame: "oval" as const,
  },
];

export const INITIAL_BLESSINGS: BlessingEntry[] = [
  {
    id: "ashirwad-1",
    name: "Lakshmi & Sundaresan Mama",
    relation: "Bride's Maternal Aunt & Uncle · Madurai",
    attending: "yes",
    guests: 4,
    events: ["Nalangu & Manjal Neerattu", "Subha Muhurtham", "Kalyana Virundhu"],
    dietary: "Sattvic Vegetarian",
    blessing:
      "Deergha Sumangali Bhava! May Goddess Meenakshi bless Meera & Karthik with lifelong harmony, laughter, and an ever-glowing home.",
    createdAt: "24 Nov 2026",
  },
  {
    id: "ashirwad-2",
    name: "Anirudh & Kavya Krishnan",
    relation: "College Friends · Bengaluru",
    attending: "yes",
    guests: 2,
    events: ["Mehendi & Nadaswaram Sandhya", "Subha Muhurtham", "Kalyana Virundhu"],
    dietary: "No Restrictions",
    blessing:
      "Packing our brightest Kanjeevarams and dancing shoes! Cannot wait to witness Kashi Yatra and cheer the loudest during Maalai Maatral.",
    createdAt: "28 Nov 2026",
  },
  {
    id: "ashirwad-3",
    name: "Dr. Sharada Venkataraman",
    relation: "Groom's Grandmother · Thanjavur",
    attending: "yes",
    guests: 2,
    events: ["Subha Muhurtham", "Kalyana Virundhu"],
    dietary: "Jain / No Onion-Garlic",
    blessing:
      "Shubhamastu! Looking forward to tying the blessing thread and singing the traditional Oonjal melodies for my dearest Karthik and Meera.",
    createdAt: "01 Dec 2026",
  },
];
