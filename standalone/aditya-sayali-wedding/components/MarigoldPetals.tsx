"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const PETALS = [
  { left: "8%", delay: 0, duration: 9, size: 10 },
  { left: "17%", delay: 1.8, duration: 11, size: 12 },
  { left: "26%", delay: 0.7, duration: 10, size: 9 },
  { left: "35%", delay: 3.1, duration: 12, size: 11 },
  { left: "44%", delay: 1.2, duration: 9.5, size: 10 },
  { left: "54%", delay: 2.5, duration: 11.5, size: 12 },
  { left: "63%", delay: 0.4, duration: 10.5, size: 9 },
  { left: "72%", delay: 3.8, duration: 9.8, size: 11 },
  { left: "81%", delay: 1.9, duration: 11.2, size: 10 },
  { left: "90%", delay: 2.9, duration: 10.2, size: 12 },
  { left: "49%", delay: 4.4, duration: 12.2, size: 9 },
  { left: "12%", delay: 5.1, duration: 10.8, size: 11 },
];

export function MarigoldPetals() {
  const prefersReduced = useReducedMotion();
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const onVisibility = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  if (prefersReduced || hidden) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 mx-auto max-w-[480px] overflow-hidden"
    >
      {PETALS.map((petal, idx) => (
        <motion.span
          key={idx}
          initial={{ y: "-8dvh", x: 0, opacity: 0, rotate: 0 }}
          animate={{
            y: "105dvh",
            x: [0, 14, -10, 12],
            opacity: [0, 0.75, 0.65, 0],
            rotate: 280,
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{
            left: petal.left,
            width: petal.size,
            height: petal.size * 1.25,
          }}
          className="absolute top-0 rounded-full bg-gradient-to-br from-puneri-marigold to-puneri-gold/80 shadow-[0_0_8px_rgba(242,161,4,0.45)]"
        />
      ))}
    </div>
  );
}
