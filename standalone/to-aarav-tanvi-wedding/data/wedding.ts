export type Lang = 'mr' | 'en';
export type ThemePresetKey = 'puneri' | 'jaipuri';

export interface LocalizedText {
  en: string;
  mr: string;
}

export interface WeddingEvent {
  id: string;
  enabled: boolean;
  title: LocalizedText;
  date: LocalizedText;
  time: LocalizedText;
  place: LocalizedText;
  calendarStart: string;
  calendarEnd: string;
  illustration: 'puneri-door' | 'haldi-women' | 'mandap' | 'floral-corner';
}

export const THEME_PRESETS: Record<
  ThemePresetKey,
  {
    plum: string;
    plumDeep: string;
    magenta: string;
    gold: string;
    cream: string;
    emerald: string;
    lavender: string;
  }
> = {
  puneri: {
    plum: '#4a1d5c',
    plumDeep: '#2a0f3a',
    magenta: '#b3326e',
    gold: '#c9a24a',
    cream: '#fbf1df',
    emerald: '#1f6b4f',
    lavender: '#d9c7ea',
  },
  jaipuri: {
    plum: '#8c243b',
    plumDeep: '#4a101e',
    magenta: '#d8778a',
    gold: '#c9a24b',
    cream: '#fbf3e6',
    emerald: '#5c7c66',
    lavender: '#f4c6cf',
  },
};

export const weddingConfig = {
  theme: 'puneri' as ThemePresetKey,
  defaultLanguage: 'mr' as Lang,
  // No licensed track is bundled; the music control stays hidden until one is added.
  audioPath: '',

  couple: {
    groomName: { en: 'Aarav', mr: 'आरव' },
    brideName: { en: 'Tanvi', mr: 'तन्वी' },
  },

  weddingDate: {
    iso: '2027-02-14T12:25:00+05:30',
    display: {
      en: 'Sunday, 14 February 2027',
      mr: 'रविवार, १४ फेब्रुवारी २०२७',
    },
    muhurat: {
      en: 'Goraj Muhurat · 12:25 PM',
      mr: 'गोरज मुहूर्त · दुपारी १२:२५ वा.',
    },
  },

  gate: {
    prompt: {
      en: 'Tap the seal to open',
      mr: 'उघडण्यासाठी मुद्रेला स्पर्श करा',
    },
  },

  hero: {
    scrollCue: {
      en: 'Scroll',
      mr: 'पुढे पहा',
    },
  },

  blessings: {
    ganesh: '|| श्री गणेशाय नमः ||',
    invitationLine: {
      en: 'With the blessings of our elders and loved ones, we joyfully invite you to celebrate our Puneri wedding.',
      mr: 'आई-वडिलांच्या व वडीलधाऱ्यांच्या शुभाशीर्वादाने, आमच्या शुभमंगल सोहळ्यास आपली स्नेहपूर्ण उपस्थिती प्रार्थनीय आहे.',
    },
    poeticQuote: {
      en: 'Two hearts, ancient traditions, and a lifetime woven in marigold and silk.',
      mr: 'दोन मनांची सुंदर गाठ, सनई-चौघड्यांच्या सुरात आणि झेंडूच्या सुगंधात.',
    },
  },

  families: {
    heading: {
      en: 'Together with the blessings of our families',
      mr: 'आमच्या दोन्ही परिवारांच्या स्नेहपूर्ण निमंत्रणासह',
    },
    groomSideLabel: { en: 'Groom’s Family', mr: 'वर पक्ष' },
    groomParents: {
      en: 'Smt. Vasudha & Shri Madhavrao Deshmukh',
      mr: 'सौ. वसुधा व श्री. माधवराव देशमुख',
    },
    withConnector: { en: 'with', mr: 'आणि' },
    brideSideLabel: { en: 'Bride’s Family', mr: 'वधू पक्ष' },
    brideParents: {
      en: 'Smt. Sulabha & Shri Prabhakar Kulkarni',
      mr: 'सौ. सुलभा व श्री. प्रभाकर कुलकर्णी',
    },
  },

  celebrationsHeading: {
    en: 'The Wedding Procession',
    mr: 'मंगलमय सोहळे',
  },

  events: [
    {
      id: 'kelvan',
      enabled: true,
      title: { en: 'Kelvan', mr: 'केळवण' },
      date: { en: 'Friday, 12 Feb 2027', mr: 'शुक्रवार, १२ फेब्रुवारी २०२७' },
      time: { en: '11:30 AM', mr: 'सकाळी ११:३० वा.' },
      place: { en: 'Deshmukh Wada, Sadashiv Peth', mr: 'देशमुख वाडा, सदाशिव पेठ' },
      calendarStart: '20270212T113000',
      calendarEnd: '20270212T140000',
      illustration: 'puneri-door',
    },
    {
      id: 'haldi',
      enabled: true,
      title: { en: 'Haldi', mr: 'हळद' },
      date: { en: 'Saturday, 13 Feb 2027', mr: 'शनिवार, १३ फेब्रुवारी २०२७' },
      time: { en: '9:30 AM', mr: 'सकाळी ९:३० वा.' },
      place: { en: 'Peshwa Courtyard Lawn', mr: 'पेशवा अंगण' },
      calendarStart: '20270213T093000',
      calendarEnd: '20270213T123000',
      illustration: 'haldi-women',
    },
    {
      id: 'sakhar-puda',
      enabled: true,
      title: { en: 'Sakhar Puda', mr: 'साखरपुडा' },
      date: { en: 'Saturday, 13 Feb 2027', mr: 'शनिवार, १३ फेब्रुवारी २०२७' },
      time: { en: '4:30 PM', mr: 'सायंकाळी ४:३० वा.' },
      place: { en: 'Durbar Sabhamandap', mr: 'दरबार सभामंडप' },
      calendarStart: '20270213T163000',
      calendarEnd: '20270213T183000',
      illustration: 'floral-corner',
    },
    {
      id: 'simant-pujan',
      enabled: true,
      title: { en: 'Simant Pujan', mr: 'सीमांत पूजन' },
      date: { en: 'Saturday, 13 Feb 2027', mr: 'शनिवार, १३ फेब्रुवारी २०२७' },
      time: { en: '7:00 PM', mr: 'रात्री ७:०० वा.' },
      place: { en: 'Wada Main Entrance', mr: 'वाडा मुख्य प्रवेशद्वार' },
      calendarStart: '20270213T190000',
      calendarEnd: '20270213T210000',
      illustration: 'puneri-door',
    },
    {
      id: 'lagna',
      enabled: true,
      title: { en: 'Lagna', mr: 'लग्न' },
      date: { en: 'Sunday, 14 Feb 2027', mr: 'रविवार, १४ फेब्रुवारी २०२७' },
      time: { en: '12:25 PM', mr: 'दुपारी १२:२५ वा.' },
      place: { en: 'Vishrambaug Heritage Wada', mr: 'विश्रामबाग हेरिटेज वाडा' },
      calendarStart: '20270214T122500',
      calendarEnd: '20270214T150000',
      illustration: 'mandap',
    },
    {
      id: 'reception',
      enabled: false,
      title: { en: 'Reception', mr: 'स्वागत समारंभ' },
      date: { en: 'Sunday, 14 Feb 2027', mr: 'रविवार, १४ फेब्रुवारी २०२७' },
      time: { en: '7:30 PM', mr: 'सायंकाळी ७:३० वा.' },
      place: { en: 'Peshwa Banquet Hall', mr: 'पेशवा सभागृह' },
      calendarStart: '20270214T193000',
      calendarEnd: '20270214T223000',
      illustration: 'mandap',
    },
  ] as WeddingEvent[],

  venue: {
    heading: { en: 'Wedding Venue', mr: 'विवाह स्थळ' },
    name: {
      en: 'Vishrambaug Heritage Wada',
      mr: 'विश्रामबाग हेरिटेज वाडा',
    },
    address: {
      en: 'Kumthekar Road, Sadashiv Peth, Pune, Maharashtra 411030',
      mr: 'कुमठेकर रोड, सदाशिव पेठ, पुणे, महाराष्ट्र ४११०३०',
    },
    mapsUrl: 'https://maps.google.com/?q=Vishrambaug+Wada+Pune+Maharashtra+India',
    cta: { en: 'Open in Maps', mr: 'नकाशा पहा' },
  },

  closing: {
    headline: {
      en: 'See you there',
      mr: 'तुमची वाट पाहतोय',
    },
    subline: {
      en: 'With warm regards from our entire family',
      mr: 'आपल्या स्नेहपूर्ण उपस्थितीच्या प्रतीक्षेत',
    },
    footer: 'Designed with love by Aaiyeji',
  },
};

export function buildGoogleCalendarUrl(event: WeddingEvent, lang: Lang): string {
  const title = `${event.title[lang]} — ${weddingConfig.couple.groomName[lang]} & ${weddingConfig.couple.brideName[lang]}`;
  const location = `${event.place[lang]}, ${weddingConfig.venue.address[lang]}`;
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: title,
    dates: `${event.calendarStart}/${event.calendarEnd}`,
    location,
    ctz: 'Asia/Kolkata',
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
