export interface MarathiRitual {
  code: string;
  marathiTitle: string;
  title: string;
  day: string;
  time: string;
  location: string;
  image: string;
  isoStart: string;
  isoEnd: string;
  description: string;
  wardrobe: string;
  fabricTone: string;
}

export interface UkhanaCard {
  id: string;
  speaker: string;
  tag: string;
  marathi: string;
  englishMeaning: string;
}

export interface PangatDish {
  id: string;
  name: string;
  marathi: string;
  course: string;
  note: string;
  color: string;
  cx: number;
  cy: number;
}

export interface RsvpEntry {
  id: string;
  name: string;
  attending: "yes" | "no";
  guests: number;
  dietary?: string;
  note: string;
}

export const MARATHI_INVITE = {
  invocation: "|| श्री गणेशाय नमः ||",
  shubhmangal: "शुभमंगल सावधान",
  brideFirst: "Saee",
  brideFull: "Saee Deshpande",
  brideParents: "Daughter of Smt. Anjali & Shri Shriram Deshpande · Pune",
  groomFirst: "Atharva",
  groomFull: "Atharva Kulkarni",
  groomParents: "Son of Smt. Vandana & Shri Milind Kulkarni · Nashik",
  invitationNote:
    "With hearts full of gratitude, our families invite you to share in two sunlit days of rituals, ukhane, music, and vows.",
  dates: "11 – 12 December 2027",
  muhurat: "Goraj Muhurat · 5:42 PM, Sunday 12 Dec",
  targetISO: "2027-12-12T17:42:00+05:30",
  venue: "Sahyadri Heritage Wada",
  city: "Mulshi, Pune",
  address: "Paud–Mulshi Valley Road, Pune, Maharashtra 412108",
  stayWindow: "Saturday, 11 Dec (9:30 AM) – Monday, 13 Dec (11:00 AM)",
  shuttles:
    "Curated shuttle cars run regularly from Pune Junction & Lohegaon Airport.",
  mapsUrl: "https://maps.google.com/?q=Mulshi+Pune+Maharashtra",
};

export const MARATHI_RITUALS: MarathiRitual[] = [
  {
    code: "01",
    marathiTitle: "केळवण व साखरपुडा",
    title: "Kelvan & Sakhar Puda",
    day: "Sat, 11 Dec",
    time: "11:00 AM",
    location: "Tulsi Angan Courtyard",
    image: "/invite/saee-atharva-wedding/images/kelvan-halad.jpg",
    isoStart: "20271211T110000",
    isoEnd: "20271211T133000",
    description:
      "Traditional sugar-cone offering (sakhar puda), formal exchange of betrothal gifts, and an intimate Kelvan family lunch.",
    wardrobe: "Soft pastels, handloom mulmul kurta or cotton silk saree",
    fabricTone: "#ECA427",
  },
  {
    code: "02",
    marathiTitle: "हळद समारंभ",
    title: "Halad Ceremony",
    day: "Sat, 11 Dec",
    time: "4:00 PM",
    location: "Wada Wooden Verandah",
    image: "/invite/saee-atharva-wedding/images/kelvan-halad.jpg",
    isoStart: "20271211T160000",
    isoEnd: "20271211T183000",
    description:
      "Mango leaves dipped in cooling turmeric and rosewater applied by family & friends amidst acoustic folk songs.",
    wardrobe: "Halad saffron, mustard yellow & crisp ivory cotton",
    fabricTone: "#D95D24",
  },
  {
    code: "03",
    marathiTitle: "संगीत व लावणी संध्या",
    title: "Sangeet & Dholki Sandhya",
    day: "Sat, 11 Dec",
    time: "7:30 PM",
    location: "Mulshi Courtyard Stage",
    image: "/invite/saee-atharva-wedding/images/wada-hero.jpg",
    isoStart: "20271211T193000",
    isoEnd: "20271211T233000",
    description:
      "Family dances, playful Marathi Ukhane rounds, live dholki percussion, and open-air dinner under lantern light.",
    wardrobe: "Rani magenta, peacock teal, indigo & woven zari",
    fabricTone: "#981D4D",
  },
  {
    code: "04",
    marathiTitle: "सीमांत पूजन व अंतरपाट",
    title: "Seemant Poojan & Antarpat",
    day: "Sun, 12 Dec",
    time: "5:00 PM (Muhurat 5:42 PM)",
    location: "Banyan Mandap",
    image: "/invite/saee-atharva-wedding/images/antarpat-lagna.jpg",
    isoStart: "20271212T170000",
    isoEnd: "20271212T183000",
    description:
      "Ceremonial welcome of Atharva's procession, stirring Mangalashtak chants, and lowering the silk Antarpat at dusk.",
    wardrobe: "Paithani or Nauvari silk saree · Kurta-Dhoti & cream Puneri Pheta",
    fabricTone: "#155D63",
  },
  {
    code: "05",
    marathiTitle: "सप्तपदी व लग्नाची पंगत",
    title: "Saptapadi & Keli-Paan Pangat",
    day: "Sun, 12 Dec",
    time: "6:30 PM Onwards",
    location: "Mandap & Heritage Dining Hall",
    image: "/invite/saee-atharva-wedding/images/marathi-couple.jpg",
    isoStart: "20271212T183000",
    isoEnd: "20271212T230000",
    description:
      "Seven sacred steps around the sacrificial fire followed by a celebratory banana-leaf Maharashtrian dinner feast.",
    wardrobe: "Traditional formal silk with a warm woven shawl for valley dusk",
    fabricTone: "#C78B1E",
  },
];

export const UKHANE_CARDS: UkhanaCard[] = [
  {
    id: "u1",
    speaker: "Saee's Ukhana",
    tag: "अर्थव-सई",
    marathi:
      "सह्याद्रीच्या कुशीत दरवळतो मोगऱ्याचा गंध, अथर्वरावांच्या सोबतीने जुळले सप्तपदीचे बंध!",
    englishMeaning:
      "In the lap of the Sahyadris blooms the fragrance of mogra — with Atharva beside me, we tie the sacred bond of seven steps.",
  },
  {
    id: "u2",
    speaker: "Atharva's Ukhana",
    tag: "सई-अथर्व",
    marathi:
      "पैठणीच्या पदरावर शोभतो मोराचा पिसारा, सईचे नाव घेतो, आशीर्वाद द्यावा सारा!",
    englishMeaning:
      "As a peacock feather graces a woven Paithani border, I take Saee's name today and seek everyone's blessings.",
  },
  {
    id: "u3",
    speaker: "Guest Ukhana Prompt",
    tag: "फराळ व पंगत",
    marathi:
      "चांदीच्या ताटात पुरणपोळी अन् साजूक तूप गोड, सई-अथर्वच्या संसाराला लागो सुखाची जोड!",
    englishMeaning:
      "On a silver platter sits warm Puran Poli drizzled in ghee — may Saee & Atharva's home forever overflow with joy.",
  },
];

export const PANGAT_DISHES: PangatDish[] = [
  {
    id: "d1",
    name: "Puran Poli & Katachi Amti",
    marathi: "पुरणपोळी व कटाची आमटी",
    course: "Centerpiece Sweet & Broth",
    note: "Velvety chana-dal & jaggery flatbread brushed with fragrant clarified ghee, balanced by spiced lentil broth.",
    color: "#E8A23B",
    cx: 210,
    cy: 118,
  },
  {
    id: "d2",
    name: "Kesar Amrakhand",
    marathi: "केशर आम्रखंड",
    course: "Festive Mango Dessert",
    note: "Whipped Ratnagiri Alphonso mango and saffron-infused strained yogurt topped with slivered pistachios.",
    color: "#ECA427",
    cx: 132,
    cy: 86,
  },
  {
    id: "d3",
    name: "Masale Bhat",
    marathi: "मसाले भात",
    course: "Signature Ceremonial Rice",
    note: "Aromatic Ambemohar rice simmered with goda masala, tendli, cashews, and freshly grated coconut.",
    color: "#D95D24",
    cx: 288,
    cy: 86,
  },
  {
    id: "d4",
    name: "Kothimbir & Aluchi Vadi",
    marathi: "कोथिंबीर व अळूची वडी",
    course: "Crisp Savoury Farsan",
    note: "Sesame-crusted spiced coriander and colocasia leaf rolls crisped to golden perfection.",
    color: "#76933C",
    cx: 138,
    cy: 152,
  },
  {
    id: "d5",
    name: "Konkani Solkadhi",
    marathi: "थंडगार सोलकढी",
    course: "Cooling Coastal Digestif",
    note: "Blush pink kokum petals blended with fresh silky coconut milk, crushed garlic, and green coriander.",
    color: "#D87389",
    cx: 282,
    cy: 152,
  },
];

export const WARDROBE_PALETTE = [
  {
    title: "Hirwa Chooda & Paithani",
    marathi: "पैठणी व हिरवा चुडा",
    note: "Handwoven magenta, leaf-green bangles & fine temple zari.",
    bg: "#981D4D",
    fg: "#FFF7EA",
  },
  {
    title: "Halad Kesari",
    marathi: "हळदीचा केशरी",
    note: "Warm turmeric marigold cottons for sunny courtyard rituals.",
    bg: "#D95D24",
    fg: "#FFF7EA",
  },
  {
    title: "Peacock Zari & Indigo",
    marathi: "मोरपंखी जर",
    note: "Lustrous jewel teal weaves for twilight Sangeet & Pheras.",
    bg: "#155D63",
    fg: "#FFF7EA",
  },
  {
    title: "Puneri Pheta Ivory",
    marathi: "फेटा व रेशीम",
    note: "Sunlit cream raw silk kurtas, stoles & crisp traditional turbans.",
    bg: "#FCEAD0",
    fg: "#321618",
  },
];

export const INITIAL_RSVPS: RsvpEntry[] = [
  {
    id: "m1",
    name: "Dr. Pradeep & Sunanda Joshi",
    attending: "yes",
    guests: 2,
    dietary: "Traditional Pure Veg",
    note: "Looking forward to hearing the Mangalashtak and blessing Saee & Atharva!",
  },
  {
    id: "m2",
    name: "Nikhil & Gauri Gokhale",
    attending: "yes",
    guests: 4,
    dietary: "Jain Meal",
    note: "Whole family arriving Saturday morning from Pune for Sakhar Puda.",
  },
];
