const BASE = "/assets/garden-written-in-love";

export const weddingConfig = {
  couple: {
    bride: "Diya",
    groom: "Rohan",
    displayNames: "Diya & Rohan",
  },

  weddingDate: "2027-04-18",
  weddingDateDisplay: "18 April 2027",
  locationDisplay: "Garden Estate, Bengaluru",

  knotOpening: {
    topLine: "Some stories are written in the stars...",
    bottomLine: "Others are tied together by love.",
    actionLabel: "Unravel our little story",
    revealedPrefix: "With love and joy, we invite you to celebrate",
    revealedEvent: "THE WEDDING CELEBRATION",
    enterGardenLabel: "Step into our garden",
  },

  hero: {
    annotation: "Two hearts, one beautiful beginning.",
    overline: "A Garden Written in Love",
  },

  story: {
    overline: "THE STORY",
    headline: "A Love Letter in Fragments",
    intro:
      "Editable introduction — a quiet collection of moments, handwritten notes, and shared afternoons that grew into forever.",
    annotation: "pressed between pages, 2027",
    fragments: [
      {
        id: "frag-1",
        roman: "i.",
        heading: "Where It Began",
        text: "Add editable story fragment here — a first conversation over tea, a shared laugh, and an afternoon that passed far too quickly.",
      },
      {
        id: "frag-2",
        roman: "ii.",
        heading: "Growing Together",
        text: "Add editable story fragment here — seasons of quiet support, handwritten postcards, and finding home in small everyday rituals.",
      },
      {
        id: "frag-3",
        roman: "iii.",
        heading: "The Quiet Promise",
        text: "Add editable story fragment here — beneath a flowering garden arch, choosing one another for all the seasons still to come.",
      },
    ],
  },

  celebrations: [
    {
      id: "haldi",
      name: "Haldi",
      subtitle: "Buttercream & Marigold",
      date: "2027-04-17",
      dateDisplay: "Saturday, 17 April 2027",
      time: "10:00 AM",
      startIso: "20270417T043000Z",
      endIso: "20270417T073000Z",
      venue: "Sunlit Lawn, Garden Estate",
      address: "Editable Venue Address, City",
      description:
        "Morning warmth, turmeric blessings, and soft yellow florals in the open courtyard.",
      dressCode: "Buttercream, Soft Yellow & Ivory",
      paletteBg: "bg-garden-buttercream",
      mapsUrl: "",
    },
    {
      id: "mehendi",
      name: "Mehendi",
      subtitle: "Sage & Blush Afternoon",
      date: "2027-04-17",
      dateDisplay: "Saturday, 17 April 2027",
      time: "03:30 PM",
      startIso: "20270417T100000Z",
      endIso: "20270417T133000Z",
      venue: "Botanical Conservatory",
      address: "Editable Venue Address, City",
      description:
        "Intricate henna artistry, acoustic strings, and delicate garden blooms.",
      dressCode: "Sage Green & Blush Pink",
      paletteBg: "bg-garden-sage/45",
      mapsUrl: "",
    },
    {
      id: "sangeet",
      name: "Sangeet",
      subtitle: "Powder Blue & Lavender Dusk",
      date: "2027-04-17",
      dateDisplay: "Saturday, 17 April 2027",
      time: "07:30 PM",
      startIso: "20270417T140000Z",
      endIso: "20270417T180000Z",
      venue: "Glasshouse Pavilion",
      address: "Editable Venue Address, City",
      description:
        "Twilight melodies, family dances, and lantern light under pastel skies.",
      dressCode: "Powder Blue, Lavender & Mist",
      paletteBg: "bg-garden-powder/55",
      mapsUrl: "",
    },
    {
      id: "wedding",
      name: "Wedding Ceremony",
      subtitle: "Pearl Ivory & White Lilies",
      date: "2027-04-18",
      dateDisplay: "Sunday, 18 April 2027",
      time: "10:30 AM",
      startIso: "20270418T050000Z",
      endIso: "20270418T090000Z",
      venue: "The Lily Arch Courtyard",
      address: "Editable Venue Address, City",
      description:
        "Sacred vows beneath white lilies and carved limestone arches, surrounded by loved ones.",
      dressCode: "Pastel Heritage Attire",
      paletteBg: "bg-garden-ivory",
      mapsUrl: "",
    },
  ],

  couplePortrait: {
    caption: "In a quiet corner of the garden, two lives bloomed into one.",
  },

  countdown: {
    overline: "THE DATE",
    targetIso: "2027-04-18T10:30:00+05:30",
    pastMessage: "Our forever has begun.",
  },

  guestbook: {
    overline: "LEAVE A LITTLE LOVE",
    heading: "Notes for the Couple",
    subtitle:
      "Pen a blessing for Diya & Rohan. Connect your backend endpoint in weddingConfig.js to store guestbook notes.",
    endpointUrl: "",
    sampleNotes: [
      {
        id: "n-1",
        author: "Editable Family Note",
        text: "Wishing you both a lifetime of gentle mornings, laughter, and blooming gardens.",
      },
      {
        id: "n-2",
        author: "Editable Friend Note",
        text: "Cannot wait to celebrate your love story under the pastel arches!",
      },
    ],
  },

  rsvp: {
    overline: "RSVP",
    heading: "Will You Join Us in the Garden?",
    subtitle:
      "Configure your RSVP endpoint in weddingConfig.js or leave blank to send a prefilled WhatsApp reply.",
    endpointUrl: "",
    whatsappNumber: "919876543210",
  },

  venue: {
    name: "Editable Garden Venue Name",
    address: "Editable Street Address, City, PIN",
    mapsUrl: "https://maps.google.com",
  },

  footer: {
    thankYou:
      "Thank you for walking through our garden and being part of our forever.",
    familyLine: "With love from both our families",
  },

  social: {
    hashtag: "#DiyaAndRohan2027",
  },

  music: {
    enabledByDefault: false,
    audioSrc: "",
  },

  assets: {
    gardenHero: `${BASE}/garden-hero.webp`,
    lovebirdsIllustration: `${BASE}/lovebirds-illustration.webp`,
    lilyBotanical: `${BASE}/lily-botanical.webp`,
    romanticArch: `${BASE}/romantic-arch.webp`,
    floralCorners: `${BASE}/floral-corners.webp`,
    gardenLetter: `${BASE}/garden-letter.webp`,
    gardenPathway: `${BASE}/garden-pathway.webp`,
    paperTexture: `${BASE}/paper-texture.webp`,
    indianCouplePastel: `${BASE}/indian-couple-pastel.webp`,
  },
};
