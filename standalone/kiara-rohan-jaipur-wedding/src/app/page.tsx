'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import { FallingPetals } from '@/components/JaipurOrnaments';
import FloatingNavAndAudio from '@/components/FloatingNavAndAudio';
import PostcardHero from '@/components/PostcardHero';
import TravelJournalStory from '@/components/TravelJournalStory';
import JaipurItineraryMap from '@/components/JaipurItineraryMap';
import JaipurCityscape from '@/components/JaipurCityscape';
import FilmGallery from '@/components/FilmGallery';
import VintageTravelTicket from '@/components/VintageTravelTicket';
import ItineraryRsvp from '@/components/ItineraryRsvp';
import LastPostcardClosing from '@/components/LastPostcardClosing';

export default function HomePage() {
  const [isOpened, setIsOpened] = useState(false);

  const handleOpen = () => {
    setIsOpened(true);
    setTimeout(() => {
      document.getElementById('travel-journal')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 450);
  };

  return (
    <MotionConfig reducedMotion="user">
      <main className="min-h-screen w-full bg-[#FFF5ED] text-[#354B3A] overflow-x-hidden">
        <FallingPetals />
        <FloatingNavAndAudio />

        <PostcardHero isOpened={isOpened} onOpen={handleOpen} />

        <AnimatePresence>
          {isOpened && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.85 }}
            >
              <TravelJournalStory />
              <JaipurItineraryMap />
              <JaipurCityscape />
              <FilmGallery />
              <VintageTravelTicket />
              <ItineraryRsvp />
              <LastPostcardClosing />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Outside the open gate so guests and crawlers both see it */}
        <p className="relative z-10 mt-8 px-4 pb-6 text-center text-[11px] uppercase tracking-[0.2em] text-[#A76B78]">
          Designed with <span aria-label="love">♥</span> by{" "}
          <a href="https://aaiyeji.in" target="_blank" rel="noopener" className="underline underline-offset-4 hover:opacity-80">
            aaiyeji.in
          </a>
        </p>
      </main>
    </MotionConfig>
  );
}
