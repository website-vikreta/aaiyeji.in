'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import AlbumCover from './components/AlbumCover';
import PressPlayPlayer from './components/PressPlayPlayer';
import SideAStory from './components/SideAStory';
import MotionPictureEvents from './components/MotionPictureEvents';
import EditorialGallery from './components/EditorialGallery';
import BigDayCountdown from './components/BigDayCountdown';
import RsvpSection from './components/RsvpSection';
import FinalTrackClosing from './components/FinalTrackClosing';

export default function HomePage() {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpen = () => {
    setIsOpen(true);
    setTimeout(() => {
      document.getElementById('press-play')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 500);
  };

  return (
    <MotionConfig reducedMotion="user">
      <main className="min-h-screen w-full bg-[#F8F1E8] text-[#304D3C] overflow-x-hidden">
        <AlbumCover isOpen={isOpen} onOpen={handleOpen} />

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
            >
              <PressPlayPlayer />
              <SideAStory />
              <MotionPictureEvents />
              <EditorialGallery />
              <BigDayCountdown />
              <RsvpSection />
              <FinalTrackClosing />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </MotionConfig>
  );
}
