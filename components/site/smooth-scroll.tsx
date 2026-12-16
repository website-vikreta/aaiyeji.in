"use client";

import { useEffect } from "react";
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
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || matchMedia("(max-width: 767px)").matches) return;
    const l = new Lenis({ lerp: 0.12, autoRaf: false, anchors: true }); // 0.12: smooth, but follows the wheel closely
    lenis = l;
    l.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => l.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      l.destroy();
      lenis = null;
    };
  }, []);
  return null;
}
