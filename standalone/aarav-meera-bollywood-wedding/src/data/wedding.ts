export type ChapterKey = "haldi" | "mehendi" | "sangeet" | "wedding";

export interface MovieChapter {
  id: ChapterKey;
  reelNo: string;
  title: string;
  tagline: string;
  date: string;
  isoStart: string;
  isoEnd: string;
  time: string;
  venue: string;
  dressCode: string;
  description: string;
  image: string;
  imageAlt: string;
  posterFilter: string;
  posterOverlay: string;
  accentColor: string;
  ticketArt: string;
}

export interface ReelScene {
  scene: string;
  timecode: string;
  title: string;
  subtitle: string;
  caption: string;
  image: string;
  objectPosition: string;
  gradeClass: string;
}

export const premiereData = {
  studio: "AAIYEJI PICTURES",
  presentsLine: "AAIYEJI PICTURES PRESENTS",
  tagline: "THE BIGGEST LOVE STORY OF THE YEAR.",
  couple: {
    groom: "Aarav",
    groomFull: "Aarav Malhotra",
    groomParents: "Son of Mrs. Priya & Mr. Vikram Malhotra",
    bride: "Meera",
    brideFull: "Meera Kapoor",
    brideParents: "Daughter of Mrs. Kavita & Mr. Rajesh Kapoor",
  },
  dates: {
    weddingDate: "18 February 2027",
    displayRange: "16 – 18 February 2027",
    weddingIso: "2027-02-18T18:00:00+05:30",
    city: "Jaipur, Rajasthan",
  },
  venue: {
    name: "Rambagh Palace Theatre & Lawns",
    address: "Bhawani Singh Road, Rambagh, Jaipur, Rajasthan 302005, India",
    dateTime: "16 – 18 February 2027 · Doors Open 10:30 AM",
    description:
      "Once the royal residence of the Maharaja of Jaipur, this jewel of Rajputana cinema sets the stage for three nights of velvet curtains, brass spotlights, music, and a timeless grand finale.",
    mapsUrl: "https://maps.google.com/?q=Rambagh+Palace+Jaipur+Rajasthan",
    embedUrl: "https://www.google.com/maps?q=Rambagh+Palace,+Jaipur,+Rajasthan&output=embed",
    conciergePhone: "+91 141 238 5700",
    conciergeEmail: "premiere@aaravandmeera.in",
    image: "/to-aarav-meera-bollywood-wedding/assets/theatre-stage.webp",
  },
  storyReels: [
    {
      scene: "REEL 01",
      timecode: "00:04:12",
      title: "The First Meeting",
      subtitle: "INT. JAIPUR COURTYARD — NIGHT",
      caption:
        "Two strangers reached for the same velvet seat before a classic screening under the pink-city sky — and missed the entire first act talking.",
      image: "/to-aarav-meera-bollywood-wedding/assets/theatre-stage.webp",
      objectPosition: "center center",
      gradeClass: "brightness-95 contrast-105 sepia-[12%]",
    },
    {
      scene: "REEL 02",
      timecode: "00:38:45",
      title: "The Unexpected Connection",
      subtitle: "INT. STAGE LIGHTS — DUSK",
      caption:
        "Shared playlists, late-night masala chai, and every ordinary Tuesday turned effortlessly into the kind of romance old cinema songs were written for.",
      image: "/to-aarav-meera-bollywood-wedding/assets/golden-light.webp",
      objectPosition: "center center",
      gradeClass: "brightness-100 contrast-110",
    },
    {
      scene: "REEL 03",
      timecode: "01:14:22",
      title: "The Proposal",
      subtitle: "INT. VELVET CURTAINS — EVENING",
      caption:
        "Beneath a single amber spotlight and the hush of a quiet room, Aarav knelt with an heirloom ring — and the soundtrack swelled in our hearts.",
      image: "/to-aarav-meera-bollywood-wedding/assets/couple-portrait.webp",
      objectPosition: "62% 28%",
      gradeClass: "brightness-100 contrast-105",
    },
    {
      scene: "REEL 04",
      timecode: "02:01:00",
      title: "The Beginning of Forever",
      subtitle: "EXT. RAMBAGH PALACE — 18 FEB 2027",
      caption:
        "Now the curtains rise for our biggest premiere yet — with both families, dearest friends, and three unforgettable days in Jaipur.",
      image: "/to-aarav-meera-bollywood-wedding/assets/couple-portrait.webp",
      objectPosition: "center 22%",
      gradeClass: "brightness-95 contrast-110 saturate-110",
    },
  ] as ReelScene[],
  events: [
    {
      id: "haldi",
      reelNo: "CHAPTER I",
      title: "HALDI",
      tagline: "THE YELLOW CHAPTER",
      date: "Tuesday, 16 February 2027",
      isoStart: "20270216T050000Z",
      isoEnd: "20270216T080000Z",
      time: "10:30 AM – 1:30 PM",
      venue: "Surya Mahal Courtyard",
      dressCode: "Marigold Gold, Warm Mustard & Ivory Silk",
      description:
        "A radiant morning opening shot — turmeric blessings, marigold showers, classic folk beats, and sunlit laughter across the palace veranda.",
      image: "/to-aarav-meera-bollywood-wedding/assets/golden-light.webp",
      imageAlt: "Golden cinematic spotlight texture framing the Haldi chapter poster",
      posterFilter: "hue-rotate-[18deg] saturate-[1.35] brightness-110",
      posterOverlay: "linear-gradient(180deg, rgba(59,16,28,0.35) 0%, rgba(197,164,109,0.22) 45%, rgba(19,13,16,0.94) 100%)",
      accentColor: "#E8C36A",
      ticketArt: "/to-aarav-meera-bollywood-wedding/assets/tickets/ticket-ivory-top.webp",
    },
    {
      id: "mehendi",
      reelNo: "CHAPTER II",
      title: "MEHENDI",
      tagline: "THE COLOURFUL CHAPTER",
      date: "Wednesday, 17 February 2027",
      isoStart: "20270217T093000Z",
      isoEnd: "20270217T130000Z",
      time: "3:00 PM – 6:30 PM",
      venue: "Jaipur Pavilion Garden",
      dressCode: "Velvet Rose, Emerald & Vintage Florals",
      description:
        "An exuberant afternoon montage of heirloom henna, brass bangles, fresh floral garlands, acoustic qawwali, and joyful colour.",
      image: "/to-aarav-meera-bollywood-wedding/assets/theatre-stage.webp",
      imageAlt: "Vintage theatre floral stage framing the Mehendi chapter poster",
      posterFilter: "saturate-[1.28] contrast-[1.05] brightness-95",
      posterOverlay: "linear-gradient(180deg, rgba(117,29,43,0.32) 0%, rgba(59,16,28,0.45) 50%, rgba(19,13,16,0.95) 100%)",
      accentColor: "#D87A88",
      ticketArt: "/to-aarav-meera-bollywood-wedding/assets/tickets/ticket-burgundy-top.webp",
    },
    {
      id: "sangeet",
      reelNo: "CHAPTER III",
      title: "SANGEET",
      tagline: "THE MUSICAL CHAPTER",
      date: "Wednesday, 17 February 2027",
      isoStart: "20270217T140000Z",
      isoEnd: "20270217T190000Z",
      time: "7:30 PM – Midnight",
      venue: "Grand Ballroom Theatre",
      dressCode: "Black Tie Bollywood · Velvet, Champagne & Sequins",
      description:
        "Lights, camera, choreography. Classic Bollywood anthems meet sweeping orchestral strings, spotlight solos, and dancing until the final reel.",
      image: "/to-aarav-meera-bollywood-wedding/assets/burgundy-curtains.webp",
      imageAlt: "Grand velvet burgundy theatre curtains framing the Sangeet chapter poster",
      posterFilter: "contrast-[1.12] brightness-95",
      posterOverlay: "linear-gradient(180deg, rgba(19,13,16,0.28) 0%, rgba(59,16,28,0.52) 52%, rgba(19,13,16,0.96) 100%)",
      accentColor: "#C5A46D",
      ticketArt: "/to-aarav-meera-bollywood-wedding/assets/tickets/ticket-burgundy-mid.webp",
    },
    {
      id: "wedding",
      reelNo: "CHAPTER IV",
      title: "WEDDING",
      tagline: "THE GRAND FINALE",
      date: "Thursday, 18 February 2027",
      isoStart: "20270218T123000Z",
      isoEnd: "20270218T173000Z",
      time: "6:00 PM – 11:00 PM",
      venue: "Rambagh Central Lawn",
      dressCode: "Regal Indian Formals · Ivory, Antique Gold & Crimson",
      description:
        "The premiere we have waited a lifetime for — a royal baraat, twilight varmala beneath moving spotlights, and seven sacred vows sealing forever.",
      image: "/to-aarav-meera-bollywood-wedding/assets/couple-portrait.webp",
      imageAlt: "Cinematic portrait of Aarav and Meera in royal wedding attire before velvet drapes",
      posterFilter: "contrast-[1.06] brightness-95",
      posterOverlay: "linear-gradient(180deg, rgba(19,13,16,0.2) 0%, rgba(59,16,28,0.38) 55%, rgba(19,13,16,0.95) 100%)",
      accentColor: "#E8D7B8",
      ticketArt: "/to-aarav-meera-bollywood-wedding/assets/tickets/ticket-reel-rsvp.webp",
    },
  ] as MovieChapter[],
  assets: {
    theatreStage: "/to-aarav-meera-bollywood-wedding/assets/theatre-stage.webp",
    burgundyCurtains: "/to-aarav-meera-bollywood-wedding/assets/burgundy-curtains.webp",
    curtainLeft: "/to-aarav-meera-bollywood-wedding/assets/curtain-left.webp",
    curtainRight: "/to-aarav-meera-bollywood-wedding/assets/curtain-right.webp",
    filmStrips: "/to-aarav-meera-bollywood-wedding/assets/film-strips.webp",
    filmStripsAlpha: "/to-aarav-meera-bollywood-wedding/assets/film-strips-alpha.webp",
    couplePortrait: "/to-aarav-meera-bollywood-wedding/assets/couple-portrait.webp",
    goldenLight: "/to-aarav-meera-bollywood-wedding/assets/golden-light.webp",
    tickets: {
      burgundyTop: "/to-aarav-meera-bollywood-wedding/assets/tickets/ticket-burgundy-top.webp",
      ivoryTop: "/to-aarav-meera-bollywood-wedding/assets/tickets/ticket-ivory-top.webp",
      projector: "/to-aarav-meera-bollywood-wedding/assets/tickets/ticket-projector.webp",
      marqueeIvory: "/to-aarav-meera-bollywood-wedding/assets/tickets/marquee-ivory.webp",
      burgundyMid: "/to-aarav-meera-bollywood-wedding/assets/tickets/ticket-burgundy-mid.webp",
      reelRsvp: "/to-aarav-meera-bollywood-wedding/assets/tickets/ticket-reel-rsvp.webp",
      stageFrame: "/to-aarav-meera-bollywood-wedding/assets/tickets/stage-curtain-frame.webp",
    },
  },
} as const;
