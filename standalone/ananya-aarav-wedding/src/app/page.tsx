"use client";

import { useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import {
  AmbientAudioHandle,
  AmbientAudioPlayer,
} from "@/components/AmbientAudioPlayer";
import { ClosingSection } from "@/components/ClosingSection";
import { ExhibitGallery } from "@/components/ExhibitGallery";
import { GuestRegister } from "@/components/GuestRegister";
import { HeroEntrance } from "@/components/HeroEntrance";
import { IntroductionWing } from "@/components/IntroductionWing";
import { MuseumNavigation } from "@/components/MuseumNavigation";
import { TheMasterpiece } from "@/components/TheMasterpiece";
import { WeddingCollection } from "@/components/WeddingCollection";

export default function HomePage() {
  const [hasEntered, setHasEntered] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const audioRef = useRef<AmbientAudioHandle>(null);

  const handleEnterExhibition = () => {
    setHasEntered(true);
    audioRef.current?.startIfAllowed();
    setIsTransitioning(true);

    setTimeout(() => {
      const introEl = document.getElementById("introduction");
      introEl?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 280);

    setTimeout(() => {
      setIsTransitioning(false);
    }, 950);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#F5F0E6] text-[#24221F]">
        {/* Smooth golden gallery veil pulse when entering the exhibition */}
        <AnimatePresence>
          {isTransitioning ? (
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.48 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45 }}
              className="pointer-events-none fixed inset-0 z-50 bg-[#24221F]"
            />
          ) : null}
        </AnimatePresence>

        <MuseumNavigation visible={hasEntered} />

        <main>
          <HeroEntrance
            onEnterExhibition={handleEnterExhibition}
            hasEntered={hasEntered}
          />
          <IntroductionWing />
          <ExhibitGallery />
          <WeddingCollection />
          <TheMasterpiece />
          <GuestRegister />
        </main>

        <ClosingSection />
        <AmbientAudioPlayer ref={audioRef} />
      </div>
    </MotionConfig>
  );
}
