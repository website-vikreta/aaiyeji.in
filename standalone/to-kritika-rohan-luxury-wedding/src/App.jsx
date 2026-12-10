import React, { useEffect, useState } from 'react';
import OpeningSection from './components/OpeningSection';
import FamilyInvitationSection from './components/FamilyInvitationSection';
import CulturalThresholdSection from './components/CulturalThresholdSection';
import CelebrationsTimelineSection from './components/CelebrationsTimelineSection';
import WeddingCeremonySection from './components/WeddingCeremonySection';
import VenueDirectionsSection from './components/VenueDirectionsSection';
import ClosingBlessingsSection from './components/ClosingBlessingsSection';
import SectionConnector from './components/SectionConnector';
import MusicToggle from './components/MusicToggle';

export default function App() {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return (
    <div className="min-h-screen bg-[#F6EDE0] text-espresso">
      <MusicToggle />
      <main>
        <OpeningSection reducedMotion={reducedMotion} />
        <SectionConnector />
        <FamilyInvitationSection reducedMotion={reducedMotion} />
        <SectionConnector />
        <CulturalThresholdSection reducedMotion={reducedMotion} />
        <SectionConnector />
        <CelebrationsTimelineSection reducedMotion={reducedMotion} />
        <SectionConnector />
        <WeddingCeremonySection reducedMotion={reducedMotion} />
        <SectionConnector />
        <VenueDirectionsSection reducedMotion={reducedMotion} />
        <SectionConnector />
      </main>
      <ClosingBlessingsSection reducedMotion={reducedMotion} />
    </div>
  );
}
