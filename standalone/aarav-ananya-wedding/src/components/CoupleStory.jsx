import { motion } from 'framer-motion';
import { weddingConfig } from '../data/weddingConfig';
import { OrnamentalDivider } from './SwargAtmosphere';

export default function CoupleStory() {
  const { couple } = weddingConfig;

  return (
    <section
      id="couple"
      className="py-20 sm:py-28 px-4 sm:px-8 bg-transparent border-t border-[#C69C4D]/25"
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <p className="text-xs uppercase tracking-[0.28em] text-[#9C7832] mb-2">
            {couple.eyebrow}
          </p>
          <h2 className="font-royal text-3xl sm:text-5xl text-[#214E3D] font-semibold">
            {couple.title}
          </h2>
          <OrnamentalDivider />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14 items-start mb-12">
          {[couple.groom, couple.bride].map((person, idx) => (
            <motion.div
              key={person.name}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, delay: idx * 0.08 }}
              className="flex flex-col items-center text-center"
            >
              <div className="p-2 rounded-t-full rounded-b-2xl border border-[#C69C4D]/55 bg-white shadow-sm mb-5">
                <div className="w-56 sm:w-64 h-72 sm:h-80 rounded-t-full rounded-b-xl overflow-hidden">
                  <img
                    src={person.image}
                    alt={person.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
              <h3 className="font-editorial text-3xl font-semibold text-[#214E3D] mb-1">
                {person.name}
              </h3>
              <p className="text-xs uppercase tracking-[0.18em] text-[#9C7832]">
                {person.role}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl mx-auto text-center rounded-2xl bg-[#FAF6F0]/92 backdrop-blur-sm border border-[#C69C4D]/35 p-6 sm:p-8 shadow-sm"
        >
          <p className="font-editorial text-xl sm:text-2xl text-[#3B2F2F] leading-relaxed mb-6">
            {couple.story}
          </p>
          <div className="grid grid-cols-3 gap-4 pt-5 border-t border-[#C69C4D]/25">
            {couple.highlights.map((h) => (
              <div key={h.label}>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#9C7832] mb-0.5">
                  {h.label}
                </p>
                <p className="text-xs sm:text-sm font-medium text-[#214E3D]">
                  {h.value}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
