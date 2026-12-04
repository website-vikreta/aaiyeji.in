import React from 'react';
import PalaceHero from './components/PalaceHero';
import WeddingStory from './components/WeddingStory';
import FamilyIntroduction from './components/FamilyIntroduction';
import WeddingEvents from './components/WeddingEvents';
import CoupleSection from './components/CoupleSection';
import Countdown from './components/Countdown';
import WeddingInvitation from './components/WeddingInvitation';
import RSVPSection from './components/RSVPSection';
import Footer from './components/Footer';
import PalaceControls from './components/PalaceControls';
import { GoldenParticles } from './components/PalaceOrnament';

export default function HomePage() {
  return (
    <main className="relative min-h-screen w-full palace-backdrop text-[#F5EAD5] overflow-x-hidden">
      <GoldenParticles />
      <PalaceControls />

      <PalaceHero />
      <WeddingStory />
      <FamilyIntroduction />
      <WeddingEvents />
      <CoupleSection />
      <Countdown />
      <WeddingInvitation />
      <RSVPSection />
      <Footer />
    </main>
  );
}
