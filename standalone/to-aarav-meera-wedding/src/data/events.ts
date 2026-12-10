import { makeEventPhotoAsset, WEDDING_IMAGES, type ResponsiveAsset } from "@/config/wedding";

export type FunctionArtworkId =
  | "haldi"
  | "mehendi"
  | "sangeet"
  | "wedding"
  | "reception";

export interface WeddingFunction {
  id: FunctionArtworkId;
  number: string;
  name: string;
  tagline: string;
  date: string;
  time: string;
  venue: string;
  attire: string;
  description: string;
  image: string;
  asset: ResponsiveAsset;
  imageAlt: string;
  calendarStartUtc: string;
  calendarEndUtc: string;
  palette: {
    bg: string;
    accent: string;
    chipBg: string;
    chipText: string;
    ink: string;
    mutedInk: string;
  };
  tiltClass: string;
}

export const WEDDING_FUNCTIONS: WeddingFunction[] = [
  {
    id: "haldi",
    number: "01",
    name: "Haldi",
    tagline: "Sunshine, Turmeric & Folk Beats",
    date: "Sunday, 14 February 2027",
    time: "10:30 AM — 1:30 PM",
    venue: "Champa Courtyard",
    attire: "Butter Yellow, Tangerine & Breezy Cottons",
    description:
      "A bright winter morning of fresh turmeric paste, petal showers, chilled kesar thandai, and sunlit folk melodies around the courtyard fountain.",
    image: WEDDING_IMAGES.eventHaldi,
    asset: makeEventPhotoAsset("event-haldi"),
    imageAlt:
      "Sunlit courtyard decorated with marigold garlands and brass bowls of turmeric for the Haldi ceremony",
    calendarStartUtc: "20270214T050000Z",
    calendarEndUtc: "20270214T080000Z",
    palette: {
      bg: "#F5C85B",
      accent: "#E96B4B",
      chipBg: "#E96B4B",
      chipText: "#F8E8CE",
      ink: "#4E1E22",
      mutedInk: "#6E3538",
    },
    tiltClass: "lg:-rotate-1",
  },
  {
    id: "mehendi",
    number: "02",
    name: "Mehendi",
    tagline: "Botanical Henna & Garden High Tea",
    date: "Sunday, 14 February 2027",
    time: "3:30 PM — 6:30 PM",
    venue: "Bagh-e-Gulaab Lawns",
    attire: "Sage Green, Ivory & Floral Silks",
    description:
      "Set among manicured hedges and warm peach parasols with master Jaipur henna artists, artisan lac bangles, and acoustic melodies.",
    image: WEDDING_IMAGES.eventMehendi,
    asset: makeEventPhotoAsset("event-mehendi"),
    imageAlt:
      "Intricate bridal henna mehendi patterns with sage green drapes and embroidered cushions",
    calendarStartUtc: "20270214T100000Z",
    calendarEndUtc: "20270214T130000Z",
    palette: {
      bg: "#A9C6B5",
      accent: "#E96B4B",
      chipBg: "#F8E8CE",
      chipText: "#4E1E22",
      ink: "#263B30",
      mutedInk: "#3B5647",
    },
    tiltClass: "lg:translate-y-4 lg:rotate-1",
  },
  {
    id: "sangeet",
    number: "03",
    name: "Sangeet",
    tagline: "Starlit Music, Dance & Toasts",
    date: "Sunday, 14 February 2027",
    time: "7:30 PM Onwards",
    venue: "Sheesh Terrace Pavilion",
    attire: "Periwinkle, Coral & Contemporary Indo-Western",
    description:
      "An evening of choreographed family performances, contemporary Sufi fusion, warm fairy lights, and dancing under the winter Jaipur sky.",
    image: WEDDING_IMAGES.eventSangeet,
    asset: makeEventPhotoAsset("event-sangeet"),
    imageAlt:
      "Palace terrace decorated with vibrant canopies, fairy lights, and brass lanterns for the Sangeet night",
    calendarStartUtc: "20270214T140000Z",
    calendarEndUtc: "20270214T183000Z",
    palette: {
      bg: "#8E9DD8",
      accent: "#F4A7A9",
      chipBg: "#F4A7A9",
      chipText: "#4E1E22",
      ink: "#262845",
      mutedInk: "#3C3F66",
    },
    tiltClass: "lg:-rotate-1",
  },
  {
    id: "wedding",
    number: "04",
    name: "Wedding",
    tagline: "Baraat, Varmala & Sacred Pheras",
    date: "Monday, 15 February 2027",
    time: "4:30 PM Baraat · 6:00 PM Pheras",
    venue: "Central Baradari Mandap",
    attire: "Coral Pink, Tangerine & Heritage Silks",
    description:
      "A joyful dhol-led baraat arriving at the palace gates, followed by the sunset varmala exchange and seven timeless vows around the sacred fire.",
    image: WEDDING_IMAGES.eventWedding,
    asset: makeEventPhotoAsset("event-wedding"),
    imageAlt:
      "Traditional Indian wedding mandap adorned with roses, marigolds, and glowing sacred fire at dusk",
    calendarStartUtc: "20270215T110000Z",
    calendarEndUtc: "20270215T150000Z",
    palette: {
      bg: "#F4A7A9",
      accent: "#E96B4B",
      chipBg: "#F8E8CE",
      chipText: "#4E1E22",
      ink: "#4E1E22",
      mutedInk: "#6E3538",
    },
    tiltClass: "lg:translate-y-3 lg:rotate-1",
  },
  {
    id: "reception",
    number: "05",
    name: "Reception",
    tagline: "Candlelit Dinner & Family Toasts",
    date: "Monday, 15 February 2027",
    time: "8:30 PM — Midnight",
    venue: "Diwan-e-Khas Banquet",
    attire: "Butter Gold, Periwinkle & Evening Formals",
    description:
      "Long candlelit tables, regional Rajasthani culinary courses, live strings, and an unhurried evening celebrating with everyone dear to us.",
    image: WEDDING_IMAGES.eventReception,
    asset: makeEventPhotoAsset("event-reception"),
    imageAlt:
      "Candlelit wedding reception tables dressed in warm cream linens, floral centerpieces, and brass candelabras",
    calendarStartUtc: "20270215T150000Z",
    calendarEndUtc: "20270215T183000Z",
    palette: {
      bg: "#F8E8CE",
      accent: "#8E9DD8",
      chipBg: "#F5C85B",
      chipText: "#4E1E22",
      ink: "#4E1E22",
      mutedInk: "#754045",
    },
    tiltClass: "lg:-rotate-1",
  },
];
