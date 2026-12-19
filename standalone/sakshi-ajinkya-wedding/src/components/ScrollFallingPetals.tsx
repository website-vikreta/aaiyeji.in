import { motion, useReducedMotion } from 'framer-motion';
import { WEDDING_DATA } from '../data/weddingData';

interface NaturalPetal {
  id: number;
  left: string;
  size: number;
  asset: 'single' | 'cluster' | 'flipped';
  duration: number;
  delay: number;
  /** Horizontal drift waypoints in px for organic diagonal or gentle vertical fall */
  xWaypoints: number[];
  rotateStart: number;
  rotateEnd: number;
  maxOpacity: number;
  scale?: number;
  blur?: boolean;
}

/**
 * 16 naturally varied blush-pink watercolor lotus petals with distinct speeds,
 * delays, sizes, diagonal vs. near-vertical paths, and bi-directional rotation.
 * Continuous restrained loop — romantic & noticeable, never like confetti.
 */
const NATURAL_PETALS: NaturalPetal[] = [
  { id: 1, left: '6%', size: 28, asset: 'single', duration: 15, delay: 0, xWaypoints: [0, 26, 8, 34], rotateStart: -12, rotateEnd: 68, maxOpacity: 0.7 },
  { id: 2, left: '84%', size: 36, asset: 'cluster', duration: 18, delay: 2.2, xWaypoints: [0, -24, -6, -32], rotateStart: 14, rotateEnd: -54, maxOpacity: 0.62 },
  { id: 3, left: '22%', size: 20, asset: 'flipped', duration: 13, delay: 4.5, xWaypoints: [0, 10, -8, 12], rotateStart: 8, rotateEnd: 92, maxOpacity: 0.46, blur: true },
  { id: 4, left: '72%', size: 24, asset: 'single', duration: 16.5, delay: 1.1, xWaypoints: [0, -18, 6, -14], rotateStart: -20, rotateEnd: -88, maxOpacity: 0.58 },
  { id: 5, left: '12%', size: 42, asset: 'single', duration: 20, delay: 6.8, xWaypoints: [0, 32, 14, 42], rotateStart: -8, rotateEnd: 46, maxOpacity: 0.68, scale: 1.08 },
  { id: 6, left: '90%', size: 26, asset: 'flipped', duration: 14.5, delay: 3.4, xWaypoints: [0, -28, -12, -36], rotateStart: 18, rotateEnd: -72, maxOpacity: 0.66 },
  { id: 7, left: '44%', size: 18, asset: 'single', duration: 17.5, delay: 8.5, xWaypoints: [0, 12, -6, 8], rotateStart: -15, rotateEnd: 62, maxOpacity: 0.36, blur: true },
  { id: 8, left: '78%', size: 38, asset: 'cluster', duration: 19.5, delay: 5.7, xWaypoints: [0, -20, 4, -26], rotateStart: 10, rotateEnd: -48, maxOpacity: 0.6 },
  { id: 9, left: '4%', size: 24, asset: 'flipped', duration: 13.8, delay: 9.6, xWaypoints: [0, 18, 2, 22], rotateStart: 22, rotateEnd: 104, maxOpacity: 0.64 },
  { id: 10, left: '62%', size: 22, asset: 'single', duration: 16, delay: 11.2, xWaypoints: [0, -10, 6, -8], rotateStart: -24, rotateEnd: -96, maxOpacity: 0.44, blur: true },
  { id: 11, left: '88%', size: 44, asset: 'single', duration: 21, delay: 12.8, xWaypoints: [0, -34, -14, -40], rotateStart: 12, rotateEnd: -52, maxOpacity: 0.66, scale: 1.06 },
  { id: 12, left: '18%', size: 32, asset: 'cluster', duration: 17, delay: 7.4, xWaypoints: [0, 22, -4, 24], rotateStart: -16, rotateEnd: 58, maxOpacity: 0.56 },
  { id: 13, left: '34%', size: 20, asset: 'flipped', duration: 15.5, delay: 14.1, xWaypoints: [0, -8, 10, -4], rotateStart: 6, rotateEnd: 82, maxOpacity: 0.4 },
  { id: 14, left: '80%', size: 28, asset: 'single', duration: 14.2, delay: 10.4, xWaypoints: [0, -22, -4, -28], rotateStart: -14, rotateEnd: -76, maxOpacity: 0.64 },
  { id: 15, left: '9%', size: 26, asset: 'single', duration: 16.8, delay: 15.6, xWaypoints: [0, 14, -6, 18], rotateStart: -10, rotateEnd: 74, maxOpacity: 0.58 },
  { id: 16, left: '68%', size: 30, asset: 'flipped', duration: 18.2, delay: 13.2, xWaypoints: [0, -16, 8, -18], rotateStart: 16, rotateEnd: -64, maxOpacity: 0.54 },
];

/**
 * Natural, continuous falling watercolor lotus petals layered gently behind
 * interactive content (pointer-events-none, GPU transform + opacity only).
 * Automatically disabled when prefers-reduced-motion is enabled.
 */
export function ScrollFallingPetals() {
  const prefersReduced = useReducedMotion() ?? false;

  if (prefersReduced) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-y-0 left-1/2 z-[15] w-full max-w-[430px] -translate-x-1/2 overflow-hidden md:max-w-[460px]"
    >
      {NATURAL_PETALS.map((petal) => {
        const src =
          petal.asset === 'cluster'
            ? WEDDING_DATA.illustrations.lotusPetalsCluster
            : WEDDING_DATA.illustrations.lotusPetalSingle;

        return (
          <motion.img
            key={petal.id}
            src={src}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            initial={{
              y: '-10svh',
              x: petal.xWaypoints[0],
              rotate: petal.rotateStart,
              opacity: 0,
              scaleX: petal.asset === 'flipped' ? -1 : 1,
              scale: petal.scale ?? 1,
            }}
            animate={{
              y: ['-10svh', '108svh'],
              x: petal.xWaypoints,
              rotate: [petal.rotateStart, petal.rotateEnd],
              opacity: [0, petal.maxOpacity, petal.maxOpacity, 0],
            }}
            transition={{
              duration: petal.duration,
              delay: petal.delay,
              repeat: Infinity,
              ease: 'linear',
              times: [0, 0.12, 0.86, 1],
            }}
            style={{
              left: petal.left,
              width: `${petal.size}px`,
            }}
            className={`pointer-events-none absolute top-0 h-auto object-contain will-change-transform ${
              petal.blur ? 'blur-[0.6px]' : ''
            }`}
          />
        );
      })}
    </div>
  );
}
