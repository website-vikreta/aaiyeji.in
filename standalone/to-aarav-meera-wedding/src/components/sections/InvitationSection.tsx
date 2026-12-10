import { motion, useReducedMotion } from "framer-motion";
import { Calendar, MapPin } from "lucide-react";
import { WEDDING_CONFIG, WEDDING_RESPONSIVE_IMAGES } from "@/config/wedding";
import {
  CornerFiligreeSvg,
  IndianToranSvg,
  JharokhaArchSvg,
  LotusDividerSvg,
  StationerySealSvg,
} from "@/components/decorations/EditorialArt";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";

/**
 * Section 2 — The Formal Invitation.
 * Warm peach Indian wedding card with marigold toran canopy, Shubh Vivah crest,
 * families' blessing, couple names, date/city blocks, and Jharokha-framed portrait.
 */
export function InvitationSection() {
  const prefersReducedMotion = useReducedMotion() ?? false;

  return (
    <section
      id="invitation"
      className="relative overflow-hidden bg-[#F8E8CE] pb-14 sm:pb-20 text-[#4E1E22] stationery-grain"
    >
      <IndianToranSvg className="w-full h-11 sm:h-14" />

      <div className="mx-auto max-w-6xl px-5 pt-7 sm:px-8 sm:pt-10">
        <div className="grid grid-cols-1 gap-9 lg:grid-cols-12 lg:items-center">
          {/* Formal Stationery Card */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="relative lg:col-span-6 border border-[#4E1E22]/30 bg-[#FFF7EA] p-6 sm:p-10 stationery-card"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-2.5 border border-[#C8553D]/25"
            >
              <CornerFiligreeSvg className="absolute top-1 left-1 w-7 h-7 opacity-70" />
              <CornerFiligreeSvg className="absolute top-1 right-1 w-7 h-7 rotate-90 opacity-70" />
              <CornerFiligreeSvg className="absolute bottom-1 left-1 w-7 h-7 -rotate-90 opacity-70" />
              <CornerFiligreeSvg className="absolute bottom-1 right-1 w-7 h-7 rotate-180 opacity-70" />
            </div>

            <div className="relative z-10">
              <div className="flex items-center justify-between gap-4 border-b border-[#4E1E22]/20 pb-3.5">
                <span
                  className="text-sm sm:text-base font-medium text-[#C8553D]"
                  style={{ fontFamily: "var(--font-devanagari)" }}
                >
                  {WEDDING_CONFIG.blessing.shubhVivah}
                </span>
                <span className="rounded-full border border-[#4E1E22]/30 bg-[#F5C85B] px-3 py-0.5 text-[10px] font-bold uppercase tracking-[0.16em]">
                  {WEDDING_CONFIG.invitation.eyebrow}
                </span>
              </div>

              <div className="mt-6 space-y-4">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#754045]">
                  {WEDDING_CONFIG.invitation.formalOpening}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#754045]">
                  <p>
                    <strong className="text-[#4E1E22] block">
                      {WEDDING_CONFIG.couple.groomFull}
                    </strong>
                    {WEDDING_CONFIG.couple.groomParents}
                  </p>
                  <p>
                    <strong className="text-[#4E1E22] block">
                      {WEDDING_CONFIG.couple.brideFull}
                    </strong>
                    {WEDDING_CONFIG.couple.brideParents}
                  </p>
                </div>

                <h2 className="pt-1 font-serif text-4xl sm:text-5xl xl:text-[3.75rem] font-semibold leading-[1.02] tracking-tight text-[#4E1E22]">
                  {WEDDING_CONFIG.couple.groom}
                  <span className="block sm:inline sm:mx-3 font-normal italic text-[#E96B4B]">
                    &amp;
                  </span>
                  {WEDDING_CONFIG.couple.bride}
                </h2>

                <LotusDividerSvg className="w-48 h-7" />

                <p className="text-base leading-relaxed text-[#4E1E22]/90">
                  {WEDDING_CONFIG.invitation.formalInviteText}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <div className="border border-[#4E1E22]/30 bg-[#F5C85B] p-3.5">
                    <span className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.18em]">
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      Date
                    </span>
                    <p className="mt-1 font-serif text-2xl font-semibold">
                      {WEDDING_CONFIG.date.display}
                    </p>
                  </div>

                  <div className="border border-[#4E1E22]/30 bg-[#A9C6B5] p-3.5">
                    <span className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.18em]">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      Location
                    </span>
                    <p className="mt-1 font-serif text-2xl font-semibold">
                      {WEDDING_CONFIG.date.location}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href="#celebrations"
                    className="rounded-full border border-[#4E1E22]/50 bg-[#E96B4B] px-6 py-2.5 text-xs font-bold uppercase tracking-[0.18em] text-[#F8E8CE] stationery-pill transition-transform hover:-translate-y-0.5"
                  >
                    Wedding Functions
                  </a>
                  <a
                    href="#rsvp"
                    className="rounded-full border border-[#4E1E22]/45 bg-[#8E9DD8] px-6 py-2.5 text-xs font-bold uppercase tracking-[0.18em] text-[#4E1E22] stationery-pill transition-transform hover:-translate-y-0.5"
                  >
                    RSVP
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Jharokha-Framed Couple Portrait */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="relative lg:col-span-6"
          >
            <div className="relative mx-auto max-w-md lg:max-w-lg">
              <div
                aria-hidden="true"
                className="jharokha-arch-top absolute -top-3 -left-3 sm:-top-4 sm:-left-4 inset-0 border border-[#4E1E22]/35 bg-[#F4A7A9]"
              />

              <div className="jharokha-arch-top relative aspect-[4/5] overflow-hidden border-2 border-[#4E1E22]/50 bg-[#F5C85B] stationery-card">
                <ResponsiveImage
                  asset={WEDDING_RESPONSIVE_IMAGES.heroCouple}
                  alt="Aarav and Meera dressed in Indian wedding attire in Jaipur"
                  priority
                  className="h-full w-full object-cover"
                />
                <JharokhaArchSvg
                  color="#F8E8CE"
                  className="pointer-events-none absolute inset-0 w-full h-full opacity-75"
                />
              </div>

              <div className="absolute -bottom-5 -right-2 sm:-right-6 z-10 rotate-6 transition-transform duration-500 hover:rotate-12">
                <StationerySealSvg
                  className="w-22 h-22 sm:w-24 sm:h-24 rounded-full stationery-pill"
                  fillColor="#F5C85B"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
