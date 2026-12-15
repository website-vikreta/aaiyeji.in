import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useReducedMotionSafe } from "../hooks/useReducedMotionSafe";

const PETALS = [
  { left: "10%", delay: 0, duration: 11, size: 10 },
  { left: "24%", delay: 2.2, duration: 13, size: 8 },
  { left: "39%", delay: 0.9, duration: 12, size: 11 },
  { left: "55%", delay: 3.5, duration: 14, size: 9 },
  { left: "69%", delay: 1.4, duration: 11.5, size: 10 },
  { left: "82%", delay: 4.1, duration: 12.5, size: 8 },
  { left: "91%", delay: 2.7, duration: 13.5, size: 10 },
  { left: "47%", delay: 5.0, duration: 12.8, size: 9 },
];

export function FloatingJasmine() {
  const reduced = useReducedMotionSafe();
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const onVis = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  if (reduced || hidden) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
    >
      {PETALS.map((p, idx) => (
        <motion.span
          key={idx}
          initial={{ y: "-6dvh", x: 0, opacity: 0, rotate: 0 }}
          animate={{
            y: "104dvh",
            x: [0, 18, -12, 14],
            opacity: [0, 0.7, 0.6, 0],
            rotate: 220,
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{
            left: p.left,
            width: p.size,
            height: p.size * 1.4,
          }}
          className="absolute top-0 rounded-full bg-kerala-ivory/85 shadow-[0_2px_8px_rgba(82,108,98,0.18)]"
        />
      ))}
    </div>
  );
}
