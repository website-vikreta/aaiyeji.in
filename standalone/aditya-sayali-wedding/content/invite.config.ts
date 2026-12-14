export type Lang = "mr" | "en";

export const SUPPORTED_LANGS: Lang[] = ["mr", "en"];
export const DEFAULT_LANG: Lang = "mr";

export interface ScheduleItem {
  id: string;
  name: string;
  time: string;
}

export interface EventDay {
  id: string;
  dateHeading: string;
  items: ScheduleItem[];
}

export interface LocalizedContent {
  meta: {
    title: string;
    description: string;
  };
  langToggle: {
    switchLabel: string;
    targetLang: Lang;
    ariaLabel: string;
  };
  gate: {
    tapToOpen: string;
    openingLabel: string;
  };
  hero: {
    invocation: string;
    coupleNames: string;
    date: string;
    city: string;
  };
  blessing: {
    heading: string;
    subline: string;
  };
  events: {
    heading: string;
    allEventsAt: string;
    viewLocation: string;
    days: EventDay[];
  };
  message: {
    heading: string;
    poemLines: [string, string, string, string];
  };
  joinUs: {
    heading: string;
    viewLocation: string;
    addToCalendar: string;
  };
  thankYou: {
    heading: string;
    welcomeLine: string;
    familyName: string;
    footerPrefix: string;
    footerBrand: string;
  };
  music: {
    muteLabel: string;
    unmuteLabel: string;
  };
  alts: {
    foliage: string;
    emblem: string;
    door: string;
    bells: string;
    ganpati: string;
    vitthalRukmini: string;
    paithaniBorder: string;
    couple: string;
    wadaSkyline: string;
    dholTasha: string;
  };
}

export const INVITE_CONFIG = {
  brand: {
    name: "aaiyeji.in",
    url: "https://aaiyeji.in",
  },
  themeColor: "#1a0b2e",
  audio: {
    // No licensed track ships with this demo; InviteShell hides the control.
    src: "",
    volume: 0.5,
  },
  images: {
    foliage: "/img/foliage.webp",
    emblem: "/img/emblem.webp",
    door: "/img/door.webp",
    bells: "/img/bells.webp",
    ganpati: "/img/ganpati.webp",
    paithaniBorder: "/img/paithani-border.webp",
    vitthalRukmini: "/img/vitthal-rukmini.webp",
    couple: "/img/couple.webp",
    dholTasha: "/img/dhol-tasha.webp",
    wadaSkyline: "/img/wada-skyline.webp",
    og: "/to-aditya-sayali-wedding/img/og.webp",
  },
  venue: {
    mapUrl: "https://maps.google.com",
    name: {
      mr: "श्री मंगल कार्यालय",
      en: "Shree Mangal Karyalaya",
    },
    address: {
      mr: "सदाशिव पेठ, पुणे, महाराष्ट्र ४११०३०",
      en: "Sadashiv Peth, Pune, Maharashtra 411030",
    },
  },
  calendarEvent: {
    uid: "aditya-sayali-shubh-vivah-2027@aaiyeji.in",
    startIso: "20270221T064700Z", // 12:17 PM IST
    endIso: "20270221T163000Z", // 10:00 PM IST
    summary: {
      mr: "आदित्य & सायली · शुभ विवाह",
      en: "Aditya & Sayali · Shubh Vivah",
    },
    description: {
      mr: "कुलकर्णी परिवार — शुभ विवाह व स्वागत समारंभ, पुणे",
      en: "Kulkarni Family — Shubh Vivah & Reception, Pune",
    },
  },
  locales: {
    mr: {
      meta: {
        title: "Aditya & Sayali · शुभ विवाह",
        description: "रविवार, २१ फेब्रुवारी २०२७ · पुणे | कुलकर्णी परिवार",
      },
      langToggle: {
        switchLabel: "EN",
        targetLang: "en",
        ariaLabel: "Switch language to English",
      },
      gate: {
        tapToOpen: "निमंत्रण उघडण्यासाठी टॅप करा",
        openingLabel: "शुभ विवाह निमंत्रण उघडा",
      },
      hero: {
        invocation: "॥ श्री गणेशाय नमः ॥",
        coupleNames: "आदित्य & सायली",
        date: "रविवार, २१ फेब्रुवारी २०२७",
        city: "पुणे",
      },
      blessing: {
        heading: "श्री विठ्ठल-रुक्मिणीच्या आशीर्वादाने",
        subline: "प्रेम, भक्ती आणि आनंदाने भरलेला हा शुभ दिवस",
      },
      events: {
        heading: "विवाह सोहळा",
        allEventsAt: "सर्व सोहळ्यांचे ठिकाण",
        viewLocation: "ठिकाण पहा",
        days: [
          {
            id: "day-1",
            dateHeading: "शनिवार, २० फेब्रुवारी २०२७",
            items: [
              { id: "ganesh-pujan", name: "गणेश पूजन", time: "सकाळी ९:३० वा." },
              { id: "sakhar-puda", name: "साखरपुडा", time: "सकाळी ११:३० वा." },
              { id: "haldi", name: "हळद", time: "दुपारी ४:०० वा." },
              { id: "sangeet", name: "संगीत", time: "रात्री ८:०० वा." },
            ],
          },
          {
            id: "day-2",
            dateHeading: "रविवार, २१ फेब्रुवारी २०२७",
            items: [
              { id: "simant-pujan", name: "सीमांत पूजन", time: "सकाळी १०:३० वा." },
              { id: "shubh-vivah", name: "शुभ विवाह", time: "दुपारी १२:१७ वा." },
              { id: "reception", name: "स्वागत समारंभ", time: "सायंकाळी ७:०० वा." },
            ],
          },
        ],
      },
      message: {
        heading: "सप्रेम निमंत्रण",
        poemLines: [
          "प्रेम हे संयमी, प्रेम हे दयाळू असे,",
          "दोन हृदये, एक आत्मा, अतूट बंधनात वसे.",
          "आनंदाने टाकूया नव्या आयुष्यात पाऊल आज,",
          "ईश्वरी आशीर्वादाने सजू दे हा मंगल साज.",
        ],
      },
      joinUs: {
        heading: "आपली स्नेहपूर्ण उपस्थिती प्रार्थनीय",
        viewLocation: "ठिकाण पहा",
        addToCalendar: "कॅलेंडरमध्ये जोडा",
      },
      thankYou: {
        heading: "हार्दिक आभार",
        welcomeLine: "आपली उपस्थिती आणि आशीर्वाद आमच्यासाठी अनमोल आहे",
        familyName: "कुलकर्णी परिवार",
        footerPrefix: "Designed with ♥ by ",
        footerBrand: "aaiyeji.in",
      },
      music: {
        muteLabel: "संगीत बंद करा",
        unmuteLabel: "संगीत सुरू करा",
      },
      alts: {
        foliage: "झेंडू व आंब्याच्या पानांची सजावट",
        emblem: "मंगल कलश प्रतीक",
        door: "पारंपरिक वाड्याचे लाकडी दार",
        bells: "मंगल घंटा व फुलांची माळ",
        ganpati: "श्री गणेश वंदना",
        vitthalRukmini: "श्री विठ्ठल-रुक्मिणी",
        paithaniBorder: "पैठणी जरीची किनार",
        couple: "वर व वधू चित्र",
        wadaSkyline: "पुणेरी वाडा व मंगल कार्यालय",
        dholTasha: "ढोल-ताशा मंगल सोहळा",
      },
    },
    en: {
      meta: {
        title: "Aditya & Sayali · शुभ विवाह",
        description: "Sunday, 21 February 2027 · Pune | Kulkarni Family",
      },
      langToggle: {
        switchLabel: "मराठी",
        targetLang: "mr",
        ariaLabel: "Switch language to Marathi",
      },
      gate: {
        tapToOpen: "Tap to open the invitation",
        openingLabel: "Open wedding invitation",
      },
      hero: {
        invocation: "Shri Ganeshaya Namah",
        coupleNames: "Aditya & Sayali",
        date: "Sunday, 21 February 2027",
        city: "Pune",
      },
      blessing: {
        heading: "With the blessings of Shri Vitthal-Rukmini",
        subline: "An auspicious day filled with love, devotion and joy",
      },
      events: {
        heading: "Wedding Celebrations",
        allEventsAt: "All events at",
        viewLocation: "View Location",
        days: [
          {
            id: "day-1",
            dateHeading: "Saturday, 20 February 2027",
            items: [
              { id: "ganesh-pujan", name: "Ganesh Pujan", time: "9:30 AM" },
              { id: "sakhar-puda", name: "Sakhar Puda", time: "11:30 AM" },
              { id: "haldi", name: "Haldi", time: "4:00 PM" },
              { id: "sangeet", name: "Sangeet", time: "8:00 PM" },
            ],
          },
          {
            id: "day-2",
            dateHeading: "Sunday, 21 February 2027",
            items: [
              { id: "simant-pujan", name: "Simant Pujan", time: "10:30 AM" },
              { id: "shubh-vivah", name: "Shubh Vivah", time: "12:17 PM" },
              { id: "reception", name: "Reception", time: "7:00 PM" },
            ],
          },
        ],
      },
      message: {
        heading: "A Note of Love",
        poemLines: [
          "Love is patient, love is kind.",
          "Two hearts, one soul, forever entwined.",
          "With joy we step into a new beginning.",
          "A union blessed by the divine.",
        ],
      },
      joinUs: {
        heading: "Join Us in Celebration",
        viewLocation: "View Location",
        addToCalendar: "Add to Calendar",
      },
      thankYou: {
        heading: "Heartfelt thanks",
        welcomeLine: "Your presence and blessings mean the world to us",
        familyName: "Kulkarni Family",
        footerPrefix: "Designed with ♥ by ",
        footerBrand: "aaiyeji.in",
      },
      music: {
        muteLabel: "Mute music",
        unmuteLabel: "Play music",
      },
      alts: {
        foliage: "Marigold and mango leaf toran decoration",
        emblem: "Sacred Kalash emblem",
        door: "Traditional Puneri wada wooden door",
        bells: "Temple bells and marigold garland",
        ganpati: "Lord Ganesha auspicious artwork",
        vitthalRukmini: "Shri Vitthal and Rukmini blessing artwork",
        paithaniBorder: "Paithani silk gold border",
        couple: "Maharashtrian bride and groom illustration",
        wadaSkyline: "Puneri wada venue skyline",
        dholTasha: "Dhol-tasha celebration artwork",
      },
    },
  } satisfies Record<Lang, LocalizedContent>,
} as const;
