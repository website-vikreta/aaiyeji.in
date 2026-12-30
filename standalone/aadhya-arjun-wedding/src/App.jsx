import { Suspense, lazy, useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import Invitation from "./sections/Invitation";
import OurStory from "./sections/OurStory";
import Events from "./sections/Events";
import Venue from "./sections/Venue";
import RSVP from "./sections/RSVP";
import Finale from "./sections/Finale";

gsap.registerPlugin(ScrollTrigger);

const ForestScene = lazy(() => import("./scenes/ForestScene"));

export default function App() {
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.25,
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const raf = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-forestPrimary text-ivory">
      <Suspense fallback={null}>
        <ForestScene />
      </Suspense>

      <Navbar />

      <main>
        <Hero />
        <Invitation />
        <OurStory />
        <Events />
        <Venue />
        <RSVP />
        <Finale />
      </main>
    </div>
  );
}
