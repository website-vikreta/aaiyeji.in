import { useState, type PointerEvent } from "react";
import { useReducedMotion } from "framer-motion";
import { CalendarPlus, RotateCcw, Share2 } from "lucide-react";
import { WEDDING_CONFIG } from "@/config/wedding";
import { ClosingFloral3D } from "@/components/three/ClosingFloral3D";
import {
  IndianToranSvg,
  LotusDividerSvg,
  StationerySealSvg,
} from "@/components/decorations/EditorialArt";
import { shareInvitation } from "@/lib/share";
import { downloadWeddingIcs } from "@/lib/calendar";

interface ClosingSectionProps {
  onReplayOpening: () => void;
  onToast: (message: string) => void;
}

/**
 * Closing Finale.
 * Warm-peach & marigold toran finale with floating 3D petals,
 * Shubh Vivah crest, couple names, and quick sharing actions.
 */
export function ClosingSection({
  onReplayOpening,
  onToast,
}: ClosingSectionProps) {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  const handlePointerMove = (e: PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setPointer({
      x: ((e.clientX - rect.left) / rect.width) * 2 - 1,
      y: ((e.clientY - rect.top) / rect.height) * 2 - 1,
    });
  };

  const handleShare = async () => {
    const result = await shareInvitation(true);
    if (result === "copied") {
      onToast("Invitation link copied to clipboard.");
    }
  };

  return (
    <footer
      onPointerMove={handlePointerMove}
      className="relative overflow-hidden border-t border-[#4E1E22]/20 bg-[#F8E8CE] pb-14 text-[#4E1E22] stationery-grain"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-75"
      >
        <ClosingFloral3D pointer={pointer} reducedMotion={prefersReducedMotion} />
      </div>

      <div className="relative z-10">
        <IndianToranSvg className="w-full h-11 sm:h-14" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-5 pt-8 sm:px-8 text-center">
        <div className="mx-auto flex justify-center">
          <StationerySealSvg
            className="w-24 h-24 rounded-full stationery-pill"
            fillColor="#F5C85B"
          />
        </div>

        <p
          className="mt-5 text-sm sm:text-base font-medium text-[#C8553D]"
          style={{ fontFamily: "var(--font-devanagari)" }}
        >
          {WEDDING_CONFIG.blessing.shubhVivah}
        </p>

        <h2 className="mt-2 font-serif text-5xl sm:text-6xl font-semibold tracking-tight text-[#4E1E22]">
          {WEDDING_CONFIG.couple.groom}
          <span className="mx-3 font-normal italic text-[#E96B4B]">&amp;</span>
          {WEDDING_CONFIG.couple.bride}
        </h2>

        <p className="mt-3 inline-block rounded-full border border-[#4E1E22]/35 bg-[#F5C85B] px-5 py-1 text-xs font-bold uppercase tracking-[0.2em]">
          {WEDDING_CONFIG.date.display} · {WEDDING_CONFIG.date.location}
        </p>

        <div className="mt-3 flex justify-center">
          <LotusDividerSvg className="w-44 h-6" />
        </div>

        <p className="mx-auto mt-3 max-w-lg font-serif text-2xl italic leading-snug text-[#4E1E22]">
          &ldquo;{WEDDING_CONFIG.closing.message}&rdquo;
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center gap-2 rounded-full border border-[#4E1E22]/45 bg-[#E96B4B] px-6 py-3 text-xs font-bold uppercase tracking-[0.16em] text-[#F8E8CE] stationery-pill transition-transform hover:-translate-y-0.5"
          >
            <Share2 className="h-4 w-4" aria-hidden="true" />
            <span>Share on WhatsApp</span>
          </button>

          <button
            type="button"
            onClick={() => {
              downloadWeddingIcs();
              onToast("Wedding date (.ics) downloaded.");
            }}
            className="inline-flex items-center gap-2 rounded-full border border-[#4E1E22]/45 bg-[#A9C6B5] px-6 py-3 text-xs font-bold uppercase tracking-[0.16em] text-[#4E1E22] stationery-pill transition-transform hover:-translate-y-0.5"
          >
            <CalendarPlus className="h-4 w-4" aria-hidden="true" />
            <span>Save to Calendar</span>
          </button>

          <button
            type="button"
            onClick={onReplayOpening}
            className="inline-flex items-center gap-2 rounded-full border border-[#4E1E22]/45 bg-[#8E9DD8] px-6 py-3 text-xs font-bold uppercase tracking-[0.16em] text-[#4E1E22] stationery-pill transition-transform hover:-translate-y-0.5"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{WEDDING_CONFIG.closing.replayLabel}</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
