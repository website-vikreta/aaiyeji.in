export interface JournalMemory {
  id: string;
  stamp: string;
  location: string;
  date: string;
  title: string;
  note: string;
  image: string;
  imageAlt: string;
  rotation: string;
}

export interface ItineraryStop {
  id: string;
  stopNo: string;
  name: string;
  subtitle: string;
  date: string;
  time: string;
  venue: string;
  address: string;
  dressCode: string;
  description: string;
  image: string;
  mapX: number;
  mapY: number;
  mapsUrl: string;
  isoStart: string;
  isoEnd: string;
}

export interface FilmStill {
  id: string;
  timecode: string;
  src: string;
  alt: string;
  subtitle: string;
  size: 'wide' | 'tall' | 'medium';
}

export const EXPEDITION_DATA = {
  couple: {
    bride: 'Kiara Malhotra',
    groom: 'Rohan Kapoor',
    brideFirst: 'Kiara',
    groomFirst: 'Rohan',
    families: 'The Malhotra & Kapoor Families',
    weddingDate: '21 February 2027',
    targetDateIso: '2027-02-21T18:30:00+05:30',
    city: 'Jaipur, Rajasthan',
  },

  postcard: {
    header: 'A POSTCARD FROM JAIPUR',
    subhead: 'A royal celebration awaits...',
    postmark: 'PINK CITY · RAJASTHAN · 21 FEB 2027',
    ctaLabel: 'Open Postcard',
    backNote:
      'Pack your brightest smiles, comfortable dancing shoes, and a fondness for Jaipur sunsets. We cannot wait to welcome you to our favourite city.',
  },

  journalMemories: [
    {
      id: 'mem-1',
      stamp: 'MUMBAI · PAGE 01',
      location: 'Bandra West',
      date: 'October 2023',
      title: 'Two Cups of Masala Chai',
      note: '“A five-minute coffee turned into three hours of stories, shared playlists, and a wax-sealed promise to meet again.”',
      image: '/invite/kiara-rohan-jaipur-wedding/images/story-letters.jpg',
      imageAlt: 'Two brass cups of tea beside a wax-sealed letter',
      rotation: '-rotate-2',
    },
    {
      id: 'mem-2',
      stamp: 'JAIPUR · PAGE 02',
      location: 'Rambagh Gardens',
      date: 'March 2025',
      title: 'Springtime in the Pink City',
      note: '“Walking through sandstone courtyards with blush blooms in hand—we knew right then this city held our forever.”',
      image: '/invite/kiara-rohan-jaipur-wedding/images/story-bouquet.jpg',
      imageAlt: 'Blush rose and sage eucalyptus bouquet',
      rotation: 'rotate-2',
    },
    {
      id: 'mem-3',
      stamp: 'EXPEDITION · PAGE 03',
      location: 'Amer Foothills',
      date: 'February 2027',
      title: 'Garlands of Crimson & Jasmine',
      note: '“Now we gather our dearest people for four days of music, marigolds, and magic.”',
      image: '/invite/kiara-rohan-jaipur-wedding/images/story-varmala.jpg',
      imageAlt: 'Crimson rose and jasmine wedding varmala garlands',
      rotation: '-rotate-1',
    },
  ] as JournalMemory[],

  itinerary: [
    {
      id: 'mehendi',
      stopNo: 'STOP 01',
      name: 'MEHENDI',
      subtitle: 'The Garden Courtyard',
      date: '19 February 2027',
      time: '4:00 PM onwards',
      venue: 'Suryagarh Botanical Lawn',
      address: 'Bhawani Singh Road, Jaipur 302005',
      dressCode: 'Jaipuri Green & Botanical Prints',
      description:
        'A lush botanical afternoon of intricate henna, folk melodies, and rose-water refreshments under sage canopies.',
      image: '/invite/kiara-rohan-jaipur-wedding/images/event-mehendi.jpg',
      mapX: 16,
      mapY: 62,
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Rambagh+Jaipur+Rajasthan',
      isoStart: '20270219T160000',
      isoEnd: '20270219T200000',
    },
    {
      id: 'haldi',
      stopNo: 'STOP 02',
      name: 'HALDI',
      subtitle: 'The Sunshine Courtyard',
      date: '20 February 2027',
      time: '10:30 AM onwards',
      venue: 'The Jharokha Sun Terrace',
      address: 'Amer Fort Road, Jaipur 302002',
      dressCode: 'Warm Ivory & Marigold Yellow',
      description:
        'Sunlit sandstone arches, cascading marigold strings, turmeric blessings, and joyful morning laughter.',
      image: '/invite/kiara-rohan-jaipur-wedding/images/event-haldi.jpg',
      mapX: 36,
      mapY: 32,
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Amer+Road+Jaipur+Rajasthan',
      isoStart: '20270220T103000',
      isoEnd: '20270220T133000',
    },
    {
      id: 'sangeet',
      stopNo: 'STOP 03',
      name: 'SANGEET',
      subtitle: 'The Royal Mehfil',
      date: '20 February 2027',
      time: '7:30 PM onwards',
      venue: 'Sheesh Mahal Amphitheatre',
      address: 'Civil Lines, Jaipur 302006',
      dressCode: 'Dusty Rose & Deep Forest',
      description:
        'An electric evening of vintage Bollywood rhythms, glowing brass lanterns, and dancing beneath the desert stars.',
      image: '/invite/kiara-rohan-jaipur-wedding/images/event-sangeet.jpg',
      mapX: 56,
      mapY: 68,
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Civil+Lines+Jaipur+Rajasthan',
      isoStart: '20270220T193000',
      isoEnd: '20270220T235900',
    },
    {
      id: 'wedding',
      stopNo: 'STOP 04',
      name: 'WEDDING',
      subtitle: 'The Grand Palace',
      date: '21 February 2027',
      time: '6:30 PM onwards',
      venue: 'City Palace Pink Courtyard',
      address: 'Jaleb Chowk, Jaipur 302002',
      dressCode: 'Traditional Royal Rajasthani',
      description:
        'Sacred pheras at twilight inside Jaipur’s iconic pink sandstone courtyard, surrounded by roses and candlelight.',
      image: '/invite/kiara-rohan-jaipur-wedding/images/event-wedding.jpg',
      mapX: 74,
      mapY: 36,
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=City+Palace+Jaipur+Rajasthan',
      isoStart: '20270221T183000',
      isoEnd: '20270221T223000',
    },
    {
      id: 'reception',
      stopNo: 'STOP 05',
      name: 'RECEPTION',
      subtitle: 'The Celebration',
      date: '22 February 2027',
      time: '8:00 PM onwards',
      venue: 'The Fountain Garden Pavilion',
      address: 'Bhawani Singh Road, Jaipur 302005',
      dressCode: 'Blush Pink & Antique Gold Elegance',
      description:
        'Our grand finale supper beside lotus fountains with live sitar-jazz, toasts, and a final dance.',
      image: '/invite/kiara-rohan-jaipur-wedding/images/event-reception.jpg',
      mapX: 89,
      mapY: 60,
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Rambagh+Palace+Jaipur+Rajasthan',
      isoStart: '20270222T200000',
      isoEnd: '20270222T235900',
    },
  ] as ItineraryStop[],

  citySection: {
    eyebrow: 'DISPATCH FROM THE PINK CITY',
    heading: 'Jaipur — The City That Sets The Scene',
    copy: 'From the honeycomb breeze-windows of Hawa Mahal to hand-block printed cottons and cobalt-blue pottery, Jaipur is not just our venue—it is the living canvas of our celebration.',
    highlights: [
      { title: 'Hawa Mahal Lattice', detail: '953 carved jharokha windows catching the morning breeze.' },
      { title: 'Jaipur Blue Pottery', detail: 'Hand-painted floral motifs in cobalt, sage, and ivory.' },
      { title: 'Block-Printed Textiles', detail: 'Sanganer & Bagru botanical stamps pressed by hand.' },
    ],
  },

  filmGallery: [
    {
      id: 'f1',
      timecode: '00:12:08',
      src: '/invite/kiara-rohan-jaipur-wedding/images/venue-palace.jpg',
      alt: 'Jaipur palace courtyard at sunset',
      subtitle: '“Scene I — The sun dips behind sandstone domes.”',
      size: 'wide',
    },
    {
      id: 'f2',
      timecode: '00:24:19',
      src: '/invite/kiara-rohan-jaipur-wedding/images/story-bouquet.jpg',
      alt: 'Blush roses and sage eucalyptus',
      subtitle: '“Blush petals & morning dew.”',
      size: 'tall',
    },
    {
      id: 'f3',
      timecode: '00:41:55',
      src: '/invite/kiara-rohan-jaipur-wedding/images/event-mehendi.jpg',
      alt: 'Botanical courtyard',
      subtitle: '“Afternoon songs in the garden.”',
      size: 'medium',
    },
    {
      id: 'f4',
      timecode: '01:03:11',
      src: '/invite/kiara-rohan-jaipur-wedding/images/jaipur-peacocks.jpg',
      alt: 'Peacocks beside a lotus fountain',
      subtitle: '“Two peacocks by the lotus pool.”',
      size: 'wide',
    },
    {
      id: 'f5',
      timecode: '01:18:40',
      src: '/invite/kiara-rohan-jaipur-wedding/images/event-wedding.jpg',
      alt: 'Floral wedding mandap',
      subtitle: '“Sacred promises under roses.”',
      size: 'tall',
    },
    {
      id: 'f6',
      timecode: '01:32:04',
      src: '/invite/kiara-rohan-jaipur-wedding/images/story-letters.jpg',
      alt: 'Brass tea cups and sealed letter',
      subtitle: '“Still warm from our first conversation.”',
      size: 'medium',
    },
  ] as FilmStill[],

  ticket: {
    ticketNo: 'NO. 2102-2027',
    origin: 'YOUR CITY',
    destination: 'JAIPUR (JAI)',
    venue: 'City Palace Pink Courtyard',
    address: 'Jaleb Chowk, Jaipur, Rajasthan 302002',
    date: '21 FEBRUARY 2027',
    time: '6:30 PM IST',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=City+Palace+Jaipur+Rajasthan',
    isoStart: '20270221T183000',
    isoEnd: '20270221T223000',
  },

  closing: {
    quote: 'Every journey has a destination. Ours is forever.',
    names: 'KIARA & ROHAN',
    date: '21 FEBRUARY 2027',
    stampText: 'JAIPUR · FOREVER BOUND',
  },
};
