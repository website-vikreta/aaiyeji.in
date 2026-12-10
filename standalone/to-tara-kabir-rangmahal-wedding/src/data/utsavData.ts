export interface UtsavEvent {
  id: string;
  name: string;
  hindiLabel: string;
  date: string;
  dateDisplay: string;
  time: string;
  startIso: string;
  endIso: string;
  venue: string;
  address: string;
  dressCode: string;
  description: string;
  accentColor: string;
  sceneImage: string;
  motifImage: string;
}

export interface GalleryPlate {
  id: string;
  title: string;
  subtitle: string;
  caption: string;
  image: string;
  span: "wide" | "normal";
}

export interface RsvpWish {
  id: string;
  name: string;
  side: "Bride · Suryavanshi" | "Groom · Rathore" | "Friends & Guests";
  attending: "yes" | "no";
  guests: number;
  ceremonies: string[];
  blessing: string;
  createdAt: string;
}

export const UTSAV_DATA = {
  couple: {
    bride: "Tara",
    brideFull: "Tara Suryavanshi",
    brideParents: "Daughter of Smt. Nandita & Kunwar Pratap Suryavanshi",
    groom: "Kabir",
    groomFull: "Kabir Rathore",
    groomParents: "Son of Smt. Gayatri & Col. Rajveer Rathore",
    displayNames: "Tara & Kabir",
    marathiBlessing: "॥ श्री गणेशाय नमः ॥",
    subtitle: "शुभ विवाह · उदयपुर",
  },
  weddingDate: "2027-03-07",
  weddingDateDisplay: "6–7 March 2027",
  city: "Udaipur, Rajasthan",
  opening: {
    invocation: "॥ मंगलम भगवान विष्णुः मंगलम गरुड़ध्वजः ॥",
    ctaLabel: "Open Invitation",
    skipLabel: "Skip Intro",
    hint: "A sunlit celebration of love & colour awaits",
  },
  hero: {
    overline: "With Joy & Blessings of Both Families",
    invitationLine:
      "Invite you to step into a golden Udaipur weekend of bougainvillea courtyards, twilight ragas, and lakeside pheras.",
    scrollHint: "Begin the Celebration",
  },
  story: {
    overline: "Chapter I · Our Story",
    title: "Painted in Sunsets & Laughter",
    intro:
      "Every love story has its favourite colour — ours began in the warm amber glow of a winter afternoon overlooking Lake Pichola.",
    firstChapterTitle: "By the Marble Jharokha",
    firstChapterBody:
      "What started as a shared umbrella during a surprise Udaipur drizzle turned into three hours of masala chai, old film songs, and effortless conversation.",
    secondChapterTitle: "Miles & Milestones",
    secondChapterBody:
      "From spontaneous road trips across Rajasthan to quiet Sunday mornings sketching future homes, every season brought brighter warmth to our lives.",
    quote:
      "“Come dressed in joy and bright hues — we cannot wait to dance beneath the marigold canopies with the people we love most.”",
  },
  events: [
    {
      id: "mehendi",
      name: "Mehendi & Dholak",
      hindiLabel: "मेहंदी एवं ढोलक",
      date: "2027-03-06",
      dateDisplay: "Saturday, 6 March 2027",
      time: "12:30 PM",
      startIso: "20270306T070000Z",
      endIso: "20270306T103000Z",
      venue: "Bougainvillea Terrace, Rangmahal Palace",
      address: "Lake Pichola Banks, Udaipur",
      dressCode: "Vibrant Coral, Fuchsia & Parrot Green",
      description:
        "Breezy afternoon folk beats on the dholak, intricate henna artistry overlooking the lake boats, and chilled rose thandai under sandstone arches.",
      accentColor: "#C2185B",
      sceneImage: "/images/arch-lake-palace.webp",
      motifImage: "/images/motif-mehendi.webp",
    },
    {
      id: "haldi",
      name: "Haldi Utsav",
      hindiLabel: "हल्दी उत्सव",
      date: "2027-03-06",
      dateDisplay: "Saturday, 6 March 2027",
      time: "04:00 PM",
      startIso: "20270306T103000Z",
      endIso: "20270306T130000Z",
      venue: "Surya Courtyard, Rangmahal Palace",
      address: "Lake Pichola Banks, Udaipur",
      dressCode: "Marigold Yellow, Tangerine & Ivory",
      description:
        "Golden turmeric blessings, showers of fresh marigold petals, brass urlis brimming with jasmine, and joyful sunlit revelry.",
      accentColor: "#EE9B00",
      sceneImage: "/images/palace-mandap-courtyard.webp",
      motifImage: "/images/motif-haldi.webp",
    },
    {
      id: "sangeet",
      name: "Sangeet Mehfil",
      hindiLabel: "संगीत महफ़िल",
      date: "2027-03-06",
      dateDisplay: "Saturday, 6 March 2027",
      time: "08:00 PM",
      startIso: "20270306T143000Z",
      endIso: "20270306T183000Z",
      venue: "Chandani Bagh Lawns, Rangmahal Palace",
      address: "Lake Pichola Banks, Udaipur",
      dressCode: "Peacock Teal, Jewel Indigo & Shimmer Gold",
      description:
        "Under ancient trees draped in glowing brass lanterns, sitar strings give way to celebratory family performances and dancing till midnight.",
      accentColor: "#0B6E6E",
      sceneImage: "/images/starry-lantern-garden.webp",
      motifImage: "/images/motif-sangeet.webp",
    },
    {
      id: "vivah",
      name: "Shubh Vivah",
      hindiLabel: "शुभ विवाह एवं फेरे",
      date: "2027-03-07",
      dateDisplay: "Sunday, 7 March 2027",
      time: "04:45 PM",
      startIso: "20270307T111500Z",
      endIso: "20270307T153000Z",
      venue: "Lakeside Floral Mandap, Rangmahal Palace",
      address: "Lake Pichola Banks, Udaipur",
      dressCode: "Regal Crimson, Saffron & Heritage Silks",
      description:
        "A royal baraat welcome followed by sunset varmala and seven sacred pheras around the glowing havan fire right beside the shimmering lake.",
      accentColor: "#E04826",
      sceneImage: "/images/floral-mandap-pavilion.webp",
      motifImage: "/images/motif-havan.webp",
    },
  ] satisfies UtsavEvent[],
  venue: {
    overline: "Chapter III · The Palace Setting",
    title: "Rangmahal Lake Palace",
    subtitle: "Pichola Waterfront · Udaipur",
    address: "Ambrai Ghat Road, Old City Waterfront, Udaipur, Rajasthan 313001",
    mapsUrl: "https://maps.google.com/?q=Lake+Pichola+Udaipur+Rajasthan",
    arrivalNote:
      "40 minutes from Maharana Pratap Airport (UDR) and 15 minutes from Udaipur City Station. Ceremonial boat transfers depart every 20 minutes from the City Jetty.",
  },
  gallery: [
    {
      id: "gal-1",
      title: "Golden Hour Vows",
      subtitle: "Sunset Chhatri Embrace",
      caption:
        "Tara & Kabir framed by sandstone domes as the evening sun dips behind the Aravalli hills.",
      image: "/images/hero-sunset-couple.webp",
      span: "wide",
    },
    {
      id: "gal-2",
      title: "Portrait of Joy",
      subtitle: "Hand-Painted Couple Character Art",
      caption:
        "Captured in warm watercolours — embroidered crimson lehenga, ivory sherwani, and joyful glances.",
      image: "/images/couple-portrait-arch.webp",
      span: "normal",
    },
    {
      id: "gal-3",
      title: "The Sunset Courtyard",
      subtitle: "Marigold Drapes & Rangoli",
      caption:
        "Carved pillars wrapped in fresh mogra and marigold beside our courtyard rangoli.",
      image: "/images/palace-mandap-courtyard.webp",
      span: "normal",
    },
    {
      id: "gal-4",
      title: "Pichola Floral Mandap",
      subtitle: "Beside the Lotus Lake",
      caption:
        "Our open-air mandap pavilion crowned in pink bougainvillea and brass bells.",
      image: "/images/floral-mandap-pavilion.webp",
      span: "wide",
    },
  ] satisfies GalleryPlate[],
  closing: {
    overline: "The Final Chapter",
    title: "See You in the City of Lakes",
    body: "Bring your brightest smiles, dancing shoes, and warmest blessings as we celebrate two days of colour, music, and forever.",
    signature: "With love & vibrant joy, Tara & Kabir",
  },
};

export const INITIAL_WISHES: RsvpWish[] = [
  {
    id: "w-1",
    name: "Meenakshi & Vikramaditya Singhania",
    side: "Bride · Suryavanshi",
    attending: "yes",
    guests: 3,
    ceremonies: ["Mehendi & Dholak", "Haldi Utsav", "Sangeet Mehfil", "Shubh Vivah"],
    blessing:
      "Counting down the days to Lake Pichola sunsets, dholak beats, and celebrating our darling Tara & Kabir!",
    createdAt: "2026-12-01T10:00:00.000Z",
  },
  {
    id: "w-2",
    name: "Devika & Siddhant Mehra",
    side: "Groom · Rathore",
    attending: "yes",
    guests: 2,
    ceremonies: ["Sangeet Mehfil", "Shubh Vivah"],
    blessing:
      "Already practising our Sangeet choreography! Wishing you both a marriage full of laughter and colour.",
    createdAt: "2026-12-02T16:25:00.000Z",
  },
];
