export type StationKey = "haldi" | "mehendi" | "sangeet" | "wedding";

export interface StationStop {
  id: StationKey;
  code: string;
  stopNo: string;
  platform: string;
  title: string;
  subtitle: string;
  date: string;
  isoStart: string;
  isoEnd: string;
  time: string;
  venue: string;
  dressCode: string;
  description: string;
  image: string;
  ticketArt: string;
  accentHex: string;
  progressPct: number;
}

export interface WindowChapter {
  id: string;
  label: string;
  title: string;
  milepost: string;
  caption: string;
  image: string;
  position: string;
  filter: string;
}

export const railwayData = {
  trainName: "THE LOVE EXPRESS",
  trainNumber: "IR · 1802",
  tagline: "Every Love Story Has a Destination.",
  couple: {
    groom: "Aarav",
    groomFull: "Aarav Sharma",
    bride: "Meera",
    brideFull: "Meera Nair",
    groomParents: "Son of Mrs. Sunita & Mr. Arvind Sharma",
    brideParents: "Daughter of Mrs. Lakshmi & Mr. Vikram Nair",
  },
  dates: {
    weddingDate: "18 February 2027",
    range: "16 – 18 February 2027",
    weddingIso: "2027-02-18T17:30:00+05:30",
    destination: "Jaipur, Rajasthan",
    destinationShort: "JAIPUR",
  },
  destination: {
    venue: "Jai Mahal Palace Gardens",
    stationCode: "JP · PLATFORM 01",
    address: "Jacob Road, Civil Lines, Jaipur, Rajasthan 302006, India",
    description:
      "A restored 18th-century Indo-Saracenic palace surrounded by eighteen acres of Mughal gardens, just ten minutes from Jaipur Junction — our final stop for three unforgettable days.",
    mapsUrl: "https://maps.google.com/?q=Jai+Mahal+Palace+Jaipur+Rajasthan",
    embedUrl: "https://www.google.com/maps?q=Jai+Mahal+Palace,+Jaipur,+Rajasthan&output=embed",
    conciergePhone: "+91 141 660 1111",
    conciergeEmail: "stationmaster@loveexpress.in",
    image: "/to-aarav-meera-express-wedding/assets/station-hero.webp",
  },
  windowChapters: [
    {
      id: "first-station",
      label: "The First Station",
      title: "Where We Met",
      milepost: "KM 000 · MUMBAI",
      caption:
        "A rainy evening at a bookshop cafe right beside the local line. Two tickets home, one shared table, and four missed trains later.",
      image: "/to-aarav-meera-express-wedding/assets/train-window.webp",
      position: "center center",
      filter: "brightness-95 contrast-105 saturate-95",
    },
    {
      id: "unexpected",
      label: "The Unexpected Journey",
      title: "When We Became Friends",
      milepost: "KM 412 · UDAIPUR",
      caption:
        "Window-seat debates over playlists, roadside cutting chai at brief halts, and discovering that every long journey flies past beside the right passenger.",
      image: "/to-aarav-meera-express-wedding/assets/station-hero.webp",
      position: "65% 45%",
      filter: "brightness-95 sepia-[12%] saturate-105",
    },
    {
      id: "turning-point",
      label: "The Turning Point",
      title: "When We Fell in Love",
      milepost: "KM 788 · JODHPUR",
      caption:
        "Somewhere between golden sunset plains and quiet hill-station platforms, Aarav asked one simple question — turning a shared trip into forever.",
      image: "/to-aarav-meera-express-wedding/assets/steam-train.webp",
      position: "40% 35%",
      filter: "brightness-95 contrast-108 saturate-110",
    },
    {
      id: "final-destination",
      label: "The Final Destination",
      title: "Forever Together",
      milepost: "KM 1,148 · JAIPUR",
      caption:
        "Now the signal turns green for Jaipur — where our families wait on Platform 01 to celebrate the arrival of our greatest chapter.",
      image: "/to-aarav-meera-express-wedding/assets/compartment.webp",
      position: "22% 45%",
      filter: "brightness-100 contrast-105",
    },
  ] as WindowChapter[],
  stations: [
    {
      id: "haldi",
      code: "HLD",
      stopNo: "STATION 01",
      platform: "PF 01",
      title: "HALDI",
      subtitle: "Morning Departure · Marigold Halt",
      date: "Tuesday, 16 February 2027",
      isoStart: "20270216T050000Z",
      isoEnd: "20270216T080000Z",
      time: "10:30 AM – 1:30 PM",
      venue: "Sunlit Courtyard Lawn",
      dressCode: "Warm Mustard, Marigold & Handloom Cream",
      description:
        "Fresh turmeric blessings, marigold showers, chilled nimbu-pani from vintage station carts, and cheerful acoustic folk music beneath morning skies.",
      image: "/to-aarav-meera-express-wedding/assets/station-hero.webp",
      ticketArt: "/to-aarav-meera-express-wedding/assets/tickets/ticket-train.webp",
      accentHex: "#C9922C",
      progressPct: 0,
    },
    {
      id: "mehendi",
      code: "MHD",
      stopNo: "STATION 02",
      platform: "PF 02",
      title: "MEHENDI",
      subtitle: "Afternoon Halt · Garden Veranda",
      date: "Wednesday, 17 February 2027",
      isoStart: "20270217T093000Z",
      isoEnd: "20270217T130000Z",
      time: "3:00 PM – 6:30 PM",
      venue: "Bougainvillea Terrace",
      dressCode: "Railway Green, Rust Terracotta & Printed Linen",
      description:
        "Unhurried henna artistry, kulhad chai served in clay cups, painted glass bangles, and afternoon melodies drifting across the veranda.",
      image: "/to-aarav-meera-express-wedding/assets/train-window.webp",
      ticketArt: "/to-aarav-meera-express-wedding/assets/tickets/ticket-signal.webp",
      accentHex: "#234A3A",
      progressPct: 33.33,
    },
    {
      id: "sangeet",
      code: "SGT",
      stopNo: "STATION 03",
      platform: "PF 03",
      title: "SANGEET",
      subtitle: "Night Express · Brass Lanterns",
      date: "Wednesday, 17 February 2027",
      isoStart: "20270217T140000Z",
      isoEnd: "20270217T190000Z",
      time: "7:30 PM – Midnight",
      venue: "The Grand Darbar Hall",
      dressCode: "Antique Brass, Deep Forest & Velvet Jewels",
      description:
        "All aboard the midnight musical! Warm station lamps illuminate spirited family dances, retro Hindi classics, and celebrations long past midnight.",
      image: "/to-aarav-meera-express-wedding/assets/compartment.webp",
      ticketArt: "/to-aarav-meera-express-wedding/assets/tickets/ticket-bridge.webp",
      accentHex: "#A84D38",
      progressPct: 66.66,
    },
    {
      id: "wedding",
      code: "JPR",
      stopNo: "STATION 04",
      platform: "PF 04 · TERMINUS",
      title: "THE WEDDING",
      subtitle: "Grand Arrival · Forever Terminus",
      date: "Thursday, 18 February 2027",
      isoStart: "20270218T120000Z",
      isoEnd: "20270218T170000Z",
      time: "5:30 PM – 10:30 PM",
      venue: "Central Palace Lawns",
      dressCode: "Heritage Indian Formals · Cream, Rust & Brass",
      description:
        "Our train pulls gracefully into Jaipur. A royal baraat procession, golden-hour varmala, seven sacred vows around the fire, and a celebratory feast.",
      image: "/to-aarav-meera-express-wedding/assets/steam-train.webp",
      ticketArt: "/to-aarav-meera-express-wedding/assets/tickets/ticket-station.webp",
      accentHex: "#B18A50",
      progressPct: 100,
    },
  ] as StationStop[],
  compartment: {
    heading: "The Compartment",
    subheading: "A quiet corner reserved for two",
    note: "We wanted our wedding to feel less like a schedule and more like a scenic train ride with the people we love most — full of conversation, shared snacks from steel tiffins, warm sunlight through brass railings, and nowhere else to rush.",
    signature: "With love, Aarav & Meera",
  },
  assets: {
    stationHero: "/to-aarav-meera-express-wedding/assets/station-hero.webp",
    steamTrain: "/to-aarav-meera-express-wedding/assets/steam-train.webp",
    compartment: "/to-aarav-meera-express-wedding/assets/compartment.webp",
    trainWindow: "/to-aarav-meera-express-wedding/assets/train-window.webp",
    postcardBg: "/to-aarav-meera-express-wedding/assets/postcard-bg.webp",
    tickets: {
      train: "/to-aarav-meera-express-wedding/assets/tickets/ticket-train.webp",
      clock: "/to-aarav-meera-express-wedding/assets/tickets/ticket-clock.webp",
      signal: "/to-aarav-meera-express-wedding/assets/tickets/ticket-signal.webp",
      bridge: "/to-aarav-meera-express-wedding/assets/tickets/ticket-bridge.webp",
      station: "/to-aarav-meera-express-wedding/assets/tickets/ticket-station.webp",
      tagLuggage: "/to-aarav-meera-express-wedding/assets/tickets/tag-luggage.webp",
      tagWindow: "/to-aarav-meera-express-wedding/assets/tickets/tag-window.webp",
    },
    objects: {
      clockHanging: "/to-aarav-meera-express-wedding/assets/objects/clock-hanging.webp",
      lanternBrass: "/to-aarav-meera-express-wedding/assets/objects/lantern-brass.webp",
      trunkGreen: "/to-aarav-meera-express-wedding/assets/objects/trunk-green.webp",
      signCream: "/to-aarav-meera-express-wedding/assets/objects/sign-cream.webp",
      whistleBrass: "/to-aarav-meera-express-wedding/assets/objects/whistle-brass.webp",
      boardGreen: "/to-aarav-meera-express-wedding/assets/objects/board-green.webp",
    },
  },
} as const;
