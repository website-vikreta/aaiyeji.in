/**
 * Wedding Invitation Configuration
 * ------------------------------------------------------------
 * Edit any detail below to personalize the entire website.
 * Dates use ISO format (YYYY-MM-DDTHH:MM:SS) for the live
 * countdown timer and downloadable .ics calendar invites.
 */

window.WeddingApp = window.WeddingApp || {};
window.WeddingApp.CONFIG = {
  couple: {
    partnerOne: "Elena",
    partnerOneFull: "Elena Claire Vance",
    partnerOneParents: "Daughter of Mr. & Mrs. Arthur Vance",
    partnerTwo: "Julian",
    partnerTwoFull: "Julian Alexander Sterling",
    partnerTwoParents: "Son of Dr. & Mrs. Henrik Sterling",
    monogram: "E & J",
    initials: ["E", "J"],
    hashtag: "#ElenaAndJulian2027",
    contactEmail: "rsvp@elenaandjulian.example",
    whatsappNumber: "", // Optional: digits with country code e.g. "14155552671"
  },

  date: {
    isoStart: "2027-09-18T16:30:00+02:00",
    isoEnd: "2027-09-18T23:59:00+02:00",
    displayDate: "September 18, 2027",
    dayOfWeek: "Saturday",
    rsvpDeadline: "August 1, 2027",
  },

  hero: {
    eyebrow: "Together with their families",
    subtitle: "Request the honor of your presence at the celebration of their marriage",
    locationShort: "Villa Aurelia · Lake Como, Italy",
    heroImage: "/to-elena-julian-wedding/assets/images/hero-romance.webp",
  },

  quote: {
    script: "Whatever our souls are made of, his and mine are the same.",
    attribution: "Emily Brontë",
    welcomeNote:
      "Three years of quiet mornings, late-night flights, and unforgettable sunsets have led us to the shores of Lake Como. We cannot wait to gather everyone we love beneath the olive trees to begin our forever.",
  },

  story: [
    {
      chapter: "Chapter I",
      date: "October 2023",
      title: "A Rainy Evening in Paris",
      description:
        "What began as a shared shelter beneath a café awning on Rue Saint-Honoré turned into four hours of espresso, laughter, and the uncanny feeling that we had known each other in another life.",
      image: "/to-elena-julian-wedding/assets/images/details-rings.webp",
      caption: "Where quiet moments became timeless promises",
    },
    {
      chapter: "Chapter II",
      date: "June 2025",
      title: "Across Oceans & Seasons",
      description:
        "From misty Sunday walks in London to late-summer evenings cooking by candlelight, every city felt like home the moment we were in the same room.",
      image: "/to-elena-julian-wedding/assets/images/ceremony-arch.webp",
      caption: "Dreaming of sunlit gardens and forever",
    },
    {
      chapter: "Chapter III",
      date: "May 2026",
      title: "Sunset on the Terrace",
      description:
        "On a quiet cliffside terrace above the Tyrrhenian Sea, surrounded by warm lantern light and white rose petals, Julian knelt as the sky turned rose-gold, and Elena said yes before he could finish asking.",
      image: "/to-elena-julian-wedding/assets/images/story-proposal.webp",
      caption: "The evening everything changed",
    },
  ],

  events: [
    {
      id: "aperitivo",
      day: "Friday, September 17",
      time: "6:00 PM to 9:30 PM",
      title: "Welcome Aperitivo",
      location: "The Lakeside Loggia, Villa Aurelia",
      attire: "Italian Cocktail",
      description:
        "Raise a glass of Bellagio spritz as the sun dips behind the Alps. Wood-fired antipasti, acoustic guitar, and warm embraces to kick off the weekend.",
      featured: false,
    },
    {
      id: "ceremony",
      day: "Saturday, September 18",
      time: "4:30 PM to 5:30 PM",
      title: "The Wedding Ceremony",
      location: "Cypress & Rose Courtyard",
      attire: "Black Tie Optional",
      description:
        "Please arrive by 4:00 PM to take your seat along the candlelit stone aisle. A string quartet will prelude as we exchange vows beneath the floral arch.",
      image: "/to-elena-julian-wedding/assets/images/ceremony-arch.webp",
      featured: true,
    },
    {
      id: "reception",
      day: "Saturday, September 18",
      time: "6:00 PM to Midnight",
      title: "Cocktail Hour & Candlelit Dinner",
      location: "Ancient Olive Grove",
      attire: "Black Tie Optional",
      description:
        "Champagne towers on the terrace followed by a seasonal five-course Lombard dinner beneath twinkling fairy lights, heartfelt toasts, and dancing under the stars.",
      image: "/to-elena-julian-wedding/assets/images/reception-dinner.webp",
      featured: true,
    },
    {
      id: "brunch",
      day: "Sunday, September 19",
      time: "11:00 AM to 2:00 PM",
      title: "Farewell Garden Brunch",
      location: "The Glass Conservatory",
      attire: "Effortless Linen & Pastels",
      description:
        "Fresh pastries, espresso, chilled mimosas, and one last sunlit afternoon together before safe travels home.",
      featured: false,
    },
  ],

  venue: {
    name: "Villa Aurelia",
    address: "Via Regina 42, 22021 Bellagio CO, Italy",
    description:
      "Perched above the shimmering waters of Lake Como, Villa Aurelia is a 17th-century stone estate framed by terraced rose gardens, ancient cypresses, and panoramic Alpine vistas.",
    image: "/to-elena-julian-wedding/assets/images/venue-estate.webp",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Bellagio+Lake+Como+Italy",
    dressCodeTitle: "Black Tie Optional · Royal Velvet Palette",
    dressCodeNote:
      "Rich silk gowns, velvet eveningwear, and classic black or deep-plum tailored tuxedos. Block heels or wedges are kindly recommended for historic stone pathways.",
    palette: [
      { name: "Champagne", hex: "#EFE1CE" },
      { name: "Rose Gold", hex: "#B9857C" },
      { name: "Black Cherry", hex: "#721D35" },
      { name: "Black Cherry Dark", hex: "#42121F" },
      { name: "Near Black", hex: "#1C0B12" },
    ],
    accommodations: [
      {
        name: "Grand Hotel Villa Serbelloni",
        distance: "5 min drive · Shuttle provided",
        note: "Preferential rate with code VANCE-STERLING",
      },
      {
        name: "Hotel Belvedere Bellagio",
        distance: "8 min drive · Shuttle provided",
        note: "Lakeside suites · Book before June 2027",
      },
      {
        name: "Airport & Private Transfers",
        distance: "Milan Malpensa (MXP) · 75 min",
        note: "Complimentary chauffeur shuttles depart MXP on Friday at 12 PM & 3 PM.",
      },
    ],
  },

  gallery: [
    {
      src: "/to-elena-julian-wedding/assets/images/hero-romance.webp",
      caption: "Golden hour through the cypress gardens",
      span: "tall",
    },
    {
      src: "/to-elena-julian-wedding/assets/images/details-rings.webp",
      caption: "Heirloom gold bands & white ranunculus",
      span: "normal",
    },
    {
      src: "/to-elena-julian-wedding/assets/images/story-proposal.webp",
      caption: "Lantern-lit terrace proposal at dusk",
      span: "normal",
    },
    {
      src: "/to-elena-julian-wedding/assets/images/ceremony-arch.webp",
      caption: "Where we say 'I do' beneath garden roses",
      span: "wide",
    },
    {
      src: "/to-elena-julian-wedding/assets/images/reception-dinner.webp",
      caption: "Candlelit banquet beneath the olive grove",
      span: "normal",
    },
    {
      src: "/to-elena-julian-wedding/assets/images/venue-estate.webp",
      caption: "Villa Aurelia stone courtyard, Lake Como",
      span: "normal",
    },
  ],

  faqs: [
    {
      question: "Are children invited to the celebration?",
      answer:
        "While we adore your little ones, our ceremony and evening reception are adults-only so everyone can relax and celebrate freely. Babes-in-arms are warmly welcome, and trusted local childcare can be arranged through the villa concierge.",
    },
    {
      question: "Will transportation be provided between hotels and the villa?",
      answer:
        "Yes! Private Mercedes shuttles will loop continuously between our two partner hotels in Bellagio and Villa Aurelia on Friday and Saturday evenings until 1:00 AM.",
    },
    {
      question: "May I take photographs during the ceremony?",
      answer:
        "We kindly invite you to enjoy an unplugged ceremony, please keep phones and cameras tucked away so you can be fully present with us. Our editorial photography team will share the full gallery shortly after the wedding.",
    },
    {
      question: "Do you have a wedding gift registry?",
      answer:
        "Your journey to Italy to celebrate with us is truly the greatest gift we could ask for. For those who have inquired, we have set up a honeymoon fund toward our autumn journey through Kyoto and Hakone.",
    },
    {
      question: "Can you accommodate dietary preferences or allergies?",
      answer:
        "Absolutely. Please indicate any allergies, vegan, vegetarian, or gluten-free preferences in your RSVP below, and our Michelin-trained catering team will craft a bespoke menu for you.",
    },
  ],
};
