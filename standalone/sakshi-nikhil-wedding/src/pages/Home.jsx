import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import RoyalEnvelope from '../components/letter/RoyalEnvelope';
import VerticalInvitation from '../components/letter/VerticalInvitation';
import MusicMuteButton from '../components/motion/MusicMuteButton';
import { disposeWeddingAudio } from '../utils/weddingAudio';

/**
 * Sakshi Jain & Nikhil Jain — Royal Gwalior Wedding Invitation
 * - Preserved 4-flap royal maroon envelope with separated upright typography layer
 * - Zero Skip Intro option
 * - Mounts VerticalInvitation cleanly on envelope bridge handoff so every scroll
 *   observer initializes deterministically on the unlocked vertical document
 */
export default function Home({ t, language = 'hi' }) {
  const [opened, setOpened] = useState(false);

  useEffect(() => {
    document.body.style.overflow = opened ? '' : 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [opened]);

  useEffect(() => {
    return () => {
      disposeWeddingAudio();
    };
  }, []);

  return (
    <div className="vi-app">
      {opened && <VerticalInvitation t={t} language={language} />}

      <AnimatePresence>
        {!opened && (
          <motion.div
            key="royal-envelope-intro"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            style={{ position: 'fixed', inset: 0, zIndex: 100 }}
          >
            <RoyalEnvelope onOpened={() => setOpened(true)} language={language} />
          </motion.div>
        )}
      </AnimatePresence>

      <MusicMuteButton language={language} />
    </div>
  );
}
