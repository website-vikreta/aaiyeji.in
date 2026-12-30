export type EventId = "haldi" | "mehendi" | "sangeet" | "mandap";

export interface WeddingEvent {
  id: EventId;
  dayLabel: string;
  date: string;
  isoStart: string;
  isoEnd: string;
  time: string;
  title: string;
  subtitle: string;
  venue: string;
  dressCode: string;
  paletteSwatches: string[];
  description: string;
  artwork: string;
  artworkAlt: string;
  accentHex: string;
  ambientType: "marigold" | "botanical" | "lantern" | "flame";
  alternates: { src: string; caption: string }[];
}

export interface StoryChapter {
  year: string;
  location: string;
  title: string;
  narrative: string;
  artwork: string;
  artworkAlt: string;
  quote: string;
}

export interface TravelDetail {
  label: string;
  title: string;
  detail: string;
  duration: string;
}

export const weddingConfig = {
  brand: "Aaiyeji",
  monogram: "M & A",
  couple: {
    bride: "Meera",
    brideFull: "Meera Rathore",
    brideParents: "Daughter of Mrs. Kavita & Mr. Virendra Rathore",
    groom: "Aarav",
    groomFull: "Aarav Singhania",
    groomParents: "Son of Mrs. Anjali & Mr. Devendra Singhania",
  },
  invitation: {
    invocation: "॥ श्री गणेशाय नमः ॥",
    eyebrow: "With the blessings of our families",
    headline: "A Royal Garden Celebration",
    message:
      "Beneath blooming jasmine arches and the amber glow of palace lanterns, we invite you to celebrate three unforgettable days of colour, music, laughter, and sacred vows as Meera and Aarav begin their forever.",
    rsvpBy: "Kindly respond by 15 January 2027",
    closingLine: "Your presence is the finest blessing we could ask for.",
    hashtag: "#MeeraWedsAarav",
  },
  dates: {
    displayRange: "12 – 14 February 2027",
    weddingDateDisplay: "Sunday, the Fourteenth of February, Two Thousand Twenty-Seven",
    weddingIso: "2027-02-14T17:30:00+05:30",
    city: "Jaipur, Rajasthan",
  },
  venue: {
    name: "Samode Palace Gardens",
    address: "Village Samode, Tehsil Chomu, Jaipur, Rajasthan 303806, India",
    description:
      "Nestled amidst the rugged Aravalli hills forty kilometres north of Jaipur, this four-century-old Rajput palace unfolds across frescoed courtyards, scalloped marble arches, and terraced rose gardens.",
    mapsUrl: "https://maps.google.com/?q=Samode+Palace+Jaipur+Rajasthan",
    embedUrl:
      "https://www.google.com/maps?q=Samode+Palace,+Jaipur,+Rajasthan&output=embed",
    conciergePhone: "+91 98290 00421",
    conciergeEmail: "concierge@meeraandaarav.in",
    travel: [
      {
        label: "By Air",
        title: "Jaipur International Airport (JAI)",
        detail: "Direct flights from Delhi, Mumbai, Bengaluru, and Dubai. Private palace transfers will be arranged on arrival.",
        duration: "≈ 1 hr 15 min drive",
      },
      {
        label: "By Rail",
        title: "Jaipur Junction Railway Station",
        detail: "Well connected via Vande Bharat and Shatabdi services. Chauffeur sedans await at Platform 1 exit.",
        duration: "≈ 1 hr drive",
      },
      {
        label: "Hospitality",
        title: "Palace Residence & Heritage Suites",
        detail: "Rooms have been reserved inside Samode Palace and Samode Bagh with check-in open from 12:00 PM on 11 February.",
        duration: "Early check-in available",
      },
    ] as TravelDetail[],
  },
  story: [
    {
      year: "2021",
      location: "Jaipur",
      title: "A Monsoon Morning at Amer",
      narrative:
        "We met beneath a rain-washed sandstone portico during an architecture walk. What began as a shared umbrella and a lively debate over Mughal symmetry turned into four hours of masala chai.",
      artwork: "/to-meera-aarav-wedding/assets/events/haldi_05.webp",
      artworkAlt: "Watercolor marigold seating and ceremonial parasol",
      quote: "Two umbrellas would have kept us drier, but neither of us wanted the rain to stop.",
    },
    {
      year: "2023",
      location: "Udaipur",
      title: "Letters & Jasmine Evenings",
      narrative:
        "Across two cities and endless handwritten postcards, every visit felt like opening a kept secret. In Udaipur, beneath flowering bougainvillea by the lake, we knew distance had only made us steadier.",
      artwork: "/to-meera-aarav-wedding/assets/events/mehendi_02.webp",
      artworkAlt: "Watercolor garden arch draped in blush bougainvillea and brass lanterns",
      quote: "Every ordinary week became a countdown to the next quiet courtyard together.",
    },
    {
      year: "2025",
      location: "Jodhpur",
      title: "Lanterns & Music Under the Sky",
      narrative:
        "On a winter evening soundtracked by distant tabla and desert wind, Aarav brought out a ring wrapped in ivory silk inside a vintage brass keepsake box — and Meera said yes before he finished asking.",
      artwork: "/to-meera-aarav-wedding/assets/events/sangeet_02.webp",
      artworkAlt: "Watercolor palace terrace glowing with evening lanterns, sitar, and tabla",
      quote: "The whole courtyard held its breath while the sky filled with warm light.",
    },
    {
      year: "2026",
      location: "Samode",
      title: "Returning to the Gardens",
      narrative:
        "Now we bring both our families back to the hills of Rajasthan — to gather beneath scalloped arches, marigolds, and roses for the celebration we have quietly dreamed of for years.",
      artwork: "/to-meera-aarav-wedding/assets/events/mandap_05.webp",
      artworkAlt: "Watercolor floral wedding mandap dome crowned with a golden kalash finial",
      quote: "Come hungry for joy, ready to dance, and dressed in the warmth of the season.",
    },
  ] as StoryChapter[],
  events: [
    {
      id: "haldi",
      dayLabel: "Day One · Morning",
      date: "Friday, 12 February 2027",
      isoStart: "20270212T050000Z",
      isoEnd: "20270212T080000Z",
      time: "10:30 AM – 1:30 PM",
      title: "Haldi Ceremony",
      subtitle: "Sunlit Marigold Courtyard",
      venue: "Durbar Lawn, East Wing",
      dressCode: "Sunshine Yellows, Ochre & Ivory Linen",
      paletteSwatches: ["#E6A92E", "#F4D37C", "#FBF6EE", "#6B7D56"],
      description:
        "A joyful morning ritual of turmeric blessings, marigold showers, fresh sugarcane sherbets, and acoustic folk melodies under banana leaves.",
      artwork: "/to-meera-aarav-wedding/assets/events/haldi_01.webp",
      artworkAlt: "Watercolor Haldi courtyard arch adorned with marigold garlands and turmeric brass bowls",
      accentHex: "#E6A92E",
      ambientType: "marigold",
      alternates: [
        { src: "/to-meera-aarav-wedding/assets/events/haldi_02.webp", caption: "Yellow Draped Canopy" },
        { src: "/to-meera-aarav-wedding/assets/events/haldi_03.webp", caption: "Floral Fresco Backdrop" },
        { src: "/to-meera-aarav-wedding/assets/events/haldi_04.webp", caption: "Brass Urli Courtyard" },
        { src: "/to-meera-aarav-wedding/assets/events/haldi_05.webp", caption: "Royal Parasol Pavilion" },
        { src: "/to-meera-aarav-wedding/assets/events/haldi_06.webp", caption: "Carved Jali Alcove" },
      ],
    },
    {
      id: "mehendi",
      dayLabel: "Day One · Afternoon",
      date: "Friday, 12 February 2027",
      isoStart: "20270212T103000Z",
      isoEnd: "20270212T140000Z",
      time: "4:00 PM – 7:30 PM",
      title: "Mehendi Soirée",
      subtitle: "The Jasmine Pavilion",
      venue: "Mughal Garden Terrace",
      dressCode: "Sage Green, Dusty Blush & Floral Silks",
      paletteSwatches: ["#6B7D56", "#D48A8A", "#C69B4A", "#FBF6EE"],
      description:
        "An unhurried garden afternoon of heirloom henna artistry, hand-painted bangle stalls, rose-petal teas, and soft sitar acoustics as dusk settles in.",
      artwork: "/to-meera-aarav-wedding/assets/events/mehendi_01.webp",
      artworkAlt: "Watercolor Mehendi seating framed by carved jali screen, sage silk sofa, and floral arch",
      accentHex: "#6B7D56",
      ambientType: "botanical",
      alternates: [
        { src: "/to-meera-aarav-wedding/assets/events/mehendi_02.webp", caption: "Bougainvillea Arch" },
        { src: "/to-meera-aarav-wedding/assets/events/mehendi_03.webp", caption: "Draped Garden Swing" },
        { src: "/to-meera-aarav-wedding/assets/events/mehendi_04.webp", caption: "Silk Bolster Lounge" },
        { src: "/to-meera-aarav-wedding/assets/events/mehendi_05.webp", caption: "Carved Pavilion Canopy" },
        { src: "/to-meera-aarav-wedding/assets/events/mehendi_06.webp", caption: "Ivory Drape Diwan" },
      ],
    },
    {
      id: "sangeet",
      dayLabel: "Day Two · Evening",
      date: "Saturday, 13 February 2027",
      isoStart: "20270213T133000Z",
      isoEnd: "20270213T183000Z",
      time: "7:00 PM – Midnight",
      title: "Sangeet Night",
      subtitle: "Baradari Lantern Terrace",
      venue: "Sheesh Mahal Courtyard",
      dressCode: "Regal Jewels, Champagne Gold & Velvet",
      paletteSwatches: ["#C69B4A", "#D48A8A", "#2B241E", "#6B7D56"],
      description:
        "Lanterns strung across scalloped colonnades, cascading pink bougainvillea, classical qawwali giving way to family performances, and dancing beneath the winter stars.",
      artwork: "/to-meera-aarav-wedding/assets/events/sangeet_04.webp",
      artworkAlt: "Watercolor Sangeet colonnade lit with brass lanterns, bougainvillea, sitar, tabla, and harmonium",
      accentHex: "#D48A8A",
      ambientType: "lantern",
      alternates: [
        { src: "/to-meera-aarav-wedding/assets/events/sangeet_01.webp", caption: "Domed Music Courtyard" },
        { src: "/to-meera-aarav-wedding/assets/events/sangeet_02.webp", caption: "Moonlit Terrace Arch" },
        { src: "/to-meera-aarav-wedding/assets/events/sangeet_03.webp", caption: "Curtained Baradari" },
        { src: "/to-meera-aarav-wedding/assets/events/sangeet_05.webp", caption: "String-Lit Veranda" },
        { src: "/to-meera-aarav-wedding/assets/events/sangeet_06.webp", caption: "Chhatri Garden Balcony" },
      ],
    },
    {
      id: "mandap",
      dayLabel: "Day Three · Sunset",
      date: "Sunday, 14 February 2027",
      isoStart: "20270214T120000Z",
      isoEnd: "20270214T163000Z",
      time: "5:30 PM – 10:00 PM",
      title: "Wedding & Pheras",
      subtitle: "The Royal Rose Lawn",
      venue: "Central Fountain Mandap",
      dressCode: "Heritage Indian Formals · Ivory, Gold & Pastel Rose",
      paletteSwatches: ["#FBF6EE", "#C69B4A", "#D48A8A", "#6B7D56"],
      description:
        "Baraat procession through the main palace gate at twilight, followed by Varmala, the seven sacred vows around the havan fire, and a candlelit royal feast.",
      artwork: "/to-meera-aarav-wedding/assets/events/mandap_01.webp",
      artworkAlt: "Watercolor floral wedding mandap with ivory curtains, lit sacred havan kund, and twin brass diyas",
      accentHex: "#C69B4A",
      ambientType: "flame",
      alternates: [
        { src: "/to-meera-aarav-wedding/assets/events/mandap_02.webp", caption: "Blush Rose Pavilion" },
        { src: "/to-meera-aarav-wedding/assets/events/mandap_03.webp", caption: "Twin Chhatri Mandap" },
        { src: "/to-meera-aarav-wedding/assets/events/mandap_04.webp", caption: "Domed Floral Altar" },
        { src: "/to-meera-aarav-wedding/assets/events/mandap_05.webp", caption: "Golden Kalash Spire" },
        { src: "/to-meera-aarav-wedding/assets/events/mandap_06.webp", caption: "Courtyard Garlands" },
      ],
    },
  ] as WeddingEvent[],
  assets: {
    heroArchway: "/to-meera-aarav-wedding/assets/hero-archway.webp",
    corners: {
      roseBell: "/to-meera-aarav-wedding/assets/corners/corner_01.webp",
      jasmineScroll: "/to-meera-aarav-wedding/assets/corners/corner_02.webp",
      mughalOlive: "/to-meera-aarav-wedding/assets/corners/corner_03.webp",
      scallopedGold: "/to-meera-aarav-wedding/assets/corners/corner_04.webp",
      roseGold: "/to-meera-aarav-wedding/assets/corners/corner_05.webp",
      oliveTassel: "/to-meera-aarav-wedding/assets/corners/corner_06.webp",
    },
    botanical: {
      roseLarge: "/to-meera-aarav-wedding/assets/botanical/botanical_01.webp",
      jasmineSprig: "/to-meera-aarav-wedding/assets/botanical/botanical_02.webp",
      oliveBranch: "/to-meera-aarav-wedding/assets/botanical/botanical_03.webp",
      butterflyLarge: "/to-meera-aarav-wedding/assets/botanical/botanical_04.webp",
      jasmineVine: "/to-meera-aarav-wedding/assets/botanical/botanical_05.webp",
      babysBreath: "/to-meera-aarav-wedding/assets/botanical/botanical_06.webp",
      eucalyptus: "/to-meera-aarav-wedding/assets/botanical/botanical_07.webp",
      wildRose: "/to-meera-aarav-wedding/assets/botanical/botanical_08.webp",
      blushSprig: "/to-meera-aarav-wedding/assets/botanical/botanical_09.webp",
      doubleRose: "/to-meera-aarav-wedding/assets/botanical/botanical_10.webp",
      jasmineStem: "/to-meera-aarav-wedding/assets/botanical/botanical_11.webp",
      bayLeaves: "/to-meera-aarav-wedding/assets/botanical/botanical_13.webp",
      butterflySmall: "/to-meera-aarav-wedding/assets/botanical/botanical_15.webp",
      floweringBranch: "/to-meera-aarav-wedding/assets/botanical/botanical_16.webp",
    },
  },
} as const;
