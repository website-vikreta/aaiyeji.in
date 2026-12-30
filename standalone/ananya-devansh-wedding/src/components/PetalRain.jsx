import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";

const PETAL_SOURCES = [
  "/to-ananya-devansh-wedding/assets/sprites/petals/petals-1.webp",
  "/to-ananya-devansh-wedding/assets/sprites/petals/petals-2.webp",
  "/to-ananya-devansh-wedding/assets/sprites/petals/petals-3.webp",
  "/to-ananya-devansh-wedding/assets/sprites/petals/petals-4.webp",
  "/to-ananya-devansh-wedding/assets/sprites/petals/petals-5.webp",
  "/to-ananya-devansh-wedding/assets/sprites/petals/petals-6.webp",
];

export default function PetalRain({ count = 18, className = "" }) {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = (e) => setReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const petals = useMemo(() => {
    return Array.from({ length: count }, (_, i) => {
      const seed = (i * 137.5) % 100;
      const depth = i % 3; // 0: far, 1: mid, 2: near
      return {
        id: i,
        src: PETAL_SOURCES[i % PETAL_SOURCES.length],
        left: `${(seed * 0.96 + 2).toFixed(1)}%`,
        size: depth === 2 ? 26 + (i % 4) * 5 : depth === 1 ? 18 + (i % 3) * 4 : 12 + (i % 3) * 3,
        duration: 11 + (i % 7) * 2.1,
        delay: -(i * 1.15),
        sway: (i % 2 === 0 ? 1 : -1) * (24 + (i % 5) * 10),
        rotateStart: (i * 42) % 360,
        rotateEnd: ((i * 42) % 360) + (i % 2 === 0 ? 220 : -220),
        opacity: depth === 0 ? 0.55 : depth === 1 ? 0.8 : 0.92,
        blur: depth === 0 ? "blur-[1px]" : "",
      };
    });
  }, [count]);

  if (reducedMotion) return null;

  return (
    <div
      className={`pointer-events-none overflow-hidden ${className}`}
      aria-hidden="true"
    >
      {petals.map((p) => (
        <motion.img
          key={p.id}
          src={p.src}
          alt=""
          loading="eager"
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
          className={`absolute -top-12 select-none will-change-transform ${p.blur}`}
          style={{
            left: p.left,
            width: `${p.size}px`,
            height: "auto",
            opacity: p.opacity,
          }}
          animate={{
            y: ["0vh", "112vh"],
            x: [0, p.sway, -p.sway * 0.6, p.sway * 0.35, 0],
            rotate: [p.rotateStart, p.rotateEnd],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
}
