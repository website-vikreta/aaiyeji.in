export interface ExhibitItem {
  id: string;
  exhibitNumber: string;
  label: string;
  fullTitle: string;
  year: string;
  location: string;
  medium: string;
  shortDescription: string;
  curatorNote: string;
  image: string;
  imageAlt: string;
  aspect: "landscape" | "portrait" | "arch" | "panoramic";
}

export interface CollectionEvent {
  id: string;
  catalogueNumber: string;
  title: string;
  subtitle: string;
  date: string;
  time: string;
  venue: string;
  venueWing: string;
  attire: string;
  description: string;
  /** ISO-like start/end strings used for downloadable .ics calendar passes */
  icsStart: string;
  icsEnd: string;
}

export interface GuestRegisterEntry {
  id: string;
  guestName: string;
  guestCount: number;
  attending: "yes" | "no";
  message: string;
  createdAt: string;
}

/**
 * CENTRALIZED EXHIBITION CONFIGURATION
 * Edit couple details, dates, venues, stories, and events below to customize
 * the entire Royal Museum of Love experience.
 */
export const EXHIBITION_CONFIG = {
  museum: {
    name: "THE ROYAL MUSEUM OF LOVE",
    exhibitionTitle: "AN EXHIBITION OF FOREVER",
    subtitle: "A celebration of two souls, one beautiful story",
    ctaLabel: "ENTER THE EXHIBITION",
    catalogCode: "CAT. NO. MCMXXVII · PRIVATE VIEWING",
    city: "Udaipur & Florence",
    curatorLine: "Curated by the Houses of Singhania & Deshmukh",
    heroImage: "/images/hero-museum-rotunda.webp",
    heroImageAlt:
      "Grand European royal museum rotunda with marble pillars, classical arches, and warm golden sunlight",
  },

  couple: {
    brideFullName: "Ananya Deshmukh",
    brideFirstName: "Ananya",
    brideParents: "Daughter of Mrs. Vasudha & Mr. Rajeev Deshmukh",
    groomFullName: "Aarav Singhania",
    groomFirstName: "Aarav",
    groomParents: "Son of Mrs. Meera & Mr. Vikramaditya Singhania",
    displayNames: "Ananya & Aarav",
    monogram: "A & A",
    weddingDateDisplay: "14 February 2027",
    weddingWeekendDisplay: "12 — 14 February 2027",
    weddingCityDisplay: "The Grand Palace Conservatory, Udaipur",
    rsvpDeadline: "15 January 2027",
  },

  introduction: {
    wingLabel: "WING I · THE PROLOGUE",
    heading: "Some stories deserve to be displayed forever.",
    lead: "Within these quiet limestone halls, a private collection opens for three winter evenings—honouring two lives that wandered across continents before discovering they belonged to the same gallery.",
    body: [
      "What began over dog-eared architectural monographs in a rain-washed library grew into years of handwritten letters, midnight museum walks, and shared silences that spoke louder than applause.",
      "Before family and cherished friends, Ananya and Aarav now unveil their most treasured chapter—an intimate union framed in heritage, reverence, and enduring grace.",
    ],
    portraitImage: "/images/intro-couple-portrait.webp",
    portraitAlt:
      "Fine-art museum portrait of Ananya and Aarav standing beneath a classical European limestone arch",
    plaqueTitle: "PORTRAIT OF THE SUBJECTS, WINTER EDITION",
    plaqueDetails: "Archival Study · Ivory Silk & Forest Velvet · Gallery Rotunda",
    provenanceFacts: [
      { label: "ACCESSION NO.", value: "RML — 2027 — 0214" },
      { label: "PROVENANCE", value: "Pune · London · Udaipur" },
      { label: "EXHIBITION DATES", value: "12 — 14 February 2027" },
    ],
  },

  exhibits: [
    {
      id: "exhibit-01",
      exhibitNumber: "EXHIBIT 01",
      label: "THE BEGINNING",
      fullTitle: "EXHIBIT 01 – THE BEGINNING",
      year: "Autumn 2021",
      location: "Old Clarendon Library, Oxford",
      medium: "Archival Oil & Morning Light",
      shortDescription:
        "Two strangers reaching for the last folio on Renaissance stonework, sharing espresso while rain traced silver lines down tall arched glass.",
      curatorNote:
        "What started as a polite debate over fifteenth-century barrel vaults lasted four hours past closing bell. Neither remembers who returned the book, only that both returned the next afternoon.",
      image: "/images/exhibit-01-beginning.webp",
      imageAlt:
        "Quiet European antiquarian library table with two porcelain espresso cups and leather journal in morning light",
      aspect: "landscape",
    },
    {
      id: "exhibit-02",
      exhibitNumber: "EXHIBIT 02",
      label: "TWO WORLDS, ONE STORY",
      fullTitle: "EXHIBIT 02 – TWO WORLDS, ONE STORY",
      year: "Spring 2023",
      location: "Florence & Jaipur",
      medium: "Limestone & Carved Sandstone",
      shortDescription:
        "From Florentine travertine cloisters to sunlit Rajasthani courtyards, two distinct heritages wove effortlessly into one shared language.",
      curatorNote:
        "Across time zones and family dining tables, they learned each other's unspoken rhythms—blending classical restraint with warmth, heirloom craft, and effortless laughter.",
      image: "/images/exhibit-02-two-worlds.webp",
      imageAlt:
        "Classical European travertine arch opening onto a sunlit sandstone courtyard with bronze lanterns",
      aspect: "portrait",
    },
    {
      id: "exhibit-03",
      exhibitNumber: "EXHIBIT 03",
      label: "THE PROPOSAL",
      fullTitle: "EXHIBIT 03 – THE PROPOSAL",
      year: "Winter 2025",
      location: "Villa Balbianello Terrace, Lake Como",
      medium: "Twilight & Candlelit Velvet",
      shortDescription:
        "Beneath a twilight arch overlooking mist-softened cypress gardens, a quiet promise was sealed beside a single brass hurricane lantern.",
      curatorNote:
        "No orchestra, no crowd—only the hush of dusk over still water, an antique forest-velvet ring box, and a whispered question answered before it was finished.",
      image: "/images/exhibit-03-proposal.webp",
      imageAlt:
        "Candlelit palace balcony at twilight with an antique forest-green velvet ring box beside a stone arch",
      aspect: "arch",
    },
    {
      id: "exhibit-04",
      exhibitNumber: "EXHIBIT 04",
      label: "FOREVER BEGINS",
      fullTitle: "EXHIBIT 04 – FOREVER BEGINS",
      year: "February 2027",
      location: "The Grand Palace Conservatory, Udaipur",
      medium: "Living Exhibition",
      shortDescription:
        "The gallery doors open to welcome you—as two families gather beneath warm arches to witness the opening of a lifetime.",
      curatorNote:
        "Every great collection finds its meaning in those who gather to witness it. Your presence completes this exhibition as Ananya and Aarav step into forever.",
      image: "/images/exhibit-04-forever.webp",
      imageAlt:
        "Sunlit royal gallery hall with a velvet museum bench facing an open golden archway toward formal gardens",
      aspect: "panoramic",
    },
  ] satisfies ExhibitItem[],

  collection: {
    wingLabel: "WING III · CURATED TIMELINE",
    heading: "THE WEDDING COLLECTION",
    subheading:
      "Five ceremonial chapters curated across three sunlit days and candlelit evenings. Select any piece to inspect provenance or save to your private itinerary.",
    events: [
      {
        id: "haldi",
        catalogueNumber: "PIECE I",
        title: "Haldi",
        subtitle: "The Morning Study in Ochre & Linen",
        date: "Friday, 12 February 2027",
        time: "10:30 AM — 1:30 PM",
        venue: "The Sunlit Orangery Courtyard (Placeholder Venue — Edit in Config)",
        venueWing: "East Limestone Colonnade",
        attire: "Raw Ivory, Warm Cream & Ochre Linen",
        description:
          "An intimate morning ritual of turmeric blessings, acoustic sitar, and sun-dappled courtyard aperitifs beneath arched limestone trellises.",
        icsStart: "20270212T103000",
        icsEnd: "20270212T133000",
      },
      {
        id: "mehendi",
        catalogueNumber: "PIECE II",
        title: "Mehendi",
        subtitle: "Botanical Ink & Conservatory Tea",
        date: "Friday, 12 February 2027",
        time: "4:00 PM — 7:30 PM",
        venue: "The Forest Botanical Pavilion (Placeholder Venue — Edit in Config)",
        venueWing: "South Glasshouse Wing",
        attire: "Forest Emerald, Antique Sage & Muted Gold",
        description:
          "Fine henna artistry inspired by antique botanical folios, accompanied by spiced Darjeeling teas, vintage poetry readings, and lantern-lit lawns.",
        icsStart: "20270212T160000",
        icsEnd: "20270212T193000",
      },
      {
        id: "sangeet",
        catalogueNumber: "PIECE III",
        title: "Sangeet",
        subtitle: "The Nocturne Gala & Chamber Revelry",
        date: "Saturday, 13 February 2027",
        time: "7:30 PM — Midnight",
        venue: "The Mirror Ballroom & Grand Hall (Placeholder Venue — Edit in Config)",
        venueWing: "Imperial Rotunda",
        attire: "Deep Charcoal, Walnut Velvet & Burnished Gold",
        description:
          "An evening of candlelit chandeliers, choreographed tributes by both families, and spirited celebration beneath vaulted museum ceilings.",
        icsStart: "20270213T193000",
        icsEnd: "20270213T235900",
      },
      {
        id: "wedding-ceremony",
        catalogueNumber: "PIECE IV",
        title: "Wedding Ceremony",
        subtitle: "The Sacred Vows Under the Royal Arch",
        date: "Sunday, 14 February 2027",
        time: "4:30 PM — 7:30 PM",
        venue: "The Grand Marble Rotunda (Placeholder Venue — Edit in Config)",
        venueWing: "Central Sanctuary Hall",
        attire: "Heirloom Ivory, Silk Brocade & Classic Formal",
        description:
          "As late-afternoon gold filters through tall arched colonnades, Ananya and Aarav exchange sacred vows and seven eternal promises.",
        icsStart: "20270214T163000",
        icsEnd: "20270214T193000",
      },
      {
        id: "reception",
        catalogueNumber: "PIECE V",
        title: "Reception",
        subtitle: "The Candlelit State Banquet",
        date: "Sunday, 14 February 2027",
        time: "8:30 PM — Late",
        venue: "The Royal Sculpture Courtyard (Placeholder Venue — Edit in Config)",
        venueWing: "West Terrace Gallery",
        attire: "Black Tie, Velvet & Antique Gold",
        description:
          "A multi-course celebratory banquet, whispered toasts beneath starlit arches, and a final waltz among warm brass sconces.",
        icsStart: "20270214T203000",
        icsEnd: "20270215T010000",
      },
    ] satisfies CollectionEvent[],
  },

  masterpiece: {
    wingLabel: "WING IV · THE CENTRAL WORK",
    heading: "THE MASTERPIECE",
    subtitle: "Oil, Parchment & Promise — Unveiled for Your Presence",
    plateNumber: "PLATE NO. I · THE ROYAL INVITATION",
    invitationPrelude: "Together with their families, the Houses of Deshmukh & Singhania cordially invite you to witness the marriage of",
    brideName: "Ananya Deshmukh",
    groomName: "Aarav Singhania",
    date: "Sunday, the Fourteenth of February, Two Thousand Twenty-Seven",
    timeNote: "Procession at Half Past Four in the Afternoon",
    venue: "The Grand Palace Conservatory, Lake Pichola Road, Udaipur",
    message:
      "In the quiet majesty of marble halls and golden dusk, we ask for the honour of your presence as two stories become one timeless heirloom.",
    signatureLine: "With Warmth & Reverence · Both Families",
  },

  guestRegister: {
    wingLabel: "WING V · PRIVATE LEDGER",
    heading: "THE GUEST REGISTER",
    subtitle:
      "Kindly inscribe your name in the museum register prior to 15 January 2027 so our curators may prepare your place.",
    maxGuests: 6,
    initialEntries: [
      {
        id: "reg-01",
        guestName: "Lady Kavita & Devraj Oberoi",
        guestCount: 2,
        attending: "yes",
        message: "Counting the days until we stand beneath the Udaipur arches with you both.",
        createdAt: "2026-12-01T14:20:00.000Z",
      },
      {
        id: "reg-02",
        guestName: "Dr. Siddharth Kulkarni",
        guestCount: 2,
        attending: "yes",
        message: "An exhibition worthy of a love story we watched begin in Oxford. Deepest congratulations!",
        createdAt: "2026-12-03T18:45:00.000Z",
      },
      {
        id: "reg-03",
        guestName: "Rhea & Kabir Malhotra",
        guestCount: 2,
        attending: "yes",
        message: "Honoured to witness every chapter from Haldi through the State Banquet.",
        createdAt: "2026-12-05T11:10:00.000Z",
      },
    ] satisfies GuestRegisterEntry[],
  },

  closing: {
    heading: "EVERY GREAT STORY DESERVES TO BE CELEBRATED.",
    subtext: "We cannot wait to celebrate ours with you.",
    image: "/images/closing-gallery-dusk.webp",
    imageAlt:
      "European royal museum facade illuminated warmly at twilight with arched windows and stone columns",
    colophon:
      "Private Exhibition Archive · Customize all details effortlessly in src/config/exhibitionConfig.ts",
  },
} as const;
