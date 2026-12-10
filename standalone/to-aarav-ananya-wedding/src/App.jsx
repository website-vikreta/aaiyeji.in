import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import SwargNavbar from './components/SwargNavbar';
import GatesOfHeaven from './components/GatesOfHeaven';
import CoupleStory from './components/CoupleStory';
import FourGardens from './components/FourGardens';
import SwargVenueMap from './components/SwargVenueMap';
import InvitationRSVP from './components/InvitationRSVP';
import FinalBlessingScene from './components/FinalBlessingScene';
import { weddingConfig } from './data/weddingConfig';
import { swargAudio } from './utils/swargAudio';

export default function App() {
  const [gatesOpen, setGatesOpen] = useState(false);
  const pageRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: pageRef,
    offset: ['start start', 'end end'],
  });

  // Gentle parallax motion for the continuous wedding architecture backdrop
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '-8%']);

  // Attempt automatic background music playback on load;
  // if browser blocks autoplay, start on the visitor's first interaction.
  useEffect(() => {
    let cleanedUp = false;

    const handleFirstInteraction = async () => {
      if (cleanedUp || swargAudio.userDisabled || swargAudio.isPlaying) return;
      const ok = await swargAudio.play();
      if (ok) {
        removeListeners();
      }
    };

    const removeListeners = () => {
      window.removeEventListener('pointerdown', handleFirstInteraction);
      window.removeEventListener('keydown', handleFirstInteraction);
      window.removeEventListener('touchstart', handleFirstInteraction);
    };

    swargAudio.play().then((started) => {
      if (!started && !cleanedUp) {
        window.addEventListener('pointerdown', handleFirstInteraction, { passive: true });
        window.addEventListener('keydown', handleFirstInteraction, { passive: true });
        window.addEventListener('touchstart', handleFirstInteraction, { passive: true });
      }
    });

    return () => {
      cleanedUp = true;
      removeListeners();
    };
  }, []);

  const handleEnterWorld = () => {
    setGatesOpen(true);
    if (!swargAudio.userDisabled && !swargAudio.isPlaying) {
      swargAudio.play();
    }
    setTimeout(() => {
      const coupleEl = document.getElementById('couple');
      if (coupleEl) {
        coupleEl.scrollIntoView({ behavior: 'smooth' });
      }
    }, 1150);
  };

  return (
    <div
      ref={pageRef}
      className="relative min-h-screen bg-[#FDFBF7] text-[#3B2F2F] selection:bg-[#E8C5B0]/40 overflow-x-hidden"
    >
      {/* Continuous Parallax White-Marble Mandap & Garden Backdrop */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <motion.img
          src={weddingConfig.images.continuousBg}
          alt=""
          style={{ y: bgY }}
          className="w-full h-[112%] object-cover object-center opacity-35 will-change-transform"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#FDFBF7]/75 via-[#FAF6F0]/68 to-[#FDFBF7]/82" />
      </div>

      <div className="relative z-10">
        <SwargNavbar />
        <main>
          <GatesOfHeaven gatesOpen={gatesOpen} onEnterWorld={handleEnterWorld} />
          <CoupleStory />
          <FourGardens />
          <SwargVenueMap />
          <InvitationRSVP />
        </main>
        <FinalBlessingScene />
      </div>
    </div>
  );
}
