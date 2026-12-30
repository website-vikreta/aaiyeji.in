export const wedding = {
  couple: {
    groom: 'Vivaan',
    bride: 'Aanya',
    groomFull: 'Vivaan Mehta',
    brideFull: 'Aanya Kapoor',
    monogram: 'V & A',
    hashtag: '#VivaanWedsAanya',
  },

  families: {
    hosts: 'The Mehta & Kapoor families',
    groomParents: 'Mr. Rohan Mehta & Mrs. Priya Mehta',
    brideParents: 'Mr. Karan Kapoor & Mrs. Nisha Kapoor',
    invitation:
      'Together with their families, request the pleasure of your company at the wedding of their beloved children',
    blessing:
      'With grateful hearts, we thank our parents for a lifetime of love, and we cannot wait to begin our next chapter surrounded by the people who made us.',
  },

  date: {
    iso: '2027-06-19T16:30:00+01:00',
    weekday: 'Saturday',
    day: '19',
    month: 'June',
    year: '2027',
    display: 'Saturday, 19 June 2027',
    short: '19 · 06 · 2027',
    roman: 'XIX · VI · MMXXVII',
  },

  venue: {
    name: 'Euridge Manor',
    area: 'Chippenham',
    region: 'Cotswolds, England',
    full: 'Euridge Manor · Chippenham · Cotswolds, England',
    address: 'Euridge Manor, Chippenham, Wiltshire, England',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Euridge+Manor+Chippenham',
    description:
      'A 17th-century manor folded into the Cotswold hills, with walled gardens, a rose walk and a lake that turns gold at sunset. It is the kind of place that feels borrowed from a storybook, which is exactly why we chose it.',
    travel: [
      {
        label: 'By train',
        text: 'London Paddington to Chippenham in about 75 minutes. A private shuttle will meet the 2:10 PM arrival.',
      },
      {
        label: 'By car',
        text: 'Ninety minutes from London via the M4. Complimentary parking is available inside the estate.',
      },
      {
        label: 'Where to stay',
        text: 'The Manor House, Castle Combe and Lucknam Park are holding rooms for our guests until 1 March 2027.',
      },
    ],
  },

  rsvp: {
    deadline: 'Saturday, 1 May 2027',
    phone: '',
    note: 'Your reply is kept privately on this device until you send it to us on WhatsApp.',
  },

  story: {
    overline: 'How we got here',
    title: 'A love story',
    script: 'written in the margins',
    lede: 'Three chapters, one very happy ending, and a garden waiting for the next page.',
    chapters: [
      {
        no: '01',
        year: 'Autumn 2022',
        place: 'Bath, England',
        title: 'The bookshop in Bath',
        text: 'A rain-soaked Tuesday, a secondhand bookshop on a cobbled lane, and one last copy of Persuasion. Vivaan offered it to Aanya. She said she had already read it. He said he had bought it for her anyway. They talked until the shopkeeper turned the lights off.',
        note: 'A shared copy of Persuasion, still on our shelf.',
        image: '/to-vivaan-aanya-wedding/images/couple/02.webp',
        alt: 'Aanya smiling in a yellow silk saree and jasmine flowers',
        position: '50% 28%',
      },
      {
        no: '02',
        year: '2023 to 2025',
        place: 'London, England',
        title: 'The long way home',
        text: 'Sunday markets, burnt toast, and a thousand small adventures between a flat in Islington and a train that always seemed to leave in four minutes. Somewhere between the ordinary and the extraordinary, we stopped saying “I” and started saying “we”.',
        note: 'Sunday flowers, always a little over budget.',
        image: '/to-vivaan-aanya-wedding/images/couple/04.webp',
        alt: 'Vivaan and Aanya seated together beneath marigold garlands',
        position: '50% 42%',
      },
      {
        no: '03',
        year: 'Winter 2026',
        place: 'The Cotswolds',
        title: 'The question',
        text: 'A frosty morning at Euridge, a ring hidden in a coat pocket, and a yes before he had finished asking. We walked back through the rose garden with cold hands and very full hearts. The rest, as they say, is the beginning.',
        note: 'She said yes. He cried. The dog ate the ribbon.',
        image: '/to-vivaan-aanya-wedding/images/couple/06.webp',
        alt: 'Vivaan and Aanya walking together as marigold petals fall',
        position: '50% 50%',
      },
    ],
  },

  quote: {
    text: 'Love is not love which alters when it alteration finds, or bends with the remover to remove. O no! it is an ever-fixed mark.',
    author: 'William Shakespeare',
    source: 'Sonnet 116',
  },

  events: [
    {
      id: 'mehendi',
      no: '01',
      name: 'Mehendi & Sangeet',
      kicker: 'Henna, music & garden lanterns',
      date: 'Friday, 18 June 2027',
      time: '5:00 PM onwards',
      venue: 'The Orangery · Euridge Manor',
      attire: 'Garden festive, emerald, gold & a little sparkle',
      note: 'An evening of henna, old songs and a dance floor under the wisteria. Come for the music, stay for the midnight snacks. Requests for the playlist are very welcome.',
      image: '/to-vivaan-aanya-wedding/images/04-mehendi-hands-lanterns.webp',
      alt: 'Bridal mehendi hands resting on a tray of rose petals under hanging lanterns',
      position: '50% 72%',
      tag: 'The warm-up',
      calendar: {
        startUtc: '20270618T160000Z',
        endUtc: '20270618T220000Z',
        location: 'The Orangery, Euridge Manor, Chippenham, England',
      },
    },
    {
      id: 'wedding',
      no: '02',
      name: 'The Wedding',
      kicker: 'Vows, roses & golden hour',
      date: 'Saturday, 19 June 2027',
      time: '4:30 PM ceremony · dinner & dancing to follow',
      venue: 'The Rose Garden · Euridge Manor',
      attire: 'Black tie with a touch of colour',
      note: 'We will say our vows beneath the rose arch as the light turns gold, then gather for a long dinner, a live band and the kind of dancing that ruins your shoes. Please arrive by 4:00 PM.',
      image: '/to-vivaan-aanya-wedding/images/10-wedding-havan-mandap.webp',
      alt: 'A flower-lined wedding mandap with a sacred fire and rose-petal aisle',
      position: '50% 56%',
      tag: 'The day itself',
      calendar: {
        startUtc: '20270619T153000Z',
        endUtc: '20270619T220000Z',
        location: 'The Rose Garden, Euridge Manor, Chippenham, England',
      },
    },
    {
      id: 'brunch',
      no: '03',
      name: 'The Garden Brunch',
      kicker: 'Sunlight, coffee & one last toast',
      date: 'Sunday, 20 June 2027',
      time: '11:00 AM to 2:00 PM',
      venue: 'The Walled Garden · Euridge Manor',
      attire: 'Summer linens & sun hats',
      note: 'A slow, sunlit morning after the celebration: pastries, strong coffee, fresh flowers and the people we love most. No schedule, no speeches, just a gentle final chapter before we say goodbye.',
      image: '/to-vivaan-aanya-wedding/images/06-reception-floral-arch.webp',
      alt: 'A romantic floral arch in soft cream and blush roses',
      position: '50% 48%',
      tag: 'The last chapter',
      calendar: {
        startUtc: '20270620T100000Z',
        endUtc: '20270620T130000Z',
        location: 'The Walled Garden, Euridge Manor, Chippenham, England',
      },
    },
  ],

  gallery: [
    {
      src: '/to-vivaan-aanya-wedding/images/couple/01.webp',
      alt: 'Vivaan applying turmeric to Aanya during their haldi celebration',
      caption: 'The first touch of gold',
      tag: 'Haldi',
    },
    {
      src: '/to-vivaan-aanya-wedding/images/03-couple-sunset-toran.webp',
      alt: 'Vivaan and Aanya beneath a marigold toran at sunset',
      caption: 'Beneath the marigolds',
      tag: 'Golden hour',
    },
    {
      src: '/to-vivaan-aanya-wedding/images/couple/02.webp',
      alt: 'Aanya laughing in a yellow silk saree and jasmine flowers',
      caption: 'A little sunshine',
      tag: 'Portrait',
    },
    {
      src: '/to-vivaan-aanya-wedding/images/09-haldi-yellow-wall.webp',
      alt: 'A sunlit turmeric-yellow courtyard with marigold garlands and brass bowls',
      caption: 'Marigold morning',
      tag: 'The details',
    },
    {
      src: '/to-vivaan-aanya-wedding/images/couple/04.webp',
      alt: 'Vivaan and Aanya seated together beneath marigold garlands',
      caption: 'A quiet ritual',
      tag: 'Blessing',
    },
    {
      src: '/to-vivaan-aanya-wedding/images/12-couple-sunset-standing.webp',
      alt: 'Vivaan and Aanya standing together in the evening light',
      caption: 'The evening light',
      tag: 'Portrait',
    },
    {
      src: '/to-vivaan-aanya-wedding/images/04-mehendi-hands-lanterns.webp',
      alt: 'Bridal mehendi hands resting on a tray of rose petals under lanterns',
      caption: 'Henna & lantern light',
      tag: 'Mehendi',
    },
    {
      src: '/to-vivaan-aanya-wedding/images/couple/06.webp',
      alt: 'Vivaan and Aanya walking together as marigold petals fall',
      caption: 'Showers of blessing',
      tag: 'Forever',
    },
    {
      src: '/to-vivaan-aanya-wedding/images/11-reception-sofa-chandeliers.webp',
      alt: 'A gold-trimmed ivory sofa under chandeliers and soft ivory drapes',
      caption: 'An ivory evening',
      tag: 'Reception',
    },
    {
      src: '/to-vivaan-aanya-wedding/images/couple/03.webp',
      alt: 'Vivaan smiling as family apply haldi during the ceremony',
      caption: 'That laugh',
      tag: 'Haldi',
    },
    {
      src: '/to-vivaan-aanya-wedding/images/06-reception-floral-arch.webp',
      alt: 'A romantic floral arch in cream and blush roses',
      caption: 'The rose arch',
      tag: 'The garden',
    },
    {
      src: '/to-vivaan-aanya-wedding/images/couple/05.webp',
      alt: 'A brass thali with turmeric, kumkum and marigolds',
      caption: 'The haldi thali',
      tag: 'The details',
    },
  ],

  guestDefault: 'Dear Guest',
  copy: {
    heroNote: 'A garden, a promise, and all our favourite people.',
    scroll: 'Scroll to explore',
    invitation: 'The invitation',
    celebrations: 'The celebrations',
    gallery: 'The gallery',
    venue: 'The venue',
    rsvp: 'Kindly reply',
    finale: 'The beginning of always',
    share: 'Share the invitation',
    shareToast: 'Link copied. Thank you for sharing our day.',
    calendar: 'Add to calendar',
    allCalendar: 'Add all three celebrations',
    map: 'Open in Google Maps',
    whatsapp: 'Send our reply on WhatsApp',
    successYes: 'A place at our table is saved for you.',
    successNo: 'Your love and blessings mean the world to us.',
  },
}

export const primaryCalendarEvent = {
  id: 'wedding',
  name: 'Vivaan & Aanya · The Wedding',
  date: 'Saturday, 19 June 2027',
  time: '4:30 PM',
  venue: 'The Rose Garden · Euridge Manor',
  calendar: wedding.events[1].calendar,
}

export const galleryPhotos = wedding.gallery
