const ASSET_BASE = "/assets/aaiyeji%2011";

export const weddingConfig = {
  couple: {
    bride: "Ananya",
    brideFull: "Ananya Deshpande",
    groom: "Devdatta",
    groomFull: "Devdatta Kulkarni",
    displayNames: "Ananya & Devdatta",
    marathiBlessing: "॥ श्री गणेशाय नमः ॥",
    marathiSubtitle: "शुभ मंगल सावधान",
  },

  weddingDate: "2027-02-14",
  weddingDateDisplay: "14 February 2027",
  city: "Pune, Maharashtra",

  welcomeMessage:
    "With the blessings of our elders and the warmth of our families, we invite you into our illustrated chapter of forever.",

  opening: {
    sanskritLine: "॥ वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ ॥",
    title: "A Royal Invitation",
    subtitle: "Tap the wax seal to unseal the letter",
    skipLabel: "Skip Intro",
  },

  hero: {
    overline: "Together with their families",
    invitationLine: "Request the honour of your gracious presence at their Shubh Vivah",
    scrollHint: "Scroll to begin the tale",
  },

  story: {
    overline: "Chapter I · Our Story",
    title: "Two Paths, One Courtyard",
    introduction:
      "Add couple story introduction here — a quiet beginning rooted in shared conversations, warm chai, and timeless Maharashtrian grace.",
    howWeMet:
      "Add how they met here — a serendipitous afternoon that turned a fleeting introduction into an effortless friendship.",
    journey:
      "Add their journey here — seasons of laughter, thoughtful letters, and growing together across miles and milestones.",
    engagement:
      "Add engagement details here — amidst marigold garlands, ancestral blessings, and the gentle chime of temple bells.",
    coupleMessage:
      "“We cannot wait to welcome you under the brass lamps and mogra vines as we begin our forever.”",
  },

  events: [
    {
      id: "haldi",
      name: "Haldi",
      marathiLabel: "हळद समारंभ",
      date: "2027-02-13",
      dateDisplay: "Saturday, 13 February 2027",
      time: "10:00 AM",
      startIso: "20270213T043000Z",
      endIso: "20270213T073000Z",
      venue: "Courtyard Pavilion, Heritage Wada",
      address: "Venue Address, Pune, Maharashtra",
      dressCode: "Mustard Yellow & Ivory",
      description:
        "Morning sunlight, turmeric blessings, brass urlis, and folk songs in the open courtyard.",
      image: `${ASSET_BASE}/event-haldi.webp`,
    },
    {
      id: "sangeet",
      name: "Sangeet",
      marathiLabel: "संगीत संध्या",
      date: "2027-02-13",
      dateDisplay: "Saturday, 13 February 2027",
      time: "07:00 PM",
      startIso: "20270213T133000Z",
      endIso: "20270213T173000Z",
      venue: "Darbar Hall, Heritage Wada",
      address: "Venue Address, Pune, Maharashtra",
      dressCode: "Plum, Emerald & Antique Gold",
      description:
        "An evening of classical melodies, family dances, and lantern-lit celebrations beneath carved arches.",
      image: `${ASSET_BASE}/event-sangeet.webp`,
    },
    {
      id: "wedding",
      name: "Wedding Ceremony",
      marathiLabel: "शुभ विवाह",
      date: "2027-02-14",
      dateDisplay: "Sunday, 14 February 2027",
      time: "11:00 AM",
      startIso: "20270214T053000Z",
      endIso: "20270214T093000Z",
      venue: "Main Mandap, Heritage Wada",
      address: "Venue Address, Pune, Maharashtra",
      dressCode: "Traditional Paithani & Peshwa Attire",
      description:
        "Sacred mangalashtakas, antarpat, and seven promises under a canopy of fresh mogra and marigolds.",
      image: `${ASSET_BASE}/event-mandap.webp`,
    },
  ],

  venue: {
    overline: "Chapter III · The Setting",
    title: "The Heritage Wada",
    name: "Venue Name Placeholder",
    address: "Complete Venue Address, Sadashiv Peth, Pune, Maharashtra 411030",
    mapsUrl: "https://maps.google.com/?q=Pune+Maharashtra",
    travelInstructions:
      "Add travel instructions here — 25 minutes from Pune International Airport and 15 minutes from Pune Junction Railway Station. Valet parking is available at the main arched gate.",
    image: `${ASSET_BASE}/heritage-palace.webp`,
  },

  // Drop actual couple photos here later; when empty, the illustrated gallery is shown.
  gallery: [],

  illustratedGallery: [
    {
      id: "ill-1",
      title: "The Carved Courtyard",
      subtitle: "Peshwa-era stonework & lantern light",
      image: `${ASSET_BASE}/palace-courtyard.webp`,
      span: "tall",
    },
    {
      id: "ill-2",
      title: "The Bride’s Grace",
      subtitle: "Nauvari folds, nath & mogra gajra",
      image: `${ASSET_BASE}/bride-illustration.webp`,
      span: "normal",
    },
    {
      id: "ill-3",
      title: "The Groom’s Poise",
      subtitle: "Pheta, pearls & embroidered shawl",
      image: `${ASSET_BASE}/groom-illustration.webp`,
      span: "normal",
    },
    {
      id: "ill-4",
      title: "The Royal Garden",
      subtitle: "Dusk over the heritage lawns",
      image: `${ASSET_BASE}/palace-garden.webp`,
      span: "wide",
    },
  ],

  closing: {
    overline: "The Final Page",
    thankYouTitle: "With Heartfelt Gratitude",
    thankYouBody:
      "Your presence, prayers, and blessings are the finest gift we could ask for as we step into our new life together.",
    finalInviteLine: "Come celebrate with us in Pune",
    signature: "With love, Ananya & Devdatta",
  },

  music: {
    enabledByDefault: false,
    audioSrc: "",
    label: "Classical Shehnai",
  },

  rsvp: {
    enabled: false,
    whatsappNumber: "919876543210",
  },

  assets: {
    heroBackground: `${ASSET_BASE}/hero-background.webp`,
    invitationEnvelope: `${ASSET_BASE}/invitation-envelope.webp`,
    ornamentalFrame: `${ASSET_BASE}/ornamental-frame.webp`,
    brideIllustration: `${ASSET_BASE}/bride-illustration.webp`,
    groomIllustration: `${ASSET_BASE}/groom-illustration.webp`,
    weddingCoupleHero: `${ASSET_BASE}/wedding-couple-hero.webp`,
    heritagePalace: `${ASSET_BASE}/heritage-palace.webp`,
    palaceCourtyard: `${ASSET_BASE}/palace-courtyard.webp`,
    peacockOrnament: `${ASSET_BASE}/peacock-ornament.webp`,
    mograVines: `${ASSET_BASE}/mogra-vines.webp`,
    palaceGarden: `${ASSET_BASE}/palace-garden.webp`,
    textureIvory: `${ASSET_BASE}/texture-ivory.webp`,
  },
};
