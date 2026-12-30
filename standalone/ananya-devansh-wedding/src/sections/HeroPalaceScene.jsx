import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowDown } from "lucide-react";
import { weddingData } from "../data/weddingData";
import PetalRain from "../components/PetalRain";

export default function HeroPalaceScene() {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const gardenRef = useRef(null);
  const palaceRef = useRef(null);
  const treesRef = useRef(null);
  const coupleRef = useRef(null);
  const cloudsRef = useRef([]);
  const birdsRef = useRef([]);
  const textRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      if (prefersReduced) {
        gsap.set(
          [
            gardenRef.current,
            palaceRef.current,
            treesRef.current,
            coupleRef.current,
            textRef.current,
            ...cloudsRef.current,
            ...birdsRef.current,
          ],
          { opacity: 1, scale: 1, x: 0, y: 0 }
        );
        return;
      }

      // Initial states for cinematic opening sequence
      gsap.set(gardenRef.current, { opacity: 0, scale: 1.08 });
      gsap.set(palaceRef.current, { opacity: 0, scale: 1.06, y: 24 });
      gsap.set(treesRef.current, { opacity: 0, scale: 1.12 });
      gsap.set(coupleRef.current, { opacity: 0, y: 36, scale: 0.96 });
      gsap.set(textRef.current, { opacity: 0, y: 24 });
      gsap.set(cloudsRef.current, { opacity: 0, x: -30 });
      gsap.set(birdsRef.current, { opacity: 0, x: -40, y: 12 });

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      // 1-2. Blush sky -> Clouds slowly move into view
      tl.to(cloudsRef.current, {
        opacity: 0.92,
        x: 0,
        duration: 1.5,
        stagger: 0.16,
      })
        // 3. Garden & Jaipur palace reveal with subtle camera push-in
        .to(
          gardenRef.current,
          { opacity: 0.95, scale: 1.01, duration: 1.8 },
          0.2
        )
        .to(
          palaceRef.current,
          { opacity: 1, scale: 1.0, y: 0, duration: 1.8 },
          0.35
        )
        // 4. Flowering branches enter gently
        .to(
          treesRef.current,
          { opacity: 1, scale: 1, duration: 1.5 },
          0.7
        )
        // 5. Birds fly into the sky
        .to(
          birdsRef.current,
          {
            opacity: 0.95,
            x: 0,
            y: 0,
            duration: 1.6,
            stagger: 0.15,
          },
          0.85
        )
        // 7. Wedding couple appears near palace entrance
        .to(
          coupleRef.current,
          { opacity: 1, y: 0, scale: 1, duration: 1.35 },
          1.05
        )
        // 8. Central wedding typography fades in
        .to(
          textRef.current,
          { opacity: 1, y: 0, duration: 1.2 },
          1.25
        );

      // Subtle continuous camera push-in breathing
      gsap.to(stageRef.current, {
        scale: 1.03,
        duration: 14,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      // Independent bird flight drift
      birdsRef.current.forEach((bird, idx) => {
        if (!bird) return;
        gsap.to(bird, {
          x: idx % 2 === 0 ? 34 : -28,
          y: idx % 2 === 0 ? -14 : 10,
          duration: 7 + idx * 1.4,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      });
    }, sectionRef);

    // Desktop mouse-based 2.5D parallax
    const handleMouseMove = (e) => {
      if (prefersReduced || window.innerWidth < 768) return;
      const nx = (e.clientX / window.innerWidth - 0.5) * 2; // -1..1
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;

      gsap.to(gardenRef.current, {
        x: nx * -10,
        y: ny * -6,
        duration: 1.1,
        ease: "power2.out",
      });
      gsap.to(palaceRef.current, {
        x: nx * -20,
        y: ny * -12,
        rotateY: nx * 1.4,
        rotateX: -ny * 1.0,
        duration: 1.0,
        ease: "power2.out",
      });
      gsap.to(coupleRef.current, {
        x: nx * -28,
        y: ny * -14,
        duration: 0.9,
        ease: "power2.out",
      });
      gsap.to(treesRef.current, {
        x: nx * -38,
        y: ny * -18,
        duration: 0.85,
        ease: "power2.out",
      });
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      ctx.revert();
    };
  }, []);

  const scrollToStory = () => {
    const el = document.getElementById("our-story");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={sectionRef}
      id="welcome"
      className="perspective-stage relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-gradient-to-b from-blush via-[#F2DBD5] to-ivory"
    >
      {/* 2.5D / 3D Parallax World Container */}
      <div
        ref={stageRef}
        className="preserve-3d absolute inset-0 h-full w-full overflow-hidden will-change-transform"
      >
        {/* Layer 1: Far Garden Landscape */}
        <div
          ref={gardenRef}
          className="absolute inset-[-4%] will-change-transform"
          style={{ transform: "translateZ(-80px)" }}
        >
          <img
            src="/to-ananya-devansh-wedding/assets/scenes/garden-landscape.webp"
            alt="Aravalli garden horizon"
            className="h-full w-full object-cover object-bottom opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-blush/65 via-blush/20 to-transparent" />
        </div>

        {/* Layer 2: Drifting Clouds & Stars */}
        <img
          ref={(el) => (cloudsRef.current[0] = el)}
          src="/to-ananya-devansh-wedding/assets/sprites/clouds/clouds-1.webp"
          alt=""
          onError={(e) => (e.currentTarget.style.display = "none")}
          className="animate-float-slow pointer-events-none absolute left-[4%] top-[5%] w-40 opacity-80 sm:w-64 md:w-80"
        />
        <img
          ref={(el) => (cloudsRef.current[1] = el)}
          src="/to-ananya-devansh-wedding/assets/sprites/clouds/clouds-2.webp"
          alt=""
          onError={(e) => (e.currentTarget.style.display = "none")}
          className="animate-float-reverse pointer-events-none absolute right-[6%] top-[7%] w-36 opacity-80 sm:w-60 md:w-72"
        />
        <img
          ref={(el) => (cloudsRef.current[2] = el)}
          src="/to-ananya-devansh-wedding/assets/sprites/clouds/clouds-3.webp"
          alt=""
          onError={(e) => (e.currentTarget.style.display = "none")}
          className="animate-float-slow pointer-events-none absolute left-[38%] top-[3%] hidden w-44 opacity-70 md:block"
        />

        {/* Layer 3: Midground Jaipur Palace */}
        <div
          ref={palaceRef}
          className="preserve-3d absolute inset-x-0 bottom-0 h-[78vh] sm:h-[84vh] md:h-[90vh] will-change-transform [mask-image:linear-gradient(to_bottom,transparent_0%,black_14%,black_100%)]"
        >
          <img
            src="/to-ananya-devansh-wedding/assets/scenes/jaipur-palace.webp"
            alt="Illustrated Jaipur Royal Palace"
            className="h-full w-full object-cover object-bottom"
          />
          {/* Soft blush-ivory mist behind central typography for effortless readability */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_42%,rgba(247,238,229,0.78)_0%,rgba(235,203,198,0.38)_44%,transparent_75%)]" />
        </div>

        {/* Layer 4: Flying Birds & Butterflies */}
        <img
          ref={(el) => (birdsRef.current[0] = el)}
          src="/to-ananya-devansh-wedding/assets/sprites/birds/birds-1.webp"
          alt=""
          onError={(e) => (e.currentTarget.style.display = "none")}
          className="pointer-events-none absolute left-[12%] top-[19%] w-16 sm:w-24 md:w-28"
        />
        <img
          ref={(el) => (birdsRef.current[1] = el)}
          src="/to-ananya-devansh-wedding/assets/sprites/birds/birds-2.webp"
          alt=""
          onError={(e) => (e.currentTarget.style.display = "none")}
          className="pointer-events-none absolute right-[15%] top-[16%] w-14 sm:w-20 md:w-24"
        />
        <img
          ref={(el) => (birdsRef.current[2] = el)}
          src="/to-ananya-devansh-wedding/assets/sprites/birds/birds-3.webp"
          alt=""
          onError={(e) => (e.currentTarget.style.display = "none")}
          className="pointer-events-none absolute left-[24%] top-[28%] hidden w-14 sm:block md:w-20"
        />

        {/* Layer 5: Wedding Couple near Palace Entrance */}
        <div
          ref={coupleRef}
          className="pointer-events-none absolute bottom-[2%] left-1/2 z-10 -translate-x-1/2 will-change-transform"
        >
          <img
            src="/to-ananya-devansh-wedding/assets/couple/bride-and-groom.webp"
            alt={`${weddingData.couple.bride} and ${weddingData.couple.groom}`}
            className="h-[34vh] w-auto max-w-none object-contain drop-shadow-[0_14px_24px_rgba(67,90,70,0.18)] sm:h-[40vh] md:h-[44vh]"
          />
        </div>

        {/* Layer 6: Foreground Flowering Trees */}
        <div
          ref={treesRef}
          className="pointer-events-none absolute inset-0 z-20 will-change-transform"
        >
          <img
            src="/to-ananya-devansh-wedding/assets/sprites/flowering-trees-full.webp"
            alt=""
            className="h-full w-full object-cover object-bottom"
          />
        </div>
      </div>

      {/* Falling Rose Petals Layer */}
      <PetalRain count={18} className="absolute inset-0 z-30" />

      {/* Central Royal Typography */}
      <div
        ref={textRef}
        className="relative z-40 mx-auto -mt-20 flex w-full max-w-[360px] flex-col items-center px-5 py-6 text-center sm:-mt-32 sm:max-w-2xl sm:px-8 md:-mt-36"
      >
        {/* Soft feathered ivory halo so typography stays crisp over the blossoms */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-x-6 -inset-y-4 -z-10 rounded-full bg-[radial-gradient(ellipse_at_50%_50%,rgba(247,238,229,0.9)_0%,rgba(247,238,229,0.72)_45%,rgba(247,238,229,0)_76%)] sm:-inset-x-14 sm:-inset-y-8"
        />

        <span className="mb-3 inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.3em] text-forest/90 sm:text-xs sm:tracking-[0.34em]">
          <span className="h-px w-6 bg-gold/75" />
          {weddingData.hero.eyebrow}
          <span className="h-px w-6 bg-gold/75" />
        </span>

        <h1 className="flex flex-col items-center font-display text-[44px] font-normal leading-[1.06] tracking-tight text-forest sm:flex-row sm:items-baseline sm:justify-center sm:text-6xl md:text-7xl">
          <span>{weddingData.couple.bride}</span>
          <span className="my-0.5 font-script text-4xl leading-none text-gold sm:mx-4 sm:my-0 sm:text-6xl md:text-7xl">
            &amp;
          </span>
          <span>{weddingData.couple.groom}</span>
        </h1>

        <p className="mt-3 font-serif text-base italic tracking-wide text-forest/95 sm:text-xl">
          {weddingData.dates.display} &middot; {weddingData.dates.city}
        </p>

        <p className="mt-2.5 max-w-[290px] text-xs leading-relaxed text-forest/90 sm:max-w-md sm:text-sm">
          {weddingData.hero.invitationLine}
        </p>

        <button
          type="button"
          onClick={scrollToStory}
          className="group mt-6 inline-flex items-center gap-2.5 rounded-full border border-gold/60 bg-ivory/90 px-6 py-2.5 text-xs font-medium uppercase tracking-[0.22em] text-forest shadow-sm backdrop-blur-sm transition-all duration-300 hover:border-gold hover:bg-ivory hover:shadow-md"
        >
          <span>{weddingData.hero.ctaLabel}</span>
          <ArrowDown className="h-3.5 w-3.5 text-gold transition-transform duration-300 group-hover:translate-y-0.5" />
        </button>
      </div>

      {/* Bottom feather into Our Story */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-24 bg-gradient-to-t from-ivory via-ivory/60 to-transparent" />
    </section>
  );
}
