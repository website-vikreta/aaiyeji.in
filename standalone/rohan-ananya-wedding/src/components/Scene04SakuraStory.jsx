import { useState } from 'react';
import { motion } from 'framer-motion';
import { weddingConfig } from '../config/weddingConfig';
import LanternMotif from './LanternMotif';

export default function Scene04SakuraStory() {
  const { storyHeading, storyChapters } = weddingConfig.couple;
  const { kanji, title, meaning } = weddingConfig.lanterns;
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      id="sakura"
      className="relative overflow-hidden border-t border-[#c6a769]/25 bg-[#0d0c0b]/35 py-20 md:py-28"
    >
      <div className="relative mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65 }}
          className="mx-auto mb-14 max-w-3xl border border-[#c6a769]/35 bg-[#100e0d]/94 px-6 py-8 text-center shadow-2xl"
        >
          <p className="font-jp text-xs tracking-[0.35em] text-[#eabec8]">
            第四幕 · 墨絵・桜・禅 · JAPANESE ART &amp; PHILOSOPHY
          </p>
          <h2 className="mt-3 font-serif-editorial text-3xl tracking-[0.12em] text-[#f7f3eb] uppercase sm:text-5xl">
            {storyHeading}
          </h2>
        </motion.div>

        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Interactive Visual Frame featuring Sumi-e Artwork & Zen Scenes */}
          <div className="relative overflow-hidden border border-[#c6a769]/35 bg-[#100e0d]/95 p-3 shadow-2xl lg:col-span-7">
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <img
                key={storyChapters[activeIndex].image}
                src={storyChapters[activeIndex].image}
                alt={storyChapters[activeIndex].title}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-opacity duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0d0c0b]/90 via-[#0d0c0b]/25 to-transparent" />

              <div className="absolute bottom-5 left-6 right-6 flex items-end justify-between">
                <div>
                  <p className="text-xs tracking-[0.22em] text-[#eabec8] uppercase">
                    {storyChapters[activeIndex].romaji}
                  </p>
                  <h3 className="mt-1 font-serif-editorial text-2xl text-[#f7f3eb] sm:text-3xl">
                    {storyChapters[activeIndex].title}
                  </h3>
                </div>
                <span className="font-jp text-3xl text-[#c6a769]/90">
                  {storyChapters[activeIndex].kanji}
                </span>
              </div>
            </div>
          </div>

          {/* Chapter Selector */}
          <div className="space-y-4 lg:col-span-5">
            {storyChapters.map((chapter, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={chapter.title}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`w-full border p-5 text-left shadow-xl transition-colors duration-200 ${
                    isSelected
                      ? 'border-[#c6a769] bg-[#181412]'
                      : 'border-[#c6a769]/25 bg-[#100e0d]/92 hover:border-[#c6a769]/55'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs tracking-[0.2em] text-[#c6a769] uppercase">
                      0{idx + 1} · {chapter.romaji}
                    </span>
                    <span className="font-jp text-lg text-[#eabec8]">{chapter.kanji}</span>
                  </div>
                  <h4 className="mt-1.5 font-serif-editorial text-xl text-[#f7f3eb]">
                    {chapter.title}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#e6ded0]/90">
                    {chapter.text}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        <LanternMotif label="灯籠 · Tōrō Stone Lanterns" />

        {/* Japanese Lantern Symbolism Card */}
        <div className="mx-auto max-w-4xl border border-[#c6a769]/30 bg-[#100e0d]/94 p-6 text-center shadow-2xl sm:p-8">
          <p className="font-jp text-sm tracking-[0.3em] text-[#eabec8]">{kanji}</p>
          <h3 className="mt-2 font-serif-editorial text-2xl text-[#f7f3eb] sm:text-3xl">
            {title}
          </h3>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#e6ded0] sm:text-base">
            {meaning}
          </p>
        </div>
      </div>
    </section>
  );
}
