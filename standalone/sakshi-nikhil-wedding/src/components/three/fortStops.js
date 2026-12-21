import * as THREE from 'three';

/**
 * Scroll-driven Steadicam journey stops inside the continuous 3D Gwalior Fort.
 * Evaluated through centripetal Catmull-Rom splines for silky-smooth, kink-free
 * camera velocity from the Royal Entrance all the way to the RSVP Heart Sanctuary.
 */
export const SCROLL_STOPS = [
  {
    id: 'gate',
    t: 0.0,
    en: 'Royal Entrance',
    hi: 'शाही प्रवेश द्वार',
    cam: [0, 6.2, 41.0],
    look: [0, 7.6, 18.0],
    mobileCam: [0, 6.8, 46.0],
    mobileLook: [0, 7.6, 18.0],
  },
  {
    id: 'gate-open',
    t: 0.11,
    en: 'Entering the Fort',
    hi: 'किले में प्रवेश',
    cam: [0, 5.4, 21.0],
    look: [0, 4.6, 5.0],
    mobileCam: [0, 5.8, 22.8],
    mobileLook: [0, 4.6, 5.0],
  },
  {
    id: 'courtyard',
    t: 0.20,
    en: 'Palace Courtyard',
    hi: 'राजकीय आंगन',
    cam: [0, 5.1, 13.6],
    look: [0, 3.6, 2.4],
    mobileCam: [0, 5.5, 15.2],
    mobileLook: [0, 3.6, 2.4],
  },
  {
    id: 'portrait-bride',
    t: 0.28,
    en: 'Bride Portrait',
    hi: 'वधू चित्र दीर्घा',
    cam: [-9.0, 4.7, 7.5],
    look: [-20.4, 4.6, 7.5],
    mobileCam: [-7.0, 4.7, 7.5],
    mobileLook: [-20.4, 4.6, 7.5],
  },
  {
    id: 'portrait-couple',
    t: 0.35,
    en: 'Couple Portrait',
    hi: 'वर-वधू चित्र दीर्घा',
    cam: [-8.2, 4.9, 0.0],
    look: [-20.4, 4.8, 0.0],
    mobileCam: [-6.4, 4.9, 0.0],
    mobileLook: [-20.4, 4.8, 0.0],
  },
  {
    id: 'portrait-groom',
    t: 0.42,
    en: 'Groom Portrait',
    hi: 'वर चित्र दीर्घा',
    cam: [-9.0, 4.7, -7.5],
    look: [-20.4, 4.6, -7.5],
    mobileCam: [-7.0, 4.7, -7.5],
    mobileLook: [-20.4, 4.6, -7.5],
  },
  // Smooth connecting courtyard arc: Groom Gallery -> Mehendi Alcove
  {
    id: 'gallery-passage',
    t: 0.46,
    en: 'Courtyard Passage',
    hi: 'आंगन गलियारा',
    cam: [-4.6, 5.8, -0.8],
    look: [2.5, 4.4, 5.2],
    mobileCam: [-4.0, 6.2, 0.2],
    mobileLook: [2.5, 4.4, 5.2],
  },
  {
    id: 'courtyard-cross',
    t: 0.51,
    en: 'Approaching Mehendi',
    hi: 'मेहंदी आंगन की ओर',
    cam: [3.4, 5.2, 7.6],
    look: [18.5, 4.3, 7.5],
    mobileCam: [2.6, 5.4, 7.8],
    mobileLook: [18.5, 4.3, 7.5],
  },
  {
    id: 'mehendi',
    t: 0.55,
    eventId: 'mehendi',
    en: 'Mehendi Alcove',
    hi: 'मेहंदी मंडप',
    cam: [8.8, 4.6, 7.5],
    look: [20.2, 4.4, 7.5],
    mobileCam: [6.8, 4.6, 7.5],
    mobileLook: [20.2, 4.4, 7.5],
  },
  {
    id: 'sangeet',
    t: 0.61,
    eventId: 'sangeet',
    en: 'Sangeet Pavilion',
    hi: 'संगीत मंडप',
    cam: [8.8, 4.5, 0.0],
    look: [20.2, 4.1, 0.0],
    mobileCam: [6.8, 4.5, 0.0],
    mobileLook: [20.2, 4.1, 0.0],
  },
  {
    id: 'haldi',
    t: 0.67,
    eventId: 'haldi',
    en: 'Haldi Courtyard',
    hi: 'हल्दी आंगन',
    cam: [8.8, 4.5, -7.5],
    look: [20.2, 4.1, -7.5],
    mobileCam: [6.8, 4.5, -7.5],
    mobileLook: [20.2, 4.1, -7.5],
  },
  // Smooth courtyard sweep: Haldi -> Grand Wedding Pavilion (zero random zoom!)
  {
    id: 'haldi-exit',
    t: 0.72,
    en: 'Leaving Haldi Courtyard',
    hi: 'विवाह मंडप की ओर',
    cam: [10.0, 6.0, 2.2],
    look: [5.5, 5.1, -9.2],
    mobileCam: [9.4, 6.5, 4.0],
    mobileLook: [4.8, 5.1, -9.2],
  },
  {
    id: 'mandap-approach',
    t: 0.76,
    en: 'Approaching Wedding Hall',
    hi: 'विवाह प्रांगण',
    cam: [4.2, 6.4, 9.0],
    look: [0.0, 5.2, -10.5],
    mobileCam: [3.8, 7.0, 12.6],
    mobileLook: [0.0, 5.2, -10.5],
  },
  // Complete Grand Wedding Pavilion framing (dais + all 8 pillars + canopy + golden finial!)
  {
    id: 'wedding',
    t: 0.80,
    eventId: 'wedding',
    en: 'Grand Wedding Pavilion',
    hi: 'भव्य विवाह मंडप',
    cam: [0, 6.4, 11.4],
    look: [0, 5.1, -10.5],
    mobileCam: [0, 7.2, 15.2],
    mobileLook: [0, 5.1, -10.5],
  },
  // Dedicated serene viewing window over the complete Mandap
  {
    id: 'wedding-view',
    t: 0.86,
    eventId: 'wedding',
    en: 'Grand Wedding Pavilion',
    hi: 'भव्य विवाह मंडप',
    cam: [0, 6.2, 10.2],
    look: [0, 5.0, -10.5],
    mobileCam: [0, 7.0, 14.0],
    mobileLook: [0, 5.0, -10.5],
  },
  // Graceful wide arc curving cleanly around the right side of the Mandap (zero clipping!)
  {
    id: 'mandap-curve',
    t: 0.895,
    en: 'Ceremonial Passage',
    hi: 'शाही गलियारा',
    cam: [7.8, 6.0, 1.5],
    look: [1.5, 5.1, -13.5],
    mobileCam: [7.8, 6.4, 2.5],
    mobileLook: [1.5, 5.1, -13.5],
  },
  {
    id: 'mandap-to-heart',
    t: 0.94,
    en: 'Approaching RSVP Heart',
    hi: 'निमंत्रण हृदय की ओर',
    cam: [8.6, 5.5, -16.8],
    look: [0, 5.1, -27.5],
    mobileCam: [8.4, 5.8, -16.2],
    mobileLook: [0, 5.1, -27.5],
  },
  {
    id: 'rsvp',
    t: 1.0,
    en: 'Royal RSVP Heart',
    hi: 'निमंत्रण उत्तर कक्ष',
    cam: [0, 5.3, -18.2],
    look: [0, 5.2, -28.0],
    mobileCam: [0, 5.5, -17.6],
    mobileLook: [0, 5.2, -28.0],
  },
];

// Primary quick-jump landmarks for the unobtrusive side navigation rail
export const LANDMARK_STOPS = SCROLL_STOPS.filter((s) =>
  [
    'gate',
    'courtyard',
    'portrait-couple',
    'mehendi',
    'sangeet',
    'haldi',
    'wedding',
    'rsvp',
  ].includes(s.id)
);

function buildCurve(key) {
  return new THREE.CatmullRomCurve3(
    SCROLL_STOPS.map((s) => new THREE.Vector3(...s[key])),
    false,
    'centripetal',
    0.5
  );
}

const DESKTOP_CAM_CURVE = buildCurve('cam');
const DESKTOP_LOOK_CURVE = buildCurve('look');
const MOBILE_CAM_CURVE = buildCurve('mobileCam');
const MOBILE_LOOK_CURVE = buildCurve('mobileLook');

// Maps normalized scroll progress (0..1) smoothly onto uniform spline parameter u (0..1)
function progressToSplineU(progress) {
  const n = SCROLL_STOPS.length - 1;
  const p = Math.max(0, Math.min(1, progress));
  for (let i = 0; i < n; i++) {
    const t0 = SCROLL_STOPS[i].t;
    const t1 = SCROLL_STOPS[i + 1].t;
    if (p >= t0 && p <= t1) {
      const local = (p - t0) / Math.max(t1 - t0, 0.0001);
      return (i + local) / n;
    }
  }
  return 1;
}

const _camOut = new THREE.Vector3();
const _lookOut = new THREE.Vector3();

export function interpolateStops(progress, isMobile = false) {
  const clamped = Math.max(0, Math.min(1, progress));
  const u = progressToSplineU(clamped);

  const camCurve = isMobile ? MOBILE_CAM_CURVE : DESKTOP_CAM_CURVE;
  const lookCurve = isMobile ? MOBILE_LOOK_CURVE : DESKTOP_LOOK_CURVE;

  camCurve.getPoint(u, _camOut);
  lookCurve.getPoint(u, _lookOut);

  let activeStop = SCROLL_STOPS[0];
  let bestDist = Infinity;
  for (let i = 0; i < SCROLL_STOPS.length; i++) {
    const d = Math.abs(clamped - SCROLL_STOPS[i].t);
    if (d < bestDist) {
      bestDist = d;
      activeStop = SCROLL_STOPS[i];
    }
  }

  return {
    cam: [_camOut.x, _camOut.y, _camOut.z],
    look: [_lookOut.x, _lookOut.y, _lookOut.z],
    activeStop,
  };
}
