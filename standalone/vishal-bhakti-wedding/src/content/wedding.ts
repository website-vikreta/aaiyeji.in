/**
 * Invitation copy in Marathi (primary, /to-vishal-bhakti-wedding) and English (/en).
 * The page language comes from <html lang>, set per built page (index.html / en/index.html).
 * Field names keep their historical `En` suffix; the value is in the page language.
 */
export type Language = 'mr' | 'en';

export const LANG: Language =
  typeof document !== 'undefined' && document.documentElement.lang === 'en' ? 'en' : 'mr';

export interface WeddingEventContent {
  id: 'engagement' | 'haldi' | 'wedding' | 'satyanarayan';
  titleEn: string;
  dateEn: string;
  dayEn: string;
  timeEn: string;
  venueEn: string;
  startIso: string;
  endIso: string;
}

const SLUG_PATH = '/to-vishal-bhakti-wedding';
const MAPS_URL = 'https://maps.app.goo.gl/a432Xkv7tBS47bES7?g_st=ic';

const EN = {
  invocation: { english: '|| Shree Ganeshay Namah ||' },
  arrival: { eyebrowEn: 'Wedding Invitation' },
  couple: {
    groomEn: 'Vishal',
    brideEn: 'Bhakti',
    combinedEn: 'Vishal & Bhakti',
    datesSummaryEn: '26 – 27 December 2026',
    supportingEn:
      'With the blessings of Lord Ganesha, we warmly invite you and your family to celebrate the wedding of Vishal & Bhakti.',
  },
  families: {
    headingEn: 'With the Blessings of Our Families',
    groomFamilyEn: 'Jori Family',
    brideFamilyEn: 'Kadam Family',
    requestEn: 'cordially request the honour of your presence',
  },
  events: [
    {
      id: 'engagement',
      titleEn: 'Engagement Ceremony',
      dateEn: '26 December 2026',
      dayEn: 'Saturday',
      timeEn: '4:00 PM IST',
      venueEn: 'Om Sai Banquet Hall',
      startIso: '2026-12-26T16:00:00+05:30',
      endIso: '2026-12-26T17:30:00+05:30',
    },
    {
      id: 'haldi',
      titleEn: 'Haldi Ceremony',
      dateEn: '26 December 2026',
      dayEn: 'Saturday',
      timeEn: '6:00 PM IST',
      venueEn: 'Om Sai Banquet Hall',
      startIso: '2026-12-26T18:00:00+05:30',
      endIso: '2026-12-26T20:00:00+05:30',
    },
    {
      id: 'wedding',
      titleEn: 'Wedding Ceremony',
      dateEn: '27 December 2026',
      dayEn: 'Sunday',
      timeEn: '1:25 PM IST',
      venueEn: 'Om Sai Banquet Hall',
      startIso: '2026-12-27T13:25:00+05:30',
      endIso: '2026-12-27T16:00:00+05:30',
    },
    {
      id: 'satyanarayan',
      titleEn: 'Satyanarayan Mahapuja',
      dateEn: '30 December 2026',
      dayEn: 'Wednesday',
      timeEn: '2:25 PM IST',
      venueEn: 'At residence: Jambut (Sharadwadi), Tal. Shirur, Dist. Pune',
      startIso: '2026-12-30T14:25:00+05:30',
      endIso: '2026-12-30T17:00:00+05:30',
    },
  ] as WeddingEventContent[],
  venue: {
    headingEn: 'The Wedding Pavilion',
    nameEn: 'Om Sai Banquet Hall',
    addressEn: 'Malegaon Budruk, Pahunevadi, Phaltan–Baramati Road, Maharashtra.',
    mapsUrl: MAPS_URL,
    ctaEn: 'Open Directions on Google Maps',
  },
  closing: {
    blessingEn: 'Your gracious presence is our most cherished blessing.',
    hostsEn: 'With warmth & gratitude, Jori & Kadam Families',
    replayEn: 'Replay the Journey',
    finaleEn: '|| Shubh Vivah ||',
  },
  ui: {
    invitationAria: 'Wedding invitation',
    tapToOpen: 'Tap to open',
    tapToOpenAria: 'Tap to open the invitation',
    scrollHint: 'Scroll to walk the aisle ↓',
    addToCalendar: 'Add to Calendar',
    music: 'Music',
    mute: 'Mute',
    musicAria: 'Unmute wedding music',
    muteAria: 'Mute wedding music',
    ganeshaAlt: 'Lord Ganesha',
    kalashAlt: 'Mangal kalash',
    switchLabel: 'मराठी',
    switchHref: SLUG_PATH,
    switchLang: 'mr',
    readItIn: 'Read it in',
    share: 'Share the Invitation',
    shareText: 'Vishal & Bhakti are getting married! 26–27 December 2026, Om Sai Banquet Hall. Here is our invitation:',
  },
};

type WeddingContent = typeof EN;

const MR: WeddingContent = {
  invocation: { english: '॥ श्री गणेशाय नमः ॥' },
  arrival: { eyebrowEn: 'शुभविवाह निमंत्रण' },
  couple: {
    groomEn: 'विशाल',
    brideEn: 'भक्ती',
    combinedEn: 'विशाल & भक्ती',
    datesSummaryEn: '२६ – २७ डिसेंबर २०२६',
    supportingEn:
      'श्री गणेशाच्या कृपाशीर्वादाने, चि. विशाल व चि.सौ.कां. भक्ती यांच्या शुभविवाह सोहळ्यास आपण सहकुटुंब सहपरिवार उपस्थित राहावे, ही आग्रहाची विनंती.',
  },
  families: {
    headingEn: 'आमच्या कुटुंबियांच्या आशीर्वादाने',
    groomFamilyEn: 'जोरी परिवार',
    brideFamilyEn: 'कदम परिवार',
    requestEn: 'आपल्या उपस्थितीची सादर विनंती करतात',
  },
  events: [
    { ...EN.events[0], titleEn: 'साखरपुडा', dateEn: '२६ डिसेंबर २०२६', dayEn: 'शनिवार', timeEn: 'सायं. ४:०० वा.', venueEn: 'ओम साई बैंक्‍वेट हॉल' },
    { ...EN.events[1], titleEn: 'हळद', dateEn: '२६ डिसेंबर २०२६', dayEn: 'शनिवार', timeEn: 'सायं. ६:०० वा.', venueEn: 'ओम साई बैंक्‍वेट हॉल' },
    { ...EN.events[2], titleEn: 'शुभविवाह', dateEn: '२७ डिसेंबर २०२६', dayEn: 'रविवार', timeEn: 'दु. १:२५ वा.', venueEn: 'ओम साई बैंक्‍वेट हॉल' },
    {
      ...EN.events[3],
      titleEn: 'सत्यनारायण महापूजा',
      dateEn: '३० डिसेंबर २०२६',
      dayEn: 'बुधवार',
      timeEn: 'दु. २:२५ वा.',
      venueEn: 'निवासस्थानी: मु. पो. जांबुत (शरदवाडी), ता. शिरूर, जि. पुणे',
    },
  ],
  venue: {
    headingEn: 'विवाहस्थळ',
    nameEn: 'ओम साई बैंक्‍वेट हॉल',
    addressEn: 'माळेगाव बुद्रुक, पाहुणेवाडी, फलटण–बारामती रस्ता, महाराष्ट्र.',
    mapsUrl: MAPS_URL,
    ctaEn: 'गूगल मॅपवर मार्ग पहा',
  },
  closing: {
    blessingEn: 'आपली उपस्थिती, हाच आमच्यासाठी सर्वात मोठा आशीर्वाद.',
    hostsEn: 'स्नेहांकित — जोरी व कदम परिवार',
    replayEn: 'प्रवास पुन्हा अनुभवा',
    finaleEn: '॥ शुभविवाह ॥',
  },
  ui: {
    invitationAria: 'शुभविवाह निमंत्रण',
    tapToOpen: 'उघडण्यासाठी स्पर्श करा',
    tapToOpenAria: 'निमंत्रण उघडण्यासाठी स्पर्श करा',
    scrollHint: 'मंडपाकडे जाण्यासाठी स्क्रोल करा ↓',
    addToCalendar: 'कॅलेंडरमध्ये जोडा',
    music: 'संगीत',
    mute: 'आवाज बंद',
    musicAria: 'लग्नाचे संगीत सुरू करा',
    muteAria: 'लग्नाचे संगीत बंद करा',
    ganeshaAlt: 'श्री गणेश',
    kalashAlt: 'मंगल कलश',
    switchLabel: 'English',
    switchHref: `${SLUG_PATH}/en`,
    switchLang: 'en',
    readItIn: 'Read it in',
    share: 'निमंत्रण पाठवा',
    shareText: 'विशाल & भक्ती यांच्या शुभविवाहाचे सस्नेह निमंत्रण. २६–२७ डिसेंबर २०२६, ओम साई बैंक्‍वेट हॉल.',
  },
};

export const WEDDING_CONTENT: WeddingContent = LANG === 'en' ? EN : MR;
