import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Navigation, Satellite, Map as MapIcon, Plane, Clock } from 'lucide-react';
import { weddingConfig } from '../data/weddingConfig';
import { useCountdown } from '../hooks/useCountdown';
import { OrnamentalDivider } from './SwargAtmosphere';

export default function SwargVenueMap() {
  const { venue, countdown } = weddingConfig;
  const [mapMode, setMapMode] = useState('standard');
  const { days, hours, minutes, seconds, isPassed } = useCountdown(
    countdown.targetDateISO
  );

  const activeEmbed =
    mapMode === 'satellite' ? venue.satelliteEmbedUrl : venue.standardEmbedUrl;

  return (
    <section
      id="venue"
      className="relative py-20 sm:py-28 px-4 sm:px-8 bg-transparent overflow-hidden border-t border-[#C69C4D]/25"
    >

      <div className="relative z-10 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <p className="text-xs uppercase tracking-[0.28em] text-[#9C7832] mb-2">
            {venue.eyebrow}
          </p>
          <h2 className="font-royal text-3xl sm:text-5xl text-[#214E3D] font-semibold">
            {venue.title}
          </h2>
          <OrnamentalDivider />

          {/* Compact Integrated Countdown */}
          {isPassed ? (
            <p className="font-editorial text-2xl text-[#214E3D]">
              {countdown.passedMessage}
            </p>
          ) : (
            <div className="inline-flex items-center gap-6 sm:gap-10 px-6 py-3 rounded-2xl bg-[#FDFBF7]/95 border border-[#C69C4D]/40 shadow-sm mt-2">
              {[
                { val: days, label: 'Days' },
                { val: hours, label: 'Hours' },
                { val: minutes, label: 'Mins' },
                { val: seconds, label: 'Secs' },
              ].map((u) => (
                <div key={u.label} className="text-center">
                  <span className="font-editorial text-2xl sm:text-3xl font-semibold text-[#214E3D] block leading-none">
                    {String(u.val).padStart(2, '0')}
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.18em] text-[#9C7832]">
                    {u.label}
                  </span>
                </div>
              ))}
            </div>
          )}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 rounded-2xl bg-[#FDFBF7]/95 backdrop-blur-sm border border-[#C69C4D]/45 p-6 shadow-sm flex flex-col justify-between"
          >
            <div>
              <div className="rounded-xl overflow-hidden h-52 mb-5 border border-[#C69C4D]/30">
                <img
                  src={venue.image}
                  alt={venue.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#214E3D] mb-2">
                {venue.name}
              </h3>
              <p className="flex items-start gap-2 text-sm text-[#3B2F2F]/85 mb-5">
                <MapPin className="w-4 h-4 text-[#9C7832] shrink-0 mt-1" />
                <span>{venue.address}</span>
              </p>

              <div className="space-y-2 text-xs text-[#3B2F2F]/80 border-t border-[#C69C4D]/25 pt-4 mb-6">
                <p className="flex items-center gap-2">
                  <Plane className="w-3.5 h-3.5 text-[#9C7832] shrink-0" />
                  <span>Pune International Airport (PNQ) — ~20 mins drive</span>
                </p>
                <p className="flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-[#9C7832] shrink-0" />
                  <span>Check-in: 2:00 PM · Valet parking available</span>
                </p>
              </div>
            </div>

            <a
              href={venue.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 w-full py-3.5 rounded-full bg-[#214E3D] text-[#FDFBF7] text-xs font-medium uppercase tracking-[0.2em] hover:bg-[#9C7832] transition-colors shadow-sm"
            >
              <Navigation className="w-4 h-4" />
              <span>Get Directions</span>
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 rounded-2xl overflow-hidden border border-[#C69C4D]/45 bg-[#FDFBF7] shadow-sm flex flex-col"
          >
            <div className="px-5 py-3 bg-[#FAF6F0] border-b border-[#C69C4D]/25 flex items-center justify-between">
              <span className="text-xs uppercase tracking-[0.2em] text-[#214E3D] font-medium">
                Koregaon Park, Pune
              </span>
              <div className="inline-flex p-1 rounded-full bg-white border border-[#C69C4D]/35">
                <button
                  type="button"
                  onClick={() => setMapMode('standard')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] uppercase tracking-wider cursor-pointer ${
                    mapMode === 'standard'
                      ? 'bg-[#214E3D] text-white'
                      : 'text-[#3B2F2F]/70'
                  }`}
                >
                  <MapIcon className="w-3 h-3" />
                  <span>Standard</span>
                </button>
                <button
                  type="button"
                  onClick={() => setMapMode('satellite')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] uppercase tracking-wider cursor-pointer ${
                    mapMode === 'satellite'
                      ? 'bg-[#214E3D] text-white'
                      : 'text-[#3B2F2F]/70'
                  }`}
                >
                  <Satellite className="w-3 h-3" />
                  <span>Satellite</span>
                </button>
              </div>
            </div>

            <iframe
              key={mapMode}
              title={`${venue.name} ${mapMode} map`}
              src={activeEmbed}
              className="w-full flex-1 min-h-[360px] sm:min-h-[430px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
