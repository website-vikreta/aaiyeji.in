// Metadata shown on the /demo library for the thirteen demo invitations.
// The invitation content itself lives in invites/demo/{slug}.ts.

export interface ClientSite {
  slug: string;
  styleName: string;
  couple: string;
  dateLabel: string;
  venue: string;
  description: string;
  href: string;
  pathLabel: string;
  image: string;
  imageAlt: string;
  features: string[];
  languages: string;
}

/**
 * The prototype collection integrated from the wedding_invite_prototypes
 * repository. Each one is a page in templates/demo/{slug}/ with its data in
 * invites/demo/{slug}.ts and its assets in public/invite/{slug}/.
 */
export const clientSites: ClientSite[] = [
  {
    slug: "ragi-saurabh-wedding",
    styleName: "Bollywood Premiere",
    couple: "Ragi & Saurabh",
    dateLabel: "15 – 17 January 2027",
    venue: "Rajkot, Gujarat",
    description:
      "A wedding told like a Bollywood premiere — a sealed golden envelope, a marquee hero, four film-poster celebrations and a guest pass that unlocks the full invitation.",
    href: "/preview/to-ragi-saurabh-wedding",
    pathLabel: "aaiyeji.in/preview/to-ragi-saurabh-wedding",
    image: "/invite/ragi-saurabh-wedding/images/2.webp",
    imageAlt: "Ragi and Saurabh beneath a glowing floral arch",
    features: ["Envelope reveal", "Bollywood acts", "Guest pass", "Calendar export"],
    languages: "English",
  },
  {
    slug: "naina-aditya-wedding",
    styleName: "Filmy Express",
    couple: "Naina & Aditya",
    dateLabel: "18 – 19 December 2027",
    venue: "Suryakoti Palace Gardens, Udaipur",
    description:
      "A wedding told like a classic train journey: boarding passes, station stops, a vinyl jukebox and a golden finish beside the lake.",
    href: "/to-naina-aditya-wedding/en",
    pathLabel: "aaiyeji.in/to-naina-aditya-wedding/en",
    image: "/invite/naina-aditya-wedding/images/hero-train-poster.jpg",
    imageAlt: "A cinematic train poster for Naina and Aditya's wedding",
    features: ["Boarding pass", "Train route", "Vinyl jukebox", "Cinema ticket"],
    languages: "English",
  },
  {
    slug: "meera-kabir-wedding",
    styleName: "Indigo & Terracotta",
    couple: "Meera & Kabir",
    dateLabel: "20 – 21 November 2027",
    venue: "Umaid Heritage Haveli, Jodhpur",
    description:
      "An editorial Jodhpur celebration in indigo and terracotta: a folio cover, postcard love story, ceremony cards and a keepsake guest pass.",
    href: "/to-meera-kabir-wedding/en",
    pathLabel: "aaiyeji.in/to-meera-kabir-wedding/en",
    image: "/invite/meera-kabir-wedding/images/jodhpur-hero.jpg",
    imageAlt: "A Jodhpur garden courtyard styled for Meera and Kabir's wedding",
    features: ["Folio cover", "Postcard story", "Ceremony cards", "Guest pass"],
    languages: "English",
  },
  {
    slug: "meera-karthik-wedding",
    styleName: "Kanjeevaram Kalyanam",
    couple: "Meera & Karthik",
    dateLabel: "18 – 20 February 2028",
    venue: "Dakshin Heritage Courtyard, Mylapore, Chennai",
    description:
      "A South Indian kalyanam in haldi gold, kumkum red, banana-leaf emerald and rani magenta, with torans, lamps and an honest RSVP.",
    href: "/to-meera-karthik-wedding/en",
    pathLabel: "aaiyeji.in/to-meera-karthik-wedding/en",
    image: "/invite/meera-karthik-wedding/images/hero-mandapam.jpg",
    imageAlt: "A South Indian temple mandapam for Meera and Karthik's kalyanam",
    features: ["Temple motifs", "Kolam dividers", "Muhurtham", "Calendar export"],
    languages: "English",
  },
  {
    slug: "saee-atharva-wedding",
    styleName: "Paithani & Wada",
    couple: "Saee & Atharva",
    dateLabel: "11 – 12 December 2027",
    venue: "Sahyadri Heritage Wada, Mulshi, Pune",
    description:
      "A Maharashtrian celebration of paithani silk, kelvan, halad and saptapadi, told through magazine-style spreads and warm family rituals.",
    href: "/to-saee-atharva-wedding/en",
    pathLabel: "aaiyeji.in/to-saee-atharva-wedding/en",
    image: "/invite/saee-atharva-wedding/images/wada-hero.jpg",
    imageAlt: "A traditional Maharashtrian wada dressed for Saee and Atharva's wedding",
    features: ["Antarpat reveal", "Ukhane cards", "Pangat menu", "Akshata pass"],
    languages: "Marathi + English",
  },
  {
    slug: "ananya-kabir-wedding",
    styleName: "Midnight Mosaic",
    couple: "Ananya & Kabir",
    dateLabel: "14 – 16 January 2028",
    venue: "The Amber Baradari & Mehrab Gardens, Jaipur",
    description:
      "A jewel-toned night wedding with lapis star tiles, brass lanterns, geometric motifs and a compass that guides guests through every function.",
    href: "/to-ananya-kabir-wedding/en",
    pathLabel: "aaiyeji.in/to-ananya-kabir-wedding/en",
    image: "/invite/ananya-kabir-wedding/images/couple-twilight-hero.jpg",
    imageAlt: "Ananya and Kabir at twilight in a Jaipur courtyard",
    features: ["Lapis star tiles", "Lantern RSVP", "Celebration compass", "Attire swatches"],
    languages: "English",
  },
  {
    slug: "ananya-vivaan-wedding",
    styleName: "Royal Floral",
    couple: "Ananya & Vivaan",
    dateLabel: "14 – 16 February 2027",
    venue: "The Suryagarh Heritage Courtyard, Udaipur",
    description:
      "A wax-seal palace reveal, drifting petals, a live countdown, saptapadi vows and a candlelit pheras ceremony beside the lake.",
    href: "/to-ananya-vivaan-wedding/en",
    pathLabel: "aaiyeji.in/to-ananya-vivaan-wedding/en",
    image: "/invite/ananya-vivaan-wedding/images/hero-palace.jpg",
    imageAlt: "A royal Udaipur palace courtyard for Ananya and Vivaan's wedding",
    features: ["Wax-seal reveal", "Saptapadi wheel", "Diya blessing", ".ics calendar"],
    languages: "English",
  },
  {
    slug: "swanandi-aarav-wedding",
    styleName: "Shubh Mangal Storybook",
    couple: "Swanandi & Aarav",
    dateLabel: "14 February 2027",
    venue: "Sahyadri Heritage Lawns, Kothrud, Pune",
    description:
      "An illustrated Marathi storybook with an antarpat curtain reveal, seven gouache spreads, interactive saptapadi vows and vibrant haldi-to-kumkum colour shifts.",
    href: "/to-swanandi-aarav-wedding/en",
    pathLabel: "aaiyeji.in/to-swanandi-aarav-wedding/en",
    image: "/invite/swanandi-aarav-wedding/images/02-hero-couple-arch.jpg",
    imageAlt: "An illustrated Marathi wedding storybook scene for Swanandi and Aarav",
    features: ["Antarpat reveal", "7 illustrated spreads", "Saptapadi vows", "Ambient chimes"],
    languages: "Marathi + English",
  },
  {
    slug: "aarohi-arjun-wedding",
    styleName: "Royal Heritage",
    couple: "Aarohi & Arjun",
    dateLabel: "9 – 12 October 2026",
    venue: "The Royal Palace, Jaipur",
    description:
      "A grand palace wedding in wine, gold and marigold: a golden-particle palace hero, a staircase timeline, jewel-toned ceremony cards and a royal response card.",
    href: "/to-aarohi-arjun-wedding/en",
    pathLabel: "aaiyeji.in/to-aarohi-arjun-wedding/en",
    image: "/invite/aarohi-arjun-wedding/images/palace-hero.jpg",
    imageAlt:
      "The grand staircase at The Royal Palace, Jaipur, dressed with marigold garlands for Aarohi and Arjun's wedding",
    features: ["Palace staircase", "Golden particles", "Ceremony cards", "Royal RSVP"],
    languages: "English",
  },
  {
    slug: "kiara-rohan-wedding",
    styleName: "Our Love, On Repeat",
    couple: "Kiara & Rohan",
    dateLabel: "19 – 22 February 2027",
    venue: "Heritage Lake Palace Courtyard, Udaipur",
    description:
      "A vintage album you can open: a record-cover reveal, a spinning vinyl player, five film-poster functions, an editorial gallery and a dance-floor RSVP.",
    href: "/to-kiara-rohan-wedding/en",
    pathLabel: "aaiyeji.in/to-kiara-rohan-wedding/en",
    image: "/invite/kiara-rohan-wedding/images/hero-cover.jpg",
    imageAlt: "A blush bridal bouquet featured on the album cover for Kiara and Rohan's wedding",
    features: ["Album cover reveal", "Vinyl player", "Motion-picture events", "Editorial gallery"],
    languages: "English",
  },
  {
    slug: "kiara-rohan-jaipur-wedding",
    styleName: "A Postcard From Jaipur",
    couple: "Kiara & Rohan",
    dateLabel: "19 – 22 February 2027",
    venue: "City Palace Pink Courtyard, Jaipur",
    description:
      "A hand-painted Jaipur travel journal: a postcard opening, watercolour cityscapes, a five-stop itinerary map, film stills and a passenger-manifest RSVP.",
    href: "/to-kiara-rohan-jaipur-wedding/en",
    pathLabel: "aaiyeji.in/to-kiara-rohan-jaipur-wedding/en",
    image: "/invite/kiara-rohan-jaipur-wedding/images/venue-palace.jpg",
    imageAlt: "A watercolour Jaipur palace courtyard at sunset for Kiara and Rohan's wedding",
    features: ["Postcard reveal", "Travel journal", "Itinerary map", "Film gallery"],
    languages: "English",
  },
  {
    slug: "aarya-siddharth-wedding",
    styleName: "Puneri Royal Scroll",
    couple: "Aarya & Siddharth",
    dateLabel: "13 – 14 February 2027",
    venue: "Shaniwar Wada Heritage Lawns, Pune",
    description:
      "A Puneri Marathi scroll invitation: a carved-door entrance, a parchment invitation, illustrated family stories and a WhatsApp RSVP in the wada courtyard.",
    href: "/to-aarya-siddharth-wedding/en",
    pathLabel: "aaiyeji.in/to-aarya-siddharth-wedding/en",
    image: "/invite/aarya-siddharth-wedding/assets/hero-couple.webp",
    imageAlt: "Aarya and Siddharth in traditional Maharashtrian wedding attire at Shaniwar Wada, Pune",
    features: ["Door reveal", "Scroll invitation", "Marathi + English", "WhatsApp RSVP"],
    languages: "Marathi + English",
  },
  {
    slug: "chintan-aishwarya-wedding",
    styleName: "Lavender Garden Doors",
    couple: "Chintan & Aishwarya",
    dateLabel: "12 – 13 February 2027",
    venue: "Sanskruti Banquet, Malabar Hill, Mumbai",
    description:
      "Carved doors swing open in 3D, silk curtains part onto a rose garden, then a scratch-to-reveal date, pearl-arch event cards, a live countdown, a photo gallery and a WhatsApp RSVP.",
    href: "/to-chintan-aishwarya-wedding/en",
    pathLabel: "aaiyeji.in/to-chintan-aishwarya-wedding/en",
    image: "/invite/chintan-aishwarya-wedding/img/card.webp",
    imageAlt: "Chintan and Aishwarya's lavender wedding invitation: the couple in a pearl arch beside their names and wedding date",
    features: ["3D door reveal", "Scratch-to-reveal date", "Hindi + English", "WhatsApp RSVP"],
    languages: "Hindi + English",
  },
];

export const demoLibraryBySlug = Object.fromEntries(clientSites.map((site) => [site.slug, site]));
