import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";

const PETALS = Array.from(
  { length: 17 },
  (_, i) => `/to-aadhya-arjun-wedding/images/flowers/petals/petal-${i + 1}.webp`
);

export default function PetalSystem({ count = 16, className = "" }) {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const items = useMemo(() => {
    return Array.from({ length: count }, (_, i) => {
      const seed = (i * 137.508) % 100;
      const depth = i % 3;
      return {
        id: i,
        src: PETALS[i % PETALS.length],
        left: `${(seed * 0.94 + 3).toFixed(1)}%`,
        size:
          depth === 2
            ? 24 + (i % 4) * 4
            : depth === 1
            ? 17 + (i % 3) * 4
            : 12 + (i % 3) * 3,
        duration: 11 + (i % 6) * 2.2,
        delay: -(i * 1.1),
        drift: (i % 2 === 0 ? 1 : -1) * (22 + (i % 5) * 10),
        rotStart: (i * 38) % 360,
        rotEnd: ((i * 38) % 360) + (i % 2 === 0 ? 240 : -240),
        opacity: depth === 0 ? 0.5 : depth === 1 ? 0.78 : 0.92,
      };
    });
  }, [count]);

  if (reducedMotion) return null;

  return (
    <div
      className={`pointer-events-none overflow-hidden ${className}`}
      aria-hidden="true"
    >
      {items.map((p) => (
        <motion.img
          key={p.id}
          src={p.src}
          alt=""
          loading="eager"
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
          className="absolute -top-12 select-none will-change-transform"
          style={{
            left: p.left,
            width: `${p.size}px`,
            height: "auto",
            opacity: p.opacity,
          }}
          animate={{
            y: ["0vh", "112vh"],
            x: [0, p.drift, -p.drift * 0.55, p.drift * 0.3, 0],
            rotate: [p.rotStart, p.rotEnd],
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
