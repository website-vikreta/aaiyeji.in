"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { INVITE_CONFIG } from "@/content/invite.config";
import { SafeImage } from "@/components/SafeImage";

interface FoliageCornersProps {
  alt: string;
  mode: "float" | "parallax";
  priority?: boolean;
}

export function Foliage({ alt, mode, priority = false }: FoliageCornersProps) {
  const prefersReduced = useReducedMotion();
  const { scrollY } = useScroll();
  const ySlow = useTransform(scrollY, [0, 700], [0, -36]);
  const yFast = useTransform(scrollY, [0, 700], [0, -64]);

  const corners = [
    {
      id: "tl",
      pos: "top-0 left-0",
      size: "w-32 sm:w-36",
      mirror: "scaleX(1) scaleY(1)",
      duration: 5.5,
      useFast: false,
    },
    {
      id: "tr",
      pos: "top-0 right-0",
      size: "w-28 sm:w-32",
      mirror: "scaleX(-1) scaleY(1)",
      duration: 6.2,
      useFast: true,
    },
    {
      id: "bl",
      pos: "bottom-0 left-0",
      size: "w-28 sm:w-32",
      mirror: "scaleX(1) scaleY(-1)",
      duration: 6.8,
      useFast: true,
    },
    {
      id: "br",
      pos: "bottom-0 right-0",
      size: "w-32 sm:w-36",
      mirror: "scaleX(-1) scaleY(-1)",
      duration: 5.9,
      useFast: false,
    },
  ];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {corners.map((c) => {
        if (mode === "parallax" && !prefersReduced) {
          return (
            <motion.div
              key={c.id}
              style={{ y: c.useFast ? yFast : ySlow }}
              className={`absolute ${c.pos} ${c.size} opacity-90`}
            >
              <div style={{ transform: c.mirror }}>
                <SafeImage
                  src={INVITE_CONFIG.images.foliage}
                  alt={alt}
                  width={320}
                  height={320}
                  sizes="144px"
                  priority={priority}
                  className="h-auto w-full object-contain"
                />
              </div>
            </motion.div>
          );
        }

        return (
          <motion.div
            key={c.id}
            animate={
              prefersReduced || mode !== "float"
                ? undefined
                : { y: [0, -6, 0] }
            }
            transition={{
              duration: c.duration,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className={`absolute ${c.pos} ${c.size} opacity-90`}
          >
            <div style={{ transform: c.mirror }}>
              <SafeImage
                src={INVITE_CONFIG.images.foliage}
                alt={alt}
                width={320}
                height={320}
                sizes="144px"
                priority={priority}
                className="h-auto w-full object-contain"
              />
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
