"use client";

import React, { useState } from "react";
import { AmbientAudio } from "@/components/AmbientAudio";
import { CelebrationsSection } from "@/components/CelebrationsSection";
import { ClosingFooter } from "@/components/ClosingFooter";
import { GallerySection } from "@/components/GallerySection";
import { HeroSection } from "@/components/HeroSection";
import { RoyalGateOverlay } from "@/components/RoyalGateOverlay";
import { RsvpSection } from "@/components/RsvpSection";
import { StorySection } from "@/components/StorySection";
import { VenueSection } from "@/components/VenueSection";
import { VibrantNav } from "@/components/VibrantNav";
import { VibrantPetals } from "@/components/VibrantPetals";

export function SuryaRangmahalPage() {
  const [entered, setEntered] = useState(false);
  const [playMusic, setPlayMusic] = useState(false);

  const handleEnter = (withMusic = false) => {
    setEntered(true);
    if (withMusic) setPlayMusic(true);
  };

  return (
    <div className="min-h-screen bg-[#064245] text-[#FFF7EC]">
      {!entered && <RoyalGateOverlay onEnter={handleEnter} />}
      {entered && <VibrantNav />}
      {entered && <VibrantPetals />}

      <main>
        <HeroSection />
        <StorySection />
        <CelebrationsSection />
        <VenueSection />
        <GallerySection />
        <RsvpSection />
      </main>

      <ClosingFooter />
      {entered && <AmbientAudio autoTrigger={playMusic} />}
    </div>
  );
}
