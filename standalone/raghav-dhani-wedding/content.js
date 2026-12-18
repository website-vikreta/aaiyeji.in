// South Indian Traditional Wedding Invite Copy & Details (Template — replace sample names/venues as needed)
window.C = {
  shaadi: '2027-12-12T08:30:00+05:30',
  whatsapp: '', // Add digits with country code (e.g. 9198XXXXXXXX) to direct RSVPs; empty opens WhatsApp contact picker
  hashtag: '#RaghavWedsDhani',
  siteUrl: '',  // Optional override for share links; defaults to location.href

  en: {
    // Intro Scroll Overlay
    shri: '॥ श्री गणेशाय नमः ॥',
    introTag: 'Wedding Invitation',
    groom: 'Raghav',
    bride: 'Dhani',
    introDate: 'Sunday, 12 December 2027',
    introTap: 'Tap anywhere to unroll',

    // Hero
    heroWeds: 'weds',
    scrollDown: 'Scroll down',

    // Ganesh Blessing Arch
    shlok: 'वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ।\nनिर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥',
    hostParents: 'Shri Sundaram Iyer & Smt. Lakshmi Sundaram',
    inviteLead: 'With the blessings of the Almighty, request the pleasure of your company at the wedding of their beloved children',
    groomParents: 'S/O Shri Sundaram Iyer & Smt. Lakshmi Sundaram',
    brideParents: 'D/O Shri Venkatraman Rao & Smt. Padma Rao',

    // Elders / Grandparents
    eldersEyebrow: 'With the blessings of',
    eldersTitle: 'The elders of the Iyer & Rao families',
    elders: [
      { names: 'Late Shri Subramanian Iyer & Smt. Meenakshi Iyer', role: 'Grandparents of Groom' },
      { names: 'Shri Raghavendra Rao & Late Smt. Sharada Rao', role: 'Grandparents of Bride' }
    ],

    // Countdown
    cdEyebrow: 'until we meet',
    cdTitle: 'Counting the days',
    cdSub: 'to The Muhurtham',
    cdLabels: ['Days', 'Hours', 'Minutes', 'Seconds'],

    // Good to Know
    gtkTitle: 'Good to Know',
    gtkWhenLabel: 'When',
    gtkWhenVal: 'Sunday, 12 December 2027 · 8:30 AM',
    gtkWhereLabel: 'Where',
    gtkWhereVal: 'Sri Kapaleeshwarar Mandapam, Mylapore, Chennai',
    gtkMap: 'https://maps.google.com/?q=Mylapore+Chennai',
    gtkDressLabel: 'Dress code',
    gtkDressVal: 'Kanjeevaram Silks, Veshti & Temple Gold',

    // Carved Temple Doors -> Our Story
    storyEyebrow: 'The story of',
    storyTitle: 'Raghav & Dhani',
    storyDrop: 'W',
    storyP1: 'e met on a monsoon morning in Mylapore, sharing filter kaapi under a temple portico while the rain danced over stone courtyards. One conversation turned into endless walks along Marina Beach, and somehow two worlds wove into one.',
    storyP2: 'Two years later, beneath the golden bells of dawn, Raghav asked the question that began our forever—and now we cannot wait to celebrate with the people we love most.',

    // Celebrations Header
    celebEyebrow: 'The auspicious days',
    celebTitle: 'Wedding Celebrations',
    celebLead: 'Save the dates and join us for every sacred ritual',

    events: [
      {
        key: 'nalangu',
        img: 'img/fn-nalangu.webp',
        date: 'Friday, 10 December 2027',
        title: 'Nalangu & Haldi',
        time: '10:00 AM – 1:00 PM',
        venue: 'Chettinad Courtyard',
        addr: 'Mylapore, Chennai',
        attire: 'Turmeric yellows & ivory cottons',
        desc: 'Playful blessings, fragrant turmeric, rosewater, and jasmine petals under morning sun.',
        map: 'https://maps.google.com/?q=Mylapore+Chennai'
      },
      {
        key: 'sangeet',
        img: 'img/fn-sangeet.webp',
        date: 'Saturday, 11 December 2027',
        title: 'Mehendi & Sangeet',
        time: '6:30 PM – late',
        venue: 'Banyan Terrace',
        addr: 'MRC Nagar, Chennai',
        attire: 'Emerald silks & festive gold',
        desc: 'An evening of henna, classical fusion, lantern light, and joyful family dances.',
        map: 'https://maps.google.com/?q=MRC+Nagar+Chennai'
      },
      {
        key: 'muhurtham',
        img: 'img/fn-muhurtham.webp',
        date: 'Sunday, 12 December 2027',
        title: 'Muhurtham',
        time: '8:30 AM',
        venue: 'Sri Kapaleeshwarar Mandapam',
        addr: 'Mylapore, Chennai',
        attire: 'Kanjeevaram silks & traditional veshti',
        desc: 'Sacred Vedic chants, nadaswaram melodies, and Mangalya Dharanam followed by traditional Sadhya.',
        timeline: [
          ['7:00 AM', 'Kashi Yatra & Oonjal'],
          ['8:30 AM', 'Mangalya Dharanam'],
          ['12:30 PM', 'Wedding Sadhya Feast']
        ],
        map: 'https://maps.google.com/?q=Mylapore+Chennai'
      },
      {
        key: 'reception',
        img: 'img/fn-reception.webp',
        date: 'Sunday, 12 December 2027',
        title: 'Reception',
        time: '7:30 PM onwards',
        venue: 'The Heritage Pavilion',
        addr: 'Boat Club Road, Chennai',
        attire: 'Evening silks & regal formals',
        desc: 'Starlit celebration, warm blessings, music, and dinner together.',
        map: 'https://maps.google.com/?q=Boat+Club+Road+Chennai'
      }
    ],

    // Gallery
    galEyebrow: 'moments we keep',
    galTitle: 'Our Gallery',
    photos: [
      { src: 'img/p1.webp', cap: 'The morning in Mylapore' },
      { src: 'img/p2.webp', cap: 'Golden hour by the coast' },
      { src: 'img/p3.webp', cap: 'Laughter in the courtyard' },
      { src: 'img/p4.webp', cap: 'Engagement blessings' },
      { src: 'img/p5.webp', cap: 'A quiet moment' },
      { src: 'img/p6.webp', cap: 'Forever begins' }
    ],

    // RSVP
    rsvpEyebrow: 'kindly reply',
    rsvpTitle: 'Will you join us?',
    rsvpLead: 'Kindly let us know by 15 November 2027',
    fName: 'Your Name',
    fNamePh: 'Full name',
    fAtt: 'Will you attend?',
    fOpts: [
      { val: 'yes', icon: '🪔', label: 'Joyfully accepts' },
      { val: 'maybe', icon: '✨', label: 'Might attend' },
      { val: 'no', icon: '🙏', label: 'Regretfully declines' }
    ],
    fPhone: 'Phone',
    fPhonePh: 'Contact number',
    fGuests: 'Guests',
    fEmail: 'Email',
    fEmailPh: 'you@example.com',
    fSong: 'Song requests for the Sangeet',
    fSongPh: 'A song you would love to dance to',
    fMsg: 'Message for the couple (optional)',
    fMsgPh: 'Send your blessings & wishes…',
    fSend: 'Send RSVP',

    // Hashtag & Thank You
    hashEyebrow: 'Our Wedding Hashtag',
    hashDesc: 'Tag every memory you capture, so we can cherish them all',
    hashCopy: 'Copy Hashtag',
    hashCopied: 'Copied!',
    thanksEyebrow: 'with love and gratitude',
    thanksTitle: 'Thank You',
    thanksLead: 'We cannot wait to celebrate this auspicious day with you.',
    shareLabel: 'Share this invitation',
    copyLink: 'Copy link',
    linkCopied: 'Link copied!',
    waShare: 'WhatsApp',
    emailShare: 'Email',
    smsShare: 'SMS',
    qrShare: 'QR code',
    nativeShare: 'Share'
  }
};
