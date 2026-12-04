export const WEDDING_CONFIG = {
  // 1. Couple & Wedding Identity
  couple: {
    bride: "Aarya",
    groom: "Siddharth",
    brideFull: "Aarya Kulkarni",
    groomFull: "Siddharth Deshmukh",
    namesCombined: "Aarya & Siddharth",
    marathiNames: "आर्या आणि सिद्धार्थ",
    weddingDateDisplay: "14 February 2027",
    weddingTimeDisplay: "12:15 PM (Abhijit Muhurta)",
    targetDateIso: "2027-02-14T12:15:00+05:30",
    city: "Pune, Maharashtra",
  },

  // 2. Families & Welcome Message
  families: {
    brideParents: "Mrs. Sunanda & Mr. Prakash Kulkarni",
    groomParents: "Mrs. Ashwini & Mr. Milind Deshmukh",
    welcomeMessage:
      "With the blessings of our elders and the warmth of Puneri traditions, we invite you to celebrate the union of our two families.",
  },

  // 3. Venue & Maps (Pune)
  venue: {
    name: "Shaniwar Wada Heritage Lawns",
    address: "Sadashiv Peth, Pune, Maharashtra 411030",
    mapsLink:
      "https://www.google.com/maps/search/?api=1&query=Shaniwar+Wada+Pune+Maharashtra+411030",
    mapsEmbedUrl:
      "https://www.google.com/maps?q=Shaniwar+Wada+Pune+Maharashtra+411030&output=embed",
  },

  // 4. Scroll Invitation Text
  scrollInvitation: {
    invocation: "|| श्री गणेशाय नमः ||",
    heading: "सहर्ष निमंत्रण",
    body: "आपण सहकुटुंब सहपरिवार उपस्थित राहून वधू-वरांना आशीर्वाद द्यावेत ही नम्र विनंती.",
  },

  // 5. Our Story (Sticky Storytelling)
  story: [
    {
      id: "met",
      marathiTitle: "आमची गोष्ट",
      englishTitle: "We met",
      caption:
        "Over filter coffee on Fergusson College Road, a simple hello turned into hours of effortless conversation.",
      image: "assets/antarpat.webp",
    },
    {
      id: "yes",
      marathiTitle: "होकार",
      englishTitle: "We said yes",
      caption:
        "Beneath the monsoon skies of Pune, with the blessings of our families, we promised each other forever.",
      image: "assets/saree.webp",
    },
    {
      id: "join",
      marathiTitle: "आता तुमची वाट",
      englishTitle: "Join us",
      caption:
        "As the shehnai plays and marigold garlands adorn the wada courtyard, your presence completes our celebration.",
      image: "assets/mandap.webp",
    },
  ],

  // 6. Wedding Ceremonies & Events
  events: [
    {
      id: "haldi",
      marathiName: "हळद",
      name: "Haldi",
      date: "13 February 2027",
      time: "10:00 AM onwards",
      venue: "Wada Courtyard, Sadashiv Peth, Pune",
      description:
        "Golden turmeric, marigold blossoms, folk songs, and morning blessings in the sunlit courtyard.",
      bgImage: "assets/haldi.webp",
      isoStart: "20270213T100000",
      isoEnd: "20270213T133000",
    },
    {
      id: "sangeet",
      marathiName: "संगीत सोहळा",
      name: "Sangeet",
      date: "13 February 2027",
      time: "7:30 PM onwards",
      venue: "Peshwa Darbar Hall, Pune",
      description:
        "An enchanted evening of music, family dances, and warm celebrations under royal chandeliers.",
      bgImage: "assets/fabric.webp",
      isoStart: "20270213T193000",
      isoEnd: "20270213T233000",
    },
    {
      id: "muhurta",
      marathiName: "शुभमंगल मुहूर्त",
      name: "Muhurta & Wedding",
      date: "14 February 2027",
      time: "12:15 PM (Abhijit Muhurta)",
      venue: "Shaniwar Wada Heritage Lawns, Pune",
      description:
        "Mangalashtak chants, the sacred Antarpat, and timeless Maharashtrian wedding vows.",
      bgImage: "assets/mandap.webp",
      isoStart: "20270214T121500",
      isoEnd: "20270214T160000",
    },
  ],

  // 7. WhatsApp RSVP Number (Digits only with country code, no '+')
  rsvp: {
    whatsappNumber: "919876543210", // Replace with your WhatsApp number (e.g. 9198XXXXXXXX)
  },

  // 8. Audio Path
  audio: {
    src: "", // no licensed audio bundled; script uses the Web Audio ambience fallback,
    volume: 0.5,
  },
};
