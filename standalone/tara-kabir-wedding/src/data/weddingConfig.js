const BASE = "/assets/royal-love-affair";

export const weddingConfig = {
  couple: {
    bride: "Tara",
    groom: "Kabir",
    displayNames: "Tara & Kabir",
    monogram: "T & K",
  },

  weddingDate: "2027-11-28",
  weddingDateDisplay: "28 November 2027",
  cityState: "Udaipur, Rajasthan",

  families: {
    brideParents: "Meenakshi & Devraj Singhania",
    groomParents: "Nandini & Raghavendra Rathore",
    footerLine: "Hosted with love by the Singhania & Rathore Families",
  },

  opening: {
    title: "A Royal Invitation",
    subtitle: "Some stories are too beautiful to be told just once.",
    enterLine: "Enter the world of Tara & Kabir.",
    ctaLabel: "OPEN YOUR INVITATION",
    skipLabel: "Skip Intro",
    revealedMessage:
      "By the shimmering waters of Lake Pichola, a royal chapter awaits you.",
  },

  scratchCard: {
    heading: "A Little Secret for You",
    supporting:
      "Every royal invitation comes with a little surprise. Scratch to discover yours.",
    instruction: "Scratch here to reveal",
    secretMessage:
      "We've saved a special place for you in our forever story. Can't wait to celebrate together!",
    resetLabel: "Scratch Again",
  },

  hero: {
    overline: "Two Souls. One Royal Story.",
    invitationLine:
      "Together with our families, we invite you to celebrate the beginning of forever.",
    scrollLabel: "Explore the Chronicle",
  },

  storyChapters: [
    {
      chapter: "Chapter I",
      title: "The First Encounter",
      story:
        "Add your story here — a chance meeting over sunlit tea and quiet conversation that neither of us expected to linger.",
      annotation: "Autumn, 2023",
      image: `${BASE}/bride-editorial.webp`,
    },
    {
      chapter: "Chapter II",
      title: "The Unexpected Friendship",
      story:
        "Add your story here — shared books, late-evening walks, and discovering how effortless every moment felt together.",
      annotation: "Written in ink & laughter",
      image: `${BASE}/groom-editorial.webp`,
    },
    {
      chapter: "Chapter III",
      title: "The Moment We Knew",
      story:
        "Add your story here — watching the evening light settle over the water and realizing home was a person, not a place.",
      annotation: "By the lake",
      image: `${BASE}/lake-pichola-romance.webp`,
    },
    {
      chapter: "Chapter IV",
      title: "The Beginning of Forever",
      story:
        "Add your story here — surrounded by family blessings, heritage arches, and a promise meant to last a lifetime.",
      annotation: "Udaipur, 2027",
      image: `${BASE}/couple-palace.webp`,
    },
  ],

  events: [
    {
      id: "haldi",
      name: "THE HALDI",
      subtitle: "A GOLDEN MORNING",
      date: "2027-11-27",
      dateDisplay: "Saturday, 27 November 2027",
      time: "10:00 AM",
      startIso: "20271127T043000Z",
      endIso: "20271127T073000Z",
      venue: "Zenana Courtyard, Palace Grounds",
      description:
        "Muted marigold, ivory linen, soft morning sunlight, and joyful turmeric blessings.",
      dressCode: "Ivory, Champagne & Soft Marigold",
      mapNote: "East Pavilion overlooking the lily courtyard",
      mapX: 28,
      mapY: 42,
      image: `${BASE}/haldi-celebration.webp`,
    },
    {
      id: "mehendi",
      name: "THE MEHENDI",
      subtitle: "AN AFTERNOON IN BLOOM",
      date: "2027-11-27",
      dateDisplay: "Saturday, 27 November 2027",
      time: "03:30 PM",
      startIso: "20271127T100000Z",
      endIso: "20271127T133000Z",
      venue: "Champa Garden Terrace",
      description:
        "Sage foliage, dusty rose blooms, intricate henna artistry, and acoustic melodies.",
      dressCode: "Muted Sage, Dusty Rose & Pastels",
      mapNote: "Terrace gardens beside the marble fountain",
      mapX: 52,
      mapY: 32,
      image: `${BASE}/mehendi-celebration.webp`,
    },
    {
      id: "sangeet",
      name: "THE SANGEET",
      subtitle: "AN EVENING OF GRANDEUR",
      date: "2027-11-27",
      dateDisplay: "Saturday, 27 November 2027",
      time: "08:00 PM",
      startIso: "20271127T143000Z",
      endIso: "20271127T183000Z",
      venue: "Durbar Hall, Heritage Palace",
      description:
        "Champagne draping, warm candlelight, carved palace arches, and an evening of music and dance.",
      dressCode: "Champagne Gold & Deep Wine",
      mapNote: "Grand Staircase to the Upper Durbar Hall",
      mapX: 70,
      mapY: 50,
      image: `${BASE}/sangeet-celebration.webp`,
    },
    {
      id: "wedding",
      name: "THE WEDDING",
      subtitle: "THE PROMISE OF FOREVER",
      date: "2027-11-28",
      dateDisplay: "Sunday, 28 November 2027",
      time: "04:30 PM Baraat · 6:00 PM Pheras",
      startIso: "20271128T110000Z",
      endIso: "20271128T163000Z",
      venue: "Lake Pichola Mandap Pavilion",
      description:
        "Ivory jasmine, antique brass, traditional mandap, and vows as twilight settles over the lake.",
      dressCode: "Royal Heritage Couture",
      mapNote: "Lakeside Promenade Pier on Lake Pichola",
      mapX: 44,
      mapY: 70,
      image: `${BASE}/royal-mandap.webp`,
    },
  ],

  gallery: [
    {
      id: "gal-1",
      src: `${BASE}/lake-pichola-romance.webp`,
      caption: "Golden hour along Lake Pichola",
      note: "Where time slowed down",
      span: "wide",
    },
    {
      id: "gal-2",
      src: `${BASE}/jharokha-details.webp`,
      caption: "Carved sandstone jharokhas",
      note: "Udaipur heritage",
      span: "tall",
    },
    {
      id: "gal-3",
      src: `${BASE}/royal-table-details.webp`,
      caption: "Champagne stationery & antique brass",
      note: "Curated details",
      span: "normal",
    },
    {
      id: "gal-4",
      src: `${BASE}/palace-architecture.webp`,
      caption: "Courtyard arches at dawn",
      note: "Silent grandeur",
      span: "normal",
    },
    {
      id: "gal-5",
      src: `${BASE}/couple-palace.webp`,
      caption: "A quiet moment in the palace colonnade",
      note: "Forever begins",
      span: "wide",
    },
  ],

  hiddenMemory: {
    heading: "There's One More Secret...",
    supporting: "Some memories are too special to leave untold.",
    buttonLabel: "Turn the Golden Key",
    caption:
      "“Our favourite photograph from the day we walked these palace steps and knew this was where we wanted everyone we love.”",
    image: `${BASE}/couple-palace.webp`,
  },

  venue: {
    overline: "The Royal Address",
    name: "Heritage Palace Venue (Placeholder)",
    address: "Lake Pichola Promenade, Udaipur, Rajasthan 313001",
    dateLine: "27 – 28 November 2027",
    mapsUrl: "https://maps.google.com/?q=Lake+Pichola+Udaipur+Rajasthan",
    image: `${BASE}/palace-architecture.webp`,
  },

  rsvp: {
    heading: "Will You Join Our Celebration?",
    subtitle:
      "Kindly enter your name in our royal guest register. Submitting opens a prefilled WhatsApp confirmation directly to our family host.",
    whatsappNumber: "919876543210",
    // Optional: set a Google Apps Script / Formspree endpoint URL to POST JSON instead of WhatsApp
    endpointUrl: "",
  },

  closing: {
    line1: "And so, our next chapter begins...",
    line2:
      "With love, laughter and a lifetime of memories, we cannot wait to celebrate with you.",
  },

  countdown: {
    targetIso: "2027-11-28T16:30:00+05:30",
  },

  musicUrl: "",

  socialLinks: {
    hashtag: "#TaraAndKabir2027",
  },

  assets: {
    udaipurHero: `${BASE}/udaipur-hero.webp`,
    royalInvitation: `${BASE}/royal-invitation.webp`,
    palaceArchitecture: `${BASE}/palace-architecture.webp`,
    brideEditorial: `${BASE}/bride-editorial.webp`,
    groomEditorial: `${BASE}/groom-editorial.webp`,
    couplePalace: `${BASE}/couple-palace.webp`,
    lakePicholaRomance: `${BASE}/lake-pichola-romance.webp`,
    haldiCelebration: `${BASE}/haldi-celebration.webp`,
    mehendiCelebration: `${BASE}/mehendi-celebration.webp`,
    sangeetCelebration: `${BASE}/sangeet-celebration.webp`,
    royalMandap: `${BASE}/royal-mandap.webp`,
    royalTableDetails: `${BASE}/royal-table-details.webp`,
    jharokhaDetails: `${BASE}/jharokha-details.webp`,
    palaceEvening: `${BASE}/palace-evening.webp`,
    champagneTexture: `${BASE}/champagne-texture.webp`,
  },
};
