import type { Transition } from 'framer-motion';

/** Editorial luxury easing curve: graceful departure, calm settle */
export const EASE_SILK: [number, number, number, number] = [0.22, 1, 0.36, 1];

/** Subtle tactile spring for interactive pills and lightbox transitions */
export const SPRING_SOFT: Transition = {
  type: 'spring',
  stiffness: 120,
  damping: 22,
  mass: 0.9,
};

/** Silky scroll-linked spring for useScroll + useTransform */
export const SPRING_SCROLL = {
  stiffness: 85,
  damping: 26,
  mass: 0.5,
} as const;

/** Reusable reveal viewport config */
export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.2,
} as const;

/** Reusable editorial fade-up transition helper */
export function editorialReveal(delay = 0, reduced = false) {
  return {
    initial: reduced ? { opacity: 0 } : { opacity: 0, y: 18 },
    whileInView: { opacity: 1, y: 0 },
    viewport: VIEWPORT_ONCE,
    transition: { duration: 0.8, delay, ease: EASE_SILK },
  };
}
