export type CelebrationKey = "haldi" | "mehendi" | "sangeet" | "wedding";

export interface CelebrationSpread {
  id: CelebrationKey;
  issuePage: string;
  title: string;
  italicTag: string;
  date: string;
  isoStart: string;
  isoEnd: string;
  time: string;
  venue: string;
  dressCode: string;
  note: string;
  description: string;
  image: string;
  imageAlt: string;
  paperBg: string;
  bgClass: string;
  inkClass: string;
  accentHex: string;
  sticker: string;
  stickerClass: string;
}

export interface JournalChapter {
  num: string;
  year: string;
  place: string;
  headline: string;
  annotation: string;
  body: string;
  paperBg: string;
  image: string;
  imageAlt: string;
  sticker: string;
  accentBg: string;
  accentText: string;
}

export const journalData = {
  publication: "THE WEDDING JOURNAL",
  issue: "Issue No. 03 · Winter 2027",
  brand: "Aaiyeji",
  couple: {
    bride: "Tara",
    brideFull: "Tara Mehta",
    brideParents: "Daughter of Mrs. Anuradha & Mr. Siddharth Mehta",
    groom: "Ishaan",
    groomFull: "Ishaan Kapoor",
    groomParents: "Son of Mrs. Shashi & Mr. Rajeev Kapoor",
  },
  dates: {
    range: "10 – 12 December 2027",
    shortDate: "DEC 10–12 · 2027",
    weddingDay: "Sunday, 12 December 2027",
    city: "Udaipur, Rajasthan",
  },
  cover: {
    kicker: "Special Edition · Printed for Family & Friends",
    tagline: "Three days of colour, craft, music & slow afternoons in the Aravalli hills.",
    cta: "Open the Invitation",
    stampNote: "Turn page →",
  },
  story: [
    {
      num: "01",
      year: "2021",
      place: "Bombay",
      headline: "Two Sketches on a Cafe Table",
      annotation: "coffee went cold twice!",
      body: "We met at a crowded printmaking exhibition in Kala Ghoda, both reaching for the last terracotta risograph. Dinner turned into a midnight walk along Marine Drive that neither of us wanted to end.",
      paperBg: "/to-tara-ishaan-wedding/assets/papers/paper-cream.webp",
      image: "/to-tara-ishaan-wedding/assets/couple-scene.webp",
      imageAlt: "Indian miniature-inspired painting of Tara and Ishaan beneath a blooming palace archway",
      sticker: "/to-tara-ishaan-wedding/assets/cutouts/bird_blue.webp",
      accentBg: "#BD6048",
      accentText: "#F5EBDD",
    },
    {
      num: "02",
      year: "2023",
      place: "Jaipur",
      headline: "Block Prints & Borrowed Postcards",
      annotation: "still taped to our fridge",
      body: "Through long studio nights and monsoon weekends in Rajasthan, we started collecting handmade papers, painted brass bells, and handwritten postcards sent from every city we visited.",
      paperBg: "/to-tara-ishaan-wedding/assets/papers/paper-rose.webp",
      image: "/to-tara-ishaan-wedding/assets/events/mehendi.webp",
      imageAlt: "Painted illustration of henna-adorned hands reaching past pink bougainvillea",
      sticker: "/to-tara-ishaan-wedding/assets/cutouts/lotus.webp",
      accentBg: "#304FAD",
      accentText: "#F5EBDD",
    },
    {
      num: "03",
      year: "2025",
      place: "Udaipur",
      headline: "When the Courtyard Caught Fire",
      annotation: "cobalt skies & tabla",
      body: "A spontaneous December trip to the hills outside Udaipur gave us a quiet terrace overlooking village rooftops. Halfway through a sitar recital, Ishaan pulled out an heirloom ring wrapped in handloom silk.",
      paperBg: "/to-tara-ishaan-wedding/assets/papers/paper-butter.webp",
      image: "/to-tara-ishaan-wedding/assets/events/sangeet.webp",
      imageAlt: "Gouache illustration of folk dancers in cobalt and rose lehengas with musicians",
      sticker: "/to-tara-ishaan-wedding/assets/cutouts/peacock_fan.webp",
      accentBg: "#455A43",
      accentText: "#F5EBDD",
    },
    {
      num: "04",
      year: "2027",
      place: "Devigarh",
      headline: "Our Favourite Edition Yet",
      annotation: "come dressed in colour",
      body: "Now we gather everyone we love inside an 18th-century hill palace — to paint hands in henna, throw marigolds in the sun, dance beneath cobalt arches, and begin this next chapter together.",
      paperBg: "/to-tara-ishaan-wedding/assets/papers/paper-petal.webp",
      image: "/to-tara-ishaan-wedding/assets/cover-palace.webp",
      imageAlt: "Rajput-inspired illustrated palace terrace overlooking lake chhatris and hills",
      sticker: "/to-tara-ishaan-wedding/assets/cutouts/sun.webp",
      accentBg: "#BD6048",
      accentText: "#F5EBDD",
    },
  ] as JournalChapter[],
  celebrations: [
    {
      id: "haldi",
      issuePage: "p. 08",
      title: "Haldi",
      italicTag: "marigolds & morning sun",
      date: "Friday, 10 December 2027",
      isoStart: "20271210T050000Z",
      isoEnd: "20271210T080000Z",
      time: "10:30 AM – 1:30 PM",
      venue: "Sunlit Stepwell Courtyard",
      dressCode: "Butter yellow, ochre, crisp cottons & floral earrings",
      note: "fresh lime sodas & dholak!",
      description:
        "A loud, sun-drenched morning of turmeric paste, brass urlis heaped with fresh marigold petals, chilled mango lassi, and unhurried laughter beside the palace peacock terrace.",
      image: "/to-tara-ishaan-wedding/assets/events/haldi.webp",
      imageAlt: "Watercolor illustration of marigold garlands, brass turmeric bowls, and peacock",
      paperBg: "/to-tara-ishaan-wedding/assets/papers/paper-butter.webp",
      bgClass: "bg-[#EBCB79]/35",
      inkClass: "text-ink",
      accentHex: "#BD6048",
      sticker: "/to-tara-ishaan-wedding/assets/cutouts/sun.webp",
      stickerClass: "w-20 sm:w-24 animate-sun-turn",
    },
    {
      id: "mehendi",
      issuePage: "p. 12",
      title: "Mehendi",
      italicTag: "henna, tea & bougainvillea",
      date: "Friday, 10 December 2027",
      isoStart: "20271210T100000Z",
      isoEnd: "20271210T133000Z",
      time: "3:30 PM – 7:00 PM",
      venue: "The Rose Veranda",
      dressCode: "Dusty rose, terracotta, sage & playful prints",
      note: "bring your best song request",
      description:
        "Heirloom Rajasthani henna artists, hand-block-printed parasol lounges, jasmine gajra counters, spiced chai carts, and acoustic folk melodies drifting across the garden.",
      image: "/to-tara-ishaan-wedding/assets/events/mehendi.webp",
      imageAlt: "Gouache illustration of henna hands framed by pink bougainvillea and royal parasol",
      paperBg: "/to-tara-ishaan-wedding/assets/papers/paper-rose.webp",
      bgClass: "bg-[#D69B9A]/28",
      inkClass: "text-ink",
      accentHex: "#455A43",
      sticker: "/to-tara-ishaan-wedding/assets/cutouts/umbrella.webp",
      stickerClass: "w-24 sm:w-28 animate-bob-gentle",
    },
    {
      id: "sangeet",
      issuePage: "p. 16",
      title: "Sangeet",
      italicTag: "cobalt nights & folk dance",
      date: "Saturday, 11 December 2027",
      isoStart: "20271211T140000Z",
      isoEnd: "20271211T190000Z",
      time: "7:30 PM – Midnight",
      venue: "The Cobalt Darbar",
      dressCode: "Cobalt blue, butter gold, mirrored silks & velvet",
      note: "dancing shoes mandatory",
      description:
        "Cobalt-painted arches aglow with hanging lanterns, live sitar and tabla opening into spirited family choreography, street-chaat tasting stalls, and midnight dancing under the stars.",
      image: "/to-tara-ishaan-wedding/assets/events/sangeet.webp",
      imageAlt: "Illustrated celebration showing dancers in cobalt, rose, and yellow lehengas with musicians",
      paperBg: "/to-tara-ishaan-wedding/assets/papers/paper-cream.webp",
      bgClass: "bg-[#304FAD] text-cream",
      inkClass: "text-cream",
      accentHex: "#EBCB79",
      sticker: "/to-tara-ishaan-wedding/assets/cutouts/lantern.webp",
      stickerClass: "w-14 sm:w-16 origin-top animate-swing-bell",
    },
    {
      id: "wedding",
      issuePage: "p. 20",
      title: "Wedding & Pheras",
      italicTag: "seven vows beneath the dome",
      date: "Sunday, 12 December 2027",
      isoStart: "20271212T110000Z",
      isoEnd: "20271212T160000Z",
      time: "4:30 PM – 9:30 PM",
      venue: "Central Pavilion Lawn",
      dressCode: "Heritage Indian formals in ivory, terracotta & jewel tones",
      note: "golden-hour sunset ceremony",
      description:
        "A joyful baraat winding up the sandstone ramp, varmala exchange as sunset washes the Aravalli hills in rose gold, seven sacred vows around the havan fire, and a long communal feast.",
      image: "/to-tara-ishaan-wedding/assets/events/wedding.webp",
      imageAlt: "Watercolor floral wedding mandap with twin brass diyas, red carpet, and peacock",
      paperBg: "/to-tara-ishaan-wedding/assets/papers/paper-petal.webp",
      bgClass: "bg-[#BD6048]/15",
      inkClass: "text-ink",
      accentHex: "#304FAD",
      sticker: "/to-tara-ishaan-wedding/assets/cutouts/peacock_fan.webp",
      stickerClass: "w-28 sm:w-36 origin-bottom animate-fan-breath",
    },
  ] as CelebrationSpread[],
  details: {
    venueName: "RAAS Devigarh",
    address: "Village Delwara, Tehsil Nathdwara, District Rajsamand, Udaipur, Rajasthan 313202",
    mapsUrl: "https://maps.google.com/?q=RAAS+Devigarh+Delwara+Rajasthan",
    embedUrl: "https://www.google.com/maps?q=RAAS+Devigarh,+Delwara,+Rajasthan&output=embed",
    conciergePhone: "+91 2953 289 211",
    conciergeEmail: "journal@taraandishaan.in",
    description:
      "Perched above the historic village of Delwara in the Aravalli hills, this restored 18th-century fort marries raw sandstone craftsmanship with minimalist contemporary Indian design.",
    notes: [
      {
        label: "01 · Flights",
        title: "Maharana Pratap Airport (UDR)",
        detail: "Direct flights from Mumbai, Delhi, Bengaluru, and Jaipur. Shuttles depart every hour on 9 & 10 December (≈ 45 min drive).",
      },
      {
        label: "02 · Stay",
        title: "All-Suite Hill Palace",
        detail: "Thirty-nine curated suites inside the fort and neighbouring courtyard havelis have been blocked for our guests.",
      },
      {
        label: "03 · Weather",
        title: "Crisp December Evenings",
        detail: "Expect sunlit afternoons (24°C) and cool hill nights (10°C). Pack a favourite pashmina or velvet bandhgala.",
      },
    ],
  },
  closing: {
    note: "With full hearts, ink-stained fingers, and dancing shoes already packed.",
    thankYou: "See you in Udaipur.",
    hashtag: "#TaraAndIshaan",
  },
  assets: {
    coverPalace: "/to-tara-ishaan-wedding/assets/cover-palace.webp",
    coupleScene: "/to-tara-ishaan-wedding/assets/couple-scene.webp",
    papers: {
      cream: "/to-tara-ishaan-wedding/assets/papers/paper-cream.webp",
      rose: "/to-tara-ishaan-wedding/assets/papers/paper-rose.webp",
      terracotta: "/to-tara-ishaan-wedding/assets/papers/paper-terracotta.webp",
      butter: "/to-tara-ishaan-wedding/assets/papers/paper-butter.webp",
      petal: "/to-tara-ishaan-wedding/assets/papers/paper-petal.webp",
    },
    cutouts: {
      sun: "/to-tara-ishaan-wedding/assets/cutouts/sun.webp",
      lantern: "/to-tara-ishaan-wedding/assets/cutouts/lantern.webp",
      bell: "/to-tara-ishaan-wedding/assets/cutouts/bell_single.webp",
      umbrella: "/to-tara-ishaan-wedding/assets/cutouts/umbrella.webp",
      birdBlue: "/to-tara-ishaan-wedding/assets/cutouts/bird_blue.webp",
      lotus: "/to-tara-ishaan-wedding/assets/cutouts/lotus.webp",
      chhatri: "/to-tara-ishaan-wedding/assets/cutouts/chhatri.webp",
      peacockFan: "/to-tara-ishaan-wedding/assets/cutouts/peacock_fan.webp",
      paisley: "/to-tara-ishaan-wedding/assets/cutouts/paisley.webp",
      lotusVase: "/to-tara-ishaan-wedding/assets/cutouts/lotus_vase.webp",
      scrollDivider: "/to-tara-ishaan-wedding/assets/cutouts/scroll_divider.webp",
    },
  },
} as const;
