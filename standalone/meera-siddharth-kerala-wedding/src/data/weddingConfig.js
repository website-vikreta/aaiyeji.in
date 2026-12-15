const BASE = "/assets/backwater-romance";

export const weddingConfig = {
  couple: {
    bride: "Meera",
    groom: "Siddharth",
    displayNames: "Meera & Siddharth",
  },

  weddingDate: "2027-08-22",
  weddingDateDisplay: "22 August 2027",
  locationShort: "Kumarakom, Kerala",

  families: {
    brideFamily: "Lakshmi & Krishnan Nair",
    groomFamily: "Revathi & Madhavan Menon",
    footerLine: "With blessings from the Nair & Menon Families",
  },

  opening: {
    quote: "A little story, a lifetime of love...",
    prompt: "Tap the seal to open our letter",
    letterGreeting: "Dearest Family & Friends,",
    letterBody:
      "Beside quiet backwaters and monsoon skies, we are beginning our forever. We would be honoured to have you with us.",
    enterButton: "Enter Our Story",
  },

  hero: {
    overline: "Two hearts. One beautiful journey.",
    invitationLine:
      "Together with our families, we invite you to celebrate our wedding.",
    scrollHint: "Scroll softly",
  },

  story: {
    heading:
      "Some stories are written in the stars. Ours was written in every little moment.",
    handwrittenIntro: "From quiet monsoon coffees to a lifetime by the water...",
    howWeMet:
      "We met on an unhurried afternoon when the rain refused to stop, turning a brief hello into hours of effortless conversation.",
    journey:
      "Over the seasons, distance gave way to shared rituals — Sunday filter coffee, late-night playlists, and dreaming of home.",
    forever:
      "Now, surrounded by jasmine, ivory kasavu, and the people we love most, we are ready to promise forever.",
  },

  littleWorld: {
    overline: "Our Little World",
    heading: "The Quiet Things That Made Us",
    quote:
      "“In the hush between monsoon showers, we found our favourite place — right beside each other.”",
    memories: [
      {
        id: "mem-1",
        caption: "Morning light in the nalukettu courtyard",
        image: `${BASE}/nalukettu-courtyard.webp`,
        rotate: "-2deg",
      },
      {
        id: "mem-2",
        caption: "Fresh jasmine & brass nilavilakku",
        image: `${BASE}/brass-jasmine.webp`,
        rotate: "2.5deg",
      },
      {
        id: "mem-3",
        caption: "Slow afternoons on the backwater jetty",
        image: `${BASE}/houseboat-sunset.webp`,
        rotate: "-1.5deg",
      },
    ],
  },

  events: [
    {
      id: "haldi",
      title: "Haldi",
      subtitle: "A Morning of Sunshine",
      date: "2027-08-21",
      dateDisplay: "Saturday, 21 August 2027",
      time: "10:00 AM",
      startIso: "20270821T043000Z",
      endIso: "20270821T073000Z",
      venue: "The Lotus Courtyard, Backwater Heritage Estate",
      description:
        "Warm sunlight, marigold petals, turmeric blessings, and joyful music under the palms.",
      themeClass: "bg-kerala-sand/70",
      image: `${BASE}/haldi-ceremony.webp`,
    },
    {
      id: "mehendi",
      title: "Mehendi",
      subtitle: "Painted with Love",
      date: "2027-08-21",
      dateDisplay: "Saturday, 21 August 2027",
      time: "04:00 PM",
      startIso: "20270821T103000Z",
      endIso: "20270821T140000Z",
      venue: "Jasmine Verandah, Backwater Heritage Estate",
      description:
        "Fresh green henna, strings of fragrant jasmine, acoustic melodies, and twilight tea.",
      themeClass: "bg-kerala-mist/45",
      image: `${BASE}/backwater-celebration.webp`,
    },
    {
      id: "ceremony",
      title: "Wedding Ceremony",
      subtitle: "A Promise for Forever",
      date: "2027-08-22",
      dateDisplay: "Sunday, 22 August 2027",
      time: "10:15 AM Muhurtham",
      startIso: "20270822T044500Z",
      endIso: "20270822T090000Z",
      venue: "Lakeside Mandapam, Backwater Heritage Estate",
      description:
        "Ivory kasavu, nilavilakku lamps, nadaswaram notes, and a traditional Kerala sadya feast.",
      themeClass: "bg-kerala-blush/35",
      image: `${BASE}/kerala-mandap.webp`,
    },
  ],

  gallery: [
    {
      id: "g-1",
      src: `${BASE}/couple-backwaters.webp`,
      caption: "Golden hour along the Kumarakom backwaters",
      layout: "landscape",
    },
    {
      id: "g-2",
      src: `${BASE}/kerala-bride.webp`,
      caption: "Ivory kasavu, antique gold & fresh jasmine",
      layout: "portrait",
    },
    {
      id: "g-3",
      src: `${BASE}/kerala-groom.webp`,
      caption: "Quiet anticipation before the muhurtham",
      layout: "portrait",
    },
    {
      id: "g-4",
      src: `${BASE}/jasmine-details.webp`,
      caption: "Delicate strands of mulla poovu",
      layout: "detail",
    },
    {
      id: "g-5",
      src: `${BASE}/sadya-editorial.webp`,
      caption: "The celebratory Kerala sadya on banana leaf",
      layout: "landscape",
    },
    {
      id: "g-6",
      src: `${BASE}/tropical-garden.webp`,
      caption: "Monsoon mist across the estate gardens",
      layout: "detail",
    },
  ],

  venue: {
    overline: "A Place to Remember",
    name: "Backwater Heritage Nalukettu",
    address: "Vembanad Lake Road, Kumarakom, Kottayam, Kerala 686563",
    dateLine: "21 – 22 August 2027 · Kumarakom, Kerala",
    note: "Chauffeur transfers from Cochin International Airport (COK) are arranged for all arriving guests.",
    mapsUrl: "https://maps.google.com/?q=Kumarakom+Kerala",
    image: `${BASE}/nalukettu-courtyard.webp`,
  },

  closing: {
    line1: "With love in our hearts and forever in our plans...",
    line2: "We cannot wait to celebrate this beautiful beginning with you.",
  },

  rsvp: {
    buttonLabel: "RSVP with Love",
    whatsappNumber: "919876543210",
  },

  social: {
    hashtag: "#MeeraAndSiddharth2027",
    instagramUrl: "https://instagram.com",
  },

  assets: {
    keralaHero: `${BASE}/kerala-hero.webp`,
    invitationFlatlay: `${BASE}/invitation-flatlay.webp`,
    keralaBride: `${BASE}/kerala-bride.webp`,
    keralaGroom: `${BASE}/kerala-groom.webp`,
    coupleBackwaters: `${BASE}/couple-backwaters.webp`,
    nalukettuCourtyard: `${BASE}/nalukettu-courtyard.webp`,
    jasmineDetails: `${BASE}/jasmine-details.webp`,
    haldiCeremony: `${BASE}/haldi-ceremony.webp`,
    backwaterCelebration: `${BASE}/backwater-celebration.webp`,
    keralaMandap: `${BASE}/kerala-mandap.webp`,
    sadyaEditorial: `${BASE}/sadya-editorial.webp`,
    houseboatSunset: `${BASE}/houseboat-sunset.webp`,
    tropicalGarden: `${BASE}/tropical-garden.webp`,
    brassJasmine: `${BASE}/brass-jasmine.webp`,
    ivoryKasavuTexture: `${BASE}/ivory-kasavu-texture.webp`,
  },
};
