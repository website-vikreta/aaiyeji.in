"use client";

import React, { useState } from "react";
import { AmbientAudio } from "@/components/AmbientAudio";
import { CelebrationsSection } from "@/components/CelebrationsSection";
import { ClosingFooter } from "@/components/ClosingFooter";
import { EnvelopeGate } from "@/components/EnvelopeGate";
import { FloatingNav } from "@/components/FloatingNav";
import { FloatingPetals } from "@/components/FloatingPetals";
import { GallerySection } from "@/components/GallerySection";
import { HeroSection } from "@/components/HeroSection";
import { RsvpSection } from "@/components/RsvpSection";
import { StorySection } from "@/components/StorySection";
import { VenueSection } from "@/components/VenueSection";

export function MograChandaniPage() {
  const [entered, setEntered] = useState(false);
  const [playChime, setPlayChime] = useState(false);

  const handleEnter = (withMusic = false) => {
    setEntered(true);
    if (withMusic) {
      setPlayChime(true);
    }
  };

  return (
    <div className="min-h-screen bg-[#102D25] text-[#F1E8D9]">
      {!entered && <EnvelopeGate onEnter={handleEnter} />}
      {entered && <FloatingNav />}
      {entered && <FloatingPetals />}

      <main>
        <HeroSection />
        <StorySection />
        <CelebrationsSection />
        <VenueSection />
        <GallerySection />
        <RsvpSection />
      </main>

      <ClosingFooter />
      {entered && <AmbientAudio autoTrigger={playChime} />}
    </div>
  );
}
