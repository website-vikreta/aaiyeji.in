import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";

export default function Fireflies({ count = 20, className = "" }) {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const flies = useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: `${((i * 73.1 + 11) % 94) + 3}%`,
      top: `${((i * 41.7 + 7) % 88) + 6}%`,
      size: 3 + (i % 4) * 1.6,
      dx: (i % 2 === 0 ? 1 : -1) * (18 + (i % 5) * 9),
      dy: (i % 3 === 0 ? -1 : 1) * (16 + (i % 4) * 8),
      duration: 5.5 + (i % 5) * 1.4,
      delay: (i % 7) * 0.4,
    }));
  }, [count]);

  if (reducedMotion) return null;

  return (
    <div
      className={`pointer-events-none overflow-hidden ${className}`}
      aria-hidden="true"
    >
      {flies.map((f) => (
        <motion.span
          key={f.id}
          className="absolute rounded-full bg-[#FFE6A7] will-change-transform"
          style={{
            left: f.left,
            top: f.top,
            width: `${f.size}px`,
            height: `${f.size}px`,
            boxShadow: "0 0 12px 4px rgba(198, 166, 107, 0.72)",
          }}
          animate={{
            x: [0, f.dx, -f.dx * 0.5, 0],
            y: [0, f.dy, -f.dy * 0.6, 0],
            opacity: [0.15, 0.95, 0.35, 0.85, 0.15],
            scale: [0.85, 1.25, 0.9, 1.15, 0.85],
          }}
          transition={{
            duration: f.duration,
            delay: f.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
