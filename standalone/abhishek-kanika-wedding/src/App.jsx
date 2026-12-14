import React, { useEffect, useState } from 'react';
import Hero from './components/Hero';
import Invitation from './components/Invitation';
import OurStory from './components/OurStory';
import WeddingEvents from './components/WeddingEvents';
import Location from './components/Location';
import RSVP from './components/RSVP';
import Footer from './components/Footer';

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
    <div className="min-h-screen bg-ivory text-ink">
      <main>
        <Hero reducedMotion={reducedMotion} />
        <Invitation reducedMotion={reducedMotion} />
        <OurStory reducedMotion={reducedMotion} />
        <WeddingEvents reducedMotion={reducedMotion} />
        <Location reducedMotion={reducedMotion} />
        <RSVP reducedMotion={reducedMotion} />
      </main>
      <Footer reducedMotion={reducedMotion} />
    </div>
  );
}
