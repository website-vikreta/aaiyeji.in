import React from 'react';
import Navbar from './components/Navbar';
import { useReducedMotionSafe } from './hooks/useReducedMotionSafe';
import HeroExperience from './sections/HeroExperience';
import CarTransition from './sections/CarTransition';
import CoupleStory from './sections/CoupleStory';
import WeddingEvents from './sections/WeddingEvents';
import EditorialGallery from './sections/EditorialGallery';
import VenueSection from './sections/VenueSection';
import RsvpSection from './sections/RsvpSection';
import FinalFarewell from './sections/FinalFarewell';

export default function App() {
  const reducedMotion = useReducedMotionSafe();

  return (
    <div className="min-h-screen bg-ivory text-wine selection:bg-burgundy selection:text-ivory">
      <Navbar />
      <main>
        <HeroExperience reducedMotion={reducedMotion} />
        <CarTransition reducedMotion={reducedMotion} />
        <CoupleStory />
        <WeddingEvents />
        <EditorialGallery />
        <VenueSection />
        <RsvpSection />
      </main>
      <FinalFarewell />
    </div>
  );
}
