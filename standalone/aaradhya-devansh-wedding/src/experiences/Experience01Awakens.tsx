import { useState, useRef } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
} from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { RoyalCrest } from '../components/RoyalCrest';
import { AquaticCausticsCanvas } from '../components/AquaticCausticsCanvas';

interface Experience01AwakensProps {
  doorsOpened: boolean;
  onEnterPalace: () => void;
}

export function Experience01Awakens({
  doorsOpened,
  onEnterPalace,
}: Experience01AwakensProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [bgLoaded, setBgLoaded] = useState(false);

  // Zero-rerender GPU pointer parallax
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const parallaxX = useSpring(rawX, { stiffness: 75, damping: 24, mass: 0.5 });
  const parallaxY = useSpring(rawY, { stiffness: 75, damping: 24, mass: 0.5 });
  const archParallaxX = useSpring(
    useTransform(rawX, (v) => v * 1.6),
    { stiffness: 75, damping: 24 }
  );
  const archParallaxY = useSpring(
    useTransform(rawY, (v) => v * 1.6),
    { stiffness: 75, damping: 24 }
  );

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Multi-plane 3D camera fly-through & pool dive
  const archFlyScale = useTransform(scrollYProgress, [0, 0.45], [1, 2.35]);
  const archFlyOpacity = useTransform(scrollYProgress, [0.15, 0.48], [0.85, 0]);

  const poolZoomScale = useTransform(scrollYProgress, [0, 0.25, 0.78], [1.02, 1.22, 3.85]);
  const poolImageOpacity = useTransform(scrollYProgress, [0, 0.58, 0.8], [1, 0.85, 0]);

  // Entrance headline & crest lift away as we fly through the arch
  const heroTextY = useTransform(scrollYProgress, [0, 0.36], ['0px', '-85px']);
  const heroTextScale = useTransform(scrollYProgress, [0, 0.36], [1, 0.9]);
  const heroTextOpacity = useTransform(scrollYProgress, [0, 0.32], [1, 0]);

  // Underwater mineral-teal depth rises as we cross the water surface
  const underwaterOpacity = useTransform(scrollYProgress, [0.36, 0.7], [0, 1]);
  const causticShift = useTransform(scrollYProgress, [0.35, 1], ['8%', '-8%']);

  // Submerged Marriage Information emerges inside the pool
  const submergedInfoOpacity = useTransform(scrollYProgress, [0.52, 0.72, 0.94, 1], [0, 1, 1, 0.85]);
  const submergedInfoY = useTransform(scrollYProgress, [0.52, 0.74], ['44px', '0px']);
  const submergedInfoScale = useTransform(scrollYProgress, [0.52, 0.76], [0.94, 1]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * -14;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * -10;
    rawX.set(nx);
    rawY.set(ny);
  };

  const { couple, destination, seasonDatesLabel, brand } = weddingConfig;

  return (
    <section
      id="awakens"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      style={{
        position: 'relative',
        height: '225vh',
        width: '100%',
        backgroundColor: '#061217',
      }}
    >
      {/* Sticky 3D Cinema Viewport */}
      <div
        style={{
          position: 'sticky',
          top: 0,
          height: '100svh',
          width: '100%',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          perspective: '1600px',
        }}
      >
        {/* PLANE 1: Palace Courtyard & Reflecting Pool (Zooms into the water) */}
        <motion.div
          style={{
            position: 'absolute',
            inset: '-4%',
            scale: poolZoomScale,
            opacity: poolImageOpacity,
            x: parallaxX,
            y: parallaxY,
            transformOrigin: '50% 82%',
            willChange: 'transform, opacity',
          }}
        >
          <img
            src={destination.heroImage}
            alt="Palace Courtyard and Reflecting Pool in Udaipur"
            onLoad={() => setBgLoaded(true)}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              opacity: bgLoaded ? (doorsOpened ? 0.92 : 0.4) : 0,
              filter: doorsOpened ? 'brightness(0.88) contrast(1.05)' : 'brightness(0.42)',
              transition:
                'opacity 1s cubic-bezier(0.22, 1, 0.36, 1), filter 1.1s cubic-bezier(0.22, 1, 0.36, 1)',
              willChange: 'opacity, filter',
            }}
          />
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(180deg, rgba(7,11,14,0.58) 0%, rgba(7,11,14,0.22) 48%, rgba(6,18,23,0.9) 100%)',
            }}
          />
        </motion.div>

        {/* PLANE 2: Foreground Architectural Cusped-Arch Fly-Through Frame */}
        <motion.div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            scale: archFlyScale,
            opacity: archFlyOpacity,
            x: archParallaxX,
            y: archParallaxY,
            pointerEvents: 'none',
            zIndex: 5,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            willChange: 'transform, opacity',
          }}
        >
          <svg
            viewBox="0 0 1200 800"
            preserveAspectRatio="xMidYMid slice"
            style={{ width: '100%', height: '100%', opacity: doorsOpened ? 0.55 : 0.15, transition: 'opacity 1s ease' }}
            fill="none"
          >
            <path
              d="M0 0 H1200 V800 H0 Z M240 800 V320 C240 210 380 145 480 98 C535 72 572 44 600 18 C628 44 665 72 720 98 C820 145 960 210 960 320 V800 Z"
              fill="#060B10"
              fillRule="evenodd"
            />
            <path
              d="M240 800 V320 C240 210 380 145 480 98 C535 72 572 44 600 18 C628 44 665 72 720 98 C820 145 960 210 960 320 V800"
              stroke="rgba(200,169,106,0.35)"
              strokeWidth="1.5"
            />
          </svg>
        </motion.div>

        {/* PLANE 3: Submerged Aquatic Depth & Light Caustics */}
        <motion.div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            opacity: underwaterOpacity,
            background:
              'linear-gradient(180deg, #061318 0%, #091E25 52%, #061217 100%)',
            pointerEvents: 'none',
            zIndex: 6,
            willChange: 'opacity',
          }}
        >
          <motion.div
            style={{
              position: 'absolute',
              inset: '-10%',
              y: causticShift,
              background:
                'radial-gradient(ellipse 70% 45% at 50% 18%, rgba(200,169,106,0.13) 0%, transparent 65%), radial-gradient(ellipse 60% 50% at 30% 60%, rgba(22,74,88,0.34) 0%, transparent 70%), radial-gradient(ellipse 55% 45% at 75% 70%, rgba(16,58,70,0.28) 0%, transparent 70%)',
              willChange: 'transform',
            }}
          />
        </motion.div>

        {/* PLANE 4: Real-Time Interactive Water Ripples & Shimmering Light Ribbons */}
        <AquaticCausticsCanvas intensity={doorsOpened ? 1 : 0.35} />

        {/* PLANE 5: Submerged Marriage Information (revealed inside the pool) */}
        <motion.div
          style={{
            position: 'absolute',
            zIndex: 10,
            opacity: submergedInfoOpacity,
            y: submergedInfoY,
            scale: submergedInfoScale,
            textAlign: 'center',
            padding: '0 1.5rem',
            maxWidth: 780,
            pointerEvents: 'none',
            willChange: 'transform, opacity',
          }}
        >
          <p
            className="font-sans"
            style={{
              fontSize: '0.7rem',
              letterSpacing: '0.32em',
              textTransform: 'uppercase',
              color: '#C8A96A',
              marginBottom: '1.2rem',
            }}
          >
            Together with their families
          </p>
          <h2
            className="font-editorial"
            style={{
              fontSize: 'clamp(2.4rem, 5.6vw, 4.5rem)',
              fontWeight: 400,
              lineHeight: 1.08,
              color: '#F4EFE6',
              marginBottom: '1rem',
            }}
          >
            {couple.bride.fullName}
            <span
              style={{
                display: 'block',
                fontStyle: 'italic',
                fontSize: '0.5em',
                color: '#C8A96A',
                margin: '0.35rem 0',
              }}
            >
              and
            </span>
            {couple.groom.fullName}
          </h2>
          <div
            style={{
              width: 56,
              height: 1,
              background: 'rgba(200,169,106,0.5)',
              margin: '1.35rem auto',
            }}
          />
          <p
            className="font-sans"
            style={{
              fontSize: '0.78rem',
              letterSpacing: '0.24em',
              textTransform: 'uppercase',
              color: '#DCD4C6',
            }}
          >
            {seasonDatesLabel}
          </p>
          <p
            className="font-editorial"
            style={{
              fontSize: '1.22rem',
              fontStyle: 'italic',
              color: '#9A958C',
              marginTop: '0.45rem',
            }}
          >
            {destination.palaceName}, Lake Pichola
          </p>
        </motion.div>

        {/* PLANE 6: Articulated 3D Palace Doors + Split-Half Rotating Astrolabe Lock */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            pointerEvents: 'none',
            zIndex: 14,
            transformStyle: 'preserve-3d',
          }}
        >
          {/* Left Door */}
          <motion.div
            initial={false}
            animate={{
              rotateY: doorsOpened ? -86 : 0,
              x: doorsOpened ? '-24%' : '0%',
              opacity: doorsOpened ? 0 : 1,
            }}
            transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
            style={{
              width: '50%',
              height: '100%',
              transformOrigin: 'left center',
              background: 'linear-gradient(135deg, #0D1013 0%, #171214 60%, #090C0E 100%)',
              borderRight: '1px solid rgba(200,169,106,0.45)',
              boxShadow: 'inset -40px 0 90px rgba(0,0,0,0.85)',
              position: 'relative',
              overflow: 'hidden',
              willChange: 'transform, opacity',
            }}
          >
            <div
              style={{
                position: 'absolute',
                inset: 'clamp(1rem, 3vw, 2.5rem)',
                border: '1px solid rgba(200,169,106,0.16)',
              }}
            />
            {/* Left half of the rotating astrolabe lock */}
            <motion.div
              animate={{ rotate: doorsOpened ? -90 : 0 }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              style={{
                position: 'absolute',
                right: -130,
                top: '50%',
                marginTop: -130,
                width: 260,
                height: 260,
                borderRadius: '50%',
                border: '1px solid rgba(200,169,106,0.28)',
                boxShadow: 'inset 0 0 0 18px rgba(7,11,14,0.5), inset 0 0 0 19px rgba(200,169,106,0.16)',
              }}
            />
          </motion.div>

          {/* Right Door */}
          <motion.div
            initial={false}
            animate={{
              rotateY: doorsOpened ? 86 : 0,
              x: doorsOpened ? '24%' : '0%',
              opacity: doorsOpened ? 0 : 1,
            }}
            transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
            style={{
              width: '50%',
              height: '100%',
              transformOrigin: 'right center',
              background: 'linear-gradient(225deg, #0D1013 0%, #171214 60%, #090C0E 100%)',
              borderLeft: '1px solid rgba(200,169,106,0.45)',
              boxShadow: 'inset 40px 0 90px rgba(0,0,0,0.85)',
              position: 'relative',
              overflow: 'hidden',
              willChange: 'transform, opacity',
            }}
          >
            <div
              style={{
                position: 'absolute',
                inset: 'clamp(1rem, 3vw, 2.5rem)',
                border: '1px solid rgba(200,169,106,0.16)',
              }}
            />
            {/* Right half of the rotating astrolabe lock */}
            <motion.div
              animate={{ rotate: doorsOpened ? 90 : 0 }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              style={{
                position: 'absolute',
                left: -130,
                top: '50%',
                marginTop: -130,
                width: 260,
                height: 260,
                borderRadius: '50%',
                border: '1px solid rgba(200,169,106,0.28)',
                boxShadow: 'inset 0 0 0 18px rgba(7,11,14,0.5), inset 0 0 0 19px rgba(200,169,106,0.16)',
              }}
            />
          </motion.div>

          {!doorsOpened && (
            <div
              style={{
                position: 'absolute',
                left: '50%',
                top: '14%',
                bottom: '14%',
                width: 1,
                transform: 'translateX(-50%)',
                background:
                  'linear-gradient(to bottom, transparent, rgba(200,169,106,0.55), transparent)',
              }}
            />
          )}
        </div>

        {/* PLANE 7: Entrance Typography & CTA */}
        <motion.div
          style={{
            position: 'relative',
            zIndex: 20,
            y: heroTextY,
            scale: heroTextScale,
            opacity: heroTextOpacity,
            textAlign: 'center',
            padding: '5.5rem 1.5rem 3.5rem',
            maxWidth: 820,
            width: '100%',
            willChange: 'transform, opacity',
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem' }}
          >
            <RoyalCrest initials={couple.monogramInitials} size={92} />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="font-sans"
            style={{
              fontSize: '0.72rem',
              letterSpacing: '0.3em',
              color: '#C8A96A',
              textTransform: 'uppercase',
              marginBottom: '1rem',
            }}
          >
            {brand.openingHeadline}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.95, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="font-display"
            style={{
              fontSize: 'clamp(2.25rem, 6vw, 4.65rem)',
              fontWeight: 400,
              lineHeight: 1.06,
              letterSpacing: '0.12em',
              color: '#F4EFE6',
              marginBottom: '1rem',
            }}
          >
            {brand.title}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="font-editorial"
            style={{
              fontSize: 'clamp(1.6rem, 3.4vw, 2.5rem)',
              fontWeight: 400,
              color: '#F4EFE6',
              letterSpacing: '0.03em',
              marginBottom: '0.65rem',
            }}
          >
            <span>{couple.bride.firstName}</span>
            <span style={{ fontStyle: 'italic', color: '#C8A96A', margin: '0 0.6rem' }}>
              &amp;
            </span>
            <span>{couple.groom.firstName}</span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.45 }}
            className="font-editorial"
            style={{
              fontSize: 'clamp(1.05rem, 1.9vw, 1.25rem)',
              fontStyle: 'italic',
              color: '#DCD4C6',
              marginBottom: '2.25rem',
            }}
          >
            “{brand.tagline}”
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.55 }}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.1rem' }}
          >
            <button type="button" onClick={onEnterPalace} className="btn-royal">
              <span>{brand.openingCta}</span>
            </button>

            <span
              className="font-sans"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                fontSize: '0.66rem',
                letterSpacing: '0.22em',
                textTransform: 'uppercase',
                color: '#9A958C',
              }}
            >
              <ArrowDown size={12} color="#C8A96A" />
              Scroll to dive into the reflecting pool
            </span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
