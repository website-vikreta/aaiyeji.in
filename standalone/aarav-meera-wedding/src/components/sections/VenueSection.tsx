import { motion, useReducedMotion } from "framer-motion";
import { Compass, MapPin, Plane } from "lucide-react";
import { WEDDING_CONFIG, WEDDING_RESPONSIVE_IMAGES } from "@/config/wedding";
import { JaipurMapSvg, JharokhaArchSvg } from "@/components/decorations/EditorialArt";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";

/**
 * Section 6 — The Venue.
 * Periwinkle blue & warm peach split featuring venue details, custom
 * illustrated Jaipur map, Jharokha-framed palace photo, and Google Maps link.
 */
export function VenueSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="venue"
      className="relative overflow-hidden border-t border-[#4E1E22]/20 bg-[#8E9DD8] py-14 sm:py-18 text-[#4E1E22]"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left Venue Stationery Info + Illustrated Map */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="border border-[#4E1E22]/35 bg-[#FFF7EA] p-6 sm:p-9 stationery-card">
              <span
                className="inline-block rounded-full border border-[#4E1E22]/35 bg-[#F5C85B] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.18em]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {WEDDING_CONFIG.venue.eyebrow}
              </span>

              <h2 className="mt-4 font-serif text-4xl sm:text-5xl font-semibold text-[#4E1E22]">
                {WEDDING_CONFIG.venue.name}
              </h2>

              <div className="mt-5 space-y-3 border-l-4 border-[#E96B4B] pl-4 text-sm sm:text-base">
                <p className="flex items-start gap-2 font-semibold">
                  <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#E96B4B]" aria-hidden="true" />
                  <span>
                    {WEDDING_CONFIG.venue.addressLine1}
                    <br />
                    {WEDDING_CONFIG.venue.addressLine2}
                  </span>
                </p>
                <p className="flex items-start gap-2 text-sm text-[#754045]">
                  <Plane className="mt-0.5 h-4 w-4 shrink-0 text-[#4E1E22]" aria-hidden="true" />
                  <span>{WEDDING_CONFIG.venue.arrivalNote}</span>
                </p>
              </div>

              <a
                href={WEDDING_CONFIG.venue.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2.5 rounded-full border border-[#4E1E22]/50 bg-[#E96B4B] px-7 py-3 text-xs font-bold uppercase tracking-[0.18em] text-[#F8E8CE] stationery-pill transition-transform hover:-translate-y-0.5"
              >
                <Compass className="h-4 w-4" aria-hidden="true" />
                <span>{WEDDING_CONFIG.venue.directionsLabel}</span>
              </a>
            </div>

            <div className="overflow-hidden border border-[#4E1E22]/35 bg-[#F8E8CE] stationery-card">
              <JaipurMapSvg className="w-full h-auto block" />
            </div>
          </motion.div>

          {/* Right Jharokha-Framed Palace Photography */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-6"
          >
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              <div
                aria-hidden="true"
                className="jharokha-arch-top absolute -bottom-3 -right-3 sm:-bottom-5 sm:-right-5 inset-0 border border-[#4E1E22]/35 bg-[#F5C85B]"
              />
              <div className="jharokha-arch-top relative aspect-[4/5] overflow-hidden border-2 border-[#4E1E22]/50 bg-[#F8E8CE] stationery-card">
                <ResponsiveImage
                  asset={WEDDING_RESPONSIVE_IMAGES.venuePalace}
                  alt="Surya Mahal Heritage Haveli in Jaipur illuminated at twilight"
                  progressive
                  className="h-full w-full object-cover"
                />
                <JharokhaArchSvg
                  color="#F8E8CE"
                  className="pointer-events-none absolute inset-0 w-full h-full opacity-75"
                />
                <div className="absolute bottom-4 left-4 right-4 border border-[#4E1E22]/40 bg-[#FFF7EA]/95 px-4 py-2.5 flex items-center justify-between text-xs font-bold uppercase tracking-[0.14em]">
                  <span>Amer Fort Road · Jaipur</span>
                  <span className="text-[#E96B4B]">15 Feb 2027</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
