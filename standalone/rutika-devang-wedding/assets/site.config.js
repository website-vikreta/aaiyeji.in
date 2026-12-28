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

  // Optional background music path inside this folder (e.g. "audio/music.mp3").
  musicSrc: null,
  maxVolume: 0.5,

  // Optimized WebP assets (paths relative to the site root)
  images: {
    doorLeft: "img/web/door-l.webp",
    doorRight: "img/web/door-r.webp",
    doorWideLeft: "img/web/door-wide-l.webp",
    doorWideRight: "img/web/door-wide-r.webp",

    heroBg: "img/web/hero-bg.webp",
    heroFrame: "img/web/hero-frame.webp",
    heroCouple: "img/web/hero-couple.webp",
    heroWide: "img/web/hero-wide.webp",

    coastVeranda: "img/web/coast-veranda.webp",
    invitePortrait: "img/web/invite-portrait.webp",
    chiraTile: "img/web/chira-tile.webp",
    eventFrame: "img/web/event-frame.webp",

    sceneWadi: "img/web/scene-wadi.webp",
    sceneWadiMobile: "img/web/scene-wadi-mobile.webp",
    sceneCoast: "img/web/scene-coast.webp",
    sceneCoastMobile: "img/web/scene-coast-mobile.webp",

    venueReception: "img/web/venue-reception.webp",
    venueWedding: "img/web/venue-wedding.webp",

    tulsi: "img/web/tulsi.webp",
    palm: "img/web/palm-l.webp",
    palmRight: "img/web/palm-r.webp",
    courtyardBgWide: "img/web/courtyard-bg-wide.webp",
    courtyardBgMobile: "img/web/courtyard-bg-mobile.webp",
    toran: "img/web/toran.webp",
    samai: "img/web/samai.webp",
    bell: "img/web/bell.webp",
    lotusDivider: "img/web/lotus-divider.webp",
    khadiBoat: "img/web/khadi-boat.webp",
    swastikSeal: "img/web/swastik-seal.webp",
    seaWaterWide: "img/web/sea-water-wide.webp",
    seaWaterMobile: "img/web/sea-water-mobile.webp",
    rsvpRangoliBg: "img/web/rsvp-rangoli-bg.webp",

    // Real client photography
    bridePhoto: "img/web/bride.webp",
    brideLocation: "img/web/bride_location.webp",
    groomPhoto: "img/web/groom.webp",
    groomLocation: "img/web/groom_location.webp",
    togetherPhoto: "img/web/them_together.webp",
  },
};
