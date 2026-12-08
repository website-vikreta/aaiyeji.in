// Sample invitation designs. All names, places and dates are fictional.

export type Motif = "arch" | "sun" | "paisley" | "floral" | "mandala" | "rings" | "kalash" | "moon" | "notes";
export type Category = "Wedding" | "Pre-wedding" | "Family" | "Save the date";

export interface Invite {
  id: string;
  style: string;
  category: Category;
  occasion: string;
  lines: [string, string];
  deva?: string;
  date: string;
  venue: string;
  motif: Motif;
  bg: string;
  fg: string;
  accent: string;
  events: [string, string][];
}

export const invites: Invite[] = [
  {
    id: "royal-night",
    style: "Royal Night",
    category: "Wedding",
    occasion: "The wedding of",
    lines: ["Aarohi", "& Vihaan"],
    deva: "शुभ विवाह",
    date: "12 · 02 · 2027",
    venue: "Jaipur, Rajasthan",
    motif: "arch",
    bg: "#14213d",
    fg: "#f4e3c1",
    accent: "#d4a24c",
    events: [["Haldi", "10 Feb"], ["Sangeet", "11 Feb"], ["Wedding", "12 Feb"]],
  },
  {
    id: "marigold-haldi",
    style: "Marigold Morning",
    category: "Pre-wedding",
    occasion: "Haldi ceremony",
    lines: ["Meera", "& Kabir"],
    date: "18 · 11 · 2026",
    venue: "Koregaon Park, Pune",
    motif: "sun",
    bg: "#f2b33d",
    fg: "#3b1f0e",
    accent: "#a63a0c",
    events: [["Haldi", "9:00 am"], ["Brunch", "12:00 pm"], ["Games", "2:00 pm"]],
  },
  {
    id: "sindoor",
    style: "Sindoor",
    category: "Wedding",
    occasion: "आपणास सस्नेह निमंत्रण",
    lines: ["Saee", "& Atharva"],
    deva: "शुभ मंगल सावधान",
    date: "04 · 05 · 2027",
    venue: "Nashik, Maharashtra",
    motif: "mandala",
    bg: "#9e1b1b",
    fg: "#fbe8c8",
    accent: "#f2b33d",
    events: [["Seemant Pujan", "3 May"], ["Halad", "3 May"], ["Lagna", "4 May"]],
  },
  {
    id: "mehendi-leaf",
    style: "Henna Leaf",
    category: "Pre-wedding",
    occasion: "Mehendi night",
    lines: ["Naina", "& Aditya"],
    date: "21 · 01 · 2027",
    venue: "Lake Pichola, Udaipur",
    motif: "paisley",
    bg: "#2f5d4a",
    fg: "#f1e9d2",
    accent: "#c9b26b",
    events: [["Mehendi", "6:00 pm"], ["Dinner", "8:30 pm"], ["Dhol night", "10:00 pm"]],
  },
  {
    id: "blush-garden",
    style: "Blush Garden",
    category: "Wedding",
    occasion: "Together with their families",
    lines: ["Ananya", "& Vivaan"],
    date: "28 · 12 · 2026",
    venue: "Candolim, Goa",
    motif: "floral",
    bg: "#f4d9d0",
    fg: "#5a1e2c",
    accent: "#9c2f45",
    events: [["Welcome", "26 Dec"], ["Beach vows", "27 Dec"], ["Reception", "28 Dec"]],
  },
  {
    id: "ivory-date",
    style: "Ivory",
    category: "Save the date",
    occasion: "Save the date",
    lines: ["Kiara", "& Rohan"],
    date: "14 · 02 · 2027",
    venue: "Bandra, Mumbai",
    motif: "rings",
    bg: "#f7f3ec",
    fg: "#1c1714",
    accent: "#8a6e4b",
    events: [["Engagement", "Oct 2026"], ["Wedding", "14 Feb"], ["Invite", "Coming soon"]],
  },
  {
    id: "sangeet-night",
    style: "Neon Sangeet",
    category: "Pre-wedding",
    occasion: "A night of music for",
    lines: ["Meera", "& Karthik"],
    date: "07 · 03 · 2027",
    venue: "Indiranagar, Bengaluru",
    motif: "notes",
    bg: "#2a1b3d",
    fg: "#f6d6f0",
    accent: "#ff7ab6",
    events: [["Cocktails", "7:00 pm"], ["Performances", "8:30 pm"], ["DJ", "10:30 pm"]],
  },
  {
    id: "griha-pravesh",
    style: "Terracotta Home",
    category: "Family",
    occasion: "Griha pravesh",
    lines: ["The Joshis'", "new home"],
    deva: "गृहप्रवेश",
    date: "22 · 04 · 2027",
    venue: "Baner, Pune",
    motif: "kalash",
    bg: "#e8dcc4",
    fg: "#3e2a1c",
    accent: "#a0522d",
    events: [["Vastu puja", "8:00 am"], ["Satyanarayan", "11:00 am"], ["Lunch", "1:00 pm"]],
  },
  {
    id: "naamkaran",
    style: "Little Moon",
    category: "Family",
    occasion: "Naamkaran",
    lines: ["Welcoming", "baby Ira"],
    date: "09 · 01 · 2027",
    venue: "Satellite, Ahmedabad",
    motif: "moon",
    bg: "#cfe3f0",
    fg: "#1d3a55",
    accent: "#d9774f",
    events: [["Puja", "10:00 am"], ["Naming", "11:30 am"], ["Lunch", "12:30 pm"]],
  },
];

export const byId = (id: string) => invites.find((i) => i.id === id)!;
