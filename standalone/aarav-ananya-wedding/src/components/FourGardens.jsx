import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Clock, MapPin, X, Shirt } from 'lucide-react';
import { weddingConfig } from '../data/weddingConfig';
import { OrnamentalDivider } from './SwargAtmosphere';

export default function FourGardens() {
  const { celebrations } = weddingConfig;
  const [selectedGarden, setSelectedGarden] = useState(null);

  return (
    <section
      id="celebrations"
      className="py-20 sm:py-28 px-4 sm:px-8 bg-transparent border-t border-[#C69C4D]/25"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <p className="text-xs uppercase tracking-[0.28em] text-[#9C7832] mb-2">
            {celebrations.eyebrow}
          </p>
          <h2 className="font-royal text-3xl sm:text-5xl text-[#214E3D] font-semibold">
            {celebrations.title}
          </h2>
          <OrnamentalDivider />
          <p className="text-sm text-[#3B2F2F]/75 max-w-xl mx-auto">
            {celebrations.diningNote}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {celebrations.gardens.map((garden, idx) => (
            <motion.button
              key={garden.id}
              type="button"
              onClick={() => setSelectedGarden(garden)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: idx * 0.06 }}
              whileHover={{ y: -4 }}
              style={{
                backgroundColor: garden.paletteBg,
                borderColor: garden.paletteBorder,
              }}
              className="group text-left rounded-2xl overflow-hidden border shadow-sm hover:shadow-md transition-all cursor-pointer flex flex-col"
            >
              <div className="relative h-56 w-full overflow-hidden">
                <img
                  src={garden.image}
                  alt={garden.name}
                  className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ${
                    garden.isMonochrome ? 'grayscale contrast-115' : ''
                  }`}
                />
                <div
                  className={`absolute inset-0 ${
                    garden.isMonochrome
                      ? 'bg-gradient-to-t from-[#121212]/70 via-transparent to-transparent'
                      : 'bg-gradient-to-t from-black/25 via-transparent to-transparent'
                  }`}
                />
                <span
                  style={{
                    backgroundColor: garden.isMonochrome ? '#FFFFFF' : garden.paletteBg,
                    color: garden.isMonochrome ? '#121212' : garden.paletteAccent,
                  }}
                  className="absolute top-4 left-4 px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-[0.18em] shadow-sm"
                >
                  {garden.date}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <p
                    style={{ color: garden.paletteAccent }}
                    className="text-[11px] uppercase tracking-[0.22em] font-semibold mb-1"
                  >
                    {garden.gardenTitle}
                  </p>
                  <h3
                    className={`font-royal text-2xl sm:text-3xl font-semibold mb-2 ${
                      garden.isMonochrome ? 'text-white' : 'text-[#3B2F2F]'
                    }`}
                  >
                    {garden.name}
                  </h3>
                  <p
                    className={`text-sm leading-relaxed mb-4 ${
                      garden.isMonochrome ? 'text-white/85' : 'text-[#3B2F2F]/80'
                    }`}
                  >
                    {garden.description}
                  </p>
                </div>

                <div
                  className={`flex items-center justify-between pt-3.5 border-t text-xs ${
                    garden.isMonochrome
                      ? 'border-white/15 text-white/85'
                      : 'border-black/10 text-[#3B2F2F]/80'
                  }`}
                >
                  <span>{garden.time}</span>
                  <span
                    style={{ color: garden.paletteAccent }}
                    className="font-semibold uppercase tracking-wider group-hover:underline"
                  >
                    Details →
                  </span>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedGarden && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#3B2F2F]/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
            onClick={() => setSelectedGarden(null)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 16, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 16, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                backgroundColor: selectedGarden.paletteBg,
                borderColor: selectedGarden.paletteBorder,
              }}
              className="relative max-w-2xl w-full rounded-2xl border-2 overflow-hidden shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedGarden(null)}
                aria-label="Close event details"
                className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-white/95 text-[#3B2F2F] flex items-center justify-center shadow cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="h-60 sm:h-68 w-full overflow-hidden">
                <img
                  src={selectedGarden.image}
                  alt={selectedGarden.name}
                  className={`w-full h-full object-cover ${
                    selectedGarden.isMonochrome ? 'grayscale contrast-115' : ''
                  }`}
                />
              </div>

              <div
                className={`p-6 sm:p-8 ${
                  selectedGarden.isMonochrome ? 'text-white' : 'text-[#3B2F2F]'
                }`}
              >
                <p
                  style={{ color: selectedGarden.paletteAccent }}
                  className="text-xs uppercase tracking-[0.25em] font-semibold mb-1"
                >
                  {selectedGarden.gardenTitle}
                </p>
                <h3 className="font-royal text-3xl font-semibold mb-3">
                  {selectedGarden.name}
                </h3>
                <p className="font-editorial text-xl leading-relaxed mb-5">
                  {selectedGarden.description}
                </p>

                <div
                  className={`grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm rounded-xl p-4 border ${
                    selectedGarden.isMonochrome
                      ? 'bg-white/10 border-white/15 text-white'
                      : 'bg-white/80 border-black/5 text-[#3B2F2F]'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Calendar className="w-4 h-4 text-[#9C7832]" />
                    <span>{selectedGarden.date}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Clock className="w-4 h-4 text-[#9C7832]" />
                    <span>{selectedGarden.time}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <MapPin className="w-4 h-4 text-[#9C7832]" />
                    <span>{selectedGarden.venue}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Shirt className="w-4 h-4 text-[#9C7832] shrink-0" />
                    <span>Attire: {selectedGarden.dressCode}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
