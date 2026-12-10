export type Demo = {
  slug: string;
  name: string;
  couple: string;
  lang: string;
  /** Which wedding culture the design is for, e.g. "Marathi". */
  culture: string;
  description: string;
  features: string[];
  bg: string;
  light: boolean;
  /** "client" = a real wedding we built (only with the couple's OK); "demo" = fictional sample. */
  kind: "client" | "demo";
  /** Defaults to aaiyeji.in/to-<slug>-wedding/. */
  href?: string;
};

/**
 * Every invitation we can show: real client weddings first, then demos (copy from aaiyeji/lib/client-sites.ts).
 * To list a new one: add a row + two WebP shots in public/site/demos: <slug>.webp (600 wide, phone) and <slug>-desktop.webp (1200 wide).
 * Real weddings only with the couple's permission.
 */
export const demos: Demo[] = [
  {
    slug: "rutika-abhishek",
    name: "The Wedding",
    couple: "Rutika & Abhishek",
    lang: "Marathi + English",
    culture: "Marathi",
    description: "A sealed envelope, a bilingual welcome, the family blessings, the wedding day and the venue, all in one link the couple shared with their guests.",
    features: ["Envelope reveal", "Venue map", "Background music"],
    bg: "#f6e3c6",
    light: false,
    kind: "client",
    href: "/to-rutika-abhishek-wedding/en/",
  },
  {
    slug: "saee-atharva",
    name: "Paithani & Wada",
    couple: "Saee & Atharva",
    lang: "Marathi + English",
    culture: "Marathi",
    description: "A Maharashtrian celebration of paithani silk, kelvan, halad and saptapadi, told through magazine-style spreads and warm family rituals.",
    features: ["Antarpat reveal", "Ukhane cards", "Pangat menu", "Akshata pass"],
    bg: "#6b1328",
    light: true,
    kind: "demo",
  },
  {
    slug: "ananya-kabir",
    name: "Midnight Mosaic",
    couple: "Ananya & Kabir",
    lang: "English",
    culture: "Rajasthani",
    description: "A jewel-toned night wedding with lapis star tiles, brass lanterns, geometric motifs and a compass that guides guests through every function.",
    features: ["Lapis star tiles", "Lantern RSVP", "Celebration compass", "Attire swatches"],
    bg: "#0f1b33",
    light: true,
    kind: "demo",
  },
  {
    slug: "aarohi-arjun",
    name: "Royal Heritage",
    couple: "Aarohi & Arjun",
    lang: "English",
    culture: "Rajasthani",
    description: "A grand palace wedding in wine, gold and marigold: a golden-particle palace hero, a staircase timeline, jewel-toned ceremony cards and a royal response card.",
    features: ["Palace staircase", "Golden particles", "Ceremony cards", "Royal RSVP"],
    bg: "#2a160f",
    light: true,
    kind: "demo",
  },
  {
    slug: "meera-karthik",
    name: "Kanjeevaram Kalyanam",
    couple: "Meera & Karthik",
    lang: "English",
    culture: "Tamil",
    description: "A South Indian kalyanam in haldi gold, kumkum red, banana-leaf emerald and rani magenta, with torans, lamps and an honest RSVP.",
    features: ["Temple motifs", "Kolam dividers", "Muhurtham", "Calendar export"],
    bg: "#3a1a0c",
    light: true,
    kind: "demo",
  },
  {
    slug: "ananya-vivaan",
    name: "Royal Floral",
    couple: "Ananya & Vivaan",
    lang: "English",
    culture: "Rajasthani",
    description: "A wax-seal palace reveal, drifting petals, a live countdown, saptapadi vows and a candlelit pheras ceremony beside the lake.",
    features: ["Wax-seal reveal", "Saptapadi wheel", "Diya blessing", ".ics calendar"],
    bg: "#4a0f1f",
    light: true,
    kind: "demo",
  },
  {
    slug: "naina-aditya",
    name: "Filmy Express",
    couple: "Naina & Aditya",
    lang: "English",
    culture: "Punjabi",
    description: "A wedding told like a classic train journey: boarding passes, station stops, a vinyl jukebox and a golden finish beside the lake.",
    features: ["Boarding pass", "Train route", "Vinyl jukebox", "Cinema ticket"],
    bg: "#4f1020",
    light: true,
    kind: "demo",
  },
  {
    slug: "kiara-rohan-jaipur",
    name: "A Postcard From Jaipur",
    couple: "Kiara & Rohan",
    lang: "English",
    culture: "Rajasthani",
    description: "A hand-painted Jaipur travel journal: a postcard opening, watercolour cityscapes, a five-stop itinerary map, film stills and a passenger-manifest RSVP.",
    features: ["Postcard reveal", "Travel journal", "Itinerary map", "Film gallery"],
    bg: "#fdf6ef",
    light: false,
    kind: "demo",
  },
  {
    slug: "swanandi-aarav",
    name: "Shubh Mangal Storybook",
    couple: "Swanandi & Aarav",
    lang: "Marathi + English",
    culture: "Marathi",
    description: "An illustrated Marathi storybook with an antarpat curtain reveal, seven gouache spreads, interactive saptapadi vows and vibrant haldi-to-kumkum colour shifts.",
    features: ["Antarpat reveal", "7 illustrated spreads", "Saptapadi vows", "Ambient chimes"],
    bg: "#7a1530",
    light: true,
    kind: "demo",
  },
  {
    slug: "aarya-siddharth",
    name: "Puneri Royal Scroll",
    couple: "Aarya & Siddharth",
    lang: "Marathi + English",
    culture: "Marathi",
    description: "A Puneri Marathi scroll invitation: a carved-door entrance, a parchment invitation, illustrated family stories and a WhatsApp RSVP in the wada courtyard.",
    features: ["Door reveal", "Scroll invitation", "WhatsApp RSVP"],
    bg: "#2b1336",
    light: true,
    kind: "demo",
  },
  {
    slug: "chintan-aishwarya",
    name: "Lavender Garden Doors",
    couple: "Chintan & Aishwarya",
    lang: "Hindi + English",
    culture: "Gujarati",
    description: "Carved doors swing open in 3D, silk curtains part onto a rose garden, then a scratch-to-reveal date, pearl-arch event cards, a live countdown, a photo gallery and a WhatsApp RSVP.",
    features: ["3D door reveal", "Scratch-to-reveal date", "WhatsApp RSVP"],
    bg: "#e6dcf3",
    light: false,
    kind: "demo",
  },
  {
    slug: "kiara-rohan",
    name: "Our Love, On Repeat",
    couple: "Kiara & Rohan",
    lang: "English",
    culture: "Punjabi",
    description: "A vintage album you can open: a record-cover reveal, a spinning vinyl player, five film-poster functions, an editorial gallery and a dance-floor RSVP.",
    features: ["Album cover reveal", "Vinyl player", "Motion-picture events", "Editorial gallery"],
    bg: "#f7f1ea",
    light: false,
    kind: "demo",
  },
  {
    slug: "meera-kabir",
    name: "Indigo & Terracotta",
    couple: "Meera & Kabir",
    lang: "English",
    culture: "Rajasthani",
    description: "An editorial Jodhpur celebration in indigo and terracotta: a folio cover, postcard love story, ceremony cards and a keepsake guest pass.",
    features: ["Folio cover", "Postcard story", "Ceremony cards", "Guest pass"],
    bg: "#f7efe6",
    light: false,
    kind: "demo",
  },
];

export const demoHref = (d: { slug: string; href?: string }) => d.href ?? `/to-${d.slug}-wedding/`;

/** How a design is named in the enquiry form. */
export const designLabel = (d: Demo) => (d.kind === "client" ? `Like ${d.couple}'s invite` : d.name);

/** Fictional samples only: the hero carousel, footer and "How it works" reel. */
export const samples = demos.filter((d) => d.kind === "demo");

/** The real wedding featured on /designs (photos already public on aaiyeji.in/demo). */
export const featuredClient = {
  couple: "Rutika & Abhishek",
  date: "27 December 2026",
  venue: "Star Lawns, Bhusawal",
  description: "A sealed envelope, a bilingual welcome, the family blessings, the wedding day and the venue, all in one link the couple shared with their guests.",
  features: ["Envelope reveal", "Venue map", "Background music"],
  en: "/to-rutika-abhishek-wedding/en/",
  mr: "/to-rutika-abhishek-wedding/",
  cover: { src: "/site/clients/rutika-abhishek/og-cover-en.jpg", alt: "Rutika and Abhishek walking hand in hand towards a marigold-covered mandap at Star Lawns, Bhusawal" },
  gallery: [
    { src: "/site/clients/rutika-abhishek/02-hero-feet-720.webp", alt: "The couple's feet and anklets beside a brass bowl of rose petals" },
    { src: "/site/clients/rutika-abhishek/05-mandap-sunset-720.webp", alt: "The wedding mandap glowing at sunset" },
    { src: "/site/clients/rutika-abhishek/07-venue-lawns-720.webp", alt: "The lawns at Star Lawns, Bhusawal" },
  ],
};

/** Real WhatsApp link previews (the invites' own Open Graph cover + title), shown with each couple's OK. */
export const linkPreviews = [
  {
    couple: "Rutika & Abhishek",
    title: "Rutika & Abhishek · 27 December 2026",
    description: "The wedding of Rutika & Abhishek. Sunday, 27 December 2026, Star Lawns, Bhusawal.",
    cover: "/site/clients/rutika-abhishek/og-cover-en.jpg",
    href: "/to-rutika-abhishek-wedding/en/",
    path: "aaiyeji.in/to-rutika-abhishek-wedding",
  },
  {
    couple: "Dhaval & Vaishali",
    title: "Dhaval & Vaishali · Wedding Invitation",
    description: "You are warmly invited to the wedding of Dhaval & Vaishali. 2 February 2027, Ankleshwar.",
    cover: "/site/clients/dhaval-vaishali/og.jpg",
    href: "/to-dhaval-vaishali-wedding/en/",
    path: "aaiyeji.in/to-dhaval-vaishali-wedding",
  },
];
