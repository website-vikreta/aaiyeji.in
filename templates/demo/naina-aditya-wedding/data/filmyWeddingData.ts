export interface TrainStation {
  stop: string;
  coach: string;
  stationName: string;
  songTagline: string;
  dialogue: string;
  day: string;
  time: string;
  platformVenue: string;
  image: string;
  isoStart: string;
  isoEnd: string;
  costumeCode: string;
  snackStop: string;
  badgeHex: string;
}

export interface VinylTrack {
  id: string;
  side: string;
  songTitle: string;
  movie: string;
  lyricExcerpt: string;
  coupleNote: string;
  sleeveColor: string;
}

export interface FilmCrewCredit {
  role: string;
  names: string;
}

export interface RsvpEntry {
  id: string;
  name: string;
  attending: "yes" | "no";
  guests: number;
  dietary?: string;
  dialogue?: string;
}

export const EXPRESS_INFO = {
  invocation: "|| श्री गणेशाय नमः || · शुभ विवाह",
  trainNo: "SHUBH VIVAH EXPRESS",
  routeHeader: "THE WEDDING OF NAINA & ADITYA · UDAIPUR",
  pnrCode: "18–19 DEC 2027",
  productionBanner: "WITH THE BLESSINGS OF BOTH FAMILIES",
  brideFirst: "Naina",
  brideFull: "Naina Kapoor",
  brideRelation: "Daughter of Smt. Rekha & Shri Harshvardhan Kapoor",
  brideCity: "Mumbai",
  groomFirst: "Aditya",
  groomFull: "Aditya Khurana",
  groomRelation: "Son of Smt. Sunita & Shri Rajeev Khurana",
  groomCity: "New Delhi",
  logline:
    "Two joyful souls, one memorable train journey from Mumbai, and a celebration filled with flowers, music, and seven sacred vows by the lake.",
  dates: "18 – 19 December 2027",
  departureISO: "2027-12-19T16:30:00+05:30",
  venue: "Suryakoti Palace Gardens",
  city: "Udaipur, Rajasthan",
  address: "Fateh Sagar Ridge Road, Udaipur 313001",
  stayWindow: "Check-In: Fri, 17 Dec (3:00 PM) – Mon, 20 Dec (11:00 AM)",
  transferNote:
    "Complimentary family cars greet every guest at Udaipur City Station & Dabok Airport.",
  mapsUrl: "https://maps.google.com/?q=Fateh+Sagar+Lake+Udaipur",
};

export const TRAIN_STATIONS: TrainStation[] = [
  {
    stop: "01",
    coach: "Coach A1 · Marigold",
    stationName: "Haldi Halt",
    songTagline: "“Genda Phool · Peeli Haldi”",
    dialogue:
      "Picture abhi shuru hui hai — arrive early for brass trays, flying yellow marigold, and cutting chai!",
    day: "Sat, 18 Dec",
    time: "10:30 AM – 1:00 PM",
    platformVenue: "Platform 1 · Mango Courtyard",
    image: "/invite/naina-aditya-wedding/images/station-mehendi.jpg",
    isoStart: "20271218T103000",
    isoEnd: "20271218T130000",
    costumeCode: "Mustard Yellow, Sunshine Stripes & Vintage Wayfarers",
    snackStop: "Bun Maska, Masala Chai & Kanda Poha Express Cart",
    badgeHex: "#F2B705",
  },
  {
    stop: "02",
    coach: "Coach B2 · Mint",
    stationName: "Mehendi Junction",
    songTagline: "“Mehendi Laga Ke Rakhna”",
    dialogue:
      "Dholak beats, intricate henna motifs, and an afternoon mela straight out of a Sunday afternoon matinee.",
    day: "Sat, 18 Dec",
    time: "2:30 PM – 5:30 PM",
    platformVenue: "Platform 2 · Lawn Pavilion",
    image: "/invite/naina-aditya-wedding/images/station-mehendi.jpg",
    isoStart: "20271218T143000",
    isoEnd: "20271218T173000",
    costumeCode: "Mint Green, Tangerine & Playful Block-Print Kurta Sets",
    snackStop: "Bhel Puri Junction & Rose Thandai Chiller",
    badgeHex: "#1F6E6C",
  },
  {
    stop: "03",
    coach: "Coach C3 · Marquee",
    stationName: "Sangeet Studio",
    songTagline: "“Kajra Re × Bole Chudiyan”",
    dialogue:
      "Lights, camera, choreographed chaos — if you aren't on the dance floor by 9 PM, Aditya's cousins will find you!",
    day: "Sat, 18 Dec",
    time: "8:00 PM – Late",
    platformVenue: "Platform 3 · Starlight Marquee",
    image: "/invite/naina-aditya-wedding/images/station-sangeet.jpg",
    isoStart: "20271218T200000",
    isoEnd: "20271218T235900",
    costumeCode: "Retro Disco Sequins, Midnight Velvet & Gold Accents",
    snackStop: "Late-Night Pav Bhaji & Jalebi Counter",
    badgeHex: "#D63230",
  },
  {
    stop: "04",
    coach: "Engine 1 · Grand Finale",
    stationName: "Shaadi Terminus",
    songTagline: "“Tujhe Dekha To Yeh Jaana Sanam”",
    dialogue:
      "Baraat arrives on full steam! Sunset Varmala over the lake followed by Vedic Pheras & the Grand Reception.",
    day: "Sun, 19 Dec",
    time: "4:30 PM Baraat · 6:30 PM Pheras · 8:30 PM Reception",
    platformVenue: "Main Terminus · Lakefront Mandap",
    image: "/invite/naina-aditya-wedding/images/station-pheras.jpg",
    isoStart: "20271219T163000",
    isoEnd: "20271219T233000",
    costumeCode: "Classic Indian Formalwear · Red, Emerald, Ivory & Champagne",
    snackStop: "Royal Mughlai & Rajasthani Gala Supper",
    badgeHex: "#141824",
  },
];

export const VINYL_JUKEBOX: VinylTrack[] = [
  {
    id: "v1",
    side: "SIDE A · TRACK 01",
    songTitle: "Mehendi Laga Ke Rakhna",
    movie: "Dilwale Dulhania Le Jayenge (1995)",
    lyricExcerpt:
      "“Mehendi laga ke rakhna, doli saja ke rakhna — lene tujhe o gori, aayenge tere sajna!”",
    coupleNote:
      "Aditya's non-negotiable Baraat entrance anthem — expect sunglasses and dramatic coat-flips.",
    sleeveColor: "#D63230",
  },
  {
    id: "v2",
    side: "SIDE A · TRACK 02",
    songTitle: "Chaiyya Chaiyya",
    movie: "Dil Se.. (1998)",
    lyricExcerpt:
      "“Jinke sar ho ishq ki chhaon, paaon ke neeche jannat hogi — chal chaiyya chaiyya!”",
    coupleNote:
      "Our tribute to our very first train trip from Dadar to Pune during monsoon rains.",
    sleeveColor: "#F2B705",
  },
  {
    id: "v3",
    side: "SIDE B · TRACK 01",
    songTitle: "Tenu Leke Main Jawanga",
    movie: "Salaam-e-Ishq (2007)",
    lyricExcerpt:
      "“Tenu leke main jawanga, dil deke main jawanga — aake tere dar par shaadi karke jawanga!”",
    coupleNote:
      "The Sangeet family flashmob opener rehearsed over 40 Sunday video calls.",
    sleeveColor: "#1F6E6C",
  },
  {
    id: "v4",
    side: "SIDE B · TRACK 02",
    songTitle: "Din Shagna Da",
    movie: "Phillauri (2017)",
    lyricExcerpt:
      "“Din shagna da chadheya, aao sakhiyon ni vehra sajeya…”",
    coupleNote:
      "Naina's bridal walk under the phoolon ki chadar as the Udaipur sunset turns amber.",
    sleeveColor: "#141824",
  },
];

export const FILM_CREDITS: FilmCrewCredit[] = [
  {
    role: "Bride's Parents & Hosts",
    names: "Smt. Rekha & Shri Harshvardhan Kapoor",
  },
  {
    role: "Groom's Parents & Hosts",
    names: "Smt. Sunita & Shri Rajeev Khurana",
  },
  {
    role: "With Warm Affection From",
    names: "The Kapoor & Khurana Families",
  },
  {
    role: "Wedding Hospitality",
    names: "Suryakoti Palace Gardens, Udaipur",
  },
];

export const INITIAL_RSVPS: RsvpEntry[] = [
  {
    id: "f1",
    name: "Kabir & Tara Malhotra",
    attending: "yes",
    guests: 2,
    dietary: "Pure Veg Express",
    dialogue: "“Don't underestimate the power of the groom's Baraat dance crew!”",
  },
  {
    id: "f2",
    name: "Vikram & Rhea Sethi",
    attending: "yes",
    guests: 3,
    dietary: "Jain / Veg",
    dialogue: "“Bade bade deshon mein, Naina & Aditya ki shaadi sabse hit hogi!”",
  },
];
