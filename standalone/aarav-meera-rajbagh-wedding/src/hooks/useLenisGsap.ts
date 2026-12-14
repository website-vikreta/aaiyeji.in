import { useEffect } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useLenisGsap(enabled: boolean) {
  useEffect(() => {
    if (!enabled) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      touchMultiplier: 1,
      wheelMultiplier: 0.95,
    });

    lenis.on('scroll', ScrollTrigger.update);
    const ticker = (time: number) => { lenis.raf(time * 1000); };
    gsap.ticker.add(ticker);
    gsap.ticker.lagSmoothing(0);

    // Gentle reveal animations for sections
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.reveal-on-scroll').forEach((el) => {
        gsap.fromTo(el, { autoAlpha: 0, y: 26 }, {
          autoAlpha: 1, y: 0, duration: 0.9, ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 85%', once: true },
        });
      });

      // A short pinned storytelling moment on the date scene (no hijack, short pin)
      const date = document.querySelector('#scene-date .scratch-wrap');
      if (date) {
        ScrollTrigger.create({
          trigger: '#scene-date',
          start: 'top top+=10%',
          end: '+=18%',
          pin: false, // keep gentle; no heavy pin to avoid hijack feel
          scrub: false,
        });
      }
    });

    const onResize = () => ScrollTrigger.refresh();
    window.addEventListener('resize', onResize);

    return () => {
      window.removeEventListener('resize', onResize);
      ctx.revert();
      gsap.ticker.remove(ticker);
      lenis.destroy();
    };
  }, [enabled]);
}
