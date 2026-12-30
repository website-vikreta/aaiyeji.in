export type ChapterId = "haldi" | "mehendi" | "sangeet" | "wedding";

export interface EventChapter {
  id: ChapterId;
  roman: string;
  eyebrow: string;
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
  imageAlt: string;
  toneOverlay: string;
  ornament: string;
}

export interface StoryScene {
  roman: string;
  year: string;
  location: string;
  title: string;
  caption: string;
  image: string;
  imageAlt: string;
  objectPosition?: string;
}

export const weddingData = {
  brand: "Aaiyeji",
  couple: {
    bride: "Rhea",
    brideFull: "Rhea Oberoi",
    brideParents: "Daughter of Mrs. Meenakshi & Mr. Vikram Oberoi",
    groom: "Kabir",
    groomFull: "Kabir Devgan",
    groomParents: "Son of Mrs. Nandini & Mr. Rajeshwar Devgan",
  },
  dates: {
    range: "18 – 20 November 2027",
    weddingDateDisplay: "Saturday, the Twentieth of November, Two Thousand Twenty-Seven",
    weddingIso: "2027-11-20T18:30:00+05:30",
    city: "Udaipur, Rajasthan",
  },
  invitation: {
    preTitle: "A Cinematic Celebration in Three Acts",
    message:
      "When dusk settles over Lake Pichola and a hundred brass lanterns awaken along the carved marble arches, we invite you to gather with us for three luminous evenings of heritage, music, and sacred vows.",
    rsvpDeadline: "Kindly confirm your presence by 10 October 2027",
    closingLine: "Until the lanterns are lit again — thank you for being part of our story.",
    hashtag: "#RheaAndKabir",
  },
  venue: {
    name: "Taj Lake Palace & Jagmandir Courtyard",
    address: "Lake Pichola, Pichola, Udaipur, Rajasthan 313001, India",
    description:
      "Floating like sculpted ivory across midnight waters, the historic island palace glows solely by brass lamps, rose-filled marble urns, and the quiet reflection of the Aravalli hills.",
    mapsUrl: "https://maps.google.com/?q=Taj+Lake+Palace+Udaipur+Rajasthan",
    embedUrl: "https://www.google.com/maps?q=Taj+Lake+Palace,+Udaipur,+Rajasthan&output=embed",
    conciergePhone: "+91 294 242 8800",
    conciergeEmail: "concierge@rheaandkabir.in",
    image: "/to-rhea-kabir-wedding/assets/courtyard-fountain.webp",
    travel: [
      {
        tag: "By Air",
        title: "Maharana Pratap Airport (UDR)",
        detail: "Direct flights from Delhi, Mumbai, Bengaluru & Jaipur. Private vintage sedans meet guests at Arrivals.",
        time: "≈ 45 min to jetty",
      },
      {
        tag: "By Boat",
        title: "Bansi Ghat Royal Jetty",
        detail: "Private lantern-lit shikara transfers glide across Lake Pichola directly to the palace portico every 15 minutes.",
        time: "≈ 8 min crossing",
      },
      {
        tag: "Residence",
        title: "Palace Suites & Heritage Wings",
        detail: "Courtyard and lake-facing suites are reserved under the Oberoi–Devgan celebration block.",
        time: "Check-in 17 Nov",
      },
    ],
  },
  story: [
    {
      roman: "I",
      year: "2020",
      location: "Udaipur",
      title: "The First Evening",
      caption:
        "Across a quiet fountain courtyard after a winter rain, two strangers lingered until every brass lantern burned low — neither ready to say goodnight.",
      image: "/to-rhea-kabir-wedding/assets/courtyard-fountain.webp",
      imageAlt: "Illuminated Rajasthan palace courtyard with marble fountain and lanterns at night",
      objectPosition: "center center",
    },
    {
      roman: "II",
      year: "2022",
      location: "Jaipur",
      title: "Bougainvillea & Letters",
      caption:
        "Between flights, handwritten notes, and long twilight conversations framed by pink bougainvillea, distance taught us the quiet grace of choosing each other daily.",
      image: "/to-rhea-kabir-wedding/assets/mehendi.webp",
      imageAlt: "Evening palace courtyard draped with bougainvillea, jasmine canopy, and painted floor motifs",
      objectPosition: "center 40%",
    },
    {
      roman: "III",
      year: "2024",
      location: "Jodhpur",
      title: "A Song Beneath the Arches",
      caption:
        "As classical tabla echoed across velvet-curtained colonnades, we realised home was never a city — it was the stillness we found beside one another.",
      image: "/to-rhea-kabir-wedding/assets/sangeet.webp",
      imageAlt: "Grand palace sangeet stage with deep teal curtains, brass lanterns, tabla, and sitar",
      objectPosition: "center center",
    },
    {
      roman: "IV",
      year: "2026",
      location: "Lake Pichola",
      title: "Under a Thousand Lamps",
      caption:
        "Returning to the waters where it all began, Kabir knelt beneath a canopy of white roses and candlelight — and the next chapter opened in gold.",
      image: "/to-rhea-kabir-wedding/assets/wedding-mandap.webp",
      imageAlt: "Candlelit floral wedding mandap inside a midnight palace courtyard",
      objectPosition: "center center",
    },
  ] as StoryScene[],
  events: [
    {
      id: "haldi",
      roman: "I",
      eyebrow: "Chapter I · Morning Light",
      title: "Haldi",
      subtitle: "The Marigold Veranda",
      date: "Thursday, 18 November 2027",
      isoStart: "20271118T050000Z",
      isoEnd: "20271118T080000Z",
      time: "10:30 AM – 1:30 PM",
      venue: "East Sandstone Colonnade",
      dressCode: "Warm Ochre, Marigold & Unbleached Silk",
      description:
        "Before midnight descends, the palace wakes in sunlit gold — cascades of marigold garlands, brass urlis brimming with turmeric water, temple bells, and joyful morning melodies.",
      image: "/to-rhea-kabir-wedding/assets/haldi.webp",
      imageAlt: "Sunlit palace veranda draped in golden marigold garlands and brass urli bowls for Haldi",
      toneOverlay: "linear-gradient(180deg, rgba(8,14,28,0.52) 0%, rgba(20,16,8,0.35) 45%, rgba(8,14,28,0.92) 100%)",
      ornament: "/to-rhea-kabir-wedding/assets/ornaments/bell_tassel.webp",
    },
    {
      id: "mehendi",
      roman: "II",
      eyebrow: "Chapter II · Twilight Hour",
      title: "Mehendi",
      subtitle: "The Bougainvillea Courtyard",
      date: "Thursday, 18 November 2027",
      isoStart: "20271118T113000Z",
      isoEnd: "20271118T150000Z",
      time: "5:00 PM – 8:30 PM",
      venue: "Inner Heritage Chowk",
      dressCode: "Emerald, Antique Gold & Champagne",
      description:
        "As dusk dyes the Aravalli sky royal blue, intricate henna motifs mirror the chalked courtyard floor beneath hanging pierced-brass lanterns and cascades of jasmine.",
      image: "/to-rhea-kabir-wedding/assets/mehendi.webp",
      imageAlt: "Twilight palace courtyard with hanging brass lanterns, jasmine canopy, and bougainvillea for Mehendi",
      toneOverlay: "linear-gradient(180deg, rgba(8,14,28,0.48) 0%, rgba(8,14,28,0.28) 45%, rgba(8,14,28,0.92) 100%)",
      ornament: "/to-rhea-kabir-wedding/assets/ornaments/medallion.webp",
    },
    {
      id: "sangeet",
      roman: "III",
      eyebrow: "Chapter III · Midnight Opera",
      title: "Sangeet",
      subtitle: "The Velvet Baradari",
      date: "Friday, 19 November 2027",
      isoStart: "20271119T140000Z",
      isoEnd: "20271119T190000Z",
      time: "7:30 PM – Midnight",
      venue: "Grand Darbar Stage",
      dressCode: "Black Tie Indian · Midnight Navy, Bronze & Gold",
      description:
        "Deep velvet drapes part before a carved jali stage lit with brass oil lamps. Classical tabla and sitar swell into an unforgettable night of choreography, champagne toasts, and dancing under the stars.",
      image: "/to-rhea-kabir-wedding/assets/sangeet.webp",
      imageAlt: "Royal palace stage at night with velvet drapes, carved jali screen, lanterns, tabla, and sitar",
      toneOverlay: "linear-gradient(180deg, rgba(8,14,28,0.46) 0%, rgba(8,14,28,0.30) 45%, rgba(8,14,28,0.94) 100%)",
      ornament: "/to-rhea-kabir-wedding/assets/ornaments/lantern_tall.webp",
    },
    {
      id: "wedding",
      roman: "IV",
      eyebrow: "Chapter IV · The Sacred Vows",
      title: "Wedding & Pheras",
      subtitle: "The Candlelit Mandap",
      date: "Saturday, 20 November 2027",
      isoStart: "20271120T130000Z",
      isoEnd: "20271120T180000Z",
      time: "6:30 PM – 11:30 PM",
      venue: "Jagmandir Central Courtyard",
      dressCode: "Royal Heritage Formals · Ivory, Gold & Deep Jewel Tones",
      description:
        "A torch-lit boat procession leads to a marble mandap overflowing with ivory roses and shimmering sheer curtains — where seven sacred vows seal a lifetime beneath the midnight sky.",
      image: "/to-rhea-kabir-wedding/assets/wedding-mandap.webp",
      imageAlt: "Candlelit wedding mandap covered in blush and ivory roses beneath a deep midnight navy sky",
      toneOverlay: "linear-gradient(180deg, rgba(8,14,28,0.45) 0%, rgba(8,14,28,0.28) 42%, rgba(8,14,28,0.95) 100%)",
      ornament: "/to-rhea-kabir-wedding/assets/ornaments/rosette.webp",
    },
  ] as EventChapter[],
  assets: {
    heroPalace: "/to-rhea-kabir-wedding/assets/hero-palace.webp",
    courtyard: "/to-rhea-kabir-wedding/assets/courtyard-fountain.webp",
    ornaments: {
      lanternTall: "/to-rhea-kabir-wedding/assets/ornaments/lantern_tall.webp",
      lanternRound: "/to-rhea-kabir-wedding/assets/ornaments/lantern_round.webp",
      jharokhaTriple: "/to-rhea-kabir-wedding/assets/ornaments/jharokha_triple.webp",
      jharokhaSingle: "/to-rhea-kabir-wedding/assets/ornaments/jharokha_single.webp",
      cornerFiligree: "/to-rhea-kabir-wedding/assets/ornaments/corner_filigree.webp",
      archwayCarved: "/to-rhea-kabir-wedding/assets/ornaments/archway_carved.webp",
      dividerTop: "/to-rhea-kabir-wedding/assets/ornaments/divider_top.webp",
      dividerLotus: "/to-rhea-kabir-wedding/assets/ornaments/divider_lotus.webp",
      starCenter: "/to-rhea-kabir-wedding/assets/ornaments/star_center.webp",
      bellTassel: "/to-rhea-kabir-wedding/assets/ornaments/bell_tassel.webp",
      medallion: "/to-rhea-kabir-wedding/assets/ornaments/medallion.webp",
      rosette: "/to-rhea-kabir-wedding/assets/ornaments/rosette.webp",
    },
  },
} as const;
