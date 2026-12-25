export interface CeremonyEvent {
  id: string;
  title: string;
  punjabiSubtitle: string;
  gurmukhi: string;
  dateLabel: string;
  timeLabel: string;
  venue: string;
  dressCode: string;
  accentColor: string;
  surfaceTint: string;
  photo: string;
  description: string;
  motif: 'marigold' | 'henna' | 'dhol' | 'kalash' | 'lantern';
}

export interface GalleryPhoto {
  src: string;
  title: string;
  chapter: string;
  orientation: 'landscape' | 'portrait';
}

export interface StoryMilestone {
  year: string;
  season: string;
  location: string;
  title: string;
  narrative: string;
  photo: string;
}

export const WEDDING_CONFIG = {
  groom: {
    firstName: 'Ranveer',
    fullName: 'Ranveer Singh Gill',
    parents: 'Son of Sardarni Harpreet Kaur & Sardar Vikramjit Singh Gill',
    city: 'Patiala',
    photo: '/to-ranveer-meher-wedding/photos/groom.webp',
    tagline: 'Heer da Ranjha · Royal Patiala',
  },
  bride: {
    firstName: 'Meher',
    fullName: 'Meher Kapoor',
    parents: 'Daughter of Smt. Nandini & Shri Rajeev Kapoor',
    city: 'Chandigarh',
    photo: '/to-ranveer-meher-wedding/photos/bride.webp',
    tagline: 'Chooda & Kalire · Chandigarh',
  },
  invocation: {
    gurmukhi: 'ੴ ਸਤਿਗੁਰ ਪ੍ਰਸਾਦਿ · ਸ਼ੁਭ ਵਿਆਹ',
    english: 'With the Blessings of Waheguru & Elders',
  },
  dateISO: '2027-02-21T11:30:00+05:30',
  dateRangeLabel: '19 – 21 February 2027',
  mainDateLabel: 'Sunday, 21 February 2027',
  muhuratLabel: '11:30 AM · Baradari Mandap',
  cityLabel: 'The Baradari Palace · Patiala, Punjab',
  venue: {
    name: 'The Baradari Heritage Palace',
    address: 'Baradari Gardens, Mall Road, Patiala, Punjab 147001',
    mapsUrl: 'https://maps.google.com/?q=Baradari+Gardens+Patiala+Punjab',
    coordinates: '30.3398° N, 76.3869° E',
  },
  rsvp: {
    whatsappNumber: '',
    deadline: '15 January 2027',
    hashtag: '#RanveerNuMeher',
  },
  heroPhoto: '/to-ranveer-meher-wedding/photos/hero-garden.webp',
  ceremonies: [
    {
      id: 'haldi',
      title: 'Haldi & Chooda',
      punjabiSubtitle: 'ਹਲਦੀ ਦੀ ਚਮਕ · Batna & Shagun',
      gurmukhi: 'ਹਲਦੀ',
      dateLabel: 'Friday, 19 Feb',
      timeLabel: '10:30 AM',
      venue: 'Aam Khas Bagh Courtyard',
      dressCode: 'Marigold Yellow & Mustard Silk',
      accentColor: '#F4A226',
      surfaceTint: 'rgba(244, 162, 38, 0.14)',
      photo: '/to-ranveer-meher-wedding/photos/haldi.webp',
      description:
        'Morning turmeric blessings beneath hanging marigold strings, laughter around brass urulis, and the sacred red-and-ivory bridal Chooda ceremony.',
      motif: 'marigold',
    },
    {
      id: 'mehendi',
      title: 'Mehendi & Boliyan',
      punjabiSubtitle: 'ਮਹਿੰਦੀ ਤੇ ਗਿੱਧਾ · Twilight Courtyard',
      gurmukhi: 'ਮਹਿੰਦੀ',
      dateLabel: 'Friday, 19 Feb',
      timeLabel: '5:30 PM',
      venue: 'Sheesh Mahal Verandah',
      dressCode: 'Peacock Emerald & Antique Rose',
      accentColor: '#137A63',
      surfaceTint: 'rgba(19, 122, 99, 0.14)',
      photo: '/to-ranveer-meher-wedding/photos/mehendi.webp',
      description:
        'Diyas along carved sandstone balconies, intricate Sojat henna patterns, folk Punjabi boliyan, and fresh mogra gajras under twilight.',
      motif: 'henna',
    },
    {
      id: 'sangeet',
      title: 'Sangeet & Cocktail',
      punjabiSubtitle: 'ਨੱਚਦੇ ਨੇ ਸਾਰੇ · Dhol & Darbar',
      gurmukhi: 'ਸੰਗੀਤ',
      dateLabel: 'Saturday, 20 Feb',
      timeLabel: '8:00 PM',
      venue: 'The Crystal Darbar Hall',
      dressCode: 'Rani Magenta, Velvet & Zardozi',
      accentColor: '#C81D5A',
      surfaceTint: 'rgba(200, 29, 90, 0.16)',
      photo: '/to-ranveer-meher-wedding/photos/sangeet.webp',
      description:
        'An electric night of live dhol beats, bhangra choreographies, crystal chandeliers, and celebratory toasts echoing through the Darbar Hall.',
      motif: 'dhol',
    },
    {
      id: 'phere',
      title: 'Baraat, Milni & Phere',
      punjabiSubtitle: 'ਸ਼ੁਭ ਵਿਆਹ · Sacred Vows',
      gurmukhi: 'ਸੱਤ ਫੇਰੇ',
      dateLabel: 'Sunday, 21 Feb',
      timeLabel: '10:00 AM Baraat · 11:30 AM Phere',
      venue: 'Baradari Sandstone Mandap',
      dressCode: 'Ivory, Blush & Royal Crimson',
      accentColor: '#9E1344',
      surfaceTint: 'rgba(158, 19, 68, 0.15)',
      photo: '/to-ranveer-meher-wedding/photos/pheras.webp',
      description:
        'Royal ghodi procession with booming dholis, warm family Milni embraces, floral Jaimala, and seven sacred vows around the ceremonial fire.',
      motif: 'kalash',
    },
    {
      id: 'reception',
      title: 'Grand Reception',
      punjabiSubtitle: 'ਜਸ਼ਨ-ਏ-ਬਹਾਰਾਂ · Champagne Banquet',
      gurmukhi: 'ਰਿਸੈਪਸ਼ਨ',
      dateLabel: 'Sunday, 21 Feb',
      timeLabel: '7:30 PM Onwards',
      venue: 'Royal Fountain Lawns',
      dressCode: 'Champagne Zari & Heritage Formal',
      accentColor: '#D4AF37',
      surfaceTint: 'rgba(212, 175, 55, 0.15)',
      photo: '/to-ranveer-meher-wedding/photos/reception.webp',
      description:
        'Candlelit sandstone arches, cascading rose garlands, heirloom Patiala hospitality, and a starry farewell banquet in the palace gardens.',
      motif: 'lantern',
    },
  ] as CeremonyEvent[],
  gallery: [
    {
      src: '/to-ranveer-meher-wedding/photos/hero-garden.webp',
      title: 'Golden Hour at Baradari',
      chapter: 'The Promise',
      orientation: 'landscape',
    },
    {
      src: '/to-ranveer-meher-wedding/photos/jharokha-couple.webp',
      title: 'Beneath the Sandstone Arch',
      chapter: 'Royal Portrait',
      orientation: 'portrait',
    },
    {
      src: '/to-ranveer-meher-wedding/photos/mehendi.webp',
      title: 'Diyas on the Verandah',
      chapter: 'Mehendi Dusk',
      orientation: 'portrait',
    },
    {
      src: '/to-ranveer-meher-wedding/photos/ceremony-arch.webp',
      title: 'Safa, Kalgi & Zardozi',
      chapter: 'Varmala Moment',
      orientation: 'portrait',
    },
    {
      src: '/to-ranveer-meher-wedding/photos/sangeet.webp',
      title: 'First Dance Under Chandeliers',
      chapter: 'Sangeet Night',
      orientation: 'landscape',
    },
    {
      src: '/to-ranveer-meher-wedding/photos/pheras.webp',
      title: 'Petals Over the Sacred Fire',
      chapter: 'Saath Phere',
      orientation: 'portrait',
    },
    {
      src: '/to-ranveer-meher-wedding/photos/haldi.webp',
      title: 'Marigolds & Turmeric Laughter',
      chapter: 'Haldi Morning',
      orientation: 'landscape',
    },
    {
      src: '/to-ranveer-meher-wedding/photos/reception.webp',
      title: 'Walking the Candlelit Aisle',
      chapter: 'Grand Reception',
      orientation: 'portrait',
    },
    {
      src: '/to-ranveer-meher-wedding/photos/bride.webp',
      title: 'Crimson Zardozi & Chooda',
      chapter: 'The Dulhan',
      orientation: 'portrait',
    },
  ] as GalleryPhoto[],
  initialBlessings: [
    {
      name: 'Chacha Jaswinder & Family',
      city: 'Amritsar',
      note: 'Rab rakha! Cannot wait to dance the bhangra till sunrise at Baradari!',
    },
    {
      name: 'Meera & Kabir Bhasin',
      city: 'New Delhi',
      note: 'Two golden souls made for each other. Saving the date & polishing our juttis!',
    },
    {
      name: 'Bua Ji & Phuphaji',
      city: 'Jalandhar',
      note: 'Dher saari badhaiyan! May Waheguru bless Ranveer & Meher with endless joy.',
    },
  ],
  storyTimeline: [
    {
      year: '2022',
      season: 'October · Chandigarh',
      location: 'Sector 17 Verandah',
      title: 'A Shared Umbrella & First Chai',
      narrative:
        'Two strangers reaching for the last copy of Amrita Pritam in an autumn downpour. What began as an umbrella shared over cardamom chai lingered into four hours of effortless conversation.',
      photo: '/to-ranveer-meher-wedding/photos/story-chandigarh.webp',
    },
    {
      year: '2023',
      season: 'December · Kasauli Hills',
      location: 'Pine Ridge Highway',
      title: 'Misty Roads & Old Punjabi Vinyls',
      narrative:
        'A spontaneous winter drive up into the hills with Jagjit Singh and folk boliyan humming on the stereo, where quiet laughter first felt unmistakably like home.',
      photo: '/to-ranveer-meher-wedding/photos/story-kasauli.webp',
    },
    {
      year: '2025',
      season: 'April · Amritsar',
      location: 'Harmandir Sahib',
      title: 'Dawn Prayers & Both Families',
      narrative:
        'Walking the cool marble parikrama at sunrise as morning light shimmered over the Sarovar, followed by warm embracing lunches where the Gill and Kapoor families became one.',
      photo: '/to-ranveer-meher-wedding/photos/story-amritsar.webp',
    },
    {
      year: '2026',
      season: 'January · Patiala',
      location: 'Baradari Courtyard',
      title: 'The Promise Under Candlelit Arches',
      narrative:
        'Amidst brass lanterns and winter jasmine, Ranveer knelt with an heirloom emerald ring and asked Meher for every season to come, answered with joyful tears and a whispered yes.',
      photo: '/to-ranveer-meher-wedding/photos/story-patiala.webp',
    },
    {
      year: '2027',
      season: 'February · Patiala',
      location: 'Baradari Sandstone Mandap',
      title: 'Saath Phere & Forever Begins',
      narrative:
        'Surrounded by blooming marigolds, resonant dhol beats, and the blessings of everyone we hold dear, we begin our forever beneath the Patiala sky.',
      photo: '/to-ranveer-meher-wedding/photos/ceremony-arch.webp',
    },
  ] as StoryMilestone[],
};
