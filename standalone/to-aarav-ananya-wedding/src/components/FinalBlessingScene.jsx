import { motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { weddingConfig } from '../data/weddingConfig';
import { OrnamentalDivider } from './SwargAtmosphere';

export default function FinalBlessingScene() {
  const { finalScene, brand } = weddingConfig;

  return (
    <footer
      id="blessed-forever"
      className="relative min-h-[70vh] flex flex-col justify-between overflow-hidden border-t border-[#C69C4D]/25"
    >

      <div className="relative z-20 flex-1 flex flex-col items-center justify-center text-center px-6 py-20 max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          {finalScene.lines.map((line) => (
            <p
              key={line}
              className="font-royal text-2xl sm:text-4xl text-[#214E3D] font-semibold tracking-wide mb-4"
            >
              {line}
            </p>
          ))}

          <OrnamentalDivider />

          <h2 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#3B2F2F] mb-2">
            {finalScene.couple}
          </h2>
          <p className="font-royal text-base sm:text-lg tracking-[0.28em] text-[#9C7832] mb-5">
            {finalScene.date}
          </p>

          <p className="text-xs sm:text-sm text-[#3B2F2F]/85 max-w-md mx-auto leading-relaxed mb-8">
            {finalScene.blessingMessage}
          </p>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#214E3D] text-[#FDFBF7] text-xs uppercase tracking-[0.2em] hover:bg-[#9C7832] transition-colors shadow-sm cursor-pointer"
          >
            <ArrowUp className="w-4 h-4" />
            <span>Back to Top</span>
          </button>
        </motion.div>
      </div>

      <div className="relative z-20 border-t border-[#C69C4D]/30 bg-[#FDFBF7]/92 py-4 px-6 text-center">
        <p className="text-xs tracking-[0.12em] text-[#9C7832]">
          {brand.footerCredit}
        </p>
      </div>
    </footer>
  );
}
