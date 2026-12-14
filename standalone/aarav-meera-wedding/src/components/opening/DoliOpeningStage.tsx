import { useState } from "react";
import { motion } from "framer-motion";
import { WEDDING_RESPONSIVE_IMAGES } from "@/config/wedding";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";

interface DoliOpeningStageProps {
  parted: boolean;
  pointer: { x: number; y: number };
  reducedMotion: boolean;
  onPartCurtains: () => void;
}

/**
 * Draped Mughal/Rajasthani Palki silk curtain panel with concave tied-back edge,
 * velvet fold shading, and scalloped golden zari hem (no rigid box edges).
 */
function SilkCurtainSvg({ side }: { side: "left" | "right" }) {
  const isLeft = side === "left";
  return (
    <svg
      viewBox="0 0 100 180"
      preserveAspectRatio="none"
      className="h-full w-full overflow-visible"
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={`silk-palki-${side}`}
          x1={isLeft ? "0%" : "100%"}
          y1="0%"
          x2={isLeft ? "100%" : "0%"}
          y2="15%"
        >
          <stop offset="0%" stopColor="#B1324B" />
          <stop offset="35%" stopColor="#E6647B" />
          <stop offset="66%" stopColor="#C8425C" />
          <stop offset="90%" stopColor="#EE7E92" />
          <stop offset="100%" stopColor="#A62D46" />
        </linearGradient>
      </defs>

      {/* Draped curtain silhouette tapering subtly inward & ending in a soft curved scallop */}
      <path
        d={
          isLeft
            ? "M 0 4 Q 50 12 96 6 C 92 52, 86 98, 92 146 Q 94 164 80 174 Q 44 166 0 176 Z"
            : "M 100 4 Q 50 12 4 6 C 8 52, 14 98, 8 146 Q 6 164 20 174 Q 56 166 100 176 Z"
        }
        fill={`url(#silk-palki-${side})`}
        fillOpacity="0.96"
      />

      {/* Vertical silk pleat sheen curves */}
      <path
        d={isLeft ? "M 26 8 Q 34 88 22 170" : "M 74 8 Q 66 88 78 170"}
        stroke="#F9B4C2"
        strokeWidth="2.4"
        opacity="0.38"
        fill="none"
      />
      <path
        d={isLeft ? "M 56 10 Q 60 90 50 169" : "M 44 10 Q 40 90 50 169"}
        stroke="#7D1D32"
        strokeWidth="2.6"
        opacity="0.34"
        fill="none"
      />

      {/* Gold zari inner trim & delicate hanging tassel border */}
      <path
        d={
          isLeft
            ? "M 95 6 C 91 52, 85 98, 91 146 Q 93 163 80 173 Q 44 166 2 175"
            : "M 5 6 C 9 52, 15 98, 9 146 Q 7 163 20 173 Q 56 166 98 175"
        }
        stroke="#F5C85B"
        strokeWidth="2.8"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

/**
 * Interactive Bridal Doli & Baraat Opening Stage.
 * Renders the intact heirloom procession artwork (zero slicing or cut seams)
 * with rhythmic celebratory procession sway, subtle pulsing dholak & chime accents,
 * and pixel-aligned silk curtains from which Dulhan Meera gently peeks.
 */
export function DoliOpeningStage({
  parted,
  pointer,
  reducedMotion,
  onPartCurtains,
}: DoliOpeningStageProps) {
  const [hovered, setHovered] = useState(false);

  const curtainTransition = reducedMotion
    ? { duration: 0.2 }
    : { duration: parted ? 0.85 : 0.45, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <motion.button
      type="button"
      onClick={onPartCurtains}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      aria-label="Part the doli curtains to open the wedding invitation"
      animate={
        reducedMotion
          ? undefined
          : {
              rotateY: pointer.x * 2.5,
              rotateX: -pointer.y * 1.8,
            }
      }
      transition={{ duration: 0.25 }}
      className="group relative mx-auto w-full max-w-[560px] sm:max-w-[660px] aspect-[1024/682] cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4E1E22] rounded-2xl"
    >
      {/* Warm cream glow & soft ground shadow beneath the procession */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-10 bottom-2.5 h-7 rounded-full bg-[#4E1E22]/12 blur-md"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-14 inset-y-4 rounded-full bg-[#FFF7EA]/70 blur-2xl"
      />

      {/* Joyful Dhol-beat pulse & celebratory musical accents around Baraatis */}
      {!reducedMotion && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20">
          {/* Concentric soft acoustic rhythm ring over the left dhol drum */}
          <motion.span
            animate={{ scale: [0.75, 1.35, 0.75], opacity: [0.45, 0, 0.45] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: "easeOut" }}
            className="absolute left-[6.5%] top-[59%] h-14 w-14 sm:h-16 sm:w-16 rounded-full border border-[#E96B4B]/55"
          />
          <motion.span
            animate={{ y: [0, -10, 0], opacity: [0.5, 0.95, 0.5] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute left-[4.5%] top-[39%] font-serif text-base sm:text-lg text-[#C98E2B]"
          >
            ♪
          </motion.span>
          <motion.span
            animate={{ y: [-2, -11, -2], opacity: [0.4, 0.9, 0.4] }}
            transition={{ duration: 2.1, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
            className="absolute left-[27%] top-[24%] font-serif text-sm sm:text-base text-[#E96B4B]"
          >
            ✦
          </motion.span>
          <motion.span
            animate={{ y: [-3, -12, -3], opacity: [0.45, 0.95, 0.45] }}
            transition={{ duration: 1.9, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
            className="absolute right-[5.5%] top-[37%] font-serif text-base sm:text-lg text-[#C98E2B]"
          >
            ♪
          </motion.span>
          <motion.span
            animate={{ y: [0, -9, 0], opacity: [0.35, 0.85, 0.35] }}
            transition={{ duration: 2.3, repeat: Infinity, ease: "easeInOut", delay: 0.25 }}
            className="absolute right-[24%] top-[22%] font-serif text-sm sm:text-base text-[#C8553D]"
          >
            ✦
          </motion.span>
        </div>
      )}

      {/* Unified Intact Artwork (Zero slice cuts!) with rhythmic Baraat & Palki dance cadence */}
      <motion.div
        animate={
          reducedMotion
            ? undefined
            : {
                y: parted ? -2 : [0, -4.5, 0, -3, 0],
                rotate: parted ? 0 : [-0.45, 0.45, -0.35, 0.35, -0.45],
                scaleY: parted ? 1 : [1, 1.009, 0.996, 1.007, 1],
              }
        }
        transition={
          parted
            ? { duration: 0.5 }
            : { duration: 2.4, repeat: Infinity, ease: "easeInOut" }
        }
        style={{ transformOrigin: "50% 90%" }}
        className="relative h-full w-full"
      >
        <ResponsiveImage
          asset={WEDDING_RESPONSIVE_IMAGES.doliProcession}
          alt="Wedding procession carrying Dulhan Meera in a floral Doli surrounded by dancing baraatis with dhol, shehnai, and royal umbrellas"
          priority
          className="h-full w-full object-contain drop-shadow-[0_12px_22px_rgba(78,30,34,0.14)]"
        />

        {/* Animated Peeking Silk Curtains aligned cleanly inside the real Doli arch */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute overflow-hidden"
          style={{
            left: "42.4%",
            top: "22.2%",
            width: "15.6%",
            height: "23.2%",
          }}
        >
          {/* Left Draped Silk Curtain */}
          <motion.div
            initial={false}
            animate={
              parted
                ? { x: "-78%", scaleX: 0.35, opacity: 0.15 }
                : hovered
                  ? { x: "-46%", scaleX: 0.72, opacity: 0.96 }
                  : !reducedMotion
                    ? { x: ["-20%", "-34%", "-20%"], scaleX: [0.96, 0.84, 0.96], opacity: 0.96 }
                    : { x: "-24%", scaleX: 0.92, opacity: 0.96 }
            }
            transition={
              !parted && !hovered && !reducedMotion
                ? { duration: 2.8, repeat: Infinity, ease: "easeInOut" }
                : curtainTransition
            }
            style={{ transformOrigin: "left center" }}
            className="absolute inset-y-0 left-0 w-[52%]"
          >
            <SilkCurtainSvg side="left" />
          </motion.div>

          {/* Right Draped Silk Curtain */}
          <motion.div
            initial={false}
            animate={
              parted
                ? { x: "78%", scaleX: 0.35, opacity: 0.15 }
                : hovered
                  ? { x: "46%", scaleX: 0.72, opacity: 0.96 }
                  : !reducedMotion
                    ? { x: ["20%", "34%", "20%"], scaleX: [0.96, 0.84, 0.96], opacity: 0.96 }
                    : { x: "24%", scaleX: 0.92, opacity: 0.96 }
            }
            transition={
              !parted && !hovered && !reducedMotion
                ? { duration: 2.8, repeat: Infinity, ease: "easeInOut" }
                : curtainTransition
            }
            style={{ transformOrigin: "right center" }}
            className="absolute inset-y-0 right-0 w-[52%]"
          >
            <SilkCurtainSvg side="right" />
          </motion.div>
        </div>
      </motion.div>
    </motion.button>
  );
}
