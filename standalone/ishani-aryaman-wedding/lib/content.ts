export type Locale = 'bn' | 'en';

export type EventId = 'mehendi' | 'holud' | 'bibaho' | 'reception';
export type StoryId = 'meeting' | 'letters' | 'question' | 'forever';
export type GalleryId = 'palace' | 'garad' | 'henna' | 'saatpaak' | 'shakha' | 'durbar';
export type TokenId = 'shakha' | 'sindoor' | 'diya' | 'fish' | 'paan' | 'lotus';
export type FeastId = 'amish' | 'niramish' | 'mishti';

export const STORAGE_KEYS = {
  gate: 'royal-bibaho-gate-v1',
  rsvp: 'royal-bibaho-rsvp-v1',
} as const;

export const ICS_FILE = '/to-ishani-aryaman-wedding/ishani-aryaman.ics';
export const WEDDING_LAGNA_ISO = '2027-02-13T09:40:00+05:30';
export const RSVP_DEADLINE_ISO = '2027-01-25T23:59:59+05:30';
export const PALACE_MAP_URL =
  'https://www.google.com/maps/search/?api=1&query=Cooch+Behar+Palace';

export const EVENT_META: Record<EventId, { start: string; end: string }> = {
  mehendi: { start: '2027-02-11T16:00:00+05:30', end: '2027-02-11T22:00:00+05:30' },
  holud: { start: '2027-02-12T09:00:00+05:30', end: '2027-02-12T13:00:00+05:30' },
  bibaho: { start: '2027-02-13T08:30:00+05:30', end: '2027-02-13T13:30:00+05:30' },
  reception: { start: '2027-02-13T19:00:00+05:30', end: '2027-02-13T23:00:00+05:30' },
};

export interface NavItem {
  id: string;
  label: string;
  aria: string;
}

export interface StoryChapterCopy {
  id: StoryId;
  tab: string;
  number: string;
  title: string;
  period: string;
  text: string;
  quote: string;
  artAlt: string;
}

export interface EventCopy {
  id: EventId;
  dayLabel: string;
  shortDay: string;
  shortDate: string;
  tagline: string;
  name: string;
  date: string;
  time: string;
  venue: string;
  venueNote: string;
  attire: string;
  attireNote: string;
  description: string;
  quote: string;
  palette: string[];
  calendarTitle: string;
}

export interface FeastDishCopy {
  name: string;
  text: string;
}

export interface FeastCategoryCopy {
  id: FeastId;
  tab: string;
  title: string;
  note: string;
  dishes: FeastDishCopy[];
}

export interface GalleryCopy {
  id: GalleryId;
  title: string;
  caption: string;
  artAlt: string;
}

export interface TokenCopy {
  id: TokenId;
  name: string;
  subtitle: string;
  blessingTitle: string;
  blessing: string;
}

export interface RouteCopy {
  label: string;
  value: string;
  note: string;
}

export interface SiteCopy {
  meta: { title: string; description: string };
  header: {
    brandAria: string;
    overline: string;
    brandName: string;
    navAria: string;
    nav: NavItem[];
    openMenu: string;
    closeMenu: string;
    langLabel: string;
    langEnAria: string;
    langBnAria: string;
    menuFoot: string;
    skipLink: string;
  };
  gate: {
    overline: string;
    together: string;
    couple: string;
    date: string;
    place: string;
    sealMain: string;
    sealSub: string;
    sealAria: string;
    hint: string;
    opening: string;
    skip: string;
    guest: string;
    awaits: string;
  };
  hero: {
    kicker: string;
    titleTop: string;
    bride: string;
    joiner: string;
    groom: string;
    date: string;
    venue: string;
    tagline: string;
    ctaInvite: string;
    ctaStory: string;
    countdownLabel: string;
    days: string;
    hours: string;
    minutes: string;
    seconds: string;
    until: string;
    calLabel: string;
    scroll: string;
    blessing: string;
  };
  invitation: {
    kicker: string;
    title: string;
    sub: string;
    edictKicker: string;
    invocation: string;
    requestTop: string;
    brideName: string;
    brideParents: string;
    requestMid: string;
    groomName: string;
    groomParents: string;
    requestBottom: string;
    dateLine: string;
    venueLine: string;
    closing: string;
    signature: string;
    asideKicker: string;
    asideMuhuratLabel: string;
    asideMuhuratTime: string;
    asideMuhuratDate: string;
    asideVenueLabel: string;
    asideVenue: string;
    asideDressLabel: string;
    asideDress: string;
    asideRsvpLabel: string;
    asideRsvp: string;
    quote: string;
  };
  story: {
    kicker: string;
    title: string;
    sub: string;
    tabAria: string;
    panelAria: string;
    prev: string;
    next: string;
    chapters: StoryChapterCopy[];
  };
  events: {
    kicker: string;
    title: string;
    sub: string;
    tabAria: string;
    panelAria: string;
    timeLabel: string;
    venueLabel: string;
    attireLabel: string;
    calBtn: string;
    mapBtn: string;
    icsBtn: string;
    prev: string;
    next: string;
    ticketLabel: string;
    items: EventCopy[];
  };
  feast: {
    kicker: string;
    title: string;
    sub: string;
    tabAria: string;
    panelAria: string;
    note: string;
    items: FeastCategoryCopy[];
  };
  travel: {
    kicker: string;
    title: string;
    sub: string;
    place: string;
    address: string;
    routeTitle: string;
    routes: RouteCopy[];
    stayTitle: string;
    stayText: string;
    mapCta: string;
    mapNote: string;
    mapAlt: string;
    mapLabels: { palace: string; station: string; airport: string; town: string; river: string };
  };
  gallery: {
    kicker: string;
    title: string;
    sub: string;
    hint: string;
    openAria: string;
    dialogLabel: string;
    close: string;
    prev: string;
    next: string;
    items: GalleryCopy[];
  };
  blessings: {
    kicker: string;
    title: string;
    sub: string;
    hint: string;
    flipAria: string;
    unflipAria: string;
    items: TokenCopy[];
  };
  rsvp: {
    kicker: string;
    title: string;
    sub: string;
    privacyTitle: string;
    privacyText: string;
    deadline: string;
    nameLabel: string;
    namePlaceholder: string;
    nameError: string;
    attendLabel: string;
    attendYes: string;
    attendYesNote: string;
    attendNo: string;
    attendNoNote: string;
    attendError: string;
    guestsLabel: string;
    guestsNote: string;
    decrease: string;
    increase: string;
    eventsLabel: string;
    eventsError: string;
    mealLabel: string;
    mealAmish: string;
    mealNiramish: string;
    noteLabel: string;
    notePlaceholder: string;
    submit: string;
    passKicker: string;
    passTitle: string;
    passFor: string;
    passAttending: string;
    passRegrets: string;
    passGuests: string;
    passEvents: string;
    passMeal: string;
    passNote: string;
    passIdLabel: string;
    passDateLabel: string;
    edit: string;
    remove: string;
    cancel: string;
    savedNote: string;
    greetingYes: string;
    greetingNo: string;
    successSubYes: string;
    successSubNo: string;
    requiredMark: string;
  };
  footer: {
    quote: string;
    names: string;
    date: string;
    venue: string;
    navTitle: string;
    langTitle: string;
    hashtag: string;
    credit: string;
    backTop: string;
    blessing: string;
  };
}

export const copy: Record<Locale, SiteCopy> = {
  bn: {
    meta: {
      title: 'ইশানী ও আর্যমান · রাজকীয় শুভ বিবাহ',
      description:
        'রাজকীয় বাংলা বিয়ের নিমন্ত্রণপত্র, ইশানী সেনগুপ্ত ও আর্যমান ঠাকুরের শুভ পরিণয়, ১১–১৩ ফেব্রুয়ারি ২০২৭, কোচবিহার রাজপ্রাসাদ।',
    },
    header: {
      brandAria: 'রাজকীয় শুভ বিবাহ · শুরুতে ফিরে যান',
      overline: 'রাজকীয় শুভ বিবাহ',
      brandName: 'ইশানী ও আর্যমান',
      navAria: 'প্রধান বিভাগসমূহ',
      nav: [
        { id: 'invitation', label: 'আমন্ত্রণ', aria: 'আমন্ত্রণপত্র দেখুন' },
        { id: 'story', label: 'গল্প', aria: 'আমাদের গল্প পড়ুন' },
        { id: 'events', label: 'অনুষ্ঠান', aria: 'বিবাহের অনুষ্ঠানসমূহ দেখুন' },
        { id: 'feast', label: 'ভোজ', aria: 'রাজকীয় ভোজের তালিকা দেখুন' },
        { id: 'travel', label: 'পথ', aria: 'রাজপ্রাসাদে পৌঁছানোর উপায়' },
        { id: 'gallery', label: 'গ্যালারি', aria: 'স্মৃতির গ্যালারি দেখুন' },
        { id: 'rsvp', label: 'উপস্থিতি', aria: 'উপস্থিতি নিশ্চিত করুন' },
      ],
      openMenu: 'মেনু খুলুন',
      closeMenu: 'মেনু বন্ধ করুন',
      langLabel: 'ভাষা নির্বাচন করুন',
      langEnAria: 'Switch to English',
      langBnAria: 'বাংলায় দেখুন',
      menuFoot: 'শুভ বিবাহ · ১১–১৩ ফেব্রুয়ারি ২০২৭ · কোচবিহার',
      skipLink: 'মূল বিষয়বস্তুতে যান',
    },
    gate: {
      overline: 'শুভ বিবাহের আমন্ত্রণ',
      together: 'সপরিবারে',
      couple: 'ইশানী ও আর্যমান',
      date: '১১–১৩ ফেব্রুয়ারি ২০২৭',
      place: 'কোচবিহার রাজপ্রাসাদ',
      sealMain: 'শুভ',
      sealSub: 'বিবাহ',
      sealAria: 'সিলমোহরে চাপ দিয়ে আমন্ত্রণ খুলুন',
      hint: 'সোনালি সিলমোহরে আলতো করে চাপ দিন',
      opening: 'আমন্ত্রণ উন্মোচিত হচ্ছে…',
      skip: 'আমন্ত্রণ দেখুন',
      guest: 'প্রিয় অতিথির জন্য',
      awaits: 'রাজকীয় এক উদযাপন অপেক্ষা করছে',
    },
    hero: {
      kicker: 'শুভ বিবাহ · ২০২৭',
      titleTop: 'দুই পরিবারের আশীর্বাদে',
      bride: 'ইশানী',
      joiner: 'ও',
      groom: 'আর্যমান',
      date: '১১–১৩ ফেব্রুয়ারি ২০২৭',
      venue: 'কোচবিহার রাজপ্রাসাদ · পশ্চিমবঙ্গ',
      tagline: 'রাজপ্রাসাদের আলোয়, সাত পাকে চিরন্তন এক বন্ধন।',
      ctaInvite: 'আমন্ত্রণপত্র পড়ুন',
      ctaStory: 'আমাদের গল্প',
      countdownLabel: 'শুভ লগ্নের অপেক্ষায়',
      days: 'দিন',
      hours: 'ঘণ্টা',
      minutes: 'মিনিট',
      seconds: 'সেকেন্ড',
      until: 'শুভ বিবাহ পর্যন্ত বাকি',
      calLabel: 'ক্যালেন্ডারে যোগ করুন',
      scroll: 'নিচে গড়িয়ে দেখুন',
      blessing: 'শ্রীশ্রীগণেশায় নমঃ',
    },
    invitation: {
      kicker: 'শ্রদ্ধা ও ভালোবাসার সঙ্গে',
      title: 'রাজকীয় আমন্ত্রণপত্র',
      sub: 'রাজপ্রাসাদের দ্বার আপনার জন্য খোলা, এই মুহূর্তের সাক্ষী হতে সাদরে আমন্ত্রণ।',
      edictKicker: 'শুভ পরিণয়ের পত্রিকা',
      invocation: 'শ্রীশ্রীগণেশায় নমঃ',
      requestTop: 'পরম করুণাময়ের আশীর্বাদে ও গুরুজনের আশীর্বাদে',
      brideName: 'ইশানী',
      brideParents: 'শ্রীমৎ সুবীর সেনগুপ্ত ও শ্রীমতী অনসূয়া সেনগুপ্ত-এর সুযোগ্যা কন্যা',
      requestMid: 'এবং',
      groomName: 'আর্যমান',
      groomParents: 'শ্রীমৎ তরুণ ঠাকুর ও শ্রীমতী মৃদুলা ঠাকুর-এর সুযোগ্য পুত্র',
      requestBottom:
        'ইহাদের শুভ পরিণয় উপলক্ষে আপনার ও আপনার পরিবারের সদস্যদের সাদরে আমন্ত্রণ জানানো হচ্ছে। আপনার উপস্থিতিই আমাদের নতুন অধ্যায়ের সবচেয়ে বড় আশীর্বাদ।',
      dateLine: 'শনিবার, ১৩ ফেব্রুয়ারি ২০২৭ · শুভ লগ্ন সকাল ৯:৪০',
      venueLine: 'রাজসভা মণ্ডপ, কোচবিহার রাজপ্রাসাদ, কোচবিহার, পশ্চিমবঙ্গ',
      closing: 'আপনার শুভাগমনকামী,',
      signature: 'সেনগুপ্ত ও ঠাকুর পরিবার',
      asideKicker: 'এক নজরে',
      asideMuhuratLabel: 'শুভ লগ্ন',
      asideMuhuratTime: 'সকাল ৯:৪০',
      asideMuhuratDate: 'শনিবার, ১৩ ফেব্রুয়ারি ২০২৭',
      asideVenueLabel: 'স্থান',
      asideVenue: 'রাজসভা মণ্ডপ, কোচবিহার রাজপ্রাসাদ',
      asideDressLabel: 'পোশাক',
      asideDress: 'লাল-সাদা বেনারসি ও ধুতি-পাঞ্জাবি',
      asideRsvpLabel: 'উপস্থিতি জানান',
      asideRsvp: '২৫ জানুয়ারি ২০২৭-এর মধ্যে',
      quote: '“ভালোবাসা যখন দুই পরিবারের আশীর্বাদে পূর্ণ হয়, তখনই সে হয়ে ওঠে ঘর।”',
    },
    story: {
      kicker: 'আমাদের গল্প',
      title: 'একটি বই থেকে সাত পাক',
      sub: 'চারটি অধ্যায়ে সাজানো আমাদের ছোট্ট যাত্রা, বইমেলার ভিড় থেকে রাজপ্রাসাদের মণ্ডপ পর্যন্ত।',
      tabAria: 'আমাদের গল্পের অধ্যায়সমূহ',
      panelAria: 'অধ্যায়ের বিবরণ',
      prev: 'আগের অধ্যায়',
      next: 'পরের অধ্যায়',
      chapters: [
        {
          id: 'meeting',
          tab: 'প্রথম দেখা',
          number: '০১',
          title: 'বইমেলার এক বিকেল',
          period: 'কলকাতা · জানুয়ারি ২০১৯',
          text: 'কলকাতা বইমেলার ভিড়ে শেষ একটি ‘পদ্মা নদীর মাঝি’ নিয়ে দুজনের দেখা। একটি বই, দু’কাপ কফি আর তিন ঘণ্টার তর্ক, সেই থেকেই শুরু এক অদ্ভুত বন্ধুত্ব, যা ধীরে ধীরে হয়ে ওঠে অন্যসব সম্পর্কের চেয়ে আলাদা।',
          quote: 'একটি বই, দু’কাপ কফি, আর এক অজানা ভবিষ্যতের প্রথম পাতায় দুজনের নাম।',
          artAlt: 'বইয়ের স্তূপ, কফির কাপ ও আলোর চিত্র',
        },
        {
          id: 'letters',
          tab: 'চিঠি ও কফি',
          number: '০২',
          title: 'কলেজ স্ট্রিটের বৃষ্টিভেজা সন্ধ্যা',
          period: 'কলকাতা · বর্ষা ২০২০',
          text: 'ক্যাম্পাস বন্ধ, চারপাশে অনিশ্চয়তা, কিন্তু কলেজ স্ট্রিটের পুরনো ক্যাফে আর হাতে লেখা চিঠির সিরিজ থামেনি। প্রতিটি খামে একটু বেশি করে ভালোবাসা, আর প্রতিটি উত্তরে একটু বেশি করে অপেক্ষা।',
          quote: 'ডাকঘরের লাল বাক্সে জমা হতে থাকল আমাদের সবচেয়ে সৎ কথা।',
          artAlt: 'চিঠির খাম, সিলমোহর ও কফির কাপের চিত্র',
        },
        {
          id: 'question',
          tab: 'প্রশ্নের সন্ধ্যা',
          number: '০৩',
          title: 'মাধপুরা দিঘির সোনালি সন্ধ্যা',
          period: 'কোচবিহার · ডিসেম্বর ২০২৫',
          text: 'শীতের ছুটিতে কোচবিহার। মাধপুরা দিঘির শান্ত জলে নৌকা ভাসতে ভাসতে এক বাক্স সন্দেশের ভেতর থেকে বেরিয়ে এল এক আংটি। প্রশ্নটা ছিল খুব ছোট, কিন্তু উত্তরটা ছিল চিরকালের।',
          quote: 'সন্ধ্যার শেষ আলোয় একটি আংটি, আর সারাজীবনের একটি “হ্যাঁ”।',
          artAlt: 'সন্ধ্যার জলাশয়ে নৌকা ও চাঁদের আলোর চিত্র',
        },
        {
          id: 'forever',
          tab: 'চিরদিনের',
          number: '০৪',
          title: 'রাজপ্রাসাদে নতুন অধ্যায়',
          period: 'কোচবিহার · ফেব্রুয়ারি ২০২৭',
          text: 'দুই পরিবারের হাসি, শর্ষে ইলিশ, ভেটকির পাতুরি আর অজস্র গল্পের টানে ঠিক হলো শুভদিন। ঠাকুমার শিকড়ের মাটিতে, রাজপ্রাসাদের ঝাড়বাতির নিচে, শুরু হতে চলেছে আমাদের নতুন অধ্যায়।',
          quote: 'এবারের বইমেলায় আমাদের গল্পের শেষ পাতাটি লেখা হবে দুই পরিবারের আশীর্বাদে।',
          artAlt: 'রাজপ্রাসাদের গম্বুজ ও বিবাহের মণ্ডপের চিত্র',
        },
      ],
    },
    events: {
      kicker: 'রাজকীয় অনুষ্ঠানসূচি',
      title: 'তিন দিনের উদযাপন',
      sub: 'মেহেন্দির রঙ থেকে সাত পাকের মন্ত্র, রাজপ্রাসাদে সাজছে তিন দিনের রাজকীয় আয়োজন। যেকোনো অনুষ্ঠানের বিবরণ দেখতে নিচের সূচিতে চাপ দিন।',
      tabAria: 'অনুষ্ঠান নির্বাচন করুন',
      panelAria: 'নির্বাচিত অনুষ্ঠানের বিবরণ',
      timeLabel: 'সময়',
      venueLabel: 'স্থান',
      attireLabel: 'পোশাক',
      calBtn: 'গুগল ক্যালেন্ডারে যোগ করুন',
      mapBtn: 'ম্যাপে দেখুন',
      icsBtn: 'সব অনুষ্ঠান ক্যালেন্ডারে',
      prev: 'আগের অনুষ্ঠান',
      next: 'পরের অনুষ্ঠান',
      ticketLabel: 'রাজকীয় নিমন্ত্রণ',
      items: [
        {
          id: 'mehendi',
          dayLabel: 'দিন ০১',
          shortDay: 'বৃহস্পতি',
          shortDate: '১১ ফেব্রুয়ারি',
          tagline: 'ঢোলের তালে, মেহেন্দির রঙে',
          name: 'মেহেন্দি ও সংগীত',
          date: 'বৃহস্পতিবার, ১১ ফেব্রুয়ারি ২০২৭',
          time: 'বিকেল ৪টা – রাত ১০টা',
          venue: 'গোলাপ উদ্যান, কোচবিহার রাজপ্রাসাদ',
          venueNote: 'রাজপ্রাসাদের পূর্ব দিকের বাগান',
          attire: 'সবুজ ও সোনালি',
          attireNote: 'জরি-কাজের শাড়ি, সিল্ক পাঞ্জাবি বা উজ্জ্বল উৎসবের পোশাক',
          description:
            'সন্ধ্যা নামলেই গোলাপ উদ্যান জুড়ে ছড়িয়ে পড়বে মেহেন্দির মিষ্টি গন্ধ, ঢাক-ঢোলের তাল আর সপরিবারের সুর। ছোটদের নাচ থেকে বড়দের গান, রাজকীয় এই সন্ধ্যায় সবাইকে পাশে চাই।',
          quote: 'মেহেন্দির রঙে মিলিয়ে যাক সব ভেদাভেদ, উঠুক আনন্দের ঢোল।',
          palette: ['#123c31', '#c9a24b', '#f1dfb4'],
          calendarTitle: 'মেহেন্দি ও সংগীত · ইশানী ও আর্যমান',
        },
        {
          id: 'holud',
          dayLabel: 'দিন ০২',
          shortDay: 'শুক্রবার',
          shortDate: '১২ ফেব্রুয়ারি',
          tagline: 'হলুদের রঙে ভোরের আলো',
          name: 'গায়ে হলুদ',
          date: 'শুক্রবার, ১২ ফেব্রুয়ারি ২০২৭',
          time: 'সকাল ৯টা – দুপুর ১টা',
          venue: 'দরবার প্রাঙ্গণ, কোচবিহার রাজপ্রাসাদ',
          venueNote: 'দরবার হলের সামনের খোলা প্রাঙ্গণ',
          attire: 'হলুদ ও গরদ',
          attireNote: 'গরদ শাড়ি, পাঞ্জাবি বা আরামদায়ক হলুদ পোশাক',
          description:
            'গায়ে হলুদের মিষ্টি পরশে সকাল থেকেই সরগরম হয়ে উঠবে দরবার প্রাঙ্গণ। শাঁখের আওয়াজ, মিষ্টির ডালা আর পরিবারের হাসিতে ভরে উঠবে রাজপ্রাসাদের উঠোন।',
          quote: 'হলুদ রঙে মাখা হোক নতুন জীবনের প্রথম প্রহর।',
          palette: ['#f0c64f', '#a51c24', '#f7efe1'],
          calendarTitle: 'গায়ে হলুদ · ইশানী ও আর্যমান',
        },
        {
          id: 'bibaho',
          dayLabel: 'দিন ০৩',
          shortDay: 'শনিবার',
          shortDate: '১৩ ফেব্রুয়ারি',
          tagline: 'শুভ লগ্নে সাত পাক',
          name: 'শুভ বিবাহ',
          date: 'শনিবার, ১৩ ফেব্রুয়ারি ২০২৭',
          time: 'সকাল ৮:৩০ · শুভ লগ্ন ৯:৪০',
          venue: 'রাজসভা মণ্ডপ, কোচবিহার রাজপ্রাসাদ',
          venueNote: 'রাজপ্রাসাদের কেন্দ্রীয় মণ্ডপ',
          attire: 'লাল-সাদা বেনারসি',
          attireNote: 'লাল-সাদা বেনারসি শাড়ি ও ধুতি-পাঞ্জাবি; সঙ্গে পারিবারিক গহনা',
          description:
            'শাঁখের ধ্বনি, মঙ্গলঘট আর মন্ত্রপাঠের মাঝে সাত পাকে বাঁধা পড়বে দুই মানুষ। সিঁদুরদানের সাক্ষী থাকবে রাজপ্রাসাদের পুরনো দেয়াল আর আশীর্বাদী চোখগুলো।',
          quote: 'সাত পাকে সাত প্রতিশ্রুতি, আরও এক জন্মের জন্য একসঙ্গে।',
          palette: ['#a51c24', '#f7efe1', '#c9a24b'],
          calendarTitle: 'শুভ বিবাহ · ইশানী ও আর্যমান',
        },
        {
          id: 'reception',
          dayLabel: 'দিন ০৩ · সন্ধ্যা',
          shortDay: 'শনিবার',
          shortDate: '১৩ ফেব্রুয়ারি',
          tagline: 'রাজকীয় আয়োজনে শেষ সন্ধ্যা',
          name: 'রাজকীয় সংবর্ধনা',
          date: 'শনিবার, ১৩ ফেব্রুয়ারি ২০২৭',
          time: 'সন্ধ্যা ৭টা – রাত ১১টা',
          venue: 'দরবার হল, কোচবিহার রাজপ্রাসাদ',
          venueNote: 'ঝাড়বাতির নিচে রাজকীয় দরবার হল',
          attire: 'রাজকীয় গরদ ও সিল্ক',
          attireNote: 'গরদ শাড়ি, সিল্ক পাঞ্জাবি, শেরওয়ানি বা ইন্দো-ওয়েস্টার্ন',
          description:
            'ঝাড়বাতির সোনালি আলোয় সাজবে দরবার হল। রাজকীয় ভোজ, পরিবারের গান আর নবদম্পতির প্রথম নাচের সাক্ষী হতে সাদরে আমন্ত্রণ।',
          quote: 'আলো, গান আর ভালোবাসায় ভরে উঠুক রাজপ্রাসাদের শেষ সন্ধ্যা।',
          palette: ['#3b0d1a', '#c9a24b', '#e5c57a'],
          calendarTitle: 'রাজকীয় সংবর্ধনা · ইশানী ও আর্যমান',
        },
      ],
    },
    feast: {
      kicker: 'রাজকীয় ভোজ',
      title: 'রাজভোগের স্বাদ',
      sub: 'বাংলার রান্নাঘরের ঐতিহ্য আর রাজপ্রাসাদের আয়োজন, তিনটি বিভাগে সাজানো আমাদের ভোজের তালিকা।',
      tabAria: 'ভোজের বিভাগ নির্বাচন করুন',
      panelAria: 'নির্বাচিত ভোজের তালিকা',
      note: 'আপনার পছন্দ আমিষ বা নিরামিষ, উপস্থিতি জানানোর সময় জানিয়ে দিলে রান্নাঘরের জন্য প্রস্তুতি নেওয়া সহজ হবে।',
      items: [
        {
          id: 'amish',
          tab: 'আমিষ ভোজ',
          title: 'রাজকীয় আমিষ আয়োজন',
          note: 'গরম সাদা ভাত, বাসন্তী পোলাও আর ফোলানো লুচির সঙ্গে পরিবেশিত হবে রাজকীয় প্রধান পদগুলো।',
          dishes: [
            { name: 'চিংড়ির মালাইকারি', text: 'নারকেল-দুধ আর খোয়া দিয়ে তৈরি কোমল ঝোল, প্রথম পাতে রাজার মতো।' },
            { name: 'বাসন্তী পোলাও', text: 'জাফরান-মাখা গোবিন্দভোগ চালের মিষ্টি ঘ্রাণ, কাজু ও কিশমিশে সাজানো।' },
            { name: 'ভেটকির পাতুরি', text: 'কলাপাতায় বাঁধা সরষে-মাখা ভেটকি, সঙ্গে এক ফোঁটা কাঁচা সরষের তেল।' },
            { name: 'মাংসের কালিয়া', text: 'ধীরে রান্না নরম মাংস, গভীর মসলার সুবাস আর আলু।' },
            { name: 'লুচি ও আলুর দম', text: 'ফোলানো সোনালি লুচির সঙ্গে ঝাল-মিষ্টি আলুর দম।' },
          ],
        },
        {
          id: 'niramish',
          tab: 'নিরামিষ ভোজ',
          title: 'নিরামিষ রাজভোগ',
          note: 'ঘি-তে রান্না নিরামিষ পদে ভরে উঠবে পাত, স্বাদে কিছুমাত্র কম নয়।',
          dishes: [
            { name: 'শুক্তো', text: 'তেতো-মিষ্টি স্বাদের শুরুর পাতা, রাজকীয় ভোজের পুরনো আদব মেনে।' },
            { name: 'চানার ডালনা', text: 'নারকেল, খেজুর গুড় আর বাদামের মিষ্টি ঘ্রাণে ঘন ডালনা।' },
            { name: 'ফুলকপি ও কড়াইশুঁটির তরকারি', text: 'সবজির মিষ্টি স্বাদ আর আদা-জিরের স্নিগ্ধ মশলা।' },
            { name: 'মটরশুঁটির কচুরি', text: 'মসৃণ পুর ভরা ছোট কচুরি, ঘি-তে ভাজা।' },
            { name: 'আনারসের চাটনি', text: 'টক-মিষ্টি স্বাদের উজ্জ্বল চাটনি, খাবারের মাঝে এক ফোঁটা আনন্দ।' },
          ],
        },
        {
          id: 'mishti',
          tab: 'মিষ্টি ও পান',
          title: 'শেষ পাতে মধুরতা',
          note: 'কোচবিহারের নলেন গুড় থেকে শুরু করে গোবিন্দভোগের পায়েস, শেষ পাতটুকু যেন মনে থাকে আজীবন।',
          dishes: [
            { name: 'নলেন গুড়ের সন্দেশ', text: 'কোচবিহারের নলেন গুড়ে তৈরি নরম, তুলতুলে সন্দেশ।' },
            { name: 'রসাবড়ি', text: 'ক্ষীরের পুর ভরা সোনালি রসাবড়ি, মিষ্টি রসে ডুবানো।' },
            { name: 'মিষ্টি দই', text: 'ঘন ক্ষীরের সঙ্গে মিষ্টি দইয়ের রাজকীয় শেষ।' },
            { name: 'গোবিন্দভোগের পায়েস', text: 'গোবিন্দভোগ চাল, দুধ, কাজু ও কিশমিশের ঘন পায়েস।' },
            { name: 'মিষ্টি পান', text: 'গুলকন্দ ও নারকেল কুচি ভরা সাদা মিষ্টি পান।' },
          ],
        },
      ],
    },
    travel: {
      kicker: 'আসা-যাওয়া',
      title: 'রাজপ্রাসাদে পথনির্দেশ',
      sub: 'কোচবিহার শহরের প্রাণকেন্দ্রে অবস্থিত এই ঐতিহ্যবাহী রাজপ্রাসাদে পৌঁছানো খুব সহজ। নিচে রইল দূরত্ব ও যাতায়াতের একটি সংক্ষিপ্ত বিবরণ।',
      place: 'কোচবিহার রাজপ্রাসাদ',
      address: 'কোচবিহার রাজপ্রাসাদ, কোচবিহার, পশ্চিমবঙ্গ ৭৩৬১০১',
      routeTitle: 'যেভাবে পৌঁছাবেন',
      routes: [
        { label: 'নিউ কোচবিহার জংশন', value: 'প্রায় ৪ কিমি · ১২ মিনিট', note: 'স্টেশন থেকে টোটো বা ই-রিকশায় সহজেই পৌঁছে যাবেন।' },
        { label: 'কোচবিহার বিমানবন্দর', value: 'প্রায় ৩ কিমি · ১০ মিনিট', note: 'কলকাতা থেকে নিয়মিত সরাসরি উড়ান রয়েছে।' },
        { label: 'শিলিগুড়ি (এনজেপি)', value: 'প্রায় ১৬০ কিমি · ৩ ঘণ্টা', note: 'সড়কপথে গাড়ি বা ট্যাক্সিতে আরামদায়ক যাত্রা।' },
        { label: 'কলকাতা', value: 'রেলে প্রায় ১২ ঘণ্টা', note: 'নিউ জলপাইগুড়ি বা নিউ কোচবিহার হয়ে সহজেই আসা যায়।' },
      ],
      stayTitle: 'থাকা ও অন্যান্য সহায়তা',
      stayText: 'রাজপ্রাসাদের নিকটবর্তী হোটেল ও হেরিটেজ হোমস্টেগুলিতে অতিথিদের জন্য আগাম ব্যবস্থা রাখা হয়েছে। থাকা বা যাতায়াতের কোনো প্রশ্ন থাকলে পরিবারের সদস্যদের সঙ্গে নিশ্চিন্তে যোগাযোগ করুন।',
      mapCta: 'গুগল ম্যাপে দেখুন',
      mapNote: 'রাস্তার সঠিক দিকনির্দেশনার জন্য গুগল ম্যাপ খুলুন।',
      mapAlt: 'কোচবিহার রাজপ্রাসাদ ও শহরের পথ দেখানো চিত্রিত মানচিত্র',
      mapLabels: {
        palace: 'রাজপ্রাসাদ',
        station: 'নিউ কোচবিহার জংশন',
        airport: 'বিমানবন্দর',
        town: 'কোচবিহার শহর',
        river: 'তিস্তা',
      },
    },
    gallery: {
      kicker: 'স্মৃতির গ্যালারি',
      title: 'ছবিতে রাজকীয় স্বপ্ন',
      sub: 'বিয়েের প্রস্তুতি থেকে রাজপ্রাসাদের আলো, কয়েকটি কল্পিত ফ্রেমে সাজানো আমাদের উদযাপনের রং।',
      hint: 'যেকোনো ফ্রেমে চাপ দিয়ে বড় করে দেখুন',
      openAria: 'ছবিটি বড় করে দেখুন',
      dialogLabel: 'গ্যালারি ছবি',
      close: 'বন্ধ করুন',
      prev: 'আগের ছবি',
      next: 'পরের ছবি',
      items: [
        {
          id: 'palace',
          title: 'সন্ধ্যায় রাজপ্রাসাদ',
          caption: 'গম্বুজে শেষ আলো, রাজপ্রাসাদের সঙ্গে আমাদের প্রথম সাক্ষাৎ।',
          artAlt: 'সন্ধ্যার আকাশে রাজপ্রাসাদের গম্বুজ ও খিলানের চিত্র',
        },
        {
          id: 'garad',
          title: 'গরদের শাড়ি',
          caption: 'লাল-সাদা গরদে বোনা শিকড়, ঐতিহ্য আর গর্বের গল্প।',
          artAlt: 'লাল-সাদা গরদ শাড়ির বুনন ও সোনালি পারের চিত্র',
        },
        {
          id: 'henna',
          title: 'মেহেন্দির রাত',
          caption: 'হাতের রেখায় রেখায় জমে উঠুক ভালোবাসার নকশা।',
          artAlt: 'মেহেন্দির অ্যালপনা নকশা ও মোমবাতির চিত্র',
        },
        {
          id: 'saatpaak',
          title: 'সাত পাক',
          caption: 'অগ্নিসাক্ষী সাত পাক, প্রতিটি বৃত্তে নতুন প্রতিশ্রুতি।',
          artAlt: 'প্রজ্বলিত অগ্নিকে ঘিরে সাত পাকের বৃত্তের চিত্র',
        },
        {
          id: 'shakha',
          title: 'শাঁখা-পলা',
          caption: 'সাদা শাঁখা আর লাল পালায় বাঁধা সুখের সংসার।',
          artAlt: 'সাদা শাঁখা ও লাল পালা চুড়ির অলংকরণ',
        },
        {
          id: 'durbar',
          title: 'ঝাড়বাতির দরবার',
          caption: 'সোনালি আলোয় সাজবে রাজকীয় সংবর্ধনার সন্ধ্যা।',
          artAlt: 'ঝাড়বাতিতে আলোকিত রাজকীয় দরবার হলের চিত্র',
        },
      ],
    },
    blessings: {
      kicker: 'শুভ সংকেত',
      title: 'রাজকীয় আশীর্বাদের কার্ড',
      sub: 'বাংলার বিয়ের ছয়টি শুভ প্রতীক লুকিয়ে আছে এই কার্ডগুলোর ভেতরে। যেকোনো কার্ডে চাপ দিয়ে খুলে দেখুন আমাদের জন্য লেখা আশীর্বাদ।',
      hint: 'কার্ডে চাপ দিন, উল্টে গিয়ে দেখা দেবে আশীর্বাদ',
      flipAria: 'কার্ড খুলে আশীর্বাদ দেখুন',
      unflipAria: 'কার্ড বন্ধ করুন',
      items: [
        {
          id: 'shakha',
          name: 'শাঁখা',
          subtitle: 'সৌভাগ্যের ধ্বনি',
          blessingTitle: 'অখণ্ড সুখ',
          blessing: 'শাঁখের মঙ্গলধ্বনিতে ভরে উঠুক তোমাদের সংসার; সুখে-দুঃখে পাশে থাকুক পরস্পর।',
        },
        {
          id: 'sindoor',
          name: 'সিঁদুর',
          subtitle: 'প্রেমের প্রতীক',
          blessingTitle: 'চিরন্তন বন্ধন',
          blessing: 'সিঁদুরের রঙে লেখা থাকুক ভালোবাসার অঙ্গীকার, জন্মে জন্মে একসঙ্গে।',
        },
        {
          id: 'diya',
          name: 'প্রদীপ',
          subtitle: 'আলোর আশীর্বাদ',
          blessingTitle: 'অন্ধকারে আলো',
          blessing: 'যে আলো আজ দুই পরিবারের প্রদীপে জ্বলছে, তা যেন কোনোদিন নিভে না যায়।',
        },
        {
          id: 'fish',
          name: 'মাছ',
          subtitle: 'সমৃদ্ধির সংকেত',
          blessingTitle: 'বংশ ও বৈভব',
          blessing: 'জোড়া মাছের মতোই সম্পদ, সন্তান আর হাসিতে ভরে উঠুক নতুন ঘর।',
        },
        {
          id: 'paan',
          name: 'পান',
          subtitle: 'মধুর বাক্য',
          blessingTitle: 'মিষ্টি সম্পর্ক',
          blessing: 'পানের মিষ্টির মতোই মধুর থাকুক কথাবার্তা, আর সম্পর্কের প্রতিটি পাতা।',
        },
        {
          id: 'lotus',
          name: 'পদ্ম',
          subtitle: 'শুদ্ধ ভালোবাসা',
          blessingTitle: 'নির্মল হৃদয়',
          blessing: 'কাদায় ফোটা পদ্মের মতো কঠিন সময়েও যেন ভালোবাসা থাকে নির্মল ও উজ্জ্বল।',
        },
      ],
    },
    rsvp: {
      kicker: 'উপস্থিতি নিশ্চিত করুন',
      title: 'আসছেন তো?',
      sub: 'আপনার উপস্থিতিই আমাদের রাজকীয় উদযাপনকে পূর্ণ করবে। জানান, কোন অনুষ্ঠানে আমাদের সঙ্গে থাকছেন।',
      privacyTitle: 'আপনার উত্তর শুধু এই ডিভাইসেই থাকে',
      privacyText:
        'এই ওয়েবসাইটে কোনো সার্ভার নেই। আপনার নাম, উপস্থিতি ও পছন্দ শুধু আপনার ব্রাউজারে সংরক্ষিত হয়, কোথাও পাঠানো হয় না। আপনি চাইলে যেকোনো সময় মুছে ফেলতে পারবেন।',
      deadline: 'সুবিধার জন্য ২৫ জানুয়ারি ২০২৭-এর মধ্যে জানিয়ে দিলে কৃতজ্ঞ থাকব।',
      nameLabel: 'আপনার নাম',
      namePlaceholder: 'যেমন: অনন্যা মুখার্জী',
      nameError: 'অনুগ্রহ করে আপনার নাম লিখুন (অন্তত ২টি অক্ষর)।',
      attendLabel: 'আপনি কি আসতে পারবেন?',
      attendYes: 'আনন্দে আসছি',
      attendYesNote: 'রাজপ্রাসাদে আপনার জন্য জায়গা রাখা থাকল',
      attendNo: 'আশীর্বাদ রইল',
      attendNoNote: 'ভালোবাসা ও শুভকামনা সবসময় পাশে থাকবে',
      attendError: 'অনুগ্রহ করে একটি বিকল্প বেছে নিন।',
      guestsLabel: 'মোট কতজন আসছেন?',
      guestsNote: 'আপনাসহ',
      decrease: 'অতিথির সংখ্যা কমান',
      increase: 'অতিথির সংখ্যা বাড়ান',
      eventsLabel: 'কোন অনুষ্ঠানে থাকবেন?',
      eventsError: 'অনুগ্রহ করে অন্তত একটি অনুষ্ঠান বেছে নিন।',
      mealLabel: 'পছন্দের ভোজ',
      mealAmish: 'আমিষ',
      mealNiramish: 'নিরামিষ',
      noteLabel: 'নবদম্পতির জন্য ছোট্ট বার্তা (ঐচ্ছিক)',
      notePlaceholder: 'আপনার শুভকামনা বা কোনো বিশেষ অনুরোধ লিখুন…',
      submit: 'উপস্থিতি নিশ্চিত করুন',
      passKicker: 'রাজকীয় প্রবেশপত্র',
      passTitle: 'আপনার আসন প্রস্তুত',
      passFor: 'অতিথির নাম',
      passAttending: 'আনন্দে উপস্থিত থাকছেন',
      passRegrets: 'দূর থেকেই আশীর্বাদ জানাচ্ছেন',
      passGuests: 'অতিথি সংখ্যা',
      passEvents: 'উপস্থিত থাকবেন',
      passMeal: 'ভোজের পছন্দ',
      passNote: 'আপনার বার্তা',
      passIdLabel: 'প্রবেশপত্র নম্বর',
      passDateLabel: 'উত্তর সংরক্ষণের তারিখ',
      edit: 'তথ্য বদলান',
      remove: 'উত্তর মুছে ফেলুন',
      cancel: 'বাতিল করুন',
      savedNote: 'এই প্রবেশপত্রটি শুধু আপনার ব্রাউজারে সংরক্ষিত আছে। এটি সাথে রাখতে বা পরিবারকে দেখাতে চাইলে স্ক্রিনশট নিয়ে রাখতে পারেন।',
      greetingYes: 'ধন্যবাদ! রাজপ্রাসাদের দ্বারে আপনার জন্য অপেক্ষা করছি।',
      greetingNo: 'আপনার শুভকামনার জন্য আন্তরিক ধন্যবাদ, দূর থেকেও আপনি আমাদের আনন্দের অংশ।',
      successSubYes: 'নিচের প্রবেশপত্রটি আপনার এই ব্রাউজারে সুরক্ষিত রয়েছে।',
      successSubNo: 'আপনার বার্তা এই ব্রাউজারে সুরক্ষিত রয়েছে; পরিবারের জন্য রেখে দিন শুভকামনা।',
      requiredMark: 'আবশ্যক',
    },
    footer: {
      quote: 'তোমার সাথে যতটুকু পথ, ততটুকুই জীবন।',
      names: 'ইশানী ও আর্যমান',
      date: '১১–১৩ ফেব্রুয়ারি ২০২৭',
      venue: 'কোচবিহার রাজপ্রাসাদ',
      navTitle: 'এক নজরে',
      langTitle: 'ভাষা',
      hashtag: '#ইশানীওআর্যমান',
      credit: 'ভালোবাসা ও আশীর্বাদে তৈরি',
      backTop: 'উপরে ফিরে যান',
      blessing: 'শুভ বিবাহ · মঙ্গলময় হোক',
    },
  },
  en: {
    meta: {
      title: 'Ishani & Aryaman · A Royal Bengali Wedding',
      description:
        'A royal Bengali wedding invitation for Ishani SenGupta and Aryaman Thakur, 11 to 13 February 2027 at Cooch Behar Palace, West Bengal.',
    },
    header: {
      brandAria: 'A Royal Bengali Wedding · back to top',
      overline: 'A Royal Bengali Wedding',
      brandName: 'Ishani & Aryaman',
      navAria: 'Primary sections',
      nav: [
        { id: 'invitation', label: 'Invitation', aria: 'Read the invitation' },
        { id: 'story', label: 'Story', aria: 'Read our story' },
        { id: 'events', label: 'Events', aria: 'View the wedding events' },
        { id: 'feast', label: 'Feast', aria: 'View the royal feast menu' },
        { id: 'travel', label: 'Travel', aria: 'Directions to the palace' },
        { id: 'gallery', label: 'Gallery', aria: 'View the keepsake gallery' },
        { id: 'rsvp', label: 'RSVP', aria: 'Confirm your attendance' },
      ],
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      langLabel: 'Choose language',
      langEnAria: 'View in English',
      langBnAria: 'Switch to Bengali',
      menuFoot: 'Shubho Bibaho · 11–13 February 2027 · Cooch Behar',
      skipLink: 'Skip to main content',
    },
    gate: {
      overline: 'The Wedding Invitation Of',
      together: 'Together with their families',
      couple: 'Ishani & Aryaman',
      date: '11–13 February 2027',
      place: 'Cooch Behar Palace',
      sealMain: 'OPEN',
      sealSub: 'INVITE',
      sealAria: 'Press the golden seal to open the invitation',
      hint: 'Tap the golden seal to open the invitation',
      opening: 'Opening the invitation…',
      skip: 'Skip intro',
      guest: 'For our dear guest',
      awaits: 'A royal celebration awaits',
    },
    hero: {
      kicker: 'Shubho Bibaho · 2027',
      titleTop: 'With the blessings of both families',
      bride: 'Ishani',
      joiner: '&',
      groom: 'Aryaman',
      date: '11–13 February 2027',
      venue: 'Cooch Behar Palace · West Bengal',
      tagline: 'Beneath palace lights, seven vows and a lifetime.',
      ctaInvite: 'Read the invitation',
      ctaStory: 'Our story',
      countdownLabel: 'Counting down to the vows',
      days: 'Days',
      hours: 'Hours',
      minutes: 'Minutes',
      seconds: 'Seconds',
      until: 'Until the wedding ceremony',
      calLabel: 'Add to calendar',
      scroll: 'Scroll to explore',
      blessing: 'Shri Shri Ganeshaya Namah',
    },
    invitation: {
      kicker: 'With love and reverence',
      title: 'The Royal Invitation',
      sub: 'The palace gates are open for you, we would be honoured by your presence at the beginning of our forever.',
      edictKicker: 'A Royal Edict',
      invocation: 'Shri Shri Ganeshaya Namah',
      requestTop: 'By the grace of the Almighty and with the blessings of our elders',
      brideName: 'Ishani',
      brideParents: 'beloved daughter of Shri Subir SenGupta and Smt. Anasuya SenGupta',
      requestMid: 'and',
      groomName: 'Aryaman',
      groomParents: 'beloved son of Shri Tarun Thakur and Smt. Mridula Thakur',
      requestBottom:
        'request the pleasure of your company, along with your family, at their wedding. Your presence would be the greatest blessing on our new chapter.',
      dateLine: 'Saturday, 13 February 2027 · Auspicious Lagna 9:40 AM',
      venueLine: 'Royal Mandap, Cooch Behar Palace, Cooch Behar, West Bengal',
      closing: 'With warm regards,',
      signature: 'The SenGupta & Thakur Families',
      asideKicker: 'At a Glance',
      asideMuhuratLabel: 'Lagna',
      asideMuhuratTime: '9:40 AM',
      asideMuhuratDate: 'Saturday, 13 February 2027',
      asideVenueLabel: 'Venue',
      asideVenue: 'Royal Mandap, Cooch Behar Palace',
      asideDressLabel: 'Dress',
      asideDress: 'Red-and-white Benarasi & dhoti-panjabi',
      asideRsvpLabel: 'Kindly reply',
      asideRsvp: 'By 25 January 2027',
      quote: '“When love is blessed by two families, it becomes home.”',
    },
    story: {
      kicker: 'Our Story',
      title: 'From a book to seven circles',
      sub: 'Four little chapters from our journey, from the bustle of a book fair to the mandap at the palace.',
      tabAria: 'Chapters of our story',
      panelAria: 'Chapter details',
      prev: 'Previous chapter',
      next: 'Next chapter',
      chapters: [
        {
          id: 'meeting',
          tab: 'First Meeting',
          number: '01',
          title: 'An afternoon at the book fair',
          period: 'Kolkata · January 2019',
          text: 'We met in the Kolkata Book Fair crowd, both reaching for the last copy of a favourite novel. One book, two cups of coffee and a three-hour debate, that is how an odd little friendship began, and quietly became something unlike anything else.',
          quote: 'One book, two cups of coffee, and two names on the first page of an unknown future.',
          artAlt: 'Illustration of stacked books, a cup of coffee and warm lights',
        },
        {
          id: 'letters',
          tab: 'Letters & Coffee',
          number: '02',
          title: 'Rainy evenings in College Street',
          period: 'Kolkata · Monsoon 2020',
          text: 'With campuses shut and the world uncertain, the old cafés of College Street and a long chain of handwritten letters kept us close. Each envelope held a little more courage; each reply, a little more longing.',
          quote: 'The red post box on the corner became the keeper of our most honest words.',
          artAlt: 'Illustration of sealed letters and a cup of coffee',
        },
        {
          id: 'question',
          tab: 'The Question',
          number: '03',
          title: 'A golden evening on Madhupur Lake',
          period: 'Cooch Behar · December 2025',
          text: 'A winter holiday brought us to Cooch Behar. As a boat drifted across the still waters of Madhupur Lake, a ring emerged from a box of sandesh. The question was very small; the answer was for a lifetime.',
          quote: 'A ring in the last light of dusk, and one “yes” for a whole lifetime.',
          artAlt: 'Illustration of a boat on a lake at dusk with moonlight',
        },
        {
          id: 'forever',
          tab: 'Forever',
          number: '04',
          title: 'A new chapter at the palace',
          period: 'Cooch Behar · February 2027',
          text: 'Between two families laughing over shorshe ilish, bhetki paturi and endless stories, a date was chosen. On the soil of her grandmother’s roots, beneath the chandeliers of Cooch Behar Palace, our next chapter is about to begin.',
          quote: 'This February, two families will turn the page together.',
          artAlt: 'Illustration of palace domes and a wedding mandap',
        },
      ],
    },
    events: {
      kicker: 'Royal Itinerary',
      title: 'Three days of celebration',
      sub: 'From the colours of mehendi to the sacred chants of seven circles, the palace is preparing for three days of royal festivities. Tap an event below to explore.',
      tabAria: 'Choose an event',
      panelAria: 'Selected event details',
      timeLabel: 'Time',
      venueLabel: 'Venue',
      attireLabel: 'Attire',
      calBtn: 'Add to Google Calendar',
      mapBtn: 'View on map',
      icsBtn: 'All events to calendar',
      prev: 'Previous event',
      next: 'Next event',
      ticketLabel: 'Royal Invite',
      items: [
        {
          id: 'mehendi',
          dayLabel: 'Day 01',
          shortDay: 'Thu',
          shortDate: '11 February',
          tagline: 'Dhol beats & henna hues',
          name: 'Mehendi & Sangeet',
          date: 'Thursday, 11 February 2027',
          time: '4:00 PM – 10:00 PM',
          venue: 'Rose Garden, Cooch Behar Palace',
          venueNote: 'The eastern garden of the palace',
          attire: 'Emerald & antique gold',
          attireNote: 'Zari saris, silk panjabis or bright festive finery',
          description:
            'As dusk settles, the Rose Garden fills with the fragrance of henna, the beat of dhol and the voices of our whole family. From the youngest dancers to the eldest singers, we want everyone beside us on this royal evening.',
          quote: 'May every shade of mehendi bring laughter, music and togetherness.',
          palette: ['#123c31', '#c9a24b', '#f1dfb4'],
          calendarTitle: 'Mehendi & Sangeet · Ishani & Aryaman',
        },
        {
          id: 'holud',
          dayLabel: 'Day 02',
          shortDay: 'Fri',
          shortDate: '12 February',
          tagline: 'Morning light in turmeric hues',
          name: 'Gaye Holud',
          date: 'Friday, 12 February 2027',
          time: '9:00 AM – 1:00 PM',
          venue: 'Darbar Courtyard, Cooch Behar Palace',
          venueNote: 'The open courtyard before the Darbar Hall',
          attire: 'Marigold yellow & garad',
          attireNote: 'Garad saris, panjabis or comfortable yellow festive wear',
          description:
            'The Darbar Courtyard comes alive from morning with the sweet touch of turmeric, the sound of conch shells and baskets of sandesh. Join us for a golden morning of laughter, songs and a little playful mischief.',
          quote: 'May the first dawn of married life be bathed in turmeric gold.',
          palette: ['#f0c64f', '#a51c24', '#f7efe1'],
          calendarTitle: 'Gaye Holud · Ishani & Aryaman',
        },
        {
          id: 'bibaho',
          dayLabel: 'Day 03',
          shortDay: 'Sat',
          shortDate: '13 February',
          tagline: 'Seven circles at the auspicious hour',
          name: 'Shubho Bibaho',
          date: 'Saturday, 13 February 2027',
          time: '8:30 AM onwards · Lagna 9:40 AM',
          venue: 'Royal Mandap, Cooch Behar Palace',
          venueNote: 'The central mandap of the palace',
          attire: 'Red-and-white Benarasi',
          attireNote: 'Red-and-white Benarasi saris and dhoti-panjabi, with heirloom jewellery',
          description:
            'Amidst conch shells, sacred mantras and the auspicious pot, two people will be bound in seven circles. The palace’s old walls and your blessing eyes will witness the sindoor moment.',
          quote: 'Seven vows around the fire, and one more lifetime together.',
          palette: ['#a51c24', '#f7efe1', '#c9a24b'],
          calendarTitle: 'Shubho Bibaho · Ishani & Aryaman',
        },
        {
          id: 'reception',
          dayLabel: 'Day 03 · Evening',
          shortDay: 'Sat',
          shortDate: '13 February',
          tagline: 'A final evening in royal splendour',
          name: 'Royal Reception',
          date: 'Saturday, 13 February 2027',
          time: '7:00 PM – 11:00 PM',
          venue: 'Darbar Hall, Cooch Behar Palace',
          venueNote: 'The grand Darbar Hall beneath the chandeliers',
          attire: 'Royal garad & silk',
          attireNote: 'Garad saris, silk panjabis, sherwanis or indo-western formals',
          description:
            'The Darbar Hall glows beneath its chandeliers for a royal feast, family songs and the newlyweds’ first dance. Come raise a toast to the beginning of our forever.',
          quote: 'May the last evening of celebration glow with light, music and love.',
          palette: ['#3b0d1a', '#c9a24b', '#e5c57a'],
          calendarTitle: 'Royal Reception · Ishani & Aryaman',
        },
      ],
    },
    feast: {
      kicker: 'The Royal Feast',
      title: 'A Taste of Rajbhog',
      sub: 'The heritage of Bengali kitchens and the grandeur of the palace, explore our feast menu across three indulgences.',
      tabAria: 'Choose a feast category',
      panelAria: 'Selected feast menu',
      note: 'Your preference of non-vegetarian or vegetarian is noted in your RSVP so our kitchen can prepare with care.',
      items: [
        {
          id: 'amish',
          tab: 'Non-Vegetarian',
          title: 'The Royal Non-Vegetarian Spread',
          note: 'Steamed rice, Basanti pulao and puffed luchis accompany these grand centrepieces of the feast.',
          dishes: [
            { name: 'Chingrir Malaikari', text: 'Prawns simmered in coconut milk and khoya · gentle, regal and made for the first course.' },
            { name: 'Basanti Pulao', text: 'Saffron-kissed Govindobhog rice, sweetly perfumed and jewelled with cashews and raisins.' },
            { name: 'Bhetkir Paturi', text: 'Mustard-marinated bhetki wrapped in banana leaf with a drop of raw mustard oil.' },
            { name: 'Mangsher Kalia', text: 'Slow-cooked tender mutton in a deep, aromatic spice gravy with potatoes.' },
            { name: 'Luchi & Alur Dom', text: 'Golden puffed luchis with a spicy-sweet potato curry.' },
          ],
        },
        {
          id: 'niramish',
          tab: 'Vegetarian',
          title: 'The Vegetarian Rajbhog',
          note: 'Cooked in pure ghee, these vegetarian dishes are every bit as regal on the plate.',
          dishes: [
            { name: 'Shukto', text: 'The traditional bittersweet opening course, as every royal Bengali feast demands.' },
            { name: 'Cholar Dalna', text: 'A rich, fragrant curry of coconut, date jaggery and cashews.' },
            { name: 'Phulkopi & Koraishutir Tarkari', text: 'Sweet seasonal vegetables in a gentle ginger-cumin gravy.' },
            { name: 'Motor-shutir Kochuri', text: 'Small flaky kochuris stuffed with spiced peas and fried in ghee.' },
            { name: 'Anaraser Chutney', text: 'A bright sweet-and-tangy pineapple chutney, a little joy mid-meal.' },
          ],
        },
        {
          id: 'mishti',
          tab: 'Sweets & Paan',
          title: 'A Sweet Farewell',
          note: 'From the date jaggery of Cooch Behar to a rich Govindobhog payesh, may the last course linger in memory.',
          dishes: [
            { name: 'Nolen Gurer Sandesh', text: 'Soft, pillowy sandesh made with Cooch Behar’s winter date jaggery.' },
            { name: 'Rasabari', text: 'Golden syrup-soaked rasabaris filled with sweetened khoya.' },
            { name: 'Mishti Doi', text: 'Thick, caramel-sweet yoghurt · the classic royal finish.' },
            { name: 'Govindobhog Payesh', text: 'Slow-cooked rice pudding with milk, cashews and raisins.' },
            { name: 'Misti Paan', text: 'A white sweet paan folded with gulkand and coconut slivers.' },
          ],
        },
      ],
    },
    travel: {
      kicker: 'Getting There',
      title: 'The Road to the Palace',
      sub: 'Cooch Behar Palace stands at the heart of the town and is easy to reach. Here is a quick guide to distances and connections.',
      place: 'Cooch Behar Palace',
      address: 'Cooch Behar Palace, Cooch Behar, West Bengal 736101',
      routeTitle: 'How to reach us',
      routes: [
        { label: 'New Cooch Behar Junction', value: 'About 4 km · 12 min', note: 'Totos and e-rickshaws are easily available from the station.' },
        { label: 'Cooch Behar Airport', value: 'About 3 km · 10 min', note: 'Direct flights operate regularly from Kolkata.' },
        { label: 'Siliguri (NJP)', value: 'About 160 km · 3 hours', note: 'A comfortable drive by car or taxi.' },
        { label: 'Kolkata', value: 'About 12 hours by train', note: 'Arrive via New Jalpaiguri or New Cooch Behar.' },
      ],
      stayTitle: 'Stay & Assistance',
      stayText: 'Special arrangements have been made for guests at nearby hotels and heritage homestays. If you have any questions about staying or travelling, please reach out to any family member.',
      mapCta: 'Open in Google Maps',
      mapNote: 'Open Google Maps for exact turn-by-turn directions.',
      mapAlt: 'Illustrated map showing Cooch Behar Palace, the station, airport and town routes',
      mapLabels: {
        palace: 'The Palace',
        station: 'New Cooch Behar Junction',
        airport: 'Airport',
        town: 'Cooch Behar Town',
        river: 'Teesta',
      },
    },
    gallery: {
      kicker: 'Keepsake Gallery',
      title: 'A Royal Dream in Frames',
      sub: 'From the colours of celebration to the lights of the palace, a little collection of imagined frames from our festivities.',
      hint: 'Click any frame to view it larger',
      openAria: 'Open this frame larger',
      dialogLabel: 'Gallery image',
      close: 'Close',
      prev: 'Previous image',
      next: 'Next image',
      items: [
        {
          id: 'palace',
          title: 'The Palace at Dusk',
          caption: 'Last light on the domes, our first meeting with Cooch Behar Palace.',
          artAlt: 'Illustration of Cooch Behar Palace domes and arches against a dusk sky',
        },
        {
          id: 'garad',
          title: 'The Garad Weave',
          caption: 'Red and white threads carrying roots, heritage and pride.',
          artAlt: 'Illustration of red-and-white garad fabric with a golden border',
        },
        {
          id: 'henna',
          title: 'The Mehendi Night',
          caption: 'May every line of the henna hold a little pattern of love.',
          artAlt: 'Illustration of mehendi alpona patterns beside a glowing candle',
        },
        {
          id: 'saatpaak',
          title: 'Seven Circles',
          caption: 'Seven vows around the sacred fire, a new promise in every circle.',
          artAlt: 'Illustration of seven circles around a sacred fire',
        },
        {
          id: 'shakha',
          title: 'Shakha & Pola',
          caption: 'Conch-white bangles and red pola, a hymn to a happy home.',
          artAlt: 'Illustration of white shakha and red pola bangles',
        },
        {
          id: 'durbar',
          title: 'The Chandelier Darbar',
          caption: 'The royal reception evening, aglow in golden light.',
          artAlt: 'Illustration of a palace hall lit by chandeliers',
        },
      ],
    },
    blessings: {
      kicker: 'Tokens of Blessing',
      title: 'Royal Blessing Cards',
      sub: 'Six symbols of a Bengali wedding hide inside these cards. Tap any card to reveal the blessing written within.',
      hint: 'Tap a card, flip it to reveal a blessing',
      flipAria: 'Flip the card to reveal its blessing',
      unflipAria: 'Flip the card back',
      items: [
        {
          id: 'shakha',
          name: 'Shakha',
          subtitle: 'The sound of good fortune',
          blessingTitle: 'Unbroken Joy',
          blessing: 'May conch-song fill your home, and may you always stand beside each other in joy and sorrow.',
        },
        {
          id: 'sindoor',
          name: 'Sindoor',
          subtitle: 'A symbol of love',
          blessingTitle: 'An Eternal Bond',
          blessing: 'May the vermilion write a promise of love, together in this life and every life after.',
        },
        {
          id: 'diya',
          name: 'Diya',
          subtitle: 'The blessing of light',
          blessingTitle: 'Light in the Dark',
          blessing: 'May the flame lit today in two family lamps never grow dim.',
        },
        {
          id: 'fish',
          name: 'Fish',
          subtitle: 'A sign of abundance',
          blessingTitle: 'Prosperity & Posterity',
          blessing: 'Like a pair of fish, may your new home overflow with prosperity, children and laughter.',
        },
        {
          id: 'paan',
          name: 'Paan',
          subtitle: 'Sweet words',
          blessingTitle: 'Sweetness in All Things',
          blessing: 'May your words be as sweet as paan, and every leaf of your life together stay fresh.',
        },
        {
          id: 'lotus',
          name: 'Lotus',
          subtitle: 'Pure love',
          blessingTitle: 'A Clear Heart',
          blessing: 'Like a lotus in the mud, may your love remain pure and bright through every season.',
        },
      ],
    },
    rsvp: {
      kicker: 'Kindly Reply',
      title: 'Will you join us?',
      sub: 'Your presence will complete our royal celebration. Let us know which festivities you will share with us.',
      privacyTitle: 'Your reply stays only on this device',
      privacyText:
        'This website has no server. Your name, attendance and preferences are saved only in your own browser, they are never sent anywhere. You can edit or clear them whenever you wish.',
      deadline: 'Kindly reply by 25 January 2027 so we can make arrangements with care.',
      nameLabel: 'Your name',
      namePlaceholder: 'e.g. Ananya Mukherjee',
      nameError: 'Please enter your name (at least 2 characters).',
      attendLabel: 'Will you be able to attend?',
      attendYes: 'Joyfully attending',
      attendYesNote: 'A seat will be kept for you at the palace',
      attendNo: 'Sending blessings',
      attendNoNote: 'Your love and good wishes will be with us',
      attendError: 'Please choose an option.',
      guestsLabel: 'How many guests in total?',
      guestsNote: 'Including yourself',
      decrease: 'Decrease guest count',
      increase: 'Increase guest count',
      eventsLabel: 'Which events will you attend?',
      eventsError: 'Please select at least one event.',
      mealLabel: 'Preferred feast',
      mealAmish: 'Non-vegetarian',
      mealNiramish: 'Vegetarian',
      noteLabel: 'A little note for the couple (optional)',
      notePlaceholder: 'Share your wishes or a special request…',
      submit: 'Confirm my attendance',
      passKicker: 'Royal Guest Pass',
      passTitle: 'Your seat awaits',
      passFor: 'Guest name',
      passAttending: 'Joyfully attending',
      passRegrets: 'Sending blessings from afar',
      passGuests: 'Number of guests',
      passEvents: 'Attending',
      passMeal: 'Feast preference',
      passNote: 'Your note',
      passIdLabel: 'Pass number',
      passDateLabel: 'Reply saved on',
      edit: 'Edit details',
      remove: 'Delete reply',
      cancel: 'Cancel',
      savedNote: 'This pass is saved only in your browser. Take a screenshot to keep it or share it with family.',
      greetingYes: 'Thank you! We await you at the palace gates.',
      greetingNo: 'Thank you for your kind wishes, you are part of our joy even from afar.',
      successSubYes: 'Your guest pass below is saved in this browser.',
      successSubNo: 'Your note is saved in this browser; thank you for keeping us in your thoughts.',
      requiredMark: 'Required',
    },
    footer: {
      quote: 'With you, every road becomes home.',
      names: 'Ishani & Aryaman',
      date: '11–13 February 2027',
      venue: 'Cooch Behar Palace',
      navTitle: 'Explore',
      langTitle: 'Language',
      hashtag: '#IshaniAndAryaman',
      credit: 'Made with love and blessings',
      backTop: 'Back to top',
      blessing: 'Shubho Bibaho · May all be auspicious',
    },
  },
};

export function localizeDigits(value: string | number, locale: Locale): string {
  const text = String(value);
  if (locale === 'en') return text;
  const map: Record<string, string> = {
    '0': '০',
    '1': '১',
    '2': '২',
    '3': '৩',
    '4': '৪',
    '5': '৫',
    '6': '৬',
    '7': '৭',
    '8': '৮',
    '9': '৯',
  };
  return text.replace(/[0-9]/g, (digit) => map[digit] ?? digit);
}

export function getEvent(locale: Locale, id: EventId): EventCopy {
  const event = copy[locale].events.items.find((item) => item.id === id);
  if (!event) throw new Error(`Unknown event: ${id}`);
  return event;
}

function toGoogleDate(iso: string): string {
  const date = new Date(iso);
  return date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
}

export function googleCalendarUrl(locale: Locale, id: EventId): string {
  const item = getEvent(locale, id);
  const meta = EVENT_META[id];
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: item.calendarTitle,
    dates: `${toGoogleDate(meta.start)}/${toGoogleDate(meta.end)}`,
    details: `${item.description}\n\n${item.attireNote}`,
    location: `${item.venue}, Cooch Behar, West Bengal 736101`,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function formatSavedDate(iso: string, locale: Locale): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat(locale === 'bn' ? 'bn-BD' : 'en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(date);
}
