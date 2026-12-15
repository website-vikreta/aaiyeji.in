import { motion } from 'framer-motion';
import { weddingConfig } from '../config/weddingConfig';
import LanternMotif from './LanternMotif';

export default function Scene02Reveal() {
  const { bride, groom, monogram } = weddingConfig.couple;
  const { kanji, heading, subtitle, materials } = weddingConfig.attire;

  const profiles = [
    { ...groom, alignment: 'md:translate-y-0' },
    { ...bride, alignment: 'md:translate-y-6' },
  ];

  return (
    <section
      id="reveal"
      className="relative overflow-hidden border-t border-[#c6a769]/25 bg-[#0d0c0b]/35 py-20 md:py-28"
    >
      <div className="relative mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65 }}
          className="mx-auto mb-14 max-w-3xl border border-[#c6a769]/35 bg-[#100e0d]/92 px-6 py-8 text-center shadow-2xl"
        >
          <p className="font-jp text-xs tracking-[0.35em] text-[#eabec8]">
            第二幕 · THE ROYAL JAPANESE REVEAL
          </p>
          <h2 className="mt-3 font-serif-editorial text-3xl tracking-[0.12em] text-[#f7f3eb] uppercase sm:text-5xl">
            Two Souls United in Grace
          </h2>
          <p className="mt-3 font-serif-editorial text-xl tracking-[0.08em] text-[#c6a769]">
            {groom.name} &amp; {bride.name}
          </p>
          <div className="mx-auto mt-5 flex items-center justify-center gap-4">
            <span className="h-[1px] w-16 bg-[#c6a769]/50" />
            <span className="flex h-10 w-10 items-center justify-center border border-[#8c1d18] bg-[#8c1d18]/35 font-jp text-lg text-[#c6a769]">
              {monogram}
            </span>
            <span className="h-[1px] w-16 bg-[#c6a769]/50" />
          </div>
        </motion.div>

        {/* Couple Portrait Cards */}
        <div className="grid gap-10 md:grid-cols-2 md:gap-12">
          {profiles.map((person, index) => (
            <motion.article
              key={person.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, delay: index * 0.1 }}
              className={`group relative border border-[#c6a769]/30 bg-[#100e0d]/94 p-5 shadow-2xl sm:p-7 ${person.alignment}`}
            >
              <div className="relative aspect-[3/4] overflow-hidden border border-[#c6a769]/25 bg-[#0d0c0b]">
                <img
                  src={person.image}
                  alt={`${person.name} in ${person.title}`}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d0c0b] via-[#0d0c0b]/25 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-3">
                  <div>
                    <p className="text-xs tracking-[0.22em] text-[#eabec8] uppercase">
                      {person.title}
                    </p>
                    <h3 className="mt-1 font-serif-editorial text-2xl tracking-[0.06em] text-[#f7f3eb] sm:text-3xl">
                      {person.name}
                    </h3>
                  </div>
                  <span className="font-jp text-sm tracking-[0.15em] text-[#e8dfd1]/90">
                    {person.japaneseName}
                  </span>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-b border-[#c6a769]/20 pb-3 text-xs tracking-[0.18em] text-[#c6a769] uppercase">
                <span>{person.lineage}</span>
                <span className="h-2 w-2 rotate-45 bg-[#8c1d18]" />
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#e6ded0] sm:text-base">
                {person.bio}
              </p>
            </motion.article>
          ))}
        </div>

        <LanternMotif label="提灯 · Chōchin Warm Welcome" />

        {/* Traditional Japanese Dressing Materials & Textiles (Waso) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65 }}
          className="border border-[#c6a769]/30 bg-[#100e0d]/94 p-6 shadow-2xl sm:p-10"
        >
          <div className="mb-8 text-center">
            <p className="font-jp text-xs tracking-[0.32em] text-[#c6a769]">
              {kanji} · JAPANESE CEREMONIAL DRESSING MATERIALS
            </p>
            <h3 className="mt-2 font-serif-editorial text-2xl tracking-[0.1em] text-[#f7f3eb] uppercase sm:text-4xl">
              {heading}
            </h3>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#e6ded0] sm:text-base">
              {subtitle}
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {materials.map((item) => (
              <div
                key={item.name}
                className="flex flex-col justify-between border border-[#c6a769]/25 bg-[#171412] p-5 transition-colors hover:border-[#c6a769]/60"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-jp text-xl text-[#eabec8]">{item.kanji}</span>
                    <span className="h-1.5 w-1.5 rotate-45 bg-[#c6a769]" />
                  </div>
                  <h4 className="mt-3 font-serif-editorial text-xl text-[#f7f3eb]">
                    {item.name}
                  </h4>
                  <p className="mt-1 text-xs font-medium tracking-[0.12em] text-[#c6a769] uppercase">
                    {item.fabric}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#e6ded0]/90">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
