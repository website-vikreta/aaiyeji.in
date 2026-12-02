// All invitation text lives here. Source: the family's "Wedding Website Details" form (+ Grah Shanti added by the family).
// This invitation is from the BRIDE's side, so the bride's name always comes first.
export const couple = { bride: "Vaishali", groom: "Dhaval", mono: "V D" };
export const siteUrl = "https://aaiyeji.in/to-vaishali-dhaval-wedding"; // used for share-preview URLs

// Google Maps pin for the venue (shared by the family; same venue for every function).
export const mapsUrl = "https://maps.app.goo.gl/1unCWSymmxNgbNrg9";

// one entry per event, same order as `events` below: start (IST), length in hours, day index, key = the wedding itself
export const eventMeta = [
  { start: "2027-02-01T09:30:00+05:30", dur: 1.5, day: 0 }, // Ganesh Sthapna
  { start: "2027-02-01T11:30:00+05:30", dur: 2, day: 0 },   // Grah Shanti
  { start: "2027-02-01T20:00:00+05:30", dur: 3, day: 0 },   // Sangeet
  { start: "2027-02-02T10:30:00+05:30", dur: 2, day: 1 },   // Haldi
  { start: "2027-02-02T12:39:00+05:30", dur: 2, day: 1, key: true }, // Wedding
  { start: "2027-02-02T13:00:00+05:30", dur: 3, day: 1 },   // Reception
];

export const content = {
  hi: {
    lang: "hi",
    title: "वैशाली & धवल · शुभ विवाह",
    desc: "वैशाली और धवल के विवाह में आपका हार्दिक स्वागत है। 2 फ़रवरी 2027, अंकलेश्वर।",
    bride: "वैशाली", groom: "धवल",
    date: "मंगलवार, 2 फ़रवरी 2027",
    ganesh: "॥ श्री गणेशाय नमः ॥",
    shloka: ["वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ।", "निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥"],
    together: "अपने परिवारों के साथ",
    weds: "का विवाह",
    hostedBy: "आयोजक",
    hosts: ["शाह परिवार"],
    venueShort: "कच्छ कड़वा समाज की वाडी, अंकलेश्वर",
    festTitle: "विवाह उत्सव",
    addCal: "कैलेंडर में जोड़ें",
    days: ["सोमवार, 1 फ़रवरी 2027", "मंगलवार, 2 फ़रवरी 2027"],
    events: [
      { n: "गणेश स्थापना", t: "सुबह 9:30" },
      { n: "ग्रह शांति", t: "सुबह 11:30" },
      { n: "संगीत", t: "रात 8:00" },
      { n: "हल्दी", t: "सुबह 10:30" },
      { n: "शुभ विवाह", t: "दोपहर 12:39" },
      { n: "रिसेप्शन", t: "दोपहर 1:00" },
    ],
    honourB: "वैशाली और धवल के शुभ विवाह में आपकी उपस्थिति की प्रार्थना है",
    dear: "प्रिय परिवार और मित्रगण,",
    inviteText: "हमें अत्यंत हर्ष है कि वैशाली और धवल का विवाह मंगलवार, 2 फ़रवरी 2027 को संपन्न होने जा रहा है।",
    brideOf: "शाह परिवार की सुपुत्री",
    groomOf: "शाह परिवार के सुपुत्र",
    joyful: "आनंदित हृदय से हम आपको और आपके परिवार को नवदंपति को आशीर्वाद देने के लिए आमंत्रित करते हैं।",
    gratitude: "आभार सहित",
    noteTitle: "एक छोटा संदेश",
    note: ["प्रेम धैर्य है, प्रेम दया है।", "दो हृदय, एक आत्मा, सदा के लिए एक।", "आनंद के साथ हम इस नई शुरुआत का स्वागत करते हैं।", "ईश्वर द्वारा आशीर्वादित एक मिलन।"],
    eldersTitle: "बड़ों का आशीर्वाद", elders: [],
    joinUs: "हमारे साथ पधारें",
    welcome: "स्वागत में", welcomers: [],
    venue: "सभी कार्यक्रमों का स्थल",
    venueName: "कच्छ कड़वा समाज की वाडी",
    venueAddr: "उमा पार्क भवन, महावीर टर्निंग पॉइंट के पास, भरूच–अंकलेश्वर गोल्डन ब्रिज रोड, अंकलेश्वर, गुजरात",
    directions: "लोकेशन देखें",
    thanks: "हार्दिक आभार",
    aavjo: "पधारिए, आपका हार्दिक स्वागत है",
    thanksText: ["आपकी उपस्थिति और आशीर्वाद हमारे लिए अनमोल है।"],
    family: ["शाह", "परिवार"],
    blessKicker: "॥ जय श्री कृष्ण ॥",
    blessTitle: "श्री राधा-कृष्ण के आशीर्वाद से",
    blessText: "प्रेम, भक्ति और आनंद से भरा यह शुभ दिन",
    credit: "{heart} के साथ {brand} द्वारा डिज़ाइन",
    other: { href: import.meta.env.BASE_URL + "en", label: "Read in English" },
    tap: "निमंत्रण खोलने के लिए टैप करें",
    music: "संगीत",
  },
  en: {
    lang: "en",
    title: "Vaishali & Dhaval · Wedding Invitation",
    desc: "You are warmly invited to the wedding of Vaishali & Dhaval. 2 February 2027, Ankleshwar.",
    bride: "Vaishali", groom: "Dhaval",
    date: "Tuesday, 2nd February 2027",
    ganesh: "Shree Ganeshaya Namah",
    shloka: ["Vakratunda Mahakaya Suryakoti Samaprabha,", "Nirvighnam Kuru Me Deva Sarvakaryeshu Sarvada."],
    together: "Together with our families",
    weds: "weds",
    hostedBy: "Hosted by",
    hosts: ["The Shah Family"],
    venueShort: "Kutch Kadva Samaj's Wadi, Ankleshwar",
    festTitle: "Wedding Festivities",
    addCal: "Add to calendar",
    days: ["Monday, 1 February 2027", "Tuesday, 2 February 2027"],
    events: [
      { n: "Ganesh Sthapna", t: "9:30 AM" },
      { n: "Grah Shanti", t: "11:30 AM" },
      { n: "Sangeet", t: "8:00 PM" },
      { n: "Haldi", t: "10:30 AM" },
      { n: "Wedding", t: "12:39 PM" },
      { n: "Reception", t: "1:00 PM" },
    ],
    honourB: "The honour of your presence is requested at the wedding of",
    dear: "Dear Family & Friends,",
    inviteText: "We joyfully invite you to celebrate the wedding of Vaishali and Dhaval, to be solemnised on Tuesday, the 2nd of February, 2027.",
    brideOf: "Daughter of the Shah family",
    groomOf: "Son of the Shah family",
    joyful: "With joyful hearts, we warmly invite you and your family to bless our newlyweds.",
    gratitude: "With gratitude",
    noteTitle: "A Little Note",
    note: ["Love is patient, love is kind.", "Two hearts, one soul, forever entwined.", "With joy we welcome this new start.", "A union blessed, straight from the heart."],
    eldersTitle: "Blessings of our elders", elders: [],
    joinUs: "Join us",
    welcome: "Warm Welcome By", welcomers: [],
    venue: "Venue for all functions",
    venueName: "Kutch Kadva Samaj's Wadi",
    venueAddr: "Uma Park Bhavan, Near Mahavir Turning Point, Bharuch–Ankleshwar Golden Bridge Road, Ankleshwar, Gujarat",
    directions: "Click for location",
    thanks: "With Heartfelt Gratitude",
    aavjo: "Aavjo! We can't wait to celebrate with you",
    thanksText: ["Your presence and blessings will mean the world to us."],
    family: ["The Shah", "Family"],
    blessKicker: "Jai Shree Krishna",
    blessTitle: "With the blessings of Shri Radha-Krishna",
    blessText: "May this auspicious day be filled with love, devotion and joy",
    credit: "Designed with {heart} by {brand}",
    other: { href: import.meta.env.BASE_URL, label: "हिन्दी में पढ़ें" },
    tap: "Tap to open the invitation",
    music: "Music",
  },
};
