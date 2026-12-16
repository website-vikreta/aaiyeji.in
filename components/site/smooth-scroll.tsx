"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

let lenis: Lenis | null = null;

/**
 * Back to the top of the page with the same smooth scroll as the rest of the site,
 * and a clean URL ("/", not "/#top"). Used by the logo and the back-to-top button.
 */
export function scrollToTop() {
  if (lenis) lenis.scrollTo(0);
  else window.scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  if (location.hash) history.replaceState(history.state, "", location.pathname + location.search);
}

/** Lenis inertia scrolling, driven by GSAP's ticker so ScrollTrigger scenes stay in lockstep. */
export function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    const hashTarget = () =>
      location.hash ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null;
    // Always snap cleanly to top on route entry unless landing on a #section hash (native html smooth-scroll can leave scroll mid-flight when Lenis attaches).
    if (!location.hash) window.scrollTo({ top: 0, behavior: "instant" });
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || matchMedia("(max-width: 767px)").matches) {
      const target = hashTarget();
      const raf = requestAnimationFrame(() => (target ? target.scrollIntoView() : window.scrollTo({ top: 0, behavior: "instant" })));
      return () => cancelAnimationFrame(raf);
    }
    const l = new Lenis({ lerp: 0.12, autoRaf: false, anchors: true }); // 0.12: smooth, but follows the wheel closely
    lenis = l;
    l.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => l.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    const target = hashTarget();
    // Lenis cuts off native scroll-behavior: smooth mid-flight when landing on /#section; complete it cleanly.
    const raf = target
      ? requestAnimationFrame(() => l.scrollTo(target))
      : requestAnimationFrame(() => l.scrollTo(0, { immediate: true }));
    return () => {
      cancelAnimationFrame(raf);
      gsap.ticker.remove(tick);
      l.destroy();
      lenis = null;
    };
  }, [pathname]);
  return null;
}
