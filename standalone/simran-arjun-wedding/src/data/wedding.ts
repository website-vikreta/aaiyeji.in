export type Lang = 'pa' | 'en';

export interface EventItem {
  id: string;
  name: string;
  dateTime: string;
  dressCode: string;
  colors: string[];
  venue: string;
  vignette: string;
  startIso: string;
  endIso: string;
}

export interface StoryItem {
  year: string;
  title: string;
  text: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface WeddingDictionary {
  meta: {
    title: string;
    description: string;
  };
  preloaderGreeting: string;
  envelopePrompt: string;
  skipIntro: string;
  hero: {
    greeting: string;
    dearPrefix: string;
    fallbackGuest: string;
    coupleNames: string;
    inviteLine: string;
    dateCity: string;
    scrollCue: string;
    tapHint: string;
    monogram: string;
  };
  seatCard: {
    template: string;
  };
  coupleNote: {
    heading: string;
    lines: string[];
    signature: string;
  };
  elders: {
    heading: string;
    blessings: { from: string; text: string }[];
  };
  wishes: {
    heading: string;
    initial: { name: string; text: string }[];
  };
  countdown: {
    heading: string;
    labels: [string, string, string, string];
  };
  story: {
    heading: string;
    introQuote: string;
    milestones: StoryItem[];
  };
  events: {
    heading: string;
    dressCodePrefix: string;
    addToCalendar: string;
    directions: string;
    venueForAll: string;
    items: EventItem[];
  };
  venue: {
    heading: string;
    line: string;
    name: string;
    address: string;
    openInMaps: string;
    notes: { label: string; value: string }[];
  };
  rsvp: {
    heading: string;
    line: string;
    nameLabel: string;
    namePlaceholder: string;
    guestsLabel: string;
    eventsLabel: string;
    dietLabel: string;
    dietOptions: string[];
    noteLabel: string;
    notePlaceholder: string;
    submitButton: string;
    successMessage: string;
    addAllToCalendar: string;
    editButton: string;
    validationError: string;
  };
  faq: {
    heading: string;
    items: FaqItem[];
  };
  closing: {
    blessings: string;
    families: string;
    thankYou: string;
    hashtag: string;
    madeWithLove: string;
  };
}

export const weddingConfig = {
  defaultLang: 'pa' as Lang,
  countdownTargetIso: '2027-02-20T11:00:00+05:30',
  mapsUrl: 'https://maps.google.com/?q=Ferozepur+Road+Ludhiana+Punjab+India',
};

const GURMUKHI_DIGITS = ['੦', '੧', '੨', '੩', '੪', '੫', '੬', '੭', '੮', '੯'];

export function toGurmukhiDigits(input: string | number): string {
  return String(input).replace(/\d/g, (d) => GURMUKHI_DIGITS[Number(d)] ?? d);
}

export const dictionaries: Record<Lang, WeddingDictionary> = {
  pa: {
    meta: {
      title: 'ਸਿਮਰਨ ਤੇ ਅਰਜੁਨ | ਵਿਆਹ ਦਾ ਸੱਦਾ',
      description:
        'ਗਿੱਲ ਪਰਿਵਾਰ ਤੇ ਸੰਧੂ ਪਰਿਵਾਰ ਵੱਲੋਂ ਸਿਮਰਨ ਤੇ ਅਰਜੁਨ ਦੇ ਵਿਆਹ ਦਾ ਪਿਆਰ ਭਰਿਆ ਸੱਦਾ · ਸ਼ਨੀਵਾਰ, ੨੦ ਫ਼ਰਵਰੀ ੨੦੨੭, ਲੁਧਿਆਣਾ।',
    },
    preloaderGreeting: 'ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ',
    envelopePrompt: 'ਸੱਦਾ ਖੋਲ੍ਹਣ ਲਈ ਛੂਹੋ',
    skipIntro: 'ਅੱਗੇ ਵਧੋ',
    hero: {
      greeting: 'ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ',
      dearPrefix: 'ਪਿਆਰੇ',
      fallbackGuest: 'ਪਿਆਰੇ ਪਰਿਵਾਰ ਤੇ ਦੋਸਤੋ',
      coupleNames: 'ਸਿਮਰਨ ਤੇ ਅਰਜੁਨ',
      inviteLine: 'ਦੇ ਵਿਆਹ ਦਾ ਪਿਆਰ ਭਰਿਆ ਸੱਦਾ',
      dateCity: 'ਸ਼ਨੀਵਾਰ, ੨੦ ਫ਼ਰਵਰੀ ੨੦੨੭ · ਲੁਧਿਆਣਾ',
      scrollCue: 'ਹੌਲੀ-ਹੌਲੀ ਹੇਠਾਂ ਵੱਲ ਆਓ',
      tapHint: 'ਕਿਤੇ ਵੀ ਛੂਹੋ, ਫੁੱਲ ਵਰਸਣਗੇ',
      monogram: 'ਸ & ਅ',
    },
    seatCard: {
      template: '{Name}, ਤੁਹਾਡੇ ਲਈ ਇੱਕ ਖ਼ਾਸ ਥਾਂ ਰੱਖੀ ਹੈ।',
    },
    coupleNote: {
      heading: 'ਸਾਡੇ ਦਿਲ ਦੀ ਗੱਲ',
      lines: [
        'ਸਾਡੀ ਜ਼ਿੰਦਗੀ ਦੇ ਸਭ ਤੋਂ ਸੋਹਣੇ ਦਿਨ',
        'ਤੁਸੀਂ ਸਾਡੇ ਨਾਲ ਹੋਵੋ,',
        'ਇਹੀ ਸਾਡੀ ਦਿਲੋਂ ਇੱਛਾ ਹੈ।',
      ],
      signature: 'ਸਿਮਰਨ ਤੇ ਅਰਜੁਨ',
    },
    elders: {
      heading: 'ਵੱਡਿਆਂ ਦੀਆਂ ਅਸੀਸਾਂ',
      blessings: [
        { from: 'ਦਾਦੀ ਜੀ', text: 'ਜੋੜੀ ਸਲਾਮਤ ਰਹੇ, ਸਦਾ ਸੁਖੀ ਵਸੋ।' },
        { from: 'ਨਾਨੀ ਜੀ', text: 'ਰੱਬ ਤੁਹਾਡੇ ਘਰ ਖ਼ੁਸ਼ੀਆਂ ਨਾਲ ਭਰ ਦੇਵੇ।' },
        { from: 'ਭੂਆ ਜੀ', text: 'ਹਮੇਸ਼ਾ ਹੱਸਦੇ-ਵੱਸਦੇ ਰਹੋ, ਬਹੁਤ-ਬਹੁਤ ਪਿਆਰ।' },
      ],
    },
    wishes: {
      heading: 'ਪਿਆਰ ਭਰੇ ਸੁਨੇਹੇ',
      initial: [
        { name: 'ਮਹਿਰਾ ਪਰਿਵਾਰ', text: 'ਬਹੁਤ-ਬਹੁਤ ਵਧਾਈਆਂ! ਰੱਬ ਸਦਾ ਖੁਸ਼ ਰੱਖੇ।' },
        { name: 'ਕਪੂਰ ਪਰਿਵਾਰ', text: 'ਸਿਮਰਨ ਤੇ ਅਰਜੁਨ, ਜੋੜੀ ਸਦਾ ਸਲਾਮਤ ਰਹੇ।' },
        { name: 'ਬੇਦੀ ਪਰਿਵਾਰ', text: 'ਆਨੰਦ ਕਾਰਜ ਦੀਆਂ ਲੱਖ-ਲੱਖ ਵਧਾਈਆਂ!' },
      ],
    },
    countdown: {
      heading: 'ਆਨੰਦ ਕਾਰਜ ਵਿੱਚ ਹੁਣ ਬੱਸ ਇੰਨਾ ਸਮਾਂ ਬਾਕੀ…',
      labels: ['ਦਿਨ', 'ਘੰਟੇ', 'ਮਿੰਟ', 'ਸਕਿੰਟ'],
    },
    story: {
      heading: 'ਸਾਡੀ ਕਹਾਣੀ',
      introQuote: 'ਦੋ ਰਾਹ, ਇੱਕ ਮੰਜ਼ਿਲ… ਤੇ ਰੱਬ ਨੇ ਆਪੇ ਮਿਲਾ ਦਿੱਤੇ।',
      milestones: [
        {
          year: '੨੦੧੯',
          title: 'ਪਹਿਲੀ ਮੁਲਾਕਾਤ',
          text: 'ਇੱਕ ਦੋਸਤ ਦੇ ਕਜ਼ਨ ਦੇ ਵਿਆਹ ਵਿੱਚ, ਅੱਖਾਂ ਮਿਲੀਆਂ ਤੇ ਗੱਲ ਸ਼ੁਰੂ ਹੋ ਗਈ।',
        },
        {
          year: '੨੦੨੦',
          title: 'ਪਹਿਲੀ ਲੰਮੀ ਗੱਲ',
          text: 'ਰਾਤ ਦੇ ਤਿੰਨ ਵੱਜ ਗਏ, ਪਰ ਗੱਲਾਂ ਮੁੱਕੀਆਂ ਨਹੀਂ।',
        },
        {
          year: '੨੦੨੧',
          title: 'ਦੂਰੀਆਂ ਵਾਲੀ ਚਾਹ',
          text: 'ਦੋ ਸ਼ਹਿਰ, ਦੋ ਕੱਪ ਚਾਹ, ਤੇ ਇੱਕ ਵੀਡੀਓ ਕਾਲ।',
        },
        {
          year: '੨੦੨੫',
          title: 'ਸਵਾਲ ਤੇ "ਹਾਂ"',
          text: 'ਇੱਕ ਸ਼ਾਮ, ਇੱਕ ਗੋਡਾ ਟੇਕਿਆ, ਤੇ ਜ਼ਿੰਦਗੀ ਭਰ ਦਾ ਵਾਅਦਾ।',
        },
        {
          year: 'ਅਕਤੂਬਰ ੨੦੨੬',
          title: 'ਰੋਕਾ',
          text: 'ਦੋਵਾਂ ਪਰਿਵਾਰਾਂ ਦੀਆਂ ਦੁਆਵਾਂ ਨਾਲ ਰਿਸ਼ਤਾ ਪੱਕਾ ਹੋਇਆ।',
        },
      ],
    },
    events: {
      heading: 'ਸਾਡੇ ਸਮਾਗਮ',
      dressCodePrefix: 'ਪਹਿਰਾਵਾ',
      addToCalendar: 'ਕੈਲੰਡਰ ਵਿੱਚ ਜੋੜੋ',
      directions: 'ਰਸਤਾ ਵੇਖੋ',
      venueForAll: 'ਫੁਲਵਾੜੀ ਹਵੇਲੀ, ਫ਼ਿਰੋਜ਼ਪੁਰ ਰੋਡ, ਲੁਧਿਆਣਾ, ਪੰਜਾਬ',
      items: [
        {
          id: 'mehndi',
          name: 'ਮਹਿੰਦੀ ਤੇ ਚੂੜਾ',
          dateTime: 'ਵੀਰਵਾਰ, ੧੮ ਫ਼ਰਵਰੀ, ਸ਼ਾਮ ੪:੦੦ ਵਜੇ',
          dressCode: 'ਗੁਲਾਬੀ ਤੇ ਹਰਾ',
          colors: ['#D81B60', '#0F5C4A', '#FCE4EC'],
          venue: 'ਫੁਲਵਾੜੀ ਹਵੇਲੀ, ਫ਼ਿਰੋਜ਼ਪੁਰ ਰੋਡ, ਲੁਧਿਆਣਾ, ਪੰਜਾਬ',
          vignette: '/to-simran-arjun-wedding/assets/13-vignette-mehndi.webp',
          startIso: '20270218T160000',
          endIso: '20270218T200000',
        },
        {
          id: 'haldi',
          name: 'ਹਲਦੀ / ਵਟਣਾ',
          dateTime: 'ਸ਼ੁੱਕਰਵਾਰ, ੧੯ ਫ਼ਰਵਰੀ, ਸਵੇਰੇ ੧੦:੦੦ ਵਜੇ',
          dressCode: 'ਪੀਲਾ',
          colors: ['#F6C945', '#F28C28', '#FFF6E3'],
          venue: 'ਫੁਲਵਾੜੀ ਹਵੇਲੀ, ਫ਼ਿਰੋਜ਼ਪੁਰ ਰੋਡ, ਲੁਧਿਆਣਾ, ਪੰਜਾਬ',
          vignette: '/to-simran-arjun-wedding/assets/14-vignette-haldi.webp',
          startIso: '20270219T100000',
          endIso: '20270219T130000',
        },
        {
          id: 'sangeet',
          name: 'ਸੰਗੀਤ ਤੇ ਜਾਗੋ ਦੀ ਰਾਤ',
          dateTime: 'ਸ਼ੁੱਕਰਵਾਰ, ੧੯ ਫ਼ਰਵਰੀ, ਸ਼ਾਮ ੭:੩੦ ਵਜੇ',
          dressCode: 'ਚਮਕਦਾਰ ਤੇ ਰੰਗ-ਬਿਰੰਗਾ',
          colors: ['#A0125C', '#F28C28', '#C9A227'],
          venue: 'ਫੁਲਵਾੜੀ ਹਵੇਲੀ, ਫ਼ਿਰੋਜ਼ਪੁਰ ਰੋਡ, ਲੁਧਿਆਣਾ, ਪੰਜਾਬ',
          vignette: '/to-simran-arjun-wedding/assets/15-vignette-sangeet.webp',
          startIso: '20270219T193000',
          endIso: '20270219T233000',
        },
        {
          id: 'anand-karaj',
          name: 'ਬਰਾਤ ਤੇ ਆਨੰਦ ਕਾਰਜ',
          dateTime: 'ਸ਼ਨੀਵਾਰ, ੨੦ ਫ਼ਰਵਰੀ, ਸਵੇਰੇ ੧੧:੦੦ ਵਜੇ',
          dressCode: 'ਪਰੰਪਰਾਗਤ, ਹਲਕੇ ਤੇ ਗੂੜ੍ਹੇ ਰੰਗ',
          colors: ['#FCE4EC', '#0F5C4A', '#C9A227'],
          venue: 'ਫੁਲਵਾੜੀ ਹਵੇਲੀ, ਫ਼ਿਰੋਜ਼ਪੁਰ ਰੋਡ, ਲੁਧਿਆਣਾ, ਪੰਜਾਬ',
          vignette: '/to-simran-arjun-wedding/assets/16-vignette-wedding.webp',
          startIso: '20270220T110000',
          endIso: '20270220T140000',
        },
        {
          id: 'reception',
          name: 'ਸ਼ਾਮ ਦੀ ਦਾਅਵਤ',
          dateTime: 'ਸ਼ਨੀਵਾਰ, ੨੦ ਫ਼ਰਵਰੀ, ਸ਼ਾਮ ੭:੦੦ ਵਜੇ',
          dressCode: 'ਰਸਮੀ',
          colors: ['#4A1030', '#C9A227', '#0F5C4A'],
          venue: 'ਫੁਲਵਾੜੀ ਹਵੇਲੀ, ਫ਼ਿਰੋਜ਼ਪੁਰ ਰੋਡ, ਲੁਧਿਆਣਾ, ਪੰਜਾਬ',
          vignette: '/to-simran-arjun-wedding/assets/08-dhol-set.webp',
          startIso: '20270220T190000',
          endIso: '20270220T233000',
        },
      ],
    },
    venue: {
      heading: 'ਸਾਡੀ ਹਵੇਲੀ',
      line: 'ਆਓ, ਸਾਡੇ ਵਿਹੜੇ ਵਿੱਚ ਰੌਣਕਾਂ ਲਾਈਏ।',
      name: 'ਫੁਲਵਾੜੀ ਹਵੇਲੀ',
      address: 'ਫ਼ਿਰੋਜ਼ਪੁਰ ਰੋਡ, ਲੁਧਿਆਣਾ, ਪੰਜਾਬ ੧੪੧੦੦੧',
      openInMaps: 'ਨਕਸ਼ੇ ਵਿੱਚ ਖੋਲ੍ਹੋ',
      notes: [
        { label: 'ਹਵਾਈ ਅੱਡਾ', value: 'ਸਾਹਨੇਵਾਲ ਹਵਾਈ ਅੱਡਾ (੧੮ ਕਿ.ਮੀ.) · ਚੰਡੀਗੜ੍ਹ (੧੦੫ ਕਿ.ਮੀ.)' },
        { label: 'ਰੇਲਵੇ ਸਟੇਸ਼ਨ', value: 'ਲੁਧਿਆਣਾ ਜੰਕਸ਼ਨ (੭ ਕਿ.ਮੀ.)' },
        { label: 'ਠਹਿਰਨ ਦਾ ਪ੍ਰਬੰਧ', value: 'ਫੁਲਵਾੜੀ ਹੈਰੀਟੇਜ ਸੂਟਸ · ਕੋਡ: SIMRANARJUN27' },
        { label: 'ਪਾਰਕਿੰਗ', value: 'ਮੁੱਖ ਗੇਟ ‘ਤੇ ਮੁਫ਼ਤ ਵੈਲੇਟ ਪਾਰਕਿੰਗ ਉਪਲਬਧ ਹੈ।' },
      ],
    },
    rsvp: {
      heading: 'ਹਾਜ਼ਰੀ ਲਗਵਾਓ',
      line: 'ਤੁਹਾਡੇ ਆਉਣ ਨਾਲ ਹੀ ਸਾਡੀ ਖ਼ੁਸ਼ੀ ਪੂਰੀ ਹੋਵੇਗੀ।',
      nameLabel: 'ਤੁਹਾਡਾ ਨਾਂ',
      namePlaceholder: 'ਜਿਵੇਂ: ਮਹਿਰਾ ਪਰਿਵਾਰ',
      guestsLabel: 'ਕਿੰਨੇ ਜਣੇ ਆਓਗੇ',
      eventsLabel: 'ਕਿਹੜੇ ਸਮਾਗਮ ਵਿੱਚ ਆਓਗੇ',
      dietLabel: 'ਖਾਣ-ਪੀਣ',
      dietOptions: ['ਸ਼ਾਕਾਹਾਰੀ', 'ਮਾਸਾਹਾਰੀ', 'ਜੈਨ'],
      noteLabel: 'ਸਾਡੇ ਲਈ ਦੋ ਸ਼ੁੱਭ ਸ਼ਬਦ',
      notePlaceholder: 'ਸਿਮਰਨ ਤੇ ਅਰਜੁਨ ਲਈ ਆਪਣੀਆਂ ਦੁਆਵਾਂ ਲਿਖੋ…',
      submitButton: 'ਸੱਦਾ ਕਬੂਲ ਕਰੋ',
      successMessage: 'ਸ਼ੁਕਰੀਆ! ਤੁਹਾਡੀ ਉਡੀਕ ਰਹੇਗੀ।',
      addAllToCalendar: 'ਸਾਰੇ ਸਮਾਗਮ ਮੇਰੇ ਕੈਲੰਡਰ ਵਿੱਚ ਜੋੜੋ',
      editButton: 'ਬਦਲਾਅ ਕਰੋ',
      validationError: 'ਕਿਰਪਾ ਕਰਕੇ ਆਪਣਾ ਨਾਂ ਦਰਜ ਕਰੋ।',
    },
    faq: {
      heading: 'ਕੁਝ ਜ਼ਰੂਰੀ ਗੱਲਾਂ',
      items: [
        {
          q: 'ਪਹਿਰਾਵਾ',
          a: 'ਮਹਿੰਦੀ ਲਈ ਗੁਲਾਬੀ ਤੇ ਹਰਾ, ਹਲਦੀ ਲਈ ਪੀਲਾ, ਸੰਗੀਤ ਲਈ ਚਮਕਦਾਰ, ਆਨੰਦ ਕਾਰਜ ਲਈ ਪਰੰਪਰਾਗਤ ਹਲਕੇ ਤੇ ਗੂੜ੍ਹੇ ਰੰਗ, ਅਤੇ ਸ਼ਾਮ ਦੀ ਦਾਅਵਤ ਲਈ ਰਸਮੀ ਪਹਿਰਾਵਾ।',
        },
        {
          q: 'ਠਹਿਰਨਾ ਤੇ ਸਫ਼ਰ',
          a: 'ਬਾਹਰੋਂ ਆਉਣ ਵਾਲੇ ਮਹਿਮਾਨਾਂ ਲਈ ਫੁਲਵਾੜੀ ਹੈਰੀਟੇਜ ਸੂਟਸ ਵਿੱਚ ਕਮਰੇ ਰਾਖਵੇਂ ਹਨ।',
        },
        {
          q: 'ਪਾਰਕਿੰਗ',
          a: 'ਹਵੇਲੀ ਦੇ ਮੁੱਖ ਦਰਵਾਜ਼ੇ ‘ਤੇ ਸਾਰੇ ਮਹਿਮਾਨਾਂ ਲਈ ਵੈਲੇਟ ਪਾਰਕਿੰਗ ਦਾ ਪ੍ਰਬੰਧ ਹੈ।',
        },
        {
          q: 'ਬੱਚੇ',
          a: 'ਬੱਚਿਆਂ ਸਮੇਤ ਪੂਰੇ ਪਰਿਵਾਰ ਦਾ ਤਹਿ ਦਿਲੋਂ ਸਵਾਗਤ ਹੈ।',
        },
        {
          q: 'ਤੋਹਫ਼ੇ',
          a: 'ਤੁਹਾਡਾ ਆਸ਼ੀਰਵਾਦ ਹੀ ਸਾਡੇ ਲਈ ਸਭ ਤੋਂ ਵੱਡਾ ਤੋਹਫ਼ਾ ਹੈ।',
        },
        {
          q: 'ਸੰਪਰਕ',
          a: 'ਗਿੱਲ ਪਰਿਵਾਰ: +91 98765 01010 · ਸੰਧੂ ਪਰਿਵਾਰ: +91 98765 02020',
        },
      ],
    },
    closing: {
      blessings: 'ਆਸ਼ੀਰਵਾਦ ਤੇ ਪਿਆਰ ਸਹਿਤ',
      families: 'ਗਿੱਲ ਪਰਿਵਾਰ ਤੇ ਸੰਧੂ ਪਰਿਵਾਰ',
      thankYou: 'ਧੰਨਵਾਦ',
      hashtag: '#SimranWedsArjun',
      madeWithLove: 'Made with love',
    },
  },
  en: {
    meta: {
      title: 'Simran and Arjun | Wedding Invitation',
      description:
        'Together with the Gill & Sandhu families, join us to celebrate the wedding of Simran Kaur Gill & Arjun Singh Sandhu · Saturday, 20 February 2027, Ludhiana.',
    },
    preloaderGreeting: 'Sat Sri Akal',
    envelopePrompt: 'Tap to open the invitation',
    skipIntro: 'Continue',
    hero: {
      greeting: 'Sat Sri Akal',
      dearPrefix: 'Dear',
      fallbackGuest: 'Dear Family & Friends',
      coupleNames: 'Simran & Arjun',
      inviteLine: 'warmly invite you to their wedding celebration',
      dateCity: 'Saturday, 20 February 2027 · Ludhiana',
      scrollCue: 'Scroll gently downward',
      tapHint: 'Tap anywhere, flowers will shower',
      monogram: 'S & A',
    },
    seatCard: {
      template: '{Name}, we have saved a special place for you.',
    },
    coupleNote: {
      heading: 'A Note From Us',
      lines: [
        'On the most beautiful day of our lives,',
        'having you right beside us',
        'is all our hearts could ever wish for.',
      ],
      signature: 'Simran & Arjun',
    },
    elders: {
      heading: 'Blessings From Our Elders',
      blessings: [
        { from: 'Dadi Ji', text: 'May your bond stay blessed and your home always shine.' },
        { from: 'Nani Ji', text: 'May every morning bring you laughter, warmth, and peace.' },
        { from: 'Bua Ji', text: 'Forever happy together — sending all our love.' },
      ],
    },
    wishes: {
      heading: 'Floating Wishes',
      initial: [
        { name: 'Mehra Family', text: 'Heartiest congratulations! Wishing you a lifetime of joy.' },
        { name: 'Kapoor Family', text: 'So excited to dance at Phulwari Haveli with you both!' },
        { name: 'Bedi Family', text: 'May your journey together be filled with marigold mornings.' },
      ],
    },
    countdown: {
      heading: 'Only this much time until Anand Karaj…',
      labels: ['Days', 'Hours', 'Minutes', 'Seconds'],
    },
    story: {
      heading: 'Our Story',
      introQuote: 'Two paths, one horizon… and destiny gently brought us together.',
      milestones: [
        {
          year: '2019',
          title: 'First Meeting',
          text: 'At a friend’s cousin’s wedding, our eyes met across the room and the conversation never stopped.',
        },
        {
          year: '2020',
          title: 'First Long Call',
          text: 'Three in the morning arrived before either of us realised the night had flown by.',
        },
        {
          year: '2021',
          title: 'Long-Distance Chai',
          text: 'Two cities, two steaming cups of chai, and one warm video call.',
        },
        {
          year: '2025',
          title: 'The Question & “Yes”',
          text: 'One quiet evening, one knee, and a promise for a lifetime together.',
        },
        {
          year: 'Oct 2026',
          title: 'The Roka',
          text: 'With the blessings of both families, our bond was joyfully sealed.',
        },
      ],
    },
    events: {
      heading: 'Our Celebrations',
      dressCodePrefix: 'Dress Code',
      addToCalendar: 'Add to Calendar',
      directions: 'View Directions',
      venueForAll: 'Phulwari Haveli, Ferozepur Road, Ludhiana, Punjab',
      items: [
        {
          id: 'mehndi',
          name: 'Mehndi & Chooda',
          dateTime: 'Thursday, 18 Feb, 4:00 PM',
          dressCode: 'Pink & Green',
          colors: ['#D81B60', '#0F5C4A', '#FCE4EC'],
          venue: 'Phulwari Haveli, Ferozepur Road, Ludhiana, Punjab',
          vignette: '/to-simran-arjun-wedding/assets/13-vignette-mehndi.webp',
          startIso: '20270218T160000',
          endIso: '20270218T200000',
        },
        {
          id: 'haldi',
          name: 'Haldi / Vatna',
          dateTime: 'Friday, 19 Feb, 10:00 AM',
          dressCode: 'Yellow',
          colors: ['#F6C945', '#F28C28', '#FFF6E3'],
          venue: 'Phulwari Haveli, Ferozepur Road, Ludhiana, Punjab',
          vignette: '/to-simran-arjun-wedding/assets/14-vignette-haldi.webp',
          startIso: '20270219T100000',
          endIso: '20270219T130000',
        },
        {
          id: 'sangeet',
          name: 'Sangeet & Jago Night',
          dateTime: 'Friday, 19 Feb, 7:30 PM',
          dressCode: 'Bright & Festive',
          colors: ['#A0125C', '#F28C28', '#C9A227'],
          venue: 'Phulwari Haveli, Ferozepur Road, Ludhiana, Punjab',
          vignette: '/to-simran-arjun-wedding/assets/15-vignette-sangeet.webp',
          startIso: '20270219T193000',
          endIso: '20270219T233000',
        },
        {
          id: 'anand-karaj',
          name: 'Baraat & Anand Karaj',
          dateTime: 'Saturday, 20 Feb, 11:00 AM',
          dressCode: 'Traditional, Pastel & Jewel Tones',
          colors: ['#FCE4EC', '#0F5C4A', '#C9A227'],
          venue: 'Phulwari Haveli, Ferozepur Road, Ludhiana, Punjab',
          vignette: '/to-simran-arjun-wedding/assets/16-vignette-wedding.webp',
          startIso: '20270220T110000',
          endIso: '20270220T140000',
        },
        {
          id: 'reception',
          name: 'Evening Reception',
          dateTime: 'Saturday, 20 Feb, 7:00 PM',
          dressCode: 'Formal',
          colors: ['#4A1030', '#C9A227', '#0F5C4A'],
          venue: 'Phulwari Haveli, Ferozepur Road, Ludhiana, Punjab',
          vignette: '/to-simran-arjun-wedding/assets/08-dhol-set.webp',
          startIso: '20270220T190000',
          endIso: '20270220T233000',
        },
      ],
    },
    venue: {
      heading: 'Our Haveli',
      line: 'Come, fill our courtyard with warmth and laughter.',
      name: 'Phulwari Haveli',
      address: 'Ferozepur Road, Ludhiana, Punjab 141001',
      openInMaps: 'Open in Maps',
      notes: [
        { label: 'Airport', value: 'Sahnewal Airport (18 km) · Chandigarh (105 km)' },
        { label: 'Railway Station', value: 'Ludhiana Junction (7 km)' },
        { label: 'Stay', value: 'Phulwari Heritage Suites · Code: SIMRANARJUN27' },
        { label: 'Parking', value: 'Complimentary valet parking at the main gate.' },
      ],
    },
    rsvp: {
      heading: 'Kindly RSVP',
      line: 'Our joy is complete only with your presence.',
      nameLabel: 'Your Name',
      namePlaceholder: 'e.g. Mehra Family',
      guestsLabel: 'Number of Guests',
      eventsLabel: 'Events Attending',
      dietLabel: 'Dietary Preference',
      dietOptions: ['Vegetarian', 'Non-Vegetarian', 'Jain'],
      noteLabel: 'A Few Warm Words for Us',
      notePlaceholder: 'Write a blessing for Simran & Arjun…',
      submitButton: 'Confirm Invitation',
      successMessage: 'Thank you! We will be waiting eagerly for you.',
      addAllToCalendar: 'Add all events to my calendar',
      editButton: 'Edit Response',
      validationError: 'Please enter your name.',
    },
    faq: {
      heading: 'Helpful Notes',
      items: [
        {
          q: 'Dress Code',
          a: 'Pink & green for Mehndi, yellow for Haldi, bright festive wear for Sangeet, traditional pastel or jewel tones for Anand Karaj, and formal wear for the Reception.',
        },
        {
          q: 'Stay & Travel',
          a: 'Guest rooms are reserved at Phulwari Heritage Suites on Ferozepur Road.',
        },
        {
          q: 'Parking',
          a: 'Complimentary valet parking is available at the main gate for all guests.',
        },
        {
          q: 'Children',
          a: 'Little ones are warmly welcomed at every celebration.',
        },
        {
          q: 'Gifts',
          a: 'Your blessings are the greatest gift we could ask for.',
        },
        {
          q: 'Contact',
          a: 'Gill Family: +91 98765 01010 · Sandhu Family: +91 98765 02020',
        },
      ],
    },
    closing: {
      blessings: 'With love and blessings',
      families: 'Gill Parivar & Sandhu Parivar',
      thankYou: 'Thank You',
      hashtag: '#SimranWedsArjun',
      madeWithLove: 'Made with love',
    },
  },
};

export function createIcsContent(events: EventItem[]): string {
  const vevents = events.map((ev) =>
    [
      'BEGIN:VEVENT',
      `UID:${ev.id}-simran-arjun-2027@wedding`,
      `DTSTART;TZID=Asia/Kolkata:${ev.startIso}`,
      `DTEND;TZID=Asia/Kolkata:${ev.endIso}`,
      `SUMMARY:${ev.name} — Simran & Arjun`,
      `LOCATION:${ev.venue}`,
      `DESCRIPTION:Dress Code: ${ev.dressCode}`,
      'END:VEVENT',
    ].join('\r\n')
  );
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//SimranArjunWedding//EN', ...vevents, 'END:VCALENDAR'].join('\r\n');
}

export function downloadIcsFile(filename: string, content: string) {
  const blob = new Blob([content], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
