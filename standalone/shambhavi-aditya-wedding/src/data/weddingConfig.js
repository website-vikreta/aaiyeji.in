const BASE = "/assets/crimson-affair";

export const weddingConfig = {
  couple: {
    bride: "Shambhavi",
    groom: "Aditya",
    displayNames: "Shambhavi & Aditya",
  },

  weddingDate: "2027-11-14",
  weddingDateDisplay: "14 November 2027",
  editorialIssue: "THE CRIMSON AFFAIR · ISSUE 2027",

  welcomeMessage:
    "A celebration of love, heritage, and timeless devotion — told in candlelight and crimson.",

  opening: {
    overline: "A CELEBRATION OF LOVE",
    ctaLabel: "ENTER THE CELEBRATION",
    skipLabel: "Skip",
  },

  hero: {
    subtitle: "An intimate celebration of heritage, devotion, and forever.",
    scrollLabel: "Scroll",
  },

  story: {
    overline: "CHAPTER I · THE STORY",
    headline: "A Love Told in Quiet Glances",
    introduction:
      "Add couple story introduction here — two lives, one shared rhythm, and a celebration crafted for the people they cherish most.",
    howWeMet:
      "Add how they met here — a fleeting moment that lingered long after the evening ended.",
    journey:
      "Add their journey here — seasons of laughter, shared dreams, and building a life together.",
    engagement:
      "Add engagement story here — a quiet promise made under warm amber light, surrounded by family blessings.",
    quote:
      "“Some stories are written in ink; ours was always meant to be lived in crimson and gold.”",
    guestMessage:
      "Add your personal message to guests here — thank you for travelling from near and far to stand beside us.",
  },

  bridalEdit: {
    overline: "CHAPTER II · THE BRIDAL EDIT",
    titles: [
      "THE ART OF BEING A BRIDE",
      "A THOUSAND LITTLE DETAILS",
      "DRESSED IN FOREVER",
    ],
    captions: [
      "Heirloom kundan, antique gold, and generations of grace.",
      "Beneath the crimson veil, every fold carries a blessing.",
      "Mehendi-stained palms and quiet anticipation before the pheras.",
      "Velvet petals in deep burgundy — an ode to timeless romance.",
    ],
  },

  events: [
    {
      id: "haldi",
      chapterNumber: "01",
      name: "HALDI",
      subtitle: "THE GOLDEN HOUR",
      date: "2027-11-13",
      dateDisplay: "13 November 2027",
      time: "10:00 AM",
      startIso: "20271113T043000Z",
      endIso: "20271113T073000Z",
      venue: "Venue Name Placeholder",
      address: "Venue Address Placeholder",
      dressCode: "Warm Amber, Mustard & Ivory",
      description:
        "Morning sunlight, turmeric rituals, marigold petals, and acoustic folk melodies in the courtyard.",
      image: `${BASE}/haldi-editorial.webp`,
    },
    {
      id: "sangeet",
      chapterNumber: "02",
      name: "SANGEET",
      subtitle: "AFTER DARK",
      date: "2027-11-13",
      dateDisplay: "13 November 2027",
      time: "07:30 PM",
      startIso: "20271113T140000Z",
      endIso: "20271113T180000Z",
      venue: "Venue Name Placeholder",
      address: "Venue Address Placeholder",
      dressCode: "Deep Burgundy, Obsidian & Gold",
      description:
        "Candlelight, velvet drapes, champagne toasts, and an unforgettable night of music and dance.",
      image: `${BASE}/sangeet-afterdark.webp`,
    },
    {
      id: "wedding",
      chapterNumber: "03",
      name: "THE WEDDING",
      subtitle: "FOREVER BEGINS",
      date: "2027-11-14",
      dateDisplay: "14 November 2027",
      time: "11:00 AM",
      startIso: "20271114T053000Z",
      endIso: "20271114T093000Z",
      venue: "Venue Name Placeholder",
      address: "Venue Address Placeholder",
      dressCode: "Traditional Indian Couture",
      description:
        "Sacred vows beneath the mandap, antique gold heirlooms, and two families uniting as one.",
      image: `${BASE}/wedding-mandap.webp`,
    },
  ],

  venue: {
    overline: "CHAPTER IV · THE SETTING",
    title: "The Venue",
    name: "Venue Name Placeholder",
    address: "Complete Venue Address Placeholder, City, State, PIN",
    dateTimeSummary: "13 – 14 November 2027 · Ceremonies commence at 10:00 AM",
    mapsUrl: "https://maps.google.com",
    travelInfo:
      "Add airport, railway, and arrival instructions here. Chauffeur and valet assistance will be available at the main entrance.",
  },

  closing: {
    headline: "AND SO, OUR FOREVER BEGINS.",
    thankYou:
      "Thank you for being part of our story, our laughter, and the beginning of our forever.",
  },

  gallery: [],

  music: {
    enabledByDefault: false,
    audioSrc: "",
    label: "Editorial Score",
  },

  rsvp: {
    enabled: false,
    whatsappNumber: "919876543210",
  },

  assets: {
    heroEditorial: `${BASE}/hero-editorial.webp`,
    invitationCover: `${BASE}/invitation-cover.webp`,
    bridalJewellery: `${BASE}/bridal-jewellery.webp`,
    bridalVeil: `${BASE}/bridal-veil.webp`,
    bridePortrait: `${BASE}/bride-portrait.webp`,
    groomEditorial: `${BASE}/groom-editorial.webp`,
    coupleCinematic: `${BASE}/couple-cinematic.webp`,
    haldiEditorial: `${BASE}/haldi-editorial.webp`,
    sangeetAfterdark: `${BASE}/sangeet-afterdark.webp`,
    weddingMandap: `${BASE}/wedding-mandap.webp`,
    bridalHands: `${BASE}/bridal-hands.webp`,
    heritageVenue: `${BASE}/heritage-venue.webp`,
    candlelitCorridor: `${BASE}/candlelit-corridor.webp`,
    crimsonRoses: `${BASE}/crimson-roses.webp`,
    burgundyTexture: `${BASE}/burgundy-texture.webp`,
  },
};
