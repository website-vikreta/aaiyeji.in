/**
 * Centralized asset registry for the Nitiraj & Pooja standalone invitation.
 * Uses Vite's BASE_URL so all assets resolve cleanly under /to-nitiraj-pooja-wedding/.
 */
const BASE = import.meta.env.BASE_URL;

export const MASTER_ASSETS = {
  joinedHands: `${BASE}assets/divine/radha-krishna-hands-watercolor.webp`,
  kadambaRadhaKrishna: `${BASE}assets/divine/radha-krishna-kadamba.webp`,
  peacockFeather: `${BASE}assets/divine/divine-peacock-feather.webp`,
  krishnaFlute: `${BASE}assets/divine/krishna-divine-flute.webp`,
  dwarkaVenueBackdrop: `${BASE}assets/divine/dwarka-master-desktop.webp`,
  floralCorner: `${BASE}assets/floral-corner.webp`,
  lotusDivider: `${BASE}assets/lotus-divider.webp`,
  backgroundMusic: `${BASE}assets/audio/radha-krishna-theme.mp3`,
  featherParts: {
    quillStem: `${BASE}assets/divine/feather-parts/concentric-1.webp`,
    leftWing: `${BASE}assets/divine/feather-parts/radial-1.webp`,
    bottomStemWing: `${BASE}assets/divine/feather-parts/radial-2.webp`,
    fullEye: `${BASE}assets/divine/feather-parts/radial-3.webp`,
    rightWing: `${BASE}assets/divine/feather-parts/radial-4.webp`,
  },
  events: {
    engagement: `${BASE}assets/event-engagement.webp`,
    haldi: `${BASE}assets/event-haldi.webp`,
    sangeet: `${BASE}assets/divine/krishna-divine-flute.webp`,
    vadic: `${BASE}assets/event-vadic.webp`,
    reception: `${BASE}assets/event-reception.webp`,
  },
} as const;
