export interface WeddingEvent {
  id: string;
  name: string;
  marathiLabel: string;
  date: string;
  dateDisplay: string;
  time: string;
  startIso: string;
  endIso: string;
  venue: string;
  address: string;
  dressCode: string;
  description: string;
  artKey: "haldi" | "sangeet" | "wedding";
}

export interface GalleryVignette {
  id: string;
  title: string;
  subtitle: string;
  caption: string;
  artKey: "courtyard" | "bride" | "groom" | "garden";
  span: "tall" | "normal" | "wide";
}

export interface RsvpBlessing {
  id: string;
  name: string;
  side: "Bride · Deshmukh" | "Groom · Joshi" | "Friends & Guests";
  attending: "yes" | "no";
  guests: number;
  ceremonies: string[];
  blessing: string;
  createdAt: string;
}

export const WEDDING_DATA = {
  couple: {
    bride: "Meera",
    brideFull: "Meera Deshmukh",
    brideParents: "Daughter of Smt. Vasudha & Shri Arvind Deshmukh",
    groom: "Siddharth",
    groomFull: "Siddharth Joshi",
    groomParents: "Son of Smt. Sunanda & Shri Milind Joshi",
    displayNames: "Meera & Siddharth",
    monogram: "M · S",
    marathiBlessing: "॥ श्री गणेशाय नमः ॥",
    marathiSubtitle: "शुभ मंगल सावधान",
  },
  weddingDate: "2027-02-14",
  weddingDateDisplay: "14 February 2027",
  city: "Pune, Maharashtra",
  opening: {
    sanskritLine: "॥ वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ ॥",
    subtitle: "Tap the wax seal to unseal the letter",
    skipLabel: "Skip Intro",
  },
  hero: {
    overline: "Together with their families",
    invitationLine:
      "Request the honour of your gracious presence beneath the twilight lanterns and mogra vines at their Shubh Vivah",
    scrollHint: "Scroll to begin the tale",
  },
  story: {
    overline: "Chapter I · Our Story",
    title: "Two Paths, One Courtyard",
    introduction:
      "What began as quiet conversations over filter coffee and rain-washed Pune evenings soon grew into a tenderness neither of us could put into words.",
    howWeMet:
      "A serendipitous monsoon afternoon at an old stone courtyard bookshop turned a passing introduction into hours of shared laughter, poetry, and an effortless friendship.",
    journey:
      "Through five seasons of midnight letters, long drives past Sahyadri mist, and quiet mornings that felt like home, our lives wove together like two verses of the same song.",
    engagement:
      "On a lantern-lit evening framed by fragrant mogra garlands and ancestral blessings, we promised each other a lifetime of gentle mornings and unhurried joy.",
    coupleMessage:
      "“We cannot wait to welcome you beneath the brass lamps and mogra vines as we begin our forever.”",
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
      venue: "Amrai Courtyard, Chandani Bagh Wada",
      address: "Sadashiv Peth, Pune, Maharashtra",
      dressCode: "Mustard Yellow, Ivory & Floral Silks",
      description:
        "Morning sunlight filtering through carved teakwood arches, golden turmeric blessings, brass urlis floating with rose petals, and folk melodies in the open courtyard.",
      artKey: "haldi",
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
      venue: "Chandani Darbar Hall, Chandani Bagh Wada",
      address: "Sadashiv Peth, Pune, Maharashtra",
      dressCode: "Midnight Plum, Emerald & Antique Gold",
      description:
        "An intimate evening of sitar ragas, candlelit tables, whispered toasts, and spirited family dances beneath starry plum skies and swinging brass lanterns.",
      artKey: "sangeet",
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
      venue: "Main Mandap, Chandani Bagh Wada",
      address: "Sadashiv Peth, Pune, Maharashtra",
      dressCode: "Traditional Paithani & Peshwa Heritage Attire",
      description:
        "Sacred Mangalashtakas, the silken Antarpat moment, shower of akshata, and seven timeless vows spoken beneath a canopy of fresh mogra and blush roses.",
      artKey: "wedding",
    },
  ] satisfies WeddingEvent[],
  venue: {
    overline: "Chapter III · The Setting",
    title: "The Heritage Wada",
    name: "Chandani Bagh Heritage Wada",
    address: "412 Narayan–Sadashiv Heritage Lane, Sadashiv Peth, Pune, Maharashtra 411030",
    mapsUrl: "https://maps.google.com/?q=Sadashiv+Peth+Pune+Maharashtra",
    travelInstructions:
      "25 minutes from Pune International Airport and 15 minutes from Pune Junction Railway Station. Chauffeur valet is available at the main carved teakwood gate.",
  },
  gallery: [
    {
      id: "ill-1",
      title: "The Lantern Courtyard",
      subtitle: "Peshwa-era stonework & twilight glow",
      caption:
        "Carved stone arches and brass lamps awaiting the soft hum of family laughter at dusk.",
      artKey: "courtyard",
      span: "tall",
    },
    {
      id: "ill-2",
      title: "The Bride’s Grace",
      subtitle: "Paithani folds, nath & mogra gajra",
      caption:
        "Meera in jewel-toned plum and antique gold weave, adorned with delicate pearl mundavalya.",
      artKey: "bride",
      span: "normal",
    },
    {
      id: "ill-3",
      title: "The Groom’s Poise",
      subtitle: "Pheta, pearls & embroidered shawl",
      caption:
        "Siddharth in handwoven ivory silk and a gold-trimmed Peshwa pheta.",
      artKey: "groom",
      span: "normal",
    },
    {
      id: "ill-4",
      title: "The Moonlit Bagh",
      subtitle: "Dusk over the jasmine gardens",
      caption:
        "A rose-draped swing beneath the old banyan tree, lit by fireflies and evening calm.",
      artKey: "garden",
      span: "wide",
    },
  ] satisfies GalleryVignette[],
  closing: {
    overline: "The Final Page",
    thankYouTitle: "With Heartfelt Gratitude",
    thankYouBody:
      "Your presence, prayers, and warm embrace are the finest blessing we could ever ask for as we step into our new life together.",
    finalInviteLine: "Come celebrate with us in Pune",
    signature: "With endless love, Meera & Siddharth",
  },
};

export const INITIAL_BLESSINGS: RsvpBlessing[] = [
  {
    id: "bl-1",
    name: "Arundhati & Vikram Patwardhan",
    side: "Bride · Deshmukh",
    attending: "yes",
    guests: 2,
    ceremonies: ["Haldi", "Sangeet", "Wedding Ceremony"],
    blessing:
      "May your courtyard always smell of fresh mogra and warm laughter. Wishing you both a lifetime of gentle mornings.",
    createdAt: "2026-12-01T09:15:00.000Z",
  },
  {
    id: "bl-2",
    name: "Rohan & Kavya Kulkarni",
    side: "Groom · Joshi",
    attending: "yes",
    guests: 2,
    ceremonies: ["Sangeet", "Wedding Ceremony"],
    blessing:
      "From coffee-shop conversations to the mandap! Cannot wait to dance under the lanterns with you two.",
    createdAt: "2026-12-02T14:40:00.000Z",
  },
  {
    id: "bl-3",
    name: "Aai & Baba (Smt. Sunanda & Shri Milind Joshi)",
    side: "Groom · Joshi",
    attending: "yes",
    guests: 4,
    ceremonies: ["Haldi", "Sangeet", "Wedding Ceremony"],
    blessing:
      "अखंड सौभाग्यवती भव। Welcoming dear Meera into our hearts and home with endless love and blessings.",
    createdAt: "2026-12-03T18:10:00.000Z",
  },
];
