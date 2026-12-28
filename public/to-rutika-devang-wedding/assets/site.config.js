/**
 * Konkan Wedding Invitation · Rutika Dalvi & Devang Rane
 * All artwork & client photos are optimized to WebP in `img/web/`.
 */

export const SITE_CONFIG = {
  // Wedding Muhurat: Monday, 15 February 2027 at 11:21:00 IST
  weddingDateISO: "2027-02-15T11:21:00+05:30",
  weddingEndISO: "2027-02-15T15:30:00+05:30",

  calendar: {
    mr: {
      title: "शुभविवाह · ऋतिका दळवी आणि देवांग राणे",
      location: "केव्ह्ज काउंटी रिसॉर्ट (Caves County Resort)",
      description:
        "ऋतिका दळवी आणि देवांग राणे यांच्या शुभविवाहाचे सस्नेह निमंत्रण. मुहूर्त: सोमवार, १५ फेब्रुवारी २०२७, सकाळी ११:२१ वाजता. नकाशा: https://share.google/00DJr7L9Z0hvt1fSX",
    },
    en: {
      title: "Wedding · Rutika Dalvi & Devang Rane",
      location: "Caves County Resort",
      description:
        "You are warmly invited to the wedding of Rutika Dalvi and Devang Rane. Muhurat: Monday, 15 February 2027 at 11:21 AM. Maps: https://share.google/00DJr7L9Z0hvt1fSX",
    },
  },

  // WhatsApp RSVP number in international digits only (e.g. "919876543210").
  // Add the family's WhatsApp number here; empty string opens chat picker.
  rsvpPhone: "",
  rsvpCoupleMr: "ऋतिका आणि देवांग",
  rsvpCoupleEn: "Rutika & Devang",
  rsvpDeadlineMr: "१० फेब्रुवारी २०२७",
  rsvpDeadlineEn: "10 February 2027",

  // Background music shared by Marathi and English invitations (50% volume).
  musicSrc: "/to-rutika-devang-wedding/audio/niroop.mp3",
  maxVolume: 0.5,

  // Optimized WebP assets (paths relative to the site root)
  images: {
    doorLeft: "/to-rutika-devang-wedding/img/web/door-l.webp",
    doorRight: "/to-rutika-devang-wedding/img/web/door-r.webp",
    doorWideLeft: "/to-rutika-devang-wedding/img/web/door-wide-l.webp",
    doorWideRight: "/to-rutika-devang-wedding/img/web/door-wide-r.webp",

    heroBg: "/to-rutika-devang-wedding/img/web/hero-bg.webp",
    heroFrame: "/to-rutika-devang-wedding/img/web/hero-frame.webp",
    heroCouple: "/to-rutika-devang-wedding/img/web/hero-couple.webp",
    heroWide: "/to-rutika-devang-wedding/img/web/hero-wide.webp",

    coastVeranda: "/to-rutika-devang-wedding/img/web/coast-veranda.webp",
    coastVerandaMobile: "/to-rutika-devang-wedding/img/web/coast-veranda-mobile.webp",
    invitePortrait: "/to-rutika-devang-wedding/img/web/invite-portrait.webp",
    chiraTile: "/to-rutika-devang-wedding/img/web/chira-tile.webp",
    eventFrame: "/to-rutika-devang-wedding/img/web/event-frame.webp",

    sceneWadi: "/to-rutika-devang-wedding/img/web/scene-wadi.webp",
    sceneWadiMobile: "/to-rutika-devang-wedding/img/web/scene-wadi-mobile.webp",
    courtyardVenuesWide: "/to-rutika-devang-wedding/img/web/courtyard-venues-wide.webp",
    yardContinueWide: "/to-rutika-devang-wedding/img/web/yard-continue.webp",
    yardContinueMobile: "/to-rutika-devang-wedding/img/web/yard-continue-mobile.webp",
    ritualKnotWide: "/to-rutika-devang-wedding/img/web/ritual-knot-wide.webp",
    ritualKnotMobile: "/to-rutika-devang-wedding/img/web/ritual-knot-mobile.webp",

    venueReception: "/to-rutika-devang-wedding/img/web/venue-reception.webp",
    venueWedding: "/to-rutika-devang-wedding/img/web/venue-wedding.webp",

    tulsi: "/to-rutika-devang-wedding/img/web/tulsi.webp",
    palm: "/to-rutika-devang-wedding/img/web/palm-l.webp",
    palmRight: "/to-rutika-devang-wedding/img/web/palm-r.webp",
    courtyardBgWide: "/to-rutika-devang-wedding/img/web/courtyard-bg-wide.webp",
    courtyardBgMobile: "/to-rutika-devang-wedding/img/web/courtyard-bg-mobile.webp",
    toran: "/to-rutika-devang-wedding/img/web/toran.webp",
    chafaGarlandBorder: "/to-rutika-devang-wedding/img/web/chafa-garland-border.webp",
    headingVineL: "/to-rutika-devang-wedding/img/web/heading-vine-l.webp",
    headingVineR: "/to-rutika-devang-wedding/img/web/heading-vine-r.webp",
    samai: "/to-rutika-devang-wedding/img/web/samai.webp",
    bell: "/to-rutika-devang-wedding/img/web/bell.webp",
    lotusDivider: "/to-rutika-devang-wedding/img/web/lotus-divider.webp",
    khadiBoat: "/to-rutika-devang-wedding/img/web/khadi-boat.webp",
    swastikSeal: "/to-rutika-devang-wedding/img/web/swastik-seal.webp",
    seaWaterWide: "/to-rutika-devang-wedding/img/web/sea-water-wide.webp",
    seaWaterMobile: "/to-rutika-devang-wedding/img/web/sea-water-mobile.webp",
    beachFooterWide: "/to-rutika-devang-wedding/img/web/beach-footer-wide.webp",
    beachFooterMobile: "/to-rutika-devang-wedding/img/web/beach-footer-mobile.webp",
    rsvpRangoliBg: "/to-rutika-devang-wedding/img/web/rsvp-rangoli-bg.webp",
    rsvpRangoliFloorWide: "/to-rutika-devang-wedding/img/web/rsvp-rangoli-floor-wide.webp",
    rsvpRangoliFloorMobile: "/to-rutika-devang-wedding/img/web/rsvp-rangoli-floor-mobile.webp",

    // Real client photography
    bridePhoto: "/to-rutika-devang-wedding/img/web/bride.webp",
    brideLocation: "/to-rutika-devang-wedding/img/web/bride_location.webp",
    groomPhoto: "/to-rutika-devang-wedding/img/web/groom.webp",
    groomLocation: "/to-rutika-devang-wedding/img/web/groom_location.webp",
    togetherPhoto: "/to-rutika-devang-wedding/img/web/them_together.webp",
    extraPhoto1: "/to-rutika-devang-wedding/img/web/extra1.webp",
    extraPhoto2: "/to-rutika-devang-wedding/img/web/extra2.webp",
  },
};
