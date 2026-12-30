import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowDown } from "lucide-react";
import { weddingConfig } from "../data/weddingConfig";
import Fireflies from "../components/Fireflies";
import PetalSystem from "../components/PetalSystem";

export default function Hero() {
  const sectionRef = useRef(null);
  const bgRef = useRef(null);
  const fgLeftRef = useRef(null);
  const fgRightRef = useRef(null);
  const textRef = useRef(null);
  const namesRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      if (prefersReduced) {
        gsap.set(
          [bgRef.current, fgLeftRef.current, fgRightRef.current, textRef.current],
          { opacity: 1, filter: "blur(0px)", y: 0, scale: 1 }
        );
        return;
      }

      gsap.set(bgRef.current, { opacity: 0, scale: 1.09 });
      gsap.set([fgLeftRef.current, fgRightRef.current], { opacity: 0 });
      gsap.set(textRef.current, { opacity: 0, y: 24 });
      gsap.set(namesRef.current, { filter: "blur(14px)", opacity: 0, scale: 0.96 });

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.to(bgRef.current, { opacity: 1, scale: 1.02, duration: 1.9 })
        .to(
          [fgLeftRef.current, fgRightRef.current],
          { opacity: 0.85, duration: 1.4, stagger: 0.15 },
          0.4
        )
        .to(textRef.current, { opacity: 1, y: 0, duration: 1.1 }, 0.7)
        .to(
          namesRef.current,
          { filter: "blur(0px)", opacity: 1, scale: 1, duration: 1.4 },
          0.95
        );
    }, sectionRef);

    const onMouseMove = (e) => {
      if (prefersReduced || window.innerWidth < 768) return;
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;

      gsap.to(bgRef.current, {
        x: nx * -16,
        y: ny * -10,
        duration: 1.1,
        ease: "power2.out",
      });
      gsap.to(fgLeftRef.current, {
        x: nx * -28,
        y: ny * -16,
        duration: 0.9,
        ease: "power2.out",
      });
      gsap.to(fgRightRef.current, {
        x: nx * -32,
        y: ny * -18,
        duration: 0.9,
        ease: "power2.out",
      });
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      ctx.revert();
    };
  }, []);

  const enterStory = () => {
    const el = document.getElementById("invitation");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-forestPrimary pt-20"
    >
      {/* Photorealistic Enchanted Forest Background */}
      <div
        ref={bgRef}
        className="absolute inset-[-4%] will-change-transform"
      >
        <img
          src="/to-aadhya-arjun-wedding/images/forest/hero-forest.webp"
          alt="Enchanted forest canopy"
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-forestPrimary/65 via-forestPrimary/40 to-forestPrimary/85" />
      </div>

      {/* Atmospheric Mist & Golden Sunbeam Layers */}
      <div className="animate-mist pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_75%,rgba(169,184,164,0.22),transparent_65%)]" />
      <div className="animate-sunbeam pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_52%_20%,rgba(198,166,107,0.24),transparent_55%)]" />

      {/* Foreground Botanical Depth Layers */}
      <img
        ref={fgLeftRef}
        src="/to-aadhya-arjun-wedding/images/flowers/fern-leaves.webp"
        alt=""
        className="pointer-events-none absolute -bottom-8 -left-16 z-20 w-56 opacity-75 sm:w-80 md:w-96"
      />
      <img
        ref={fgRightRef}
        src="/to-aadhya-arjun-wedding/images/flowers/white-lilies.webp"
        alt=""
        className="pointer-events-none absolute -bottom-8 -right-12 z-20 w-52 opacity-80 sm:w-72 md:w-88"
      />

      {/* Fireflies & Falling Petals */}
      <Fireflies count={22} className="absolute inset-0 z-20" />
      <PetalSystem count={16} className="absolute inset-0 z-20" />

      {/* Hero Typography */}
      <div
        ref={textRef}
        className="relative z-30 mx-auto max-w-3xl px-6 text-center"
      >
        <p className="inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.38em] text-gold sm:text-xs">
          <span className="h-px w-6 bg-gold/60" />
          {weddingConfig.hero.eyebrow}
          <span className="h-px w-6 bg-gold/60" />
        </p>

        <h1
          ref={namesRef}
          className="mt-5 font-cormorant text-6xl font-normal tracking-wide text-cream sm:text-7xl md:text-8xl"
        >
          <span className="block sm:inline">{weddingConfig.couple.bride}</span>
          <span className="mx-4 font-allura text-5xl text-gold sm:text-6xl md:text-7xl">
            &amp;
          </span>
          <span className="block sm:inline">{weddingConfig.couple.groom}</span>
        </h1>

        <p className="mt-5 text-xs font-medium uppercase tracking-[0.34em] text-mist sm:text-sm">
          {weddingConfig.hero.subtitle}
        </p>

        <p className="mt-3 font-playfair text-xl italic text-ivory sm:text-2xl">
          {weddingConfig.wedding.dateDisplay} &middot; {weddingConfig.venue.city}
        </p>

        <button
          type="button"
          onClick={enterStory}
          className="group mt-9 inline-flex items-center gap-3 rounded-full border border-gold/65 bg-forestSecondary/75 px-8 py-3.5 text-xs font-medium uppercase tracking-[0.26em] text-cream backdrop-blur-md transition-all duration-300 hover:border-gold hover:bg-gold hover:text-forestPrimary"
        >
          <span>{weddingConfig.hero.ctaLabel}</span>
          <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
        </button>
      </div>

      {/* Soft blend into Invitation */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-24 bg-gradient-to-t from-forestPrimary to-transparent" />
    </section>
  );
}
