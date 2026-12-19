import { motion, useReducedMotion } from 'framer-motion';
import { ExternalLink, MapPin } from 'lucide-react';
import { WEDDING_DATA, type Language } from '../data/weddingData';
import { editorialReveal } from '../lib/motion';
import { StationeryEdgeOrnament } from './StationeryEdgeOrnament';

interface VenueSectionProps {
  lang: Language;
}

export function VenueSection({ lang }: VenueSectionProps) {
  const prefersReduced = useReducedMotion() ?? false;

  return (
    <section className="relative px-6 py-14 text-center">
      <StationeryEdgeOrnament variant="venue" />
      {/* Elegant Venue Plaque Directly on Warm Ivory Canvas — No White Card */}
      <motion.div
        {...editorialReveal(0, prefersReduced)}
        className="relative z-10 mx-auto max-w-[360px] px-7 py-12"
      >
        {/* Delicate Antique-Gold Plaque Outline & Corner Details */}
        <svg
          aria-hidden="true"
          viewBox="0 0 360 360"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
          fill="none"
        >
          {/* Outer hairline border */}
          <rect
            x="2"
            y="2"
            width="356"
            height="356"
            rx="10"
            stroke="#B99A62"
            strokeOpacity="0.55"
            strokeWidth="1"
          />
          {/* Inner hairline border */}
          <rect
            x="8"
            y="8"
            width="344"
            height="344"
            rx="6"
            stroke="#B99A62"
            strokeOpacity="0.25"
            strokeWidth="0.75"
          />
          {/* Four refined corner details */}
          <path
            d="M 16 16 H 32 M 16 16 V 32 M 344 16 H 328 M 344 16 V 32 M 16 344 H 32 M 16 344 V 328 M 344 344 H 328 M 344 344 V 328"
            stroke="#B99A62"
            strokeOpacity="0.75"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        </svg>

        <div className="relative z-10 flex flex-col items-center">
          {/* Small Lotus Ornament */}
          <img
            src={WEDDING_DATA.illustrations.lotusPetalsCluster}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            className="mb-4 h-9 w-12 object-contain opacity-90"
          />

          {/* Small Tracked Uppercase Heading */}
          <p className="text-[10.5px] font-medium tracking-[0.28em] text-[#B99A62] uppercase">
            {WEDDING_DATA.venue.eyebrow[lang]}
          </p>

          {/* Venue Name in Large Elegant Serif */}
          <h2 className="font-display mt-3.5 text-[28px] font-normal leading-snug text-[#143A6B]">
            {WEDDING_DATA.venue.name[lang]}
          </h2>

          {/* Subtle Divider */}
          <div className="my-4 flex items-center gap-2.5" aria-hidden="true">
            <span className="h-[1px] w-10 bg-[#B99A62]/45" />
            <span className="h-1 w-1 rotate-45 bg-[#B99A62]/70" />
            <span className="h-[1px] w-10 bg-[#B99A62]/45" />
          </div>

          {/* Address in Smaller Muted Taupe */}
          <p className="text-[13px] leading-relaxed text-[#786E66]">
            {WEDDING_DATA.venue.addressLine1[lang]}
            <br />
            {WEDDING_DATA.venue.addressLine2[lang]}
          </p>

          {/* Solid Royal Shiva Blue Google Maps Button by Default */}
          <a
            href={WEDDING_DATA.venue.primaryMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex items-center justify-center gap-2 rounded-full border border-[#143A6B] bg-[#143A6B] px-7 py-3.5 text-[11px] font-semibold tracking-[0.18em] text-white uppercase shadow-[0_8px_22px_rgba(20,58,107,0.22)] transition-all duration-200 hover:border-[#1D4E8E] hover:bg-[#1D4E8E] active:scale-[0.97] active:bg-[#0E294D]"
          >
            <MapPin className="h-4 w-4 text-white" strokeWidth={2} />
            <span>{WEDDING_DATA.venue.cta[lang]}</span>
            <ExternalLink className="h-3.5 w-3.5 text-white" strokeWidth={2} />
          </a>
        </div>
      </motion.div>
    </section>
  );
}
