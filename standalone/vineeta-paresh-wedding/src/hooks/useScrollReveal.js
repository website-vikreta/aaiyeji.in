import { useEffect, useRef } from 'react';

/**
 * Custom hook that attaches an IntersectionObserver to reveal elements
 * smoothly when entering the viewport from either scroll direction.
 *
 * @param {Object} [options] - Optional IntersectionObserver overrides.
 * @param {number} [options.threshold=0.15] - Visibility threshold.
 * @param {boolean} [options.once=false] - Whether to unobserve after first reveal.
 * @returns {import('react').MutableRefObject<HTMLElement | null>}
 */
export function useScrollReveal(options = {}) {
  const elementRef = useRef(null);
  const {
    threshold = 0.15,
    root = null,
    rootMargin = '0px 0px -40px 0px',
    once = false,
  } = options;

  useEffect(() => {
    const element = elementRef.current;
    if (!element) {
      return undefined;
    }

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      element.classList.add('revealed');
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            if (once) {
              observer.unobserve(entry.target);
            }
          } else if (!once) {
            entry.target.classList.remove('revealed');
          }
        });
      },
      {
        threshold,
        root,
        rootMargin,
      }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [threshold, root, rootMargin, once]);

  return elementRef;
}

export default useScrollReveal;
