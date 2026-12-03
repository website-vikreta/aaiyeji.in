/**
 * The public demo library — every invitation experience Aaiyeji can show.
 * Template demos come from lib/invitation-demos.ts; the Rutika & Abhishek
 * site is the real client build served at /to-rutika-abhishek-wedding
 * (invites/rutika-abhishek-wedding.ts, assets in
 * /public/invite/rutika-abhishek-wedding), and clientSites are the themed
 * prototype builds served from /public/to-{bride}-{groom}-{event}/.
 */

import { invitationDemos, getMainEvent, type DemoTheme } from "./invitation-demos";
import { formatLongDate } from "./utils";

export interface DemoSite {
  slug: string;
  theme: DemoTheme;
  styleName: string;
  couple: string;
  dateLabel: string;
  venue: string;
  description: string;
  href: string;
  languages: string;
  features: string[];
  badge: string;
}

export const templateDemoSites: DemoSite[] = invitationDemos.map((demo, index) => {
  const mainEvent = getMainEvent(demo);
  return {
    slug: demo.slug,
    theme: demo.theme,
    styleName: demo.styleName,
    couple: demo.couple.names,
    dateLabel: formatLongDate(mainEvent.dateISO),
    venue: demo.venue.name,
    description: demo.styleDescription,
    href: `/demo/${demo.slug}`,
    languages: demo.greeting.regional
      ? `English + ${demo.greeting.languageLabel}`
      : "English",
    features: [
      `${demo.events.length} functions`,
      "Live countdown",
      "RSVP demo",
      "Add to calendar",
    ],
    badge: `Sample 0${index + 1}`,
  };
});

export const rutikaSite = {
  slug: "rutika-abhishek-wedding",
  styleName: "The Wedding",
  couple: "Rutika & Abhishek",
  dateLabel: "27 December 2026",
  venue: "Star Lawns, Bhusawal",
  description:
    "A sealed envelope, a bilingual welcome, the family blessings, the wedding day and the venue — all in one link the couple shared with their guests. This is the Aaiyeji experience at its most personal.",
  href: "/to-rutika-abhishek-wedding/en",
  marathiHref: "/to-rutika-abhishek-wedding",
  pathLabel: "aaiyeji.in/to-rutika-abhishek-wedding/en",
  pathLabelMarathi: "aaiyeji.in/to-rutika-abhishek-wedding",
  image: "/invite/rutika-abhishek-wedding/images/og-cover-en.jpg",
  imageAlt:
    "Rutika and Abhishek walking hand in hand towards a marigold-covered mandap at Star Lawns, Bhusawal",
  gallery: [
    {
      src: "/invite/rutika-abhishek-wedding/images/02-hero-feet-720.webp",
      alt: "The couple’s feet and anklets beside a brass bowl of rose petals",
    },
    {
      src: "/invite/rutika-abhishek-wedding/images/05-mandap-sunset-720.webp",
      alt: "The wedding mandap glowing at sunset",
    },
    {
      src: "/invite/rutika-abhishek-wedding/images/07-venue-lawns-720.webp",
      alt: "The lawns at Star Lawns, Bhusawal",
    },
  ],
  features: ["Marathi + English", "Envelope reveal", "Venue map", "Background music"],
};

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
 * repository. Each one is a full standalone site under `standalone/` and a
 * deployed static build under `public/to-{slug}/`.
 */
export const clientSites: ClientSite[] = [
  {
    slug: "naina-aditya-wedding",
    styleName: "Filmy Express",
    couple: "Naina & Aditya",
    dateLabel: "18 – 19 December 2027",
    venue: "Suryakoti Palace Gardens, Udaipur",
    description:
      "A wedding told like a classic train journey — boarding passes, station stops, a vinyl jukebox and a golden finish beside the lake.",
    href: "/to-naina-aditya-wedding/en",
    pathLabel: "aaiyeji.in/to-naina-aditya-wedding/en",
    image: "/to-naina-aditya-wedding/images/hero-train-poster.jpg",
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
      "An editorial Jodhpur celebration in indigo and terracotta — a folio cover, postcard love story, ceremony cards and a keepsake guest pass.",
    href: "/to-meera-kabir-wedding/en",
    pathLabel: "aaiyeji.in/to-meera-kabir-wedding/en",
    image: "/to-meera-kabir-wedding/images/jodhpur-hero.jpg",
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
    image: "/to-meera-karthik-wedding/images/hero-mandapam.jpg",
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
      "A Maharashtrian celebration of paithani silk, kelvan, halad and saptapadi — told through magazine-style spreads and warm family rituals.",
    href: "/to-saee-atharva-wedding/en",
    pathLabel: "aaiyeji.in/to-saee-atharva-wedding/en",
    image: "/to-saee-atharva-wedding/images/wada-hero.jpg",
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
    image: "/to-ananya-kabir-wedding/images/couple-twilight-hero.jpg",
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
    image: "/to-ananya-vivaan-wedding/images/hero-palace.jpg",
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
    image: "/to-swanandi-aarav-wedding/images/02-hero-couple-arch.jpg",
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
      "A grand palace wedding in wine, gold and marigold — a golden-particle palace hero, a staircase timeline, jewel-toned ceremony cards and a royal response card.",
    href: "/to-aarohi-arjun-wedding/en",
    pathLabel: "aaiyeji.in/to-aarohi-arjun-wedding/en",
    image: "/to-aarohi-arjun-wedding/images/palace-hero.jpg",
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
      "A vintage album you can open — a record-cover reveal, a spinning vinyl player, five film-poster functions, an editorial gallery and a dance-floor RSVP.",
    href: "/to-kiara-rohan-wedding/en",
    pathLabel: "aaiyeji.in/to-kiara-rohan-wedding/en",
    image: "/to-kiara-rohan-wedding/images/hero-cover.jpg",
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
      "A hand-painted Jaipur travel journal — a postcard opening, watercolour cityscapes, a five-stop itinerary map, film stills and a passenger-manifest RSVP.",
    href: "/to-kiara-rohan-jaipur-wedding/en",
    pathLabel: "aaiyeji.in/to-kiara-rohan-jaipur-wedding/en",
    image: "/to-kiara-rohan-jaipur-wedding/images/venue-palace.jpg",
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
      "A Puneri Marathi scroll invitation — a carved-door entrance, a parchment invitation, illustrated family stories and a WhatsApp RSVP in the wada courtyard.",
    href: "/to-aarya-siddharth-wedding/en",
    pathLabel: "aaiyeji.in/to-aarya-siddharth-wedding/en",
    image: "/to-aarya-siddharth-wedding/assets/hero-couple.webp",
    imageAlt: "Aarya and Siddharth in traditional Maharashtrian wedding attire at Shaniwar Wada, Pune",
    features: ["Door reveal", "Scroll invitation", "Marathi + English", "WhatsApp RSVP"],
    languages: "Marathi + English",
  },
];

/** Compact list used by the footer and the demo index. */
export const allDemoLinks = [
  ...templateDemoSites.map((demo) => ({
    label: demo.styleName,
    href: demo.href,
    note: demo.couple,
  })),
  {
    label: rutikaSite.styleName,
    href: rutikaSite.href,
    note: rutikaSite.couple,
  },
  ...clientSites.map((demo) => ({
    label: demo.styleName,
    href: demo.href,
    note: demo.couple,
  })),
];
