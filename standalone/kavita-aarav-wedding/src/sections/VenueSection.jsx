import React from 'react';
import { Compass, ExternalLink, MapPin } from 'lucide-react';
import { weddingData } from '../data/weddingData';

export default function VenueSection() {
  return (
    <section
      id="venue"
      className="relative py-20 sm:py-28 px-4 sm:px-6 bg-wine text-ivory overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-15 bg-cover bg-center pointer-events-none"
        style={{ backgroundImage: "url('/assets/royal-textile-pattern.webp')" }}
      />

      <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Venue Details */}
        <div className="lg:col-span-6 space-y-6">
          <p className="font-editorial text-[11px] tracking-[0.3em] uppercase text-parchment/85">
            The Royal Destination
          </p>
          <h2 className="font-display text-4xl sm:text-5xl text-ivory font-semibold leading-tight">
            {weddingData.venue.name}
          </h2>
          <p className="inline-flex items-center gap-2 font-editorial text-xs tracking-[0.2em] uppercase text-gold">
            <MapPin className="w-4 h-4" />
            {weddingData.couple.city}
          </p>

          <p className="font-body text-base text-ivory/85 leading-relaxed">
            {weddingData.venue.description}
          </p>

          <ul className="space-y-3 pt-2 border-t border-gold/30">
            {weddingData.venue.highlights.map((item) => (
              <li key={item} className="flex items-start gap-3 font-body text-sm text-parchment/90">
                <span className="mt-2 w-1.5 h-1.5 rotate-45 bg-gold shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="pt-4">
            <a
              href={weddingData.venue.mapUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 px-6 py-3 bg-ivory text-wine border border-gold font-editorial text-xs tracking-[0.22em] uppercase hover:bg-parchment transition-colors"
            >
              <Compass className="w-4 h-4 text-burgundy" />
              Open Palace Directions
              <ExternalLink className="w-3.5 h-3.5 text-burgundy" />
            </a>
          </div>
        </div>

        {/* Illustrated Palace Map Parchment */}
        <div className="lg:col-span-6">
          <div className="relative p-6 sm:p-8 bg-ivory text-wine border-2 border-gold/70 shadow-2xl">
            <div className="border border-gold/45 p-6 sm:p-8 jaali-lattice relative overflow-hidden">
              <div className="flex items-center justify-between text-[10px] font-editorial tracking-[0.24em] uppercase text-gold mb-6">
                <span>Cartography Folio</span>
                <span>{weddingData.venue.coordinates}</span>
              </div>

              {/* Stylized Mughal Courtyard Map Illustration */}
              <svg
                viewBox="0 0 420 240"
                className="w-full h-auto my-2 text-burgundy"
                role="img"
                aria-label="Illustrated map showing The Royal Courtyard Palace in Jaipur"
              >
                <rect
                  x="18"
                  y="18"
                  width="384"
                  height="204"
                  fill="#E9DCC5"
                  stroke="#A47A4C"
                  strokeWidth="1.4"
                />
                {/* Roads */}
                <path
                  d="M25 180 Q 130 145, 210 120 T 395 62"
                  fill="none"
                  stroke="#A47A4C"
                  strokeWidth="2.5"
                  strokeDasharray="6 5"
                />
                <path
                  d="M90 25 Q 150 95, 210 120"
                  fill="none"
                  stroke="#41432B"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
                {/* Lotus Courtyard Pond */}
                <ellipse cx="290" cy="162" rx="46" ry="22" fill="#D6C2A0" stroke="#A47A4C" />
                <text
                  x="290"
                  y="166"
                  textAnchor="middle"
                  className="text-[9px] fill-[#41432B]"
                  style={{ fontFamily: 'Cinzel, serif' }}
                >
                  LOTUS POOL
                </text>
                {/* Palace Pin */}
                <circle cx="210" cy="120" r="14" fill="#641C2C" fillOpacity="0.16" />
                <circle cx="210" cy="120" r="6" fill="#641C2C" stroke="#E9DCC5" strokeWidth="2" />
                <text
                  x="210"
                  y="96"
                  textAnchor="middle"
                  className="text-[11px] font-semibold fill-[#3B101C]"
                  style={{ fontFamily: 'Cinzel, serif' }}
                >
                  THE ROYAL COURTYARD PALACE
                </text>
                <text
                  x="88"
                  y="196"
                  textAnchor="middle"
                  className="text-[9px] fill-[#641C2C]"
                  style={{ fontFamily: 'Lora, serif' }}
                >
                  Jaipur Airport (35 min)
                </text>
              </svg>

              <p className="mt-4 text-center font-body text-xs text-olive">
                {weddingData.venue.address}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
