// aaiyeji.in/to-dhaval-vaishali-wedding (Hindi, default) and /to-dhaval-vaishali-wedding/en
// Source: the family's "Wedding Website Details" form (+ Grah Shanti added by the family).
// Groom-first: Dhaval's name always comes first. Images + music: public/invite/dhaval-vaishali-wedding/
import type { PichwaiInvite } from "@/templates/pichwai/types";

const invite: PichwaiInvite = {
  template: "pichwai",
  // Google Maps pin for the venue (shared by the family; same venue for every function)
  mapsUrl: "https://maps.app.goo.gl/WcC7x8ozoKYXy7Q57",
  // family home (Vijaykumar Natvarlal Shah), shown under the venue
  home: { mapsUrl: "https://maps.app.goo.gl/a8tizjSMcUpWeEoU9", phones: ["+91 70160 83143", "+91 92650 36665"] },
  // one entry per event, same order as `events` in each language: day index, key = the wedding itself (highlighted)
  events: [
    { day: 0 }, // Ganesh Sthapna
    { day: 0 }, // Haldi
    { day: 0 }, // Grah Shanti
    { day: 0 }, // Sangeet
    { day: 1, key: true }, // Wedding
    { day: 1 }, // Swaruchi Bhojan
  ],
  // first language is the default page, the second one lives at /en
  langs: {
    hi: {
      title: "धवल & वैशाली · शुभ विवाह",
      desc: "धवल और वैशाली के विवाह में आपका हार्दिक स्वागत है। 2 फ़रवरी 2027, अंकलेश्वर।",
      bride: "वैशाली",
      groom: "धवल",
      date: "मंगलवार, 2 फ़रवरी 2027",
      ganesh: "॥ श्री गणेशाय नमः ॥",
      festTitle: "विवाह उत्सव",
      days: ["सोमवार, 1 फ़रवरी 2027", "मंगलवार, 2 फ़रवरी 2027"],
      events: [
        { n: "गणेश स्थापना", t: "सुबह 9:30" },
        { n: "हल्दी", t: "सुबह 10:30" },
        { n: "ग्रह शांति", t: "सुबह 11:30" },
        { n: "संगीत", t: "रात 8:00" },
        { n: "शुभ विवाह", t: "दोपहर 12:39" },
        { n: "स्वरुचि भोजन", t: "दोपहर 1:00" },
      ],
      gratitude: "आभार सहित",
      noteTitle: "एक छोटा संदेश",
      note: ["प्रेम धैर्य है, प्रेम दया है।", "दो हृदय, एक आत्मा, सदा के लिए एक।", "आनंद के साथ हम इस नई शुरुआत का स्वागत करते हैं।", "ईश्वर द्वारा आशीर्वादित एक मिलन।"],
      eldersTitle: "बड़ों का आशीर्वाद",
      elders: [],
      joinUs: "हमारे साथ पधारें",
      welcome: "स्वागत में",
      welcomers: [],
      venue: "सभी कार्यक्रमों का स्थल",
      venueName: "कच्छ कड़वा समाज की वाडी",
      venueAddr: "उमा पार्क भवन, महावीर टर्निंग पॉइंट के पास, भरूच–अंकलेश्वर गोल्डन ब्रिज रोड, अंकलेश्वर, गुजरात",
      directions: "View Location",
      home: { title: "निवास स्थान", name: "विजयकुमार नटवरलाल शाह", addr: "S2/102, अक्षर आइकन, गोल्डन ब्रिज रोड, अंकलेश्वर, भरूच, गुजरात – 393010" },
      manuhar: {
        title: "मीठी मनुहार",
        lines: ["तारीख लिखी है तन से, महीना लिखा है मन से,", "साल लिखा है स्नेह से, प्रसंगों में पधारना प्रेम से।"],
        ask: "हमारे भाई, काका और मामा की शादी में पधारना ज़रूर, हाँ ना!",
        names: ["श्रेयांश", "जिया", "कविश", "नैन्सी", "विवान", "मुरली", "महिमा", "अंजली", "अंशा", "देवांश", "सुमित", "अमित"],
      },
      thanks: "हार्दिक आभार",
      aavjo: "पधारिए, आपका हार्दिक स्वागत है",
      thanksText: ["आपकी उपस्थिति और आशीर्वाद हमारे लिए अनमोल है।"],
      family: ["शाह", "परिवार"],
      blessKicker: "॥ जय श्री कृष्ण ॥",
      blessTitle: "श्री राधा-कृष्ण के आशीर्वाद से",
      blessText: "प्रेम, भक्ति और आनंद से भरा यह शुभ दिन",
      switchLabel: "Read in English",
      ogImage: "img/og-hi.jpg",
      tap: "निमंत्रण खोलने के लिए टैप करें",
      music: "संगीत",
    },
    en: {
      title: "Dhaval & Vaishali · Wedding Invitation",
      desc: "You are warmly invited to the wedding of Dhaval & Vaishali. 2 February 2027, Ankleshwar.",
      bride: "Vaishali",
      groom: "Dhaval",
      date: "Tuesday, 2nd February 2027",
      ganesh: "Shree Ganeshaya Namah",
      festTitle: "Wedding Festivities",
      days: ["Monday, 1 February 2027", "Tuesday, 2 February 2027"],
      events: [
        { n: "Ganesh Sthapna", t: "9:30 AM" },
        { n: "Haldi", t: "10:30 AM" },
        { n: "Grah Shanti", t: "11:30 AM" },
        { n: "Sangeet", t: "8:00 PM" },
        { n: "Wedding", t: "12:39 PM" },
        { n: "Swaruchi Bhojan", t: "1:00 PM" },
      ],
      gratitude: "With gratitude",
      noteTitle: "A Little Note",
      note: ["Love is patient, love is kind.", "Two hearts, one soul, forever entwined.", "With joy we welcome this new start.", "A union blessed, straight from the heart."],
      eldersTitle: "Blessings of our elders",
      elders: [],
      joinUs: "Join us",
      welcome: "Warm Welcome By",
      welcomers: [],
      venue: "Venue for all functions",
      venueName: "Kutch Kadva Samaj's Wadi",
      venueAddr: "Uma Park Bhavan, Near Mahavir Turning Point, Bharuch–Ankleshwar Golden Bridge Road, Ankleshwar, Gujarat",
      directions: "Click for location",
      home: { title: "Residence", name: "Vijaykumar Natvarlal Shah", addr: "S2/102, Akshar Icon, Golden Bridge Road, Ankleshwar, Bharuch, Gujarat – 393010" },
      manuhar: {
        title: "Sweet Request",
        lines: ["The date is written with the body, the month with the mind,", "the year with affection. Please come to the occasions with love."],
        ask: "Please do come to the wedding of our brother, Kaka and Mama!",
        names: ["Shreyansh", "Jiya", "Kavish", "Nancy", "Vivan", "Murli", "Mahima", "Anjali", "Ansha", "Devansh", "Sumit", "Amit"],
      },
      thanks: "With Heartfelt Gratitude",
      aavjo: "Aavjo! We can't wait to celebrate with you",
      thanksText: ["Your presence and blessings will mean the world to us."],
      family: ["The Shah", "Family"],
      blessKicker: "Jai Shree Krishna",
      blessTitle: "With the blessings of Shri Radha-Krishna",
      blessText: "May this auspicious day be filled with love, devotion and joy",
      switchLabel: "हिन्दी में पढ़ें",
      ogImage: "img/og.jpg",
      tap: "Tap to open the invitation",
      music: "Music",
    },
  },
};

export default invite;
