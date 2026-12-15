import { motion } from 'framer-motion';

export default function SumieTransition({
  kanji = '富士山',
  caption = 'Two Paths Beneath One Rising Sun',
  topFade = 'from-[#0d0c0b]',
  bottomFade = 'to-[#f4efe6]',
}) {
  return (
    <div
      aria-hidden="true"
      className="relative h-64 w-full overflow-hidden bg-[#f4efe6] sm:h-80 md:h-96"
    >
      <motion.div
        initial={{ opacity: 0, scale: 1.06 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0"
      >
        <img
          src="/images/sumi-e-fuji-sun.webp"
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-center"
        />
      </motion.div>

      {/* Seamless top and bottom blending into adjacent sections */}
      <div
        className={`pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b ${topFade} to-transparent`}
      />
      <div
        className={`pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent ${bottomFade}`}
      />

      {/* Subtle centered Japanese poetic seal */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.1, delay: 0.25 }}
        className="relative z-10 flex h-full items-center justify-center px-6"
      >
        <div className="border border-[#8c1d18]/35 bg-[#f4efe6]/85 px-6 py-3 text-center shadow-lg backdrop-blur-sm">
          <p className="font-jp text-sm tracking-[0.35em] text-[#8c1d18]">{kanji}</p>
          <p className="mt-1 font-serif-editorial text-sm italic tracking-[0.08em] text-[#171412] sm:text-base">
            {caption}
          </p>
        </div>
      </motion.div>
    </div>
  );
}
