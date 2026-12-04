import React from "react";
import Image from "next/image";
import { STORY_MILESTONES } from "../data/kalyanamData";
import { KolamLotusDivider } from "./Illustrations";

export default function StorySection() {
  return (
    <section
      id="story"
      className="surface-ivory-kolam text-[#2C100B] py-20 sm:py-28 px-5 sm:px-10 relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-3xl mx-auto">
          <p className="text-xs sm:text-sm uppercase tracking-[0.3em] font-bold text-[#B91C1C] mb-3">
            Our Love Story · प्रेम गाथा
          </p>
          <h2 className="font-display font-black text-4xl sm:text-6xl md:text-7xl tracking-tight text-[#2C100B] leading-[1.02]">
            From Mylapore Filter Kaapi{" "}
            <span className="italic font-semibold text-[#B91C1C]">
              to Seven Sacred Steps
            </span>
          </h2>
          <KolamLotusDivider color="#D97706" accent="#B91C1C" className="mt-6" />
        </div>

        {/* Open Asymmetric Editorial Spread — NO CARDS */}
        <div className="mt-14 sm:mt-20 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Temple-Arch Framed Romantic Photograph */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative w-full max-w-md">
              {/* Decorative golden kolam halo behind arch */}
              <div
                aria-hidden="true"
                className="absolute -inset-3 sm:-inset-4 temple-arch-frame border-2 border-dashed border-[#D97706]/55 pointer-events-none"
              />
              <div className="relative h-[420px] sm:h-[500px] w-full temple-arch-frame overflow-hidden shadow-[0_24px_60px_rgba(127,29,29,0.22)]">
                <Image
                  src="/invite/meera-karthik-wedding/images/couple-jaimala.jpg"
                  alt="Meera and Karthik laughing while exchanging jasmine and rose garlands"
                  fill
                  sizes="(max-width: 1024px) 100vw, 448px"
                  className="object-cover hover:scale-[1.03] transition-transform duration-700"
                />
              </div>
              <p className="mt-4 text-center font-editorial italic text-lg sm:text-xl text-[#7F1D1D]">
                &ldquo;In every lifetime, the same raga finds us again.&rdquo;
              </p>
            </div>
          </div>

          {/* Flowing Unboxed Prose & Zari Thread Timeline */}
          <div className="lg:col-span-7 space-y-10">
            <p className="font-editorial text-2xl sm:text-3xl leading-relaxed text-[#3B170E]">
              <span className="float-left font-display font-black text-6xl sm:text-7xl text-[#B91C1C] leading-[0.8] mr-3 mt-1">
                W
              </span>
              hat began as an accidental seat-share during Chennai&rsquo;s Margazhi music season quickly unfolded into golden evenings by Marina Beach, temple visits scented with mallipoo jasmine, and two families who felt like one from the very first cup of masala chai.
            </p>

            {/* Open Timeline woven along a continuous golden zari line */}
            <div className="relative pl-8 sm:pl-10 space-y-9 border-l-2 border-[#D97706]/60">
              {STORY_MILESTONES.map((item) => (
                <div key={item.year} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[41px] sm:-left-[49px] top-1.5 w-4 h-4 rounded-full bg-[#B91C1C] ring-4 ring-[#FACC15]"
                  />
                  <p className="text-xs uppercase tracking-[0.26em] font-bold text-[#EA580C]">
                    {item.year}
                  </p>
                  <h3 className="mt-1 font-display font-extrabold text-2xl sm:text-3xl text-[#2C100B]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-base sm:text-lg text-[#4A2014]/90 leading-relaxed">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
