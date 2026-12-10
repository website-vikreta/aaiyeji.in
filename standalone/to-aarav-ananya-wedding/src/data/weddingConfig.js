import heroBg from '../assets/images/palace-gates.jpg';
import royalCourtyardImg from '../assets/images/hero-bg.jpg';
import closingWalkImg from '../assets/images/closing-couple.jpg';
import groomImg from '../assets/images/groom-aarav.jpg';
import brideImg from '../assets/images/bride-ananya.jpg';
import haldiImg from '../assets/images/event-haldi.jpg';
import mehendiImg from '../assets/images/event-mehendi.jpg';
import weddingImg from '../assets/images/event-wedding.jpg';
import receptionImg from '../assets/images/event-reception.jpg';
import venueImg from '../assets/images/venue-westin.jpg';
import menuFeastImg from '../assets/images/menu-feast.jpg';
import closingCoupleImg from '../assets/images/marble-mandap.jpg';
import continuousWeddingBg from '../assets/images/indian-wedding-bg.jpg';

/**
 * Centralized Wedding Configuration — Aarav & Ananya
 * Concise, information-rich configuration for Website Vikreta.
 */
export const weddingConfig = {
  images: {
    continuousBg: closingCoupleImg,
    palaceGates: heroBg,
    royalCourtyard: royalCourtyardImg,
    closingCouple: closingWalkImg,
    haldi: haldiImg,
    mehendi: mehendiImg,
    wedding: weddingImg,
    reception: receptionImg,
    venue: venueImg,
    feast: menuFeastImg,
    marbleMandap: closingCoupleImg,
  },

  brand: {
    blessingDevanagari: '॥ श्री गणेशाय नमः ॥',
    footerCredit: 'Website designed & developed by aaiyeji.in',
  },

  music: {
    title: 'Bole Chudiyan',
    src: '/music/bole-chudiyan.mp3',
  },

  gates: {
    inviteLine: 'Together with their families, invite you to celebrate their wedding.',
    coupleDisplay: 'AARAV & ANANYA',
    dateDisplay: '28 OCTOBER 2027 · PUNE, INDIA',
    venueLine: 'The Westin Pune Koregaon Park',
    ctaLabel: 'Join the Celebration',
    backdropImage: heroBg,
  },

  couple: {
    eyebrow: 'The Couple',
    title: 'Aarav & Ananya',
    groom: {
      name: 'Aarav Deshmukh',
      role: 'Son of Rajesh & Sunita Deshmukh',
      image: groomImg,
    },
    bride: {
      name: 'Ananya Kulkarni',
      role: 'Daughter of Milind & Kavita Kulkarni',
      image: brideImg,
    },
    story:
      'What began on early morning runs in Koregaon Park grew into a lifelong partnership. We look forward to celebrating four days of tradition, music, and joy with you in Pune.',
    highlights: [
      { label: 'First Met', value: 'Pune · 2023' },
      { label: 'Engaged', value: 'Sahyadris · 2025' },
      { label: 'Wedding', value: '28 October 2027' },
    ],
  },

  celebrations: {
    eyebrow: 'The Celebrations',
    title: 'Wedding Itinerary',
    diningNote:
      'Dining: Maharashtrian heritage flavours, tandoor specialities, fresh fruit & traditional mithai.',
    gardens: [
      {
        id: 'haldi',
        name: 'HALDI',
        gardenTitle: 'Morning Blessings',
        date: '26 October 2027',
        time: '10:00 AM onwards',
        venue: 'The Sunlit Courtyard, The Westin Pune',
        dressCode: 'Marigold Yellow & Ivory',
        description: 'Turmeric, rose petals, and an intimate morning with family.',
        paletteBg: '#FFF8DF',
        paletteAccent: '#9A6300',
        paletteBorder: '#E5C158',
        image: haldiImg,
      },
      {
        id: 'mehendi',
        name: 'MEHENDI & SANGEET',
        gardenTitle: 'Garden Stage & Tent',
        date: '27 October 2027',
        time: '3:00 PM onwards',
        venue: 'Emerald Lawn Stage & Tent, The Westin Pune',
        dressCode: 'Pastel Sage & Festive Indian',
        description: 'Afternoon henna artistry followed by music and Sangeet on the lawn stage.',
        paletteBg: '#EEF5EE',
        paletteAccent: '#214E3D',
        paletteBorder: '#8BB39A',
        image: mehendiImg,
      },
      {
        id: 'wedding',
        name: 'WEDDING CEREMONY',
        gardenTitle: 'Sacred Pheras',
        date: '28 October 2027',
        time: '7:00 PM onwards',
        venue: 'The Grand Mandap, The Westin Pune',
        dressCode: 'Traditional Indian',
        description: 'Vedic wedding ceremony beneath the mandap as our families unite.',
        paletteBg: '#FDFBF7',
        paletteAccent: '#8F6B29',
        paletteBorder: '#D8B979',
        image: weddingImg,
      },
      {
        id: 'reception',
        name: 'RECEPTION',
        gardenTitle: 'Black & White Evening',
        date: '29 October 2027',
        time: '7:30 PM onwards',
        venue: 'The Grand Reception Hall, The Westin Pune',
        dressCode: 'Classic Black & White',
        description: 'An evening in black and white with toasts, dinner, and celebration.',
        paletteBg: '#121212',
        paletteAccent: '#FFFFFF',
        paletteBorder: '#52525B',
        isMonochrome: true,
        image: receptionImg,
      },
    ],
  },

  venue: {
    eyebrow: 'Location & Travel',
    title: 'The Westin Pune Koregaon Park',
    name: 'The Westin Pune Koregaon Park',
    city: 'Pune, Maharashtra',
    address:
      '36/3-B, Koregaon Park Annexe, Mundhwa Road, Ghorpadi, Pune, Maharashtra 411001',
    image: venueImg,
    standardEmbedUrl:
      'https://maps.google.com/maps?q=The+Westin+Pune+Koregaon+Park,+Pune,+Maharashtra&t=&z=15&ie=UTF8&iwloc=&output=embed',
    satelliteEmbedUrl:
      'https://maps.google.com/maps?q=The+Westin+Pune+Koregaon+Park,+Pune,+Maharashtra&t=k&z=17&ie=UTF8&iwloc=&output=embed',
    directionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=The+Westin+Pune+Koregaon+Park,+Pune,+Maharashtra',
  },

  countdown: {
    targetDateISO: '2027-10-28T19:00:00+05:30',
    passedMessage: 'The Celebrations Have Begun!',
  },

  rsvp: {
    eyebrow: 'RSVP',
    title: 'Confirm Your Presence',
    storageKey: 'swarg_aarav_ananya_rsvp_v1',
    eventsList: [
      'Haldi (26 Oct)',
      'Mehendi & Sangeet (27 Oct)',
      'Wedding Ceremony (28 Oct)',
      'Reception (29 Oct)',
    ],
    dietaryOptions: [
      'Vegetarian (Traditional)',
      'Jain (No Onion-Garlic)',
      'High-Protein Vegetarian',
      'Vegan',
      'Gluten-Free',
    ],
    successHeadline: 'Your presence will make our celebration complete.',
  },

  finalScene: {
    lines: ['TWO HEARTS. ONE BEGINNING.'],
    couple: 'AARAV & ANANYA',
    date: '28.10.2027',
    blessingMessage:
      'With the blessings of our families, we look forward to celebrating with you in Pune.',
    backdropImage: closingCoupleImg,
  },
};
