export type Locale = 'en' | 'bn';

export type EventId = 'holud' | 'sangeet' | 'wedding' | 'boubhaat';

export const EVENT_ORDER: EventId[] = ['holud', 'sangeet', 'wedding', 'boubhaat'];

export const STORAGE_KEY = 'shubho-bibaho-rsvp-v1';
export const INVITE_KEY = 'shubho-bibaho-invite-opened';
export const WEDDING_TARGET_ISO = '2027-02-06T14:00:00.000Z';
export const ICS_HREF = '/to-rukmini-aritra-wedding/rukmini-aritra.ics';
export const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Bishnupur%2C+Bankura%2C+West+Bengal';

export const eventMeta: Record<
  EventId,
  { accent: 'marigold' | 'emerald' | 'sindoor' | 'terracotta'; gcalStart: string; gcalEnd: string; featured?: boolean }
> = {
  holud: { accent: 'marigold', gcalStart: '20270205T043000Z', gcalEnd: '20270205T083000Z' },
  sangeet: { accent: 'emerald', gcalStart: '20270205T130000Z', gcalEnd: '20270205T173000Z' },
  wedding: {
    accent: 'sindoor',
    gcalStart: '20270206T140000Z',
    gcalEnd: '20270206T190000Z',
    featured: true,
  },
  boubhaat: { accent: 'terracotta', gcalStart: '20270207T070000Z', gcalEnd: '20270207T110000Z' },
};

export interface NavItem {
  id: string;
  label: string;
  aria: string;
}

export interface EventCopy {
  id: EventId;
  day: string;
  month: string;
  year: string;
  weekday: string;
  time: string;
  kicker: string;
  title: string;
  subtitle: string;
  venue: string;
  description: string;
  dress: string;
  calendarTitle: string;
}

export interface VowStep {
  round: string;
  title: string;
  body: string;
}

export interface StoryChapter {
  year: string;
  place: string;
  title: string;
  body: string;
}

export interface Copy {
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
  };
  gate: {
    aria: string;
    overline: string;
    nameTop: string;
    amp: string;
    nameBottom: string;
    altScript: string;
    date: string;
    subtitle: string;
    openButton: string;
    openSub: string;
    openAria: string;
    hint: string;
  };
  hero: {
    eyebrow: string;
    nameTop: string;
    amp: string;
    nameBottom: string;
    altScript: string;
    lead: string;
    date: string;
    venue: string;
    primary: string;
    secondary: string;
    archAria: string;
    archOverline: string;
    monogram: string;
    archDate: string;
    caption: string;
    scrollHint: string;
  };
  countdown: {
    aria: string;
    kicker: string;
    label: string;
    sub: string;
    days: string;
    hours: string;
    minutes: string;
    seconds: string;
    done: string;
    ics: string;
  };
  patrika: {
    eyebrow: string;
    heading: string;
    intro: string;
    stats: { value: string; label: string }[];
    sign: string;
    cardAria: string;
    invocation: string;
    invocationSub: string;
    blessingLine: string;
    brideLine: string;
    brideRole: string;
    brideName: string;
    connector: string;
    groomName: string;
    groomRole: string;
    closingLine: string;
    dateLine: string;
    venueLine: string;
    footer: string;
  };
  story: {
    eyebrow: string;
    heading: string;
    intro: string;
    chapterWord: string;
    artAria: string[];
    chapters: StoryChapter[];
  };
  rituals: {
    eyebrow: string;
    heading: string;
    intro: string;
    wheelAria: string;
    centerSmall: string;
    centerMain: string;
    hint: string;
    stepOf: string;
    prev: string;
    next: string;
    steps: VowStep[];
  };
  events: {
    eyebrow: string;
    heading: string;
    intro: string;
    addCalendar: string;
    addCalendarAriaPrefix: string;
    addCalendarAriaSuffix: string;
    dressLabel: string;
    items: Record<EventId, EventCopy>;
    goodToKnowTitle: string;
    goodToKnow: string[];
  };
  venue: {
    eyebrow: string;
    heading: string;
    intro: string;
    addressLabel: string;
    address: string;
    mapCta: string;
    mapAria: string;
    mapLabels: {
      rajabari: string;
      station: string;
      shyamrai: string;
      rasmancha: string;
      lalbandh: string;
      note: string;
    };
    travel: { icon: 'plane' | 'train' | 'home' | 'sun'; title: string; text: string }[];
    guideHeading: string;
    guide: { title: string; text: string }[];
  };
  rsvp: {
    eyebrow: string;
    heading: string;
    body: string;
    deadlineLabel: string;
    deadline: string;
    notes: string[];
    form: {
      nameLabel: string;
      namePlaceholder: string;
      nameError: string;
      attendingLegend: string;
      attendYes: string;
      attendYesHint: string;
      attendNo: string;
      attendNoHint: string;
      guestsLabel: string;
      eventsLegend: string;
      eventsError: string;
      mealLegend: string;
      mealVeg: string;
      mealNonVeg: string;
      messageLabel: string;
      messagePlaceholder: string;
      submit: string;
      privacy: string;
    };
    success: {
      eyebrow: string;
      yesTitle: string;
      noTitle: string;
      yesBody: string;
      noBody: string;
      passLabel: string;
      passNo: string;
      guestsLabel: string;
      eventsLabel: string;
      mealLabel: string;
      blessingLabel: string;
      dateLine: string;
      edit: string;
      addCalendar: string;
      savedNote: string;
    };
  };
  footer: {
    tagline: string;
    hashtag: string;
    backToTop: string;
    madeWith: string;
    rights: string;
  };
}

export const copy: Record<Locale, Copy> = {
  en: {
    meta: {
      title: 'Rukmini & Aritra · Shubho Bibaho | A Bengali Wedding in Bishnupur',
      description:
        'With the blessings of our families, join us for the Bengali wedding of Rukmini Chatterjee & Aritra Mukhopadhyay at Chandrachur Rajbari, Bishnupur, 5 to 7 February 2027.',
    },
    header: {
      brandAria: 'Rukmini & Aritra · Shubho Bibaho, back to top',
      overline: 'Shubho Bibaho',
      brandName: 'Rukmini & Aritra',
      navAria: 'Primary navigation',
      nav: [
        { id: 'story', label: 'Story', aria: 'Our story' },
        { id: 'rituals', label: 'Seven Vows', aria: 'Seven vows' },
        { id: 'events', label: 'Celebrations', aria: 'Celebrations' },
        { id: 'venue', label: 'Venue', aria: 'Venue and travel' },
        { id: 'rsvp', label: 'RSVP', aria: 'RSVP and blessings' },
      ],
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      langLabel: 'Choose language',
      langEnAria: 'Switch to English',
      langBnAria: 'Switch to Bengali',
      menuFoot: '5–7 February 2027 · Bishnupur, Bengal',
    },
    gate: {
      aria: 'Wedding invitation cover',
      overline: 'শুভ বিবাহ · Shubhamastu',
      nameTop: 'Rukmini',
      amp: '&',
      nameBottom: 'Aritra',
      altScript: 'রুক্মিণী ও অরিত্র',
      date: '05 – 07 February 2027 · Bishnupur, Bengal',
      subtitle: 'A terracotta & sindoor wedding folio',
      openButton: 'Open Invitation',
      openSub: 'Tap the seal',
      openAria: 'Open the wedding invitation',
      hint: 'A little celebration awaits inside',
    },
    hero: {
      eyebrow: 'শুভ বিবাহ · 05–07 FEBRUARY 2027',
      nameTop: 'Rukmini',
      amp: '&',
      nameBottom: 'Aritra',
      altScript: 'রুক্মিণী ও অরিত্র',
      lead: 'With the blessings of our families, we invite you to three days of dhak beats, terracotta courtyards, alpona and a lifetime of togetherness in Bishnupur.',
      date: '5–7 February 2027',
      venue: 'Chandrachur Rajbari, Bishnupur',
      primary: 'Open the Invitation',
      secondary: 'Explore Celebrations',
      archAria: 'Decorative terracotta arch with the couple’s monogram and a pair of fish',
      archOverline: 'শুভ বিবাহ',
      monogram: 'R & A',
      archDate: '05–07 FEB 2027',
      caption: 'Bishnupur · Bengal',
      scrollHint: 'Scroll to begin',
    },
    countdown: {
      aria: 'Countdown to the wedding ceremony',
      kicker: 'শুভ লগ্ন',
      label: 'Until the sacred saat paak',
      sub: 'Saturday, 6 February 2027 · 7:30 PM IST',
      days: 'Days',
      hours: 'Hours',
      minutes: 'Minutes',
      seconds: 'Seconds',
      done: 'Today, we begin forever. Shubho Bibaho!',
      ics: 'Save the dates (.ics)',
    },
    patrika: {
      eyebrow: 'The Patrika',
      heading: 'A letter from our families',
      intro:
        'With hearts full of gratitude and the blessings of our elders, we request the honour of your presence as Rukmini and Aritra begin their forever.',
      stats: [
        { value: '3', label: 'Days of festivity' },
        { value: '4', label: 'Celebrations' },
        { value: '1', label: 'Forever begins' },
      ],
      sign: 'With love, the Chatterjees & Mukhopadhyays',
      cardAria: 'Formal Bengali wedding invitation card',
      invocation: 'শ্রীশ্রীগণেশায় নমঃ',
      invocationSub: 'Shubhamastu',
      blessingLine: 'With the blessings of the Almighty and our elders',
      brideLine: 'Smt. Madhumita & Shri Debashish Chatterjee',
      brideRole: 'joyfully invite you to the wedding of their daughter',
      brideName: 'Rukmini',
      connector: 'to',
      groomName: 'Aritra',
      groomRole: 'son of Smt. Anuradha & Shri Prabir Mukhopadhyay',
      closingLine: 'as they take their seven sacred steps together',
      dateLine: '5–7 February 2027',
      venueLine: 'Chandrachur Rajbari, Bishnupur, Bankura',
      footer: 'With love, both families',
    },
    story: {
      eyebrow: 'Our Story',
      heading: 'From College Street to a terracotta courtyard',
      intro:
        'Some love stories begin with a thunderbolt. Ours began with a drizzle, a borrowed book and a cup of cha.',
      chapterWord: 'Chapter',
      artAria: [
        'Illustration of an open book and a cup of tea in the rain',
        'Illustration of a red umbrella under a kadam tree in the monsoon',
        'Illustration of a terracotta temple arch with marigolds and diyas',
      ],
      chapters: [
        {
          year: 'February 2021',
          place: 'Kolkata Book Fair',
          title: 'A shared umbrella & a borrowed book',
          body: 'A sudden February shower sent two strangers under the same stall awning at the Kolkata Book Fair. Aritra offered Rukmini the last page of his borrowed Sesher Kobita and a paper cup of cha. The rain stopped; the conversation never did.',
        },
        {
          year: 'July 2024',
          place: 'Shantiniketan',
          title: 'Khoai, kadam trees & a quiet yes',
          body: 'Three monsoons later, they slipped away to Shantiniketan. Under the kadam trees beside the Khoai, with clay cups of tea and rain-soaked laughter, Aritra asked Rukmini for forever. She said yes before he finished the question.',
        },
        {
          year: 'February 2027',
          place: 'Bishnupur',
          title: 'Home, in a terracotta courtyard',
          body: 'This February, beneath terracotta temples and a canopy of marigolds, two families become one in a lantern-lit courtyard. Come for the rituals, stay for the mishti, and carry home a little of our joy.',
        },
      ],
    },
    rituals: {
      eyebrow: 'Saat Paak',
      heading: 'Seven steps around the fire',
      intro:
        'In a Bengali wedding, the saat paak bind two souls for seven lifetimes. Tap each step around the wheel to read the promise we make.',
      wheelAria: 'Seven vows around the sacred fire. Choose a step.',
      centerSmall: 'অগ্নি সাক্ষী',
      centerMain: 'Seven Steps',
      hint: 'Tap a step around the wheel',
      stepOf: 'Step {n} of 7',
      prev: 'Previous step',
      next: 'Next step',
      steps: [
        {
          round: 'First step',
          title: 'Nourishment',
          body: 'We will share our table, our home and our blessings with everyone we love.',
        },
        {
          round: 'Second step',
          title: 'Strength',
          body: 'We will lend each other courage in every storm and stand firm together.',
        },
        {
          round: 'Third step',
          title: 'Prosperity',
          body: 'We will earn with honesty, spend with wisdom and give with a generous heart.',
        },
        {
          round: 'Fourth step',
          title: 'Joy',
          body: 'We will celebrate the smallest mornings and keep laughter alive in our home.',
        },
        {
          round: 'Fifth step',
          title: 'Family',
          body: 'We will honour our roots and nurture the family we are becoming.',
        },
        {
          round: 'Sixth step',
          title: 'Seasons',
          body: 'We will stay side by side through every summer, monsoon and winter.',
        },
        {
          round: 'Seventh step',
          title: 'Friendship',
          body: 'We will remain each other’s favourite person, confidant and best friend, for life.',
        },
      ],
    },
    events: {
      eyebrow: 'Utsab',
      heading: 'Three days, four celebrations',
      intro:
        'From a sunlit turmeric morning to a lantern-lit wedding night and a lazy Sunday feast, here is how we will celebrate.',
      addCalendar: 'Add to calendar',
      addCalendarAriaPrefix: 'Add ',
      addCalendarAriaSuffix: ' to Google Calendar',
      dressLabel: 'Dress code',
      items: {
        holud: {
          id: 'holud',
          day: '05',
          month: 'Feb',
          year: '2027',
          weekday: 'Friday',
          time: '10:00 AM – 2:00 PM',
          kicker: 'Day 01 · Morning',
          title: 'Gaye Holud',
          subtitle: 'Turmeric, dhol & marigold showers',
          venue: 'Lawn, Chandrachur Rajbari',
          description:
            'We begin with a sunlit morning of turmeric, dhol beats, ululation and marigold showers. Come dressed in yellow and marigold, and bring your loudest laughter.',
          dress: 'Yellow & marigold',
          calendarTitle: 'Gaye Holud · Rukmini & Aritra',
        },
        sangeet: {
          id: 'sangeet',
          day: '05',
          month: 'Feb',
          year: '2027',
          weekday: 'Friday',
          time: '6:30 PM onwards',
          kicker: 'Day 01 · Evening',
          title: 'Mehendi & Sangeet',
          subtitle: 'Henna, old Hindi songs & family dance-offs',
          venue: 'Terracotta Courtyard',
          description:
            'An evening of intricate mehendi, warm fairy lights and a friendly family dance-off. Request your favourite song at the sangeet desk, and yes, there will be biryani.',
          dress: 'Emerald, teal & gold',
          calendarTitle: 'Mehendi & Sangeet · Rukmini & Aritra',
        },
        wedding: {
          id: 'wedding',
          day: '06',
          month: 'Feb',
          year: '2027',
          weekday: 'Saturday',
          time: '7:30 PM onwards · Muhurat 8:15 PM',
          kicker: 'Day 02 · The Wedding',
          title: 'Shubho Bibaho',
          subtitle: 'Subho Drishti · Mala Bodol · Saat Paak · Sindoor Daan',
          venue: 'Mandap, Chandrachur Rajbari',
          description:
            'The heart of our celebration: the groom’s arrival with the borjatri, the lowering of the antarpat, garlands exchanged, and seven sacred steps around the fire. Conch shells, shehnai and a few happy tears guaranteed.',
          dress: 'Laal-shada · traditional Bengali finery',
          calendarTitle: 'Shubho Bibaho · Rukmini & Aritra',
        },
        boubhaat: {
          id: 'boubhaat',
          day: '07',
          month: 'Feb',
          year: '2027',
          weekday: 'Sunday',
          time: '12:30 PM onwards',
          kicker: 'Day 03 · Reception',
          title: 'Bou Bhaat & Reception',
          subtitle: 'A leisurely Bengali feast & warm send-off',
          venue: 'Rajbari Banquet Hall',
          description:
            'A relaxed Sunday lunch to welcome the new bride into the family. Expect basanti pulao, shorshe ilish, kosha mangsho, chingrir malaikari and lobongo latika, with endless adda.',
          dress: 'Pastels & festive best',
          calendarTitle: 'Bou Bhaat & Reception · Rukmini & Aritra',
        },
      },
      goodToKnowTitle: 'Good to know',
      goodToKnow: [
        'All four celebrations take place within the Rajbari grounds.',
        'Traditional Bengali meals will be served at every gathering.',
        'The wedding muhurat is at 8:15 PM, arrive by 7:45 PM for the borjatri welcome.',
      ],
    },
    venue: {
      eyebrow: 'The Venue',
      heading: 'Where the courtyard lights up',
      intro:
        'Nestled among Bishnupur’s terracotta temples, Chandrachur Rajbari is a restored zamindar’s courtyard with carved verandahs, a central mandap and room for every one of our favourite people.',
      addressLabel: 'Address',
      address: 'Chandrachur Rajbari, Bishnupur, Bankura, West Bengal 722122',
      mapCta: 'Open in Google Maps',
      mapAria:
        'Stylised map of Bishnupur showing the Rajbari, Shyam Rai Temple, Rasmancha, Lalbandh lake and railway station',
      mapLabels: {
        rajabari: 'Rajbari',
        station: 'Bishnupur Station',
        shyamrai: 'Shyam Rai Temple',
        rasmancha: 'Rasmancha',
        lalbandh: 'Lalbandh',
        note: 'Not to scale',
      },
      travel: [
        {
          icon: 'plane',
          title: 'By Air',
          text: 'Fly into Kolkata (CCU). Bishnupur is a scenic 3.5–4 hour drive from the airport, or a 3–4 hour train from Howrah.',
        },
        {
          icon: 'train',
          title: 'By Train',
          text: 'Bishnupur (VSU) is well connected to Howrah. The Rajbari is a five-minute toto ride from the station.',
        },
        {
          icon: 'home',
          title: 'Stay & Hospitality',
          text: 'Outstation guests, mention your stay needs in the RSVP and our wedding desk will help you find comfortable rooms nearby.',
        },
        {
          icon: 'sun',
          title: 'Weather & Packing',
          text: 'February in Bishnupur is sunny and pleasant (14–27°C). Carry a light shawl for evening ceremonies and flat shoes for the courtyard.',
        },
      ],
      guideHeading: 'While you’re in Bishnupur',
      guide: [
        {
          title: 'Terracotta temples',
          text: 'Centuries of burnt-clay stories at Shyam Rai and Jor Bangla.',
        },
        {
          title: 'Baluchari silk',
          text: 'Handwoven tales on six yards, a beautiful wedding keepsake.',
        },
        {
          title: 'Lalbandh at dusk',
          text: 'A quiet lakeside walk as the sky turns sindoor-red.',
        },
      ],
    },
    rsvp: {
      eyebrow: 'RSVP & Blessings',
      heading: 'Will you bless us with your presence?',
      body: 'Your presence means the world to us. Kindly respond by 15 January 2027 so we can keep a seat, a plate and a place in our hearts ready for you.',
      deadlineLabel: 'Kindly respond by',
      deadline: '15 January 2027',
      notes: [
        'All four celebrations are open to everyone.',
        'Traditional Bengali meals will be served; tell us your meal preference.',
        'Lodging support for outstation guests, just ask in your note.',
      ],
      form: {
        nameLabel: 'Your full name',
        namePlaceholder: 'e.g. Anindita Sen',
        nameError: 'Please tell us your name.',
        attendingLegend: 'Will you join us?',
        attendYes: 'Joyfully attending',
        attendYesHint: 'I’ll be there in person',
        attendNo: 'Sending blessings from afar',
        attendNoHint: 'I’ll be there in spirit',
        guestsLabel: 'Guests in your party (including you)',
        eventsLegend: 'Which celebrations will you attend?',
        eventsError: 'Please pick at least one celebration.',
        mealLegend: 'Meal preference',
        mealVeg: 'Vegetarian',
        mealNonVeg: 'Non-vegetarian (Bengali feast)',
        messageLabel: 'A blessing or a note for the couple (optional)',
        messagePlaceholder: 'Write something that will make us smile…',
        submit: 'Seal my RSVP with love',
        privacy:
          'Your response is saved on this device so you can edit it anytime. Screenshot your guest pass for the welcome desk.',
      },
      success: {
        eyebrow: 'RSVP received',
        yesTitle: 'Your seat is saved with love, {name}!',
        noTitle: 'Your blessings have reached us, {name}!',
        yesBody:
          'We can’t wait to celebrate with you in Bishnupur. Here is your guest pass, keep it handy.',
        noBody:
          'Thank you for sending your love from afar. We will feel your blessings around the mandap.',
        passLabel: 'Guest Pass',
        passNo: 'No. 2027-06',
        guestsLabel: 'Guests',
        eventsLabel: 'Celebrations',
        mealLabel: 'Meal',
        blessingLabel: 'Your blessing',
        dateLine: '06 February 2027 · Chandrachur Rajbari, Bishnupur',
        edit: 'Edit my response',
        addCalendar: 'Add wedding to calendar',
        savedNote: 'Saved on this device · You can edit your response anytime.',
      },
    },
    footer: {
      tagline: 'With love, from Bishnupur',
      hashtag: '#RukminiWedsAritra',
      backToTop: 'Back to top',
      madeWith: 'Made with love in Bengal',
      rights: '© 2027 Rukmini & Aritra · Shubho Bibaho',
    },
  },

  bn: {
    meta: {
      title: 'রুক্মিণী ও অরিত্র · শুভ বিবাহ | বিষ্ণুপুরের এক বাংলা বিয়ে',
      description:
        'গুরুজনের আশীর্বাদে বিষ্ণুপুরের চন্দ্রচূড় রাজবাড়িতে রুক্মিণী চট্টোপাধ্যায় ও অরিত্র মুখোপাধ্যায়ের শুভ বিবাহে আপনাকে সাদরে নিমন্ত্রণ, ৫ থেকে ৭ ফেব্রুয়ারি ২০২৭।',
    },
    header: {
      brandAria: 'রুক্মিণী ও অরিত্র · শুভ বিবাহ, প্রথম পাতায় ফিরুন',
      overline: 'শুভ বিবাহ',
      brandName: 'রুক্মিণী ও অরিত্র',
      navAria: 'প্রধান মেনু',
      nav: [
        { id: 'story', label: 'গল্প', aria: 'আমাদের গল্প' },
        { id: 'rituals', label: 'সাত পাক', aria: 'সাত পাক' },
        { id: 'events', label: 'অনুষ্ঠান', aria: 'অনুষ্ঠানমালা' },
        { id: 'venue', label: 'বিষ্ণুপুর', aria: 'বিয়েবাড়ি ও যাতায়াত' },
        { id: 'rsvp', label: 'উপস্থিতি', aria: 'উপস্থিতি ও আশীর্বাদ' },
      ],
      openMenu: 'মেনু খুলুন',
      closeMenu: 'মেনু বন্ধ করুন',
      langLabel: 'ভাষা নির্বাচন করুন',
      langEnAria: 'ইংরেজিতে দেখুন',
      langBnAria: 'বাংলায় দেখুন',
      menuFoot: '৫–৭ ফেব্রুয়ারি ২০২৭ · বিষ্ণুপুর, বাংলা',
    },
    gate: {
      aria: 'বিবাহের আমন্ত্রণপত্রের প্রচ্ছদ',
      overline: 'শুভ বিবাহ · শুভমস্তু',
      nameTop: 'রুক্মিণী',
      amp: 'ও',
      nameBottom: 'অরিত্র',
      altScript: 'Rukmini & Aritra',
      date: '০৫ – ০৭ ফেব্রুয়ারি ২০২৭ · বিষ্ণুপুর, বাংলা',
      subtitle: 'টেরাকোটা ও সিঁদুরে সাজানো এক বিয়ের আমন্ত্রণপত্র',
      openButton: 'আমন্ত্রণ খুলুন',
      openSub: 'সিলে ট্যাপ করুন',
      openAria: 'বিবাহের আমন্ত্রণপত্র খুলুন',
      hint: 'ভিতরে অপেক্ষা করছে একটুখানি উৎসব',
    },
    hero: {
      eyebrow: 'শুভ বিবাহ · ৫–৭ ফেব্রুয়ারি ২০২৭',
      nameTop: 'রুক্মিণী',
      amp: 'ও',
      nameBottom: 'অরিত্র',
      altScript: 'Rukmini & Aritra',
      lead: 'গুরুজনের আশীর্বাদে ঢাকের বাদ্যি, টেরাকোটা রাজবাড়ির উঠোন আর আলপনা সাজানো তিন দিনের আনন্দে আপনাকে সাদরে নিমন্ত্রণ জানাচ্ছি, বিষ্ণুপুরে আমাদের চিরকালের শুরুতে।',
      date: '৫–৭ ফেব্রুয়ারি ২০২৭',
      venue: 'চন্দ্রচূড় রাজবাড়ি, বিষ্ণুপুর',
      primary: 'আমন্ত্রণপত্র পড়ুন',
      secondary: 'অনুষ্ঠানমালা দেখুন',
      archAria: 'টেরাকোটা খিলানের সাজে যুগলের মনোগ্রাম ও জোড়া মাছের ছবি',
      archOverline: 'শুভ বিবাহ',
      monogram: 'রু ও অ',
      archDate: '৫–৭ ফেব্রুয়ারি ২০২৭',
      caption: 'বিষ্ণুপুর · বাংলা',
      scrollHint: 'নিচে দেখুন',
    },
    countdown: {
      aria: 'বিবাহের শুভ লগ্নের কাউন্টডাউন',
      kicker: 'শুভ লগ্ন',
      label: 'পবিত্র সাত পাক পর্যন্ত বাকি',
      sub: 'শনিবার, ৬ ফেব্রুয়ারি ২০২৭ · রাত ৭:৩০ (ভারতীয় সময়)',
      days: 'দিন',
      hours: 'ঘণ্টা',
      minutes: 'মিনিট',
      seconds: 'সেকেন্ড',
      done: 'আজ থেকেই চিরকালের শুরু। শুভ বিবাহ!',
      ics: 'তারিখগুলি ক্যালেন্ডারে রাখুন (.ics)',
    },
    patrika: {
      eyebrow: 'নিমন্ত্রণপত্র',
      heading: 'পরিবারের পক্ষ থেকে নিমন্ত্রণ',
      intro:
        'গুরুজনের আশীর্বাদ ও কৃতজ্ঞ হৃদয়ে আমরা আপনাকে রুক্মিণী ও অরিত্রের বিবাহের সাক্ষী থাকার সাদর আমন্ত্রণ জানাচ্ছি।',
      stats: [
        { value: '৩', label: 'দিনের উৎসব' },
        { value: '৪', label: 'অনুষ্ঠান' },
        { value: '১', label: 'চিরকালের শুরু' },
      ],
      sign: 'ভালোবাসা সহ, চট্টোপাধ্যায় ও মুখোপাধ্যায় পরিবার',
      cardAria: 'বাংলা রীতি মেনে সাজানো বিবাহের নিমন্ত্রণপত্র',
      invocation: 'শ্রীশ্রীগণেশায় নমঃ',
      invocationSub: 'শুভমস্তু',
      blessingLine: 'ভগবানের আশীর্বাদে ও গুরুজনের আশীর্বাদে',
      brideLine: 'মধুমিতা দেবী ও শ্রী দেবাশিস চট্টোপাধ্যায়ের সুকন্যা',
      brideRole: '',
      brideName: 'রুক্মিণী',
      connector: 'ও',
      groomName: 'অরিত্র',
      groomRole: 'অনুরাধা দেবী ও শ্রী প্রবীর মুখোপাধ্যায়ের সুপুত্র',
      closingLine: 'এঁদের শুভ পরিণয় উপলক্ষে আপনাকে ও আপনার পরিবারকে সাদরে নিমন্ত্রণ জানানো হচ্ছে',
      dateLine: '৫–৭ ফেব্রুয়ারি ২০২৭',
      venueLine: 'চন্দ্রচূড় রাজবাড়ি, বিষ্ণুপুর, বাঁকুড়া',
      footer: 'ভালোবাসা সহ, দুই পরিবার',
    },
    story: {
      eyebrow: 'আমাদের গল্প',
      heading: 'কলেজ স্ট্রিট থেকে বিষ্ণুপুরের রাজবাড়ি',
      intro:
        'কিছু ভালোবাসার গল্প শুরু হয় বজ্রপাতের মতো। আমাদের শুরু এক পশলা বৃষ্টি, একটা ধার করা বই আর এক কাপ চা-এ।',
      chapterWord: 'অধ্যায়',
      artAria: [
        'বৃষ্টিতে খোলা বই আর চায়ের কাপের ছবি',
        'বর্ষায় কদমগাছের নিচে লাল ছাতার ছবি',
        'গাঁদা আর প্রদীপে সাজানো টেরাকোটা মন্দিরের খিলানের ছবি',
      ],
      chapters: [
        {
          year: 'ফেব্রুয়ারি ২০২১',
          place: 'কলকাতা বইমেলা',
          title: 'এক ছাতা, এক ধার করা বই',
          body: 'বইমেলার এক অপ্রত্যাশিত বৃষ্টিতে দুই অপরিচিত মানুষ একই স্টলের ছাউনির নিচে আশ্রয় নেয়। অরিত্র তার ধার করা ‘শেষের কবিতা’-র শেষ পাতাটা রুক্মিণীকে এগিয়ে দেয়, সঙ্গে এক কাপ গরম চা। বৃষ্টি থেমে গিয়েছিল, কথা থামেনি।',
        },
        {
          year: 'জুলাই ২০২৪',
          place: 'শান্তিনিকেতন',
          title: 'খোয়াই, কদমগাছ আর এক নীরব ‘হ্যাঁ’',
          body: 'তিন বছর পরের বর্ষায় দুজনে পালিয়ে গেল শান্তিনিকেতনে। খোয়াইয়ের ধারে কদমগাছের নিচে, মাটির ভাঁড়ে চা আর ভেজা হাসির মাঝে অরিত্র রুক্মিণীকে চিরকালের জন্য বেছে নেয়। প্রশ্ন শেষ হওয়ার আগেই রুক্মিণী বলেছিল, ‘হ্যাঁ’।',
        },
        {
          year: 'ফেব্রুয়ারি ২০২৭',
          place: 'বিষ্ণুপুর',
          title: 'টেরাকোটা উঠোনে আমাদের নতুন বাড়ি',
          body: 'এই ফেব্রুয়ারিতে, টেরাকোটা মন্দিরের ছায়ায় আর গাঁদার মালায় সাজানো এক উঠোনে দুই পরিবার এক হয়ে যাবে। আপনিও আসুন, আচার দেখতে, আশীর্বাদ দিতে আর অবশ্যই মিষ্টি খেতে!',
        },
      ],
    },
    rituals: {
      eyebrow: 'সাত পাক',
      heading: 'অগ্নির চারপাশে সাতটি পাক',
      intro:
        'বাংলা বিবাহের সাত পাকে দুটি প্রাণ সাত জন্মের বাঁধনে বাঁধা পড়ে। চাকার উপর প্রতিটি পাকে ট্যাপ করে আমাদের প্রতিশ্রুতি পড়ুন।',
      wheelAria: 'পবিত্র অগ্নির চারপাশে সাতটি প্রতিশ্রুতি। একটি পাক বেছে নিন।',
      centerSmall: 'অগ্নি সাক্ষী',
      centerMain: 'সাত পাক',
      hint: 'চাকার উপর একটি পাক বেছে নিন',
      stepOf: '{n} নম্বর পাক · মোট ৭টি',
      prev: 'আগের পাক',
      next: 'পরের পাক',
      steps: [
        {
          round: 'প্রথম পাক',
          title: 'অন্নদান',
          body: 'আমরা আমাদের অন্ন, আমাদের ঘর আর আমাদের আশীর্বাদ ভালোবাসার সবাইকে সমানভাবে ভাগ করে নেব।',
        },
        {
          round: 'দ্বিতীয় পাক',
          title: 'শক্তি',
          body: 'প্রতিটি ঝড়ে আমরা একে অন্যকে সাহস দেব আর দৃঢ়ভাবে পাশে দাঁড়াব।',
        },
        {
          round: 'তৃতীয় পাক',
          title: 'সম্পদ',
          body: 'আমরা সততার সঙ্গে উপার্জন করব, বুদ্ধিমত্তায় খরচ করব আর উদার হৃদয়ে দান করব।',
        },
        {
          round: 'চতুর্থ পাক',
          title: 'সুখ',
          body: 'ক্ষুদ্রতম সকালগুলোও আমরা উদযাপন করব আর ঘরে হাসি সবসময় জীবন্ত রাখব।',
        },
        {
          round: 'পঞ্চম পাক',
          title: 'পরিবার',
          body: 'আমরা আমাদের শিকড়কে সম্মান করব আর যে নতুন পরিবার গড়ে উঠছে তাকে ভালোবাসায় লালন করব।',
        },
        {
          round: 'ষষ্ঠ পাক',
          title: 'ঋতু',
          body: 'প্রতিটি গ্রীষ্ম, বর্ষা আর শীতে আমরা পাশাপাশি থাকব।',
        },
        {
          round: 'সপ্তম পাক',
          title: 'সখ্য',
          body: 'সারা জীবন আমরা একে অন্যের প্রিয়তম মানুষ, বিশ্বাসভাজন আর প্রাণের বন্ধু হয়ে থাকব।',
        },
      ],
    },
    events: {
      eyebrow: 'উৎসব',
      heading: 'তিন দিন, চারটি অনুষ্ঠান',
      intro:
        'রোদভরা হলুদ সকাল থেকে প্রদীপে সাজানো বিয়ের রাত, শেষে আরামদায়ক রবিবারের ভোজ, এই তিন দিনের আয়োজনে আপনাকে স্বাগত।',
      addCalendar: 'ক্যালেন্ডারে যোগ করুন',
      addCalendarAriaPrefix: '',
      addCalendarAriaSuffix: ', গুগল ক্যালেন্ডারে যোগ করুন',
      dressLabel: 'পোশাকের রঙ',
      items: {
        holud: {
          id: 'holud',
          day: '০৫',
          month: 'ফেব্রুয়ারি',
          year: '২০২৭',
          weekday: 'শুক্রবার',
          time: 'সকাল ১০টা – দুপুর ২টা',
          kicker: 'প্রথম দিন · সকাল',
          title: 'গায়ে হলুদ',
          subtitle: 'হলুদ, ঢাক আর গাঁদার বৃষ্টি',
          venue: 'চন্দ্রচূড় রাজবাড়ি প্রাঙ্গণ',
          description:
            'রোদভরা সকালে হলুদ, ঢাকের বাদ্যি, উলুধ্বনি আর গাঁদার বৃষ্টিতে উৎসবের সূচনা। হলুদ-গাঁদা রঙে সেজে আসুন, সঙ্গে আনুন আপনার প্রাণখোলা হাসি।',
          dress: 'হলুদ ও গাঁদা রঙ',
          calendarTitle: 'গায়ে হলুদ · রুক্মিণী ও অরিত্র',
        },
        sangeet: {
          id: 'sangeet',
          day: '০৫',
          month: 'ফেব্রুয়ারি',
          year: '২০২৭',
          weekday: 'শুক্রবার',
          time: 'সন্ধ্যা ৬:৩০ থেকে',
          kicker: 'প্রথম দিন · সন্ধ্যা',
          title: 'মেহেন্দি ও সাঙ্গীত',
          subtitle: 'মেহেন্দি, পুরনো হিন্দি গান আর পারিবারিক নাচ',
          venue: 'টেরাকোটা উঠোন',
          description:
            'সূক্ষ্ম মেহেন্দি, মৃদু আলো আর পরিবারের সদস্যদের মধ্যে বন্ধুত্বপূর্ণ নাচের প্রতিযোগিতা। সাঙ্গীতের ডেস্কে আপনার প্রিয় গানটির নাম লিখে দিন, আর হ্যাঁ, বিরিয়ানি থাকছেই।',
          dress: 'পান্না সবুজ, টিল ও সোনালি',
          calendarTitle: 'মেহেন্দি ও সাঙ্গীত · রুক্মিণী ও অরিত্র',
        },
        wedding: {
          id: 'wedding',
          day: '০৬',
          month: 'ফেব্রুয়ারি',
          year: '২০২৭',
          weekday: 'শনিবার',
          time: 'রাত ৭:৩০ থেকে · লগ্ন রাত ৮:১৫',
          kicker: 'দ্বিতীয় দিন · শুভ বিবাহ',
          title: 'শুভ বিবাহ',
          subtitle: 'শুভ দৃষ্টি · মালা বদল · সাত পাক · সিঁদুরদান',
          venue: 'মণ্ডপ, চন্দ্রচূড় রাজবাড়ি',
          description:
            'আমাদের উৎসবের প্রাণ: বরযাত্রীর সঙ্গে বরনের মুহূর্ত, অন্তরপটের নিচে প্রথম দর্শন, মালা বদল আর অগ্নির চারপাশে সাত পাক। শাঁখের ধ্বনি, সানাই আর কিছু সুখের চোখের জল, সবই থাকছে।',
          dress: 'লাল-সাদা · ঐতিহ্যবাহী বাংলা সাজ',
          calendarTitle: 'শুভ বিবাহ · রুক্মিণী ও অরিত্র',
        },
        boubhaat: {
          id: 'boubhaat',
          day: '০৭',
          month: 'ফেব্রুয়ারি',
          year: '২০২৭',
          weekday: 'রবিবার',
          time: 'দুপুর ১২:৩০ থেকে',
          kicker: 'তৃতীয় দিন · বৌভাত',
          title: 'বৌভাত ও সংবর্ধনা',
          subtitle: 'আরামদায়ক বাংলা ভোজ আর আন্তরিক বিদায়',
          venue: 'রাজবাড়ি ভোজনালয়',
          description:
            'নববধূকে পরিবারে স্বাগত জানানোর এক আরামদায়ক রবিবারের ভোজ। বাসন্তী পোলাও, সর্ষে ইলিশ, কোষা মাংস, চিংড়ির মালাইকারি আর লবঙ্গ লতিকা, সঙ্গে চলবে অন্তহীন আড্ডা।',
          dress: 'হালকা রঙ ও উৎসবের সাজ',
          calendarTitle: 'বৌভাত ও সংবর্ধনা · রুক্মিণী ও অরিত্র',
        },
      },
      goodToKnowTitle: 'জেনে রাখুন',
      goodToKnow: [
        'চারটি অনুষ্ঠানই রাজবাড়ি প্রাঙ্গণেই হবে।',
        'প্রতিটি অনুষ্ঠানে ঐতিহ্যবাহী বাংলা ভোজ পরিবেশন করা হবে।',
        'বিবাহের লগ্ন রাত ৮:১৫, বরযাত্রী বরণের জন্য রাত ৭:৪৫-এর মধ্যে পৌঁছে যান।',
      ],
    },
    venue: {
      eyebrow: 'বিয়েবাড়ি',
      heading: 'যেখানে উঠোন আলোয় ভরে ওঠে',
      intro:
        'বিষ্ণুপুরের টেরাকোটা মন্দিরগুলির মাঝে অবস্থিত চন্দ্রচূড় রাজবাড়ি এক সংস্কার করা জমিদার বাড়ি, খোদাই করা বারান্দা, মাঝখানে মণ্ডপ আর আমাদের প্রিয় সব মানুষকে জায়গা দেওয়ার মতো বিশাল এক উঠোন।',
      addressLabel: 'ঠিকানা',
      address: 'চন্দ্রচূড় রাজবাড়ি, বিষ্ণুপুর, বাঁকুড়া, পশ্চিমবঙ্গ ৭২২১২২',
      mapCta: 'গুগল ম্যাপে খুলুন',
      mapAria: 'বিষ্ণুপুরের সাজানো মানচিত্র, রাজবাড়ি, মন্দির, লালবাঁধ ও রেলস্টেশন',
      mapLabels: {
        rajabari: 'রাজবাড়ি',
        station: 'বিষ্ণুপুর স্টেশন',
        shyamrai: 'শ্যামরায় মন্দির',
        rasmancha: 'রাসমঞ্চ',
        lalbandh: 'লালবাঁধ',
        note: 'মানচিত্র আনুপাতিক নয়',
      },
      travel: [
        {
          icon: 'plane',
          title: 'বিমানে',
          text: 'কলকাতা (CCU) বিমানবন্দরে পৌঁছে গাড়িতে সুন্দর পথে প্রায় সাড়ে তিন থেকে চার ঘণ্টা, অথবা হাওড়া থেকে ট্রেনে তিন থেকে চার ঘণ্টা।',
        },
        {
          icon: 'train',
          title: 'ট্রেনে',
          text: 'হাওড়ার সঙ্গে বিষ্ণুপুর (VSU)-এর ট্রেন যোগাযোগ ভালো। স্টেশন থেকে টোটোয় পাঁচ মিনিটেই রাজবাড়ি।',
        },
        {
          icon: 'home',
          title: 'থাকা ও আপ্যায়ন',
          text: 'বাইরের অতিথিরা উপস্থিতির ফর্মে থাকার কথা জানালে আমাদের বিবাহ ডেস্ক কাছাকাছি আরামদায়ক ঘর খুঁজে দিতে সাহায্য করবে।',
        },
        {
          icon: 'sun',
          title: 'আবহাওয়া ও পোশাক',
          text: 'ফেব্রুয়ারিতে বিষ্ণুপুরের আবহাওয়া রোদভরা ও আরামদায়ক (১৪–২৭°সে)। সান্ধ্য অনুষ্ঠানের জন্য হালকা শাল আর উঠোনে হাঁটার জন্য আরামদায়ক জুতো সঙ্গে রাখুন।',
        },
      ],
      guideHeading: 'বিষ্ণুপুরে থাকাকালীন',
      guide: [
        {
          title: 'টেরাকোটা মন্দির',
          text: 'শ্যামরায় ও জোড়বাংলায় পোড়ামাটির শতাব্দীপ্রাচীন গল্প।',
        },
        {
          title: 'বালুচরী শাড়ি',
          text: 'ছয় গজ শাড়িতে বোনা কাহিনি, বিয়ের সুন্দর স্মৃতিচিহ্ন।',
        },
        {
          title: 'সন্ধ্যার লালবাঁধ',
          text: 'আকাশ সিঁদুরলাল হলে লালবাঁধের ধারে এক নীরব হাঁটা।',
        },
      ],
    },
    rsvp: {
      eyebrow: 'উপস্থিতি ও আশীর্বাদ',
      heading: 'আপনি কি আমাদের আশীর্বাদ করতে আসবেন?',
      body: 'আপনার উপস্থিতিই আমাদের সবচেয়ে বড় পাওয়া। অনুগ্রহ করে ১৫ জানুয়ারি ২০২৭-এর মধ্যে জানিয়ে দিন, যাতে আপনার জন্য একটি আসন, একটি পাতে আর আমাদের হৃদয়ে একটি জায়গা আমরা তৈরি রাখতে পারি।',
      deadlineLabel: 'জানাতে অনুরোধ',
      deadline: '১৫ জানুয়ারি ২০২৭',
      notes: [
        'চারটি অনুষ্ঠানেই সবাইকে স্বাগত।',
        'ঐতিহ্যবাহী বাংলা ভোজ পরিবেশন করা হবে; আপনার খাবারের পছন্দ জানিয়ে দিন।',
        'বাইরের অতিথিদের থাকার ব্যবস্থায় সাহায্য, শুধু নিচে লিখে জানান।',
      ],
      form: {
        nameLabel: 'আপনার পুরো নাম',
        namePlaceholder: 'যেমন: অনিন্দিতা সেন',
        nameError: 'অনুগ্রহ করে আপনার নাম লিখুন।',
        attendingLegend: 'আপনি কি উপস্থিত থাকবেন?',
        attendYes: 'আনন্দে উপস্থিত থাকব',
        attendYesHint: 'আমি সশরীরে আসছি',
        attendNo: 'দূর থেকে আশীর্বাদ পাঠাব',
        attendNoHint: 'মন থেকে পাশে আছি',
        guestsLabel: 'আপনার দলে মোট অতিথি (আপনাসহ)',
        eventsLegend: 'কোন কোন অনুষ্ঠানে আসবেন?',
        eventsError: 'অনুগ্রহ করে অন্তত একটি অনুষ্ঠান বেছে নিন।',
        mealLegend: 'খাবারের পছন্দ',
        mealVeg: 'নিরামিষ',
        mealNonVeg: 'আমিষ (বাংলা ভোজ)',
        messageLabel: 'যুগলের জন্য একটি আশীর্বাদ বা কথা (ঐচ্ছিক)',
        messagePlaceholder: 'কিছু লিখুন যা আমাদের মুখে হাসি আনবে…',
        submit: 'ভালোবাসা সহ RSVP পাঠান',
        privacy:
          'আপনার উত্তর এই ডিভাইসে সংরক্ষিত থাকে, যাতে পরে যখন খুশি বদলাতে পারেন। স্বাগত ডেস্কের জন্য গেস্ট পাসটির স্ক্রিনশট রেখে দিন।',
      },
      success: {
        eyebrow: 'RSVP পৌঁছেছে',
        yesTitle: 'ভালোবাসা সহ আপনার আসন সংরক্ষিত, {name}!',
        noTitle: 'আপনার আশীর্বাদ আমাদের পৌঁছে গেছে, {name}!',
        yesBody:
          'বিষ্ণুপুরে আপনার সঙ্গে উৎসবের অপেক্ষায় রইলাম। এই যে আপনার গেস্ট পাস, হাতের কাছে রেখে দিন।',
        noBody:
          'দূর থেকে ভালোবাসা পাঠানোর জন্য অসংখ্য ধন্যবাদ। মণ্ডপের চারপাশে আপনার আশীর্বাদ আমরা অনুভব করব।',
        passLabel: 'গেস্ট পাস',
        passNo: 'নং ২০২৭-০৬',
        guestsLabel: 'অতিথি',
        eventsLabel: 'অনুষ্ঠান',
        mealLabel: 'খাবার',
        blessingLabel: 'আপনার আশীর্বাদ',
        dateLine: '০৬ ফেব্রুয়ারি ২০২৭ · চন্দ্রচূড় রাজবাড়ি, বিষ্ণুপুর',
        edit: 'উত্তর বদলান',
        addCalendar: 'বিয়ের তারিখ ক্যালেন্ডারে যোগ করুন',
        savedNote: 'এই ডিভাইসে সংরক্ষিত · যখন খুশি উত্তর বদলাতে পারেন।',
      },
    },
    footer: {
      tagline: 'ভালোবাসা সহ, বিষ্ণুপুর থেকে',
      hashtag: '#রুক্মিণীঅরিত্র',
      backToTop: 'উপরে ফিরুন',
      madeWith: 'বাংলায় ভালোবাসায় তৈরি',
      rights: '© ২০২৭ রুক্মিণী ও অরিত্র · শুভ বিবাহ',
    },
  },
};

const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

export function localizeDigits(value: string | number, locale: Locale): string {
  const text = String(value);
  if (locale !== 'bn') return text;
  return text.replace(/\d/g, (digit) => BN_DIGITS[Number(digit)]);
}

export function pad2(value: number): string {
  return String(Math.max(0, value)).padStart(2, '0');
}

export function formatTemplate(template: string, vars: Record<string, string>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => vars[key] ?? match);
}

export function formatGuests(count: number, locale: Locale): string {
  if (locale === 'bn') return `${localizeDigits(count, 'bn')} জন`;
  return count === 1 ? '1 guest' : `${count} guests`;
}

export function googleCalendarUrl(eventId: EventId, locale: Locale): string {
  const meta = eventMeta[eventId];
  const item = copy[locale].events.items[eventId];
  const t = copy[locale].events;
  const details = `${item.description}\n\n${t.dressLabel}: ${item.dress}\n${copy[locale].venue.address}`;
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: item.calendarTitle,
    dates: `${meta.gcalStart}/${meta.gcalEnd}`,
    details,
    location: `${copy[locale].venue.address} (${item.venue})`,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
