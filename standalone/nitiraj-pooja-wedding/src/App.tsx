import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  INVITATION_CONTENT,
  InvitationVariant,
  Language,
  RECEPTION_INVITATION_CONTENT,
} from './data/content';
import { CinematicEnvironment } from './components/CinematicEnvironment';
import { OrnamentalSideBorders } from './components/OrnamentalSideBorders';
import { FloatingPetals } from './components/FloatingPetals';
import { BackgroundMusic, BackgroundMusicHandle } from './components/BackgroundMusic';
import { PeacockBlossomLanding } from './components/PeacockBlossomLanding';
import { HeroSection } from './components/HeroSection';
import { CoupleIntroduction } from './components/CoupleIntroduction';
import { DivineStorySection } from './components/DivineStorySection';
import { DwarkaPalaceSection } from './components/DwarkaPalaceSection';
import { WeddingTimeline } from './components/WeddingTimeline';
import { InvitationMessage } from './components/InvitationMessage';
import { VenueSection } from './components/VenueSection';
import { RsvpSection } from './components/RsvpSection';
import { ClosingScene } from './components/ClosingScene';

interface RouteState {
  lang: Language;
  variant: InvitationVariant;
}

const detectRoute = (): RouteState => {
  if (typeof window === 'undefined') return { lang: 'mr', variant: 'full' };
  const path = window.location.pathname.toLowerCase().replace(/\/+$/, '');
  if (path.endsWith('/reception/en')) return { lang: 'en', variant: 'reception' };
  if (path.endsWith('/reception')) return { lang: 'mr', variant: 'reception' };
  if (path.endsWith('/en')) return { lang: 'en', variant: 'full' };
  return { lang: 'mr', variant: 'full' };
};

export const App: React.FC = () => {
  const [route, setRoute] = useState<RouteState>(detectRoute);
  const [isOpening, setIsOpening] = useState(false);
  const [invitationOpened, setInvitationOpened] = useState(false);
  const musicRef = useRef<BackgroundMusicHandle>(null);
  const { lang, variant } = route;
  const content =
    variant === 'reception'
      ? RECEPTION_INVITATION_CONTENT[lang]
      : INVITATION_CONTENT[lang];

  useEffect(() => {
    const onPopState = () => {
      setRoute(detectRoute());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.body.dataset.lang = lang;
    document.title = content.metaTitle;
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) {
      descMeta.setAttribute('content', content.metaDescription);
    }
  }, [lang, content.metaTitle, content.metaDescription]);

  return (
    <>
      {/* Cold-Press Canvas Peacock Feather Opening Cover */}
      {!invitationOpened && (
        <PeacockBlossomLanding
          lang={lang}
          content={content.opening}
          familiesLine={`${content.familyInvitation.brideFamily} · ${content.familyInvitation.groomFamily}`}
          venueShort={
            lang === 'mr' ? 'स्टार रिसॉर्ट, भुसावळ' : 'Star Resort, Bhusawal'
          }
          onStartOpening={() => {
            setIsOpening(true);
            musicRef.current?.startPlayback();
          }}
          onOpened={() => setInvitationOpened(true)}
        />
      )}

      {/* Ambient Radha-Krishna Background Music (starts on feather tap) */}
      <BackgroundMusic
        ref={musicRef}
        lang={lang}
        visible={isOpening || invitationOpened}
      />

      {/* Rich Powder-Blue Damask, Giant Low-Opacity Peacock Feather Watermark & Petals */}
      <CinematicEnvironment />
      <OrnamentalSideBorders />
      <FloatingPetals depth="background" density="light" />

      <motion.main
        initial={false}
        animate={
          isOpening || invitationOpened
            ? { opacity: 1, scale: 1 }
            : { opacity: 0.16, scale: 0.96 }
        }
        transition={{
          duration: 0.78,
          delay: isOpening && !invitationOpened ? 0.24 : 0,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        {/* Hero — Hand-Painted Watercolor Joined Hands & Scratch-Card Date Reveal */}
        <HeroSection lang={lang} content={content.opening} />

        {/* Section 1 — Couple Introduction Stationery Card */}
        <CoupleIntroduction lang={lang} content={content.coupleIntro} />

        {/* Section 2 — Divine Blessings (Radha–Krishna Kadamba Spread) */}
        <DivineStorySection lang={lang} content={content.divineBlessings} />

        {/* Section 3 — Celebrations Prelude */}
        <DwarkaPalaceSection lang={lang} content={content.dwarkaChapter} />

        {/* Section 4 — Dynamic Scroll-Driven Royal-Blue Wedding Timeline */}
        <WeddingTimeline lang={lang} content={content.eventsSection} />

        {/* Section 5 — Printed Family Invitation Card */}
        <InvitationMessage content={content.familyInvitation} />

        {/* Section 6 — Royal Venue Card (Star Resort with Dwarka Sunset Banner) */}
        <VenueSection lang={lang} content={content.venue} />

        {/* Section 7 — WhatsApp RSVP Card (+91 91304 26472) */}
        <RsvpSection
          lang={lang}
          content={content.rsvp}
          datesLabel={content.closing.dates}
        />

        {/* Section 8 — Closing Blessing & Credit */}
        <ClosingScene lang={lang} content={content.closing} />
      </motion.main>
    </>
  );
};

export default App;
