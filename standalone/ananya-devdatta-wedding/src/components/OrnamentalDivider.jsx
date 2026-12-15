import { motion } from "framer-motion";
import { useReducedMotionSafe } from "../hooks/useReducedMotionSafe";

export function OrnamentalDivider({ light = false }) {
  const reduced = useReducedMotionSafe();
  const lineColor = light ? "bg-peshwa-gold/50" : "bg-peshwa-gold/40";

  return (
    <motion.div
      initial={reduced ? { opacity: 1 } : { opacity: 0, scaleX: 0.7 }}
      whileInView={{ opacity: 1, scaleX: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.65, ease: "easeOut" }}
      className="mx-auto my-8 flex max-w-xs items-center justify-center gap-3"
      aria-hidden="true"
    >
      <span className={`h-px flex-1 ${lineColor}`} />
      <svg
        viewBox="0 0 32 24"
        className="h-5 w-7 text-peshwa-gold"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
      >
        <path d="M16 3C13 8 10 11 4 12C10 13 13 16 16 21C19 16 22 13 28 12C22 11 19 8 16 3Z" />
        <circle cx="16" cy="12" r="2" fill="currentColor" />
      </svg>
      <span className={`h-px flex-1 ${lineColor}`} />
    </motion.div>
  );
}
