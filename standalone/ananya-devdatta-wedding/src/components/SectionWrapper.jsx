import { motion } from "framer-motion";
import { useReducedMotionSafe } from "../hooks/useReducedMotionSafe";

export function SectionWrapper({
  id,
  children,
  className = "",
  parchment = false,
}) {
  const reduced = useReducedMotionSafe();

  return (
    <section
      id={id}
      className={`relative overflow-hidden py-20 md:py-28 ${
        parchment ? "parchment-surface" : "bg-peshwa-forest text-peshwa-parchment"
      } ${className}`}
    >
      <motion.div
        initial={reduced ? { opacity: 1 } : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8"
      >
        {children}
      </motion.div>
    </section>
  );
}
