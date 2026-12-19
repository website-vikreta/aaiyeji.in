export type Language = 'en' | 'mr';

export interface LocalizedText {
  en: string;
  mr: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: LocalizedText;
  caption: LocalizedText;
  silhouette: 'oval' | 'arch';
  apexMotif?: 'lotus' | 'crescent';
}

export interface WeddingEvent {
  id: 'haldi' | 'sangeet' | 'wedding';
  indexLabel: string;
  title: LocalizedText;
  date: LocalizedText;
  time: LocalizedText;
  venueNameDisplay: LocalizedText;
  venueAddressDisplay: LocalizedText;
  /** ISO-like Google Calendar format: YYYYMMDDTHHMMSS */
  calendarStart: string;
  calendarEnd: string;
  venueName: string;
  venueAddress: string;
  mapsUrl: string;
}

const BASE = import.meta.env.BASE_URL;
const asset = (p: string) => `${BASE}${p.replace(/^\//, '')}`;

export const WEDDING_DATA = {
  /** Target wedding date & time in IST (+05:30) */
  weddingTargetISO: '2026-12-30T15:30:00+05:30',

  audio: {
    src: asset('assets/audio/mangal-rang.mp3'),
  },

  illustrations: {
    introCover: asset('assets/illustrations/intro-cover.webp'),
    heroScene: asset('assets/illustrations/hero-scene.webp'),
    dividerTrishul: asset('assets/illustrations/divider-trishul-clean.webp'),
    /* Mahadev-Parvati decorative RGBA assets */
    bloomingLotus: asset('assets/illustrations/blooming-lotus.webp'),
    lotusPetalsCluster: asset('assets/illustrations/lotus-petals-cluster.webp'),
    lotusPetalSingle: asset('assets/illustrations/lotus-petal-03.webp'),
    mahadevTrishul: asset('assets/illustrations/mahadev-trishul.webp'),
    mahadevDamru: asset('assets/illustrations/mahadev-damru.webp'),
    mahadevCrescentMoon: asset('assets/illustrations/mahadev-crescent-moon.webp'),
    /* Unified blank wedding event invitation frame (exact provided WebP) */
    celebrationMaster: asset('assets/illustrations/wedding_event_blank_frame.webp'),
    /* Bespoke transparent standalone Mahadev-Parvati frames */
    frameFamilyAnnouncement: asset('assets/illustrations/frame-family-announcement.webp'),
    framePortraitOval: asset('assets/illustrations/frame-portrait-oval.webp'),
    footerKailash: asset('assets/illustrations/footer-kailash-clean.webp'),
  },

  intro: {
    mantra: {
      en: 'OM NAMAH SHIVAYA',
      mr: '॥ ॐ नमः शिवाय ॥',
    },
    cta: {
      en: 'TAP TO BEGIN',
      mr: 'निमंत्रण उघडा',
    },
  },

  hero: {
    groomFirst: {
      en: 'Ajinkya',
      mr: 'अजिंक्य',
    },
    brideFirst: {
      en: 'Sakshi',
      mr: 'साक्षी',
    },
    subtitle: {
      en: 'A Celebration of Love & Blessings',
      mr: 'महादेव व पार्वतीच्या आशीर्वादाने शुभविवाह',
    },
    dateLocation: {
      en: '29 – 30 December 2026 · Baramati',
      mr: '२९ – ३० डिसेंबर २०२६ · बारामती',
    },
  },

  familyInvite: {
    eyebrow: {
      en: 'WITH THE BLESSINGS OF',
      mr: 'सस्नेह निमंत्रण',
    },
    heading: {
      en: 'Our Families',
      mr: 'रणवरे व दरेकर परिवार',
    },
    blessing: {
      en: 'By the grace of Mahadev & Parvati, we warmly invite you to celebrate the union of',
      mr: 'महादेव व पार्वतीच्या आशीर्वादाने, या मंगल सोहळ्यास आपली स्नेहपूर्ण उपस्थिती प्रार्थनीय आहे',
    },
    groomFull: {
      en: 'Ajinkya Tanaji Ranaware',
      mr: 'चि. अजिंक्य तानाजी रणवरे',
    },
    groomParents: {
      en: 'Son of Smt. & Shri Tanaji Ranaware',
      mr: 'श्री. तानाजी रणवरे यांचे सुपुत्र',
    },
    groomFamily: {
      en: 'Ranaware Family',
      mr: 'रणवरे परिवार',
    },
    brideFull: {
      en: 'Sakshi Suresh Darekar',
      mr: 'चि. सौ. कां. साक्षी सुरेश दरेकर',
    },
    brideParents: {
      en: 'Daughter of Smt. & Shri Suresh Darekar',
      mr: 'श्री. सुरेश दरेकर यांची सुकन्या',
    },
    brideFamily: {
      en: 'Darekar Family',
      mr: 'दरेकर परिवार',
    },
  },

  gallery: {
    eyebrow: {
      en: 'THE WEDDING ALBUM',
      mr: 'आठवणींचा अल्बम',
    },
    heading: {
      en: 'Little Moments, Forever',
      mr: 'छोटे क्षण, चिरंतन आठवणी',
    },
    photos: [
      {
        id: 'couple-1',
        src: asset('assets/photos/couple-1.webp'),
        alt: { en: 'Ajinkya and Sakshi together', mr: 'अजिंक्य आणि साक्षी एकत्र' },
        caption: { en: 'Ajinkya & Sakshi', mr: 'अजिंक्य व साक्षी' },
        silhouette: 'oval',
      },
      {
        id: 'couple-3',
        src: asset('assets/photos/couple-3.webp'),
        alt: { en: 'Ajinkya in ivory sherwani', mr: 'अजिंक्य शेरवानीमध्ये' },
        caption: { en: 'The Groom · Ajinkya', mr: 'वर · अजिंक्य' },
        silhouette: 'arch',
        apexMotif: 'crescent',
      },
      {
        id: 'couple-2',
        src: asset('assets/photos/couple-2.webp'),
        alt: { en: 'Sakshi in red silk saree', mr: 'साक्षी लाल रेशमी साडीत' },
        caption: { en: 'The Bride · Sakshi', mr: 'वधू · साक्षी' },
        silhouette: 'arch',
        apexMotif: 'lotus',
      },
    ] as GalleryPhoto[],
  },

  scratchCard: {
    eyebrow: {
      en: 'SAVE THE DATE',
      mr: 'शुभ दिनांक',
    },
    foilLabel: {
      en: 'Scratch to Reveal',
      mr: 'येथे घासा',
    },
    revealedDate: {
      en: '30 · 12 · 2026',
      mr: '३० · १२ · २०२६',
    },
    revealedSub: {
      en: 'BARAMATI, MAHARASHTRA',
      mr: 'बारामती, महाराष्ट्र',
    },
    fallbackAction: {
      en: 'Tap to reveal',
      mr: 'पाहण्यासाठी टॅप करा',
    },
  },

  countdown: {
    eyebrow: {
      en: 'COUNTING THE DAYS',
      mr: 'शुभ मुहूर्ताकडे',
    },
    labels: {
      days: { en: 'Days', mr: 'दिवस' },
      hours: { en: 'Hours', mr: 'तास' },
      minutes: { en: 'Mins', mr: 'मिनिटे' },
      seconds: { en: 'Secs', mr: 'सेकंद' },
    },
    completedMessage: {
      en: 'The celebrations have begun.',
      mr: 'शुभविवाह सोहळा सुरू झाला आहे.',
    },
  },

  events: {
    eyebrow: {
      en: 'THE CELEBRATIONS',
      mr: 'मंगल सोहळे',
    },
    scrollPrompt: {
      en: 'SCROLL TO EXPLORE THE CELEBRATIONS',
      mr: 'खाली स्क्रोल करून मंगल सोहळे पहा',
    },
    addToCalendar: {
      en: 'ADD TO MY CALENDAR',
      mr: 'कॅलेंडरमध्ये जतन करा',
    },
    items: [
      {
        id: 'haldi',
        indexLabel: '01 / 03',
        title: { en: 'Haldi', mr: 'हळद' },
        date: { en: 'Tuesday, 29 December 2026', mr: 'मंगळवार, २९ डिसेंबर २०२६' },
        time: { en: '5:30 PM', mr: 'सायंकाळी ५:३० वाजता' },
        venueNameDisplay: {
          en: "Muktai's Imperial Banquets and Lawns",
          mr: 'मुक्ताईज इम्पिरियल बँक्वेट्स अँड लॉन्स',
        },
        venueAddressDisplay: {
          en: 'ISKON Temple Rd, Malgunde Nagar, Baramati, Maharashtra.',
          mr: 'इस्कॉन मंदिर रोड, मालगुंडे नगर, बारामती, महाराष्ट्र.',
        },
        calendarStart: '20261229T173000',
        calendarEnd: '20261229T200000',
        venueName: "Muktai's Imperial Banquets and Lawns",
        venueAddress: 'ISKON Temple Rd, Malgunde Nagar, Baramati, Maharashtra',
        mapsUrl: 'https://maps.app.goo.gl/xpuEE4YyJpTBmBY58',
      },
      {
        id: 'sangeet',
        indexLabel: '02 / 03',
        title: { en: 'Sangeet', mr: 'संगीत' },
        date: { en: 'Tuesday, 29 December 2026', mr: 'मंगळवार, २९ डिसेंबर २०२६' },
        time: { en: '8:00 PM', mr: 'रात्री ८:०० वाजता' },
        venueNameDisplay: {
          en: "Muktai's Imperial Banquets and Lawns",
          mr: 'मुक्ताईज इम्पिरियल बँक्वेट्स अँड लॉन्स',
        },
        venueAddressDisplay: {
          en: 'ISKON Temple Rd, Malgunde Nagar, Baramati, Maharashtra.',
          mr: 'इस्कॉन मंदिर रोड, मालगुंडे नगर, बारामती, महाराष्ट्र.',
        },
        calendarStart: '20261229T200000',
        calendarEnd: '20261229T233000',
        venueName: "Muktai's Imperial Banquets and Lawns",
        venueAddress: 'ISKON Temple Rd, Malgunde Nagar, Baramati, Maharashtra',
        mapsUrl: 'https://maps.app.goo.gl/xpuEE4YyJpTBmBY58',
      },
      {
        id: 'wedding',
        indexLabel: '03 / 03',
        title: { en: 'Shubh Vivah', mr: 'शुभविवाह' },
        date: { en: 'Wednesday, 30 December 2026', mr: 'बुधवार, ३० डिसेंबर २०२६' },
        time: { en: '3:30 PM', mr: 'दुपारी ३:३० वाजता' },
        venueNameDisplay: {
          en: "Muktai's Imperial Banquets and Lawns",
          mr: 'मुक्ताईज इम्पिरियल बँक्वेट्स अँड लॉन्स',
        },
        venueAddressDisplay: {
          en: 'ISKON Temple Rd, Malgunde Nagar, Baramati, Maharashtra.',
          mr: 'इस्कॉन मंदिर रोड, मालगुंडे नगर, बारामती, महाराष्ट्र.',
        },
        calendarStart: '20261230T153000',
        calendarEnd: '20261230T193000',
        venueName: "Muktai's Imperial Banquets and Lawns",
        venueAddress: 'ISKON Temple Rd, Malgunde Nagar, Baramati, Maharashtra',
        mapsUrl: 'https://maps.app.goo.gl/JJqFVUFVEQp4fSFN9?g_st=ac',
      },
    ] as WeddingEvent[],
  },

  venue: {
    eyebrow: {
      en: 'THE WEDDING DESTINATION',
      mr: 'विवाह स्थळ',
    },
    name: {
      en: "Muktai's Imperial Banquets and Lawns",
      mr: 'मुक्ताईज इम्पिरियल बँक्वेट्स अँड लॉन्स',
    },
    addressLine1: {
      en: 'ISKON Temple Rd, Malgunde Nagar,',
      mr: 'इस्कॉन मंदिर रोड, मालगुंडे नगर,',
    },
    addressLine2: {
      en: 'Baramati, Maharashtra',
      mr: 'बारामती, महाराष्ट्र',
    },
    cta: {
      en: 'OPEN IN GOOGLE MAPS',
      mr: 'गुगल मॅप्सवर पहा',
    },
    primaryMapsUrl: 'https://maps.app.goo.gl/JJqFVUFVEQp4fSFN9?g_st=ac',
    haldiSangeetMapsUrl: 'https://maps.app.goo.gl/xpuEE4YyJpTBmBY58',
  },

  footer: {
    blessing: {
      en: 'May the blessings of Mahadev and Parvati guide this beautiful journey of togetherness.',
      mr: 'महादेव आणि पार्वतीच्या आशीर्वादाने आमचा हा सहजीवनाचा प्रवास सदैव मंगलमय होवो.',
    },
    couple: {
      en: 'Ajinkya & Sakshi',
      mr: 'अजिंक्य आणि साक्षी',
    },
    awaitPresence: {
      en: 'With Love, We Await Your Presence',
      mr: 'आपल्या स्नेहपूर्ण उपस्थितीची प्रतीक्षा',
    },
    families: {
      en: 'Ranaware & Darekar Families',
      mr: 'रणवरे व दरेकर परिवार',
    },
    creditPrefix: {
      en: 'Crafted by',
      mr: 'निर्मिती',
    },
    creditBrand: 'aaiyeji.in',
    creditUrl: 'https://aaiyeji.in',
  },

  dock: {
    switchToMarathi: 'मराठीत वाचा',
    switchToEnglish: 'English',
    audioMuteLabel: {
      en: 'Pause Mangal Rang background music',
      mr: 'मंगल रंग संगीत बंद करा',
    },
    audioPlayLabel: {
      en: 'Play Mangal Rang background music',
      mr: 'मंगल रंग संगीत सुरू करा',
    },
  },
} as const;

export function buildGoogleCalendarUrl(event: WeddingEvent, lang: Language): string {
  const couple = lang === 'mr' ? 'अजिंक्य आणि साक्षी' : 'Ajinkya & Sakshi';
  const title = encodeURIComponent(
    `${event.title[lang]} — ${couple}`
  );
  const details = encodeURIComponent(
    `Venue: ${event.venueName}, ${event.venueAddress}\nMap: ${event.mapsUrl}`
  );
  const location = encodeURIComponent(`${event.venueName}, ${event.venueAddress}`);
  const dates = `${event.calendarStart}/${event.calendarEnd}`;
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${dates}&details=${details}&location=${location}&ctz=Asia/Kolkata`;
}
