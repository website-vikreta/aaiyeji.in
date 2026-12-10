import { motion } from 'framer-motion';
import { weddingConfig } from '../config/weddingConfig';

export default function Scene03Samurai() {
  const { kanji, romaji, headline, subheadline, armourImage, katanaImage, swords, virtues } =
    weddingConfig.samurai;

  return (
    <section
      id="samurai"
      className="relative overflow-hidden border-t border-[#c6a769]/25 bg-[#0d0c0b]/45 py-20 md:py-28"
    >
      <div className="relative mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65 }}
          className="mx-auto mb-14 max-w-3xl border border-[#c6a769]/35 bg-[#100e0d]/94 px-6 py-8 text-center shadow-2xl"
        >
          <p className="font-jp text-xs tracking-[0.35em] text-[#c6a769]">
            第三幕 · {kanji} · {romaji}
          </p>
          <h2 className="mt-3 font-serif-editorial text-3xl tracking-[0.12em] text-[#f7f3eb] uppercase sm:text-5xl">
            {headline}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#e6ded0] sm:text-base">
            {subheadline}
          </p>
        </motion.div>

        {/* Samurai House + Armour + Ceremonial Katana */}
        <div className="grid items-stretch gap-8 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7 }}
            className="relative overflow-hidden border border-[#c6a769]/35 bg-[#100e0d]/95 p-3 shadow-2xl lg:col-span-6"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden">
              <img
                src={armourImage}
                alt="Traditional Japanese wooden house with Samurai Yoroi armour, ceremonial Katana on wooden stand, shoji screens, and koi pond"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-center"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0d0c0b]/90 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5">
                <p className="text-xs tracking-[0.22em] text-[#eabec8] uppercase">
                  Samurai Heritage · Yoroi Armour &amp; Katanakake
                </p>
                <p className="mt-1.5 font-serif-editorial text-xl italic text-[#f7f3eb] sm:text-2xl">
                  &ldquo;Quiet strength is forged in patience, tempered by respect, and kept in lifelong devotion.&rdquo;
                </p>
              </div>
            </div>
          </motion.div>

          {/* Samurai Swords & Katanas Detail Column */}
          <div className="flex flex-col justify-between gap-5 lg:col-span-6">
            <div className="overflow-hidden border border-[#c6a769]/30 bg-[#100e0d]/94 p-4 shadow-2xl">
              <div className="aspect-[16/7] w-full overflow-hidden border border-[#c6a769]/20 bg-[#0d0c0b]">
                <img
                  src={katanaImage}
                  alt="Ceremonial Japanese katana blade, tsuba guard, and lacquered saya scabbard"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
              <p className="mt-3 text-xs tracking-[0.24em] text-[#c6a769] uppercase">
                The Ceremonial Blades · Katana &amp; Wakizashi
              </p>
            </div>

            {swords.map((sword) => (
              <div
                key={sword.name}
                className="flex items-start gap-4 border border-[#c6a769]/25 bg-[#100e0d]/94 p-5 shadow-xl"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-[#8c1d18] bg-[#8c1d18]/25 font-jp text-lg text-[#eabec8]">
                  {sword.kanji}
                </span>
                <div>
                  <h3 className="font-serif-editorial text-xl text-[#f7f3eb]">
                    {sword.name}
                  </h3>
                  <p className="mt-0.5 text-xs tracking-[0.14em] text-[#c6a769] uppercase">
                    {sword.detail}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#e6ded0]/90">
                    {sword.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Five Virtues of Bushido */}
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {virtues.map((virtue) => (
            <div
              key={virtue.name}
              className="border border-[#c6a769]/25 bg-[#100e0d]/94 p-5 text-center shadow-xl transition-colors hover:border-[#c6a769]/65"
            >
              <span className="font-jp text-2xl text-[#eabec8]">{virtue.kanji}</span>
              <h3 className="mt-2 font-serif-editorial text-lg tracking-[0.14em] text-[#f7f3eb] uppercase">
                {virtue.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#e6ded0]/90">
                {virtue.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
