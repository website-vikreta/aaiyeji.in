import type { StaticImageData } from "next/image";
import heroImg from "@/public/images/hero.webp";
import brideImg from "@/public/images/bride.webp";
import groomImg from "@/public/images/groom.webp";
import mandapImg from "@/public/images/mandap.webp";
import moodImg from "@/public/images/mood.webp";
import detailsImg from "@/public/images/details.webp";
import venueImg from "@/public/images/venue.webp";

export interface WeddingEvent {
  id: string;
  ticketCode: string;
  admitLabel: string;
  name: string;
  subtitle: string;
  dateLabel: string;
  timeLabel: string;
  venue: string;
  address: string;
  description: string;
  startIso: string;
  endIso: string;
  mapsUrl: string;
  backgroundKey: "mandap" | "mood";
}

export interface FilmFrame {
  id: string;
  frameNumber: string;
  caption: string;
  subcaption?: string;
  image?: StaticImageData;
  isSaveTheDate?: boolean;
  tiltDeg: number;
}

export interface GallerySlide {
  id: string;
  title: string;
  caption: string;
  image: StaticImageData;
}

export const SITE_CONFIG = {
  brand: {
    name: "Aaiyeji",
    tagline: "Made with love by Aaiyeji",
    blessing: "Dil se dil tak — may this premiere last a lifetime.",
  },

  meta: {
    title: "Riya & Arjun — Now Showing | Aaiyeji",
    description:
      "One Shaadi. Two Hearts. Zero Interval. Join Riya & Arjun in Pune on 20 November 2027 for a retro Bollywood wedding celebration.",
    themeColor: "#0D0A0F",
  },

  couple: {
    brideFirst: "Riya",
    brideFull: "Riya Deshmukh",
    brideParents: "Daughter of Meera & Rajesh Deshmukh",
    groomFirst: "Arjun",
    groomFull: "Arjun Malhotra",
    groomParents: "Son of Kavita & Vikram Malhotra",
    displayNames: "Riya & Arjun",
    connectorWord: "Weds",
    initials: "R & A",
    heroOverline: "Now Showing",
    heroTagline: "One Shaadi. Two Hearts. Zero Interval.",
    subTagline: "Coming soon to a mandap near you",
  },

  wedding: {
    dateDisplay: "20 November 2027",
    timeDisplay: "7:00 PM Onwards",
    city: "Pune, Maharashtra",
    saveTheDateTitle: "Save The Date",
    saveTheDateBody: "20 · 11 · 2027 — Pune",
    saveTheDateNote: "Block your calendar, bring your thumkas.",
  },

  splash: {
    presentLine: "Aaiyeji Talkies Presents",
    headline: "Our Love Story",
    subline: "A Retro Romance in Pune · 2027",
    buttonLabel: "Open the Curtains",
  },

  namesSection: {
    overline: "Starring In Lead Roles",
    title: "The Heroine & The Hero",
    blessingQuote:
      "Two families, one grand premiere, and a whole lot of pyaar, drama, and dhol.",
  },

  filmStrip: {
    overline: "Reel 01 · The Storyboard",
    title: "Scenes From Forever",
    hint: "Scroll to roll the reel",
    frames: [
      {
        id: "frame-1",
        frameNumber: "01A",
        caption: "Sangeet Spotlight",
        subcaption: "Velvet curtains, disco lights & full-on filmi moves",
        image: mandapImg,
        tiltDeg: -1.8,
      },
      {
        id: "frame-2",
        frameNumber: "02A",
        caption: "Sarso Ke Khet Vibes",
        subcaption: "Golden hour romance, Pune style",
        image: moodImg,
        tiltDeg: 1.5,
      },
      {
        id: "frame-3",
        frameNumber: "03A",
        caption: "Save The Date",
        subcaption: "20 November 2027 · Pune · Zero Interval",
        isSaveTheDate: true,
        tiltDeg: 0,
      },
      {
        id: "frame-4",
        frameNumber: "04A",
        caption: "Backstage Keepsakes",
        subcaption: "Clapperboards, pearl strands & golden tickets",
        image: detailsImg,
        tiltDeg: -1.4,
      },
      {
        id: "frame-5",
        frameNumber: "05A",
        caption: "The Grand Premiere",
        subcaption: "Candlelit letters & brass gramophone evenings",
        image: venueImg,
        tiltDeg: 1.8,
      },
    ] as FilmFrame[],
  },

  eventsSection: {
    overline: "Box Office Itinerary",
    title: "Showtimes & Passes",
    subtitle: "Keep your passes handy — every show starts on filmy time.",
    calendarBtnLabel: "Add to Calendar",
    directionsBtnLabel: "Directions",
  },

  events: [
    {
      id: "sangeet",
      ticketCode: "TKT-1911",
      admitLabel: "ADMIT TWO · SANGEET NIGHT",
      name: "Sangeet & Retro Disco",
      subtitle: "Lights, Camera, Thumka!",
      dateLabel: "Friday, 19 Nov 2027",
      timeLabel: "7:30 PM Onwards",
      venue: "Royal Velvet Ballroom, Koregaon Park",
      address: "Lane 7, Koregaon Park, Pune 411001",
      description:
        "Sequins, retro beats, and family performances under the disco ball. Dress code: Vintage Glam.",
      startIso: "20271119T140000Z",
      endIso: "20271119T183000Z",
      mapsUrl: "https://maps.google.com/?q=Koregaon+Park+Pune+Maharashtra",
      backgroundKey: "mandap",
    },
    {
      id: "haldi",
      ticketCode: "TKT-2011A",
      admitLabel: "ADMIT TWO · MATINEE SHOW",
      name: "Haldi & Phoolon Ki Holi",
      subtitle: "Mustard Gold & Marigold Rain",
      dateLabel: "Saturday, 20 Nov 2027",
      timeLabel: "10:30 AM – 1:30 PM",
      venue: "Sunlit Courtyard, The Heritage Lawns",
      address: "Bund Garden Road, Pune 411001",
      description:
        "Morning sunshine, dhol beats, and marigold petals. Dress code: Mustard Yellow & Pink.",
      startIso: "20271120T050000Z",
      endIso: "20271120T080000Z",
      mapsUrl: "https://maps.google.com/?q=Bund+Garden+Road+Pune+Maharashtra",
      backgroundKey: "mood",
    },
    {
      id: "shaadi",
      ticketCode: "TKT-2011B",
      admitLabel: "ADMIT TWO · GRAND PREMIERE",
      name: "Baraat & Shubh Vivah",
      subtitle: "The Main Feature",
      dateLabel: "Saturday, 20 Nov 2027",
      timeLabel: "6:30 PM Baraat · 8:00 PM Pheras",
      venue: "Grand Marquee Pavilion, The Heritage Lawns",
      address: "Bund Garden Road, Pune 411001",
      description:
        "A royal baraat procession followed by pheras under warm marquee lights and red roses.",
      startIso: "20271120T130000Z",
      endIso: "20271120T180000Z",
      mapsUrl: "https://maps.google.com/?q=Bund+Garden+Road+Pune+Maharashtra",
      backgroundKey: "mandap",
    },
  ] as WeddingEvent[],

  gallerySection: {
    overline: "Behind The Scenes",
    title: "The Filmy Moodboard",
    subtitle: "Swipe through the frames of our celebration",
    slides: [
      {
        id: "slide-details",
        title: "Clapperboard & Keepsakes",
        caption: "Red velvet, 8mm reels & golden passes",
        image: detailsImg,
      },
      {
        id: "slide-mood",
        title: "Golden Hour Romance",
        caption: "Windswept pink chiffon over mustard blooms",
        image: moodImg,
      },
      {
        id: "slide-venue",
        title: "Gramophone Evenings",
        caption: "Candlelit letters & classic vinyl melodies",
        image: venueImg,
      },
      {
        id: "slide-mandap",
        title: "Center Stage",
        caption: "Marigolds, velvet drapes & spotlight magic",
        image: mandapImg,
      },
    ] as GallerySlide[],
  },

  venue: {
    overline: "The Theatre",
    title: "The Heritage Lawns",
    addressLine1: "Bund Garden Road, Koregaon Park",
    addressLine2: "Pune, Maharashtra 411001",
    note: "Valet parking available at the Red Carpet Gate from 6:00 PM.",
    mapsUrl: "https://maps.google.com/?q=Bund+Garden+Road+Pune+Maharashtra",
    mapsEmbedUrl:
      "https://www.google.com/maps?q=Koregaon+Park,Pune,Maharashtra&output=embed",
    directionsLabel: "Get Directions",
  },

  rsvp: {
    overline: "Box Office",
    title: "Book Your Seats",
    subtitle:
      "Confirm your seats so we can keep the popcorn, mithai, and front-row love ready.",
    whatsappNumber: "919876543210",
    namePlaceholder: "Your Full Name",
    messagePlaceholder: "Song request, dietary note, or pyaar bhara message...",
    submitLabel: "Confirm Seats via WhatsApp",
    thankYouTitle: "Seats Reserved!",
    thankYouMessage:
      "Your golden ticket is locked in. See you on the red carpet in Pune!",
  },

  music: {
    title: "Retro Romantic Instrumental",
    // No licensed track is bundled; the control stays hidden until one is added.
    audioSrc: "",
  },

  images: {
    hero: heroImg,
    bride: brideImg,
    groom: groomImg,
    mandap: mandapImg,
    mood: moodImg,
    details: detailsImg,
    venue: venueImg,
  },
} as const;
