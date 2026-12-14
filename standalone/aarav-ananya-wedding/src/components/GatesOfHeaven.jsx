import { motion } from 'framer-motion';
import { weddingConfig } from '../data/weddingConfig';
import { OrnamentalDivider } from './SwargAtmosphere';

function MarbleGatePanel({ side, isOpen }) {
  const isLeft = side === 'left';

  return (
    <motion.div
      initial={{ rotateY: 0 }}
      animate={{ rotateY: isOpen ? (isLeft ? -105 : 105) : 0 }}
      transition={{ duration: 1.7, ease: [0.22, 1, 0.36, 1] }}
      style={{
        transformOrigin: isLeft ? 'left center' : 'right center',
        transformStyle: 'preserve-3d',
      }}
      className={`relative w-1/2 h-full bg-gradient-to-b from-[#FFFFFF] via-[#FBF7F0] to-[#F0E6D6] border-2 border-[#C69C4D]/55 shadow-[inset_0_0_40px_rgba(198,156,77,0.12)] flex flex-col justify-between p-3 sm:p-6 ${
        isLeft ? 'rounded-l-2xl' : 'rounded-r-2xl'
      }`}
    >
      <div className="absolute inset-2.5 sm:inset-4 border border-[#C69C4D]/40 rounded-xl pointer-events-none" />

      <div className="relative z-10 flex justify-center pt-4 sm:pt-7">
        <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full border border-[#C69C4D]/55 bg-[#FDFBF7] flex items-center justify-center shadow-sm">
          <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full border border-[#C69C4D]/45 rotate-45" />
        </div>
      </div>

      <div
        className={`relative z-10 flex items-center ${
          isLeft ? 'justify-end pr-2 sm:pr-5' : 'justify-start pl-2 sm:pl-5'
        }`}
      >
        <div className="w-5 h-5 sm:w-7 sm:h-7 rounded-full border-2 border-[#C69C4D] bg-[#FAF6F0] shadow-sm" />
      </div>

      <div className="relative z-10 pb-4 sm:pb-6 flex justify-center">
        <div className="w-3/4 h-12 sm:h-16 rounded-lg border border-[#C69C4D]/30 bg-jaali-subtle" />
      </div>
    </motion.div>
  );
}

export default function GatesOfHeaven({ gatesOpen, onEnterWorld }) {
  const { gates, brand } = weddingConfig;

  const handleScrollToDetails = (e) => {
    e.preventDefault();
    const target = document.getElementById('couple');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="gates-of-heaven"
      className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden px-4 py-16"
    >

      <p className="relative z-20 font-devanagari text-sm sm:text-base text-[#9C7832] tracking-wider mb-2">
        {brand.blessingDevanagari}
      </p>

      <p className="relative z-20 text-xs sm:text-sm text-[#3B2F2F]/85 text-center max-w-md mb-8">
        {gates.inviteLine}
      </p>

      <motion.div
        animate={{ scale: gatesOpen ? 1.02 : 1 }}
        transition={{ duration: 1.4, ease: 'easeOut' }}
        className="relative z-20 w-full max-w-3xl h-[430px] sm:h-[500px] perspective-palace"
      >
        <div className="relative w-full h-full rounded-t-[140px] sm:rounded-t-[200px] rounded-b-2xl border-4 border-[#E7D2A2] bg-white/60 shadow-[0_24px_70px_rgba(156,120,50,0.16)] overflow-hidden p-2 sm:p-3">
          <motion.div
            animate={{ opacity: gatesOpen ? 1 : 0.2 }}
            transition={{ duration: 1.1 }}
            className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,235,180,0.95)_0%,rgba(253,251,247,0.88)_65%,transparent_100%)] flex flex-col items-center justify-center text-center px-6 z-10"
          >
            <p className="font-royal text-xs uppercase tracking-[0.3em] text-[#214E3D] mb-2">
              ॥ शुभ विवाह ॥
            </p>
            <h1 className="font-royal text-3xl sm:text-5xl md:text-6xl font-semibold text-gold-delicate tracking-wide mb-2">
              {gates.coupleDisplay}
            </h1>
            <OrnamentalDivider />
            <p className="font-editorial italic text-xl sm:text-2xl text-[#3B2F2F] mb-1">
              {gates.dateDisplay}
            </p>
            <p className="text-xs uppercase tracking-[0.2em] text-[#214E3D]/80 mb-6">
              {gates.venueLine}
            </p>
            <a
              href="#couple"
              onClick={handleScrollToDetails}
              className="inline-flex items-center px-6 py-2.5 rounded-full bg-[#214E3D] text-[#FDFBF7] text-xs uppercase tracking-[0.22em] hover:bg-[#9C7832] transition-colors shadow-md"
            >
              View Celebrations ↓
            </a>
          </motion.div>

          <div className="relative z-20 flex w-full h-full preserve-3d pointer-events-none">
            <MarbleGatePanel side="left" isOpen={gatesOpen} />
            <MarbleGatePanel side="right" isOpen={gatesOpen} />
          </div>

          {!gatesOpen && (
            <div className="absolute inset-0 z-30 flex flex-col items-center justify-center text-center px-6 bg-[#FDFBF7]/20 backdrop-blur-[1px]">
              <h1 className="font-royal text-3xl sm:text-5xl md:text-6xl font-semibold text-[#3B2F2F] tracking-wider drop-shadow-sm mb-2">
                {gates.coupleDisplay}
              </h1>
              <p className="font-editorial italic text-lg sm:text-2xl text-[#214E3D] mb-1">
                {gates.dateDisplay}
              </p>
              <p className="text-xs uppercase tracking-[0.2em] text-[#3B2F2F]/75 mb-7">
                {gates.venueLine}
              </p>
              <button
                type="button"
                onClick={onEnterWorld}
                className="px-7 py-3.5 rounded-full bg-gradient-to-r from-[#C69C4D] via-[#D9B86C] to-[#C69C4D] text-[#FDFBF7] text-xs sm:text-sm font-medium uppercase tracking-[0.22em] shadow-[0_10px_30px_rgba(198,156,77,0.38)] hover:scale-[1.03] transition-transform cursor-pointer"
              >
                {gates.ctaLabel}
              </button>
            </div>
          )}
        </div>
      </motion.div>
    </section>
  );
}
