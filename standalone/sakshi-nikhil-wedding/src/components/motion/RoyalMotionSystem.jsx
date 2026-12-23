import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ROYAL_ASSETS } from '../../data/royalAssets';

export const ROYAL_EASE = [0.22, 1, 0.36, 1];
export const ROYAL_VIEWPORT = { once: true, amount: 0.08 };

const portalParentVariants = {
  hidden: {},
  visible: {},
};

/**
 * Whisper-thin antique-gold scroll progress hairline (no navbar, no text, zero clutter).
 */
export function ScrollProgressLine() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 32, restDelta: 0.001 });
  return <motion.div className="vi-scroll-progress" style={{ scaleX }} aria-hidden="true" />;
}

/**
 * Bespoke S & N Embossed Royal Monogram Seal
 */
export function RoyalMonogramSeal({ size = 'md', className = '', mount = false, delay = 0 }) {
  const trigger = mount
    ? { initial: { opacity: 0, scale: 0.92 }, animate: { opacity: 1, scale: 1 } }
    : {
        initial: { opacity: 0, scale: 0.94 },
        whileInView: { opacity: 1, scale: 1 },
        viewport: ROYAL_VIEWPORT,
      };

  return (
    <motion.div
      className={`rm-monogram rm-monogram--${size} ${className}`}
      {...trigger}
      transition={{ duration: 0.66, delay, ease: ROYAL_EASE }}
    >
      <img
        src={ROYAL_ASSETS.monogram}
        alt="S and N Royal Monogram"
        className="rm-monogram__img"
        width="640"
        height="663"
      />
    </motion.div>
  );
}

/**
 * Architectural Portal Reveal — outer wrapper stays unclipped so IntersectionObserver fires cleanly.
 */
export function ArchPortalReveal({ children, className = '', delay = 0 }) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={ROYAL_VIEWPORT}
      variants={portalParentVariants}
    >
      <motion.div
        variants={{
          hidden: {
            opacity: 0,
            clipPath: 'inset(10% 4% 2% 4% round 38% 38% 0% 0%)',
            y: 14,
          },
          visible: {
            opacity: 1,
            clipPath: 'inset(0% 0% 0% 0% round 0% 0% 0% 0%)',
            y: 0,
            transition: { duration: 0.74, delay, ease: ROYAL_EASE },
          },
        }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

/**
 * Jharokha / Gallery Curtain Reveal — outer wrapper stays unclipped.
 */
export function MaskedArtReveal({ children, className = '', delay = 0, direction = 'up' }) {
  const startClip =
    direction === 'center'
      ? 'inset(6% 10% 6% 10%)'
      : direction === 'down'
        ? 'inset(0% 0% 100% 0%)'
        : 'inset(12% 0% 0% 0%)';

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={ROYAL_VIEWPORT}
      variants={portalParentVariants}
    >
      <motion.div
        variants={{
          hidden: { opacity: 0, clipPath: startClip, scale: direction === 'down' ? 1 : 1.02 },
          visible: {
            opacity: 1,
            clipPath: 'inset(0% 0% 0% 0%)',
            scale: 1,
            transition: { duration: 0.72, delay, ease: ROYAL_EASE },
          },
        }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

/**
 * Hero-only Architectural Reveal (runs promptly right after envelope opening finishes)
 */
export function HeroStageReveal({ children, className = '', delay = 0 }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, clipPath: 'inset(8% 3% 0% 3% round 40% 40% 0% 0%)', scale: 1.02 }}
      animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 0% 0% 0% 0%)', scale: 1 }}
      transition={{ duration: 0.7, delay, ease: ROYAL_EASE }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Editorial Typography Entrance — outer mask unshifted for reliable IntersectionObserver.
 */
export function EditorialTitleReveal({ children, className = '', delay = 0 }) {
  return (
    <motion.span
      className={`rm-title-mask ${className}`}
      initial="hidden"
      whileInView="visible"
      viewport={ROYAL_VIEWPORT}
    >
      <motion.span
        className="rm-title-mask__inner"
        variants={{
          hidden: { y: '100%', opacity: 0 },
          visible: {
            y: '0%',
            opacity: 1,
            transition: { duration: 0.64, delay, ease: ROYAL_EASE },
          },
        }}
      >
        {children}
      </motion.span>
    </motion.span>
  );
}

export function StationeryReveal({ children, className = '', delay = 0.06 }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={ROYAL_VIEWPORT}
      transition={{ duration: 0.62, delay, ease: ROYAL_EASE }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Handcrafted Rajasthani SVG Corner Flourish (used selectively on primary ceremonial placards)
 */
export function RoyalCornerFlourish({ corner = 'tl', className = '' }) {
  return (
    <svg
      viewBox="0 0 44 44"
      fill="none"
      className={`rm-corner-svg rm-corner-svg--${corner} ${className}`}
      aria-hidden="true"
    >
      <path d="M2 42 V10 Q2 2 10 2 H42" stroke="currentColor" strokeWidth="1.4" />
      <path d="M7 35 V12 Q7 7 12 7 H35" stroke="currentColor" strokeWidth="0.75" strokeOpacity="0.75" />
      <path
        d="M2 18 C8 18 10 10 18 10 C12 10 10 8 10 2"
        stroke="currentColor"
        strokeWidth="0.95"
      />
      <path
        d="M11 11 L15 11 L15 15 L11 15 Z"
        transform="rotate(45 13 13)"
        fill="currentColor"
        fillOpacity="0.82"
      />
      <circle cx="22" cy="7" r="1.4" fill="currentColor" />
      <circle cx="7" cy="22" r="1.4" fill="currentColor" />
    </svg>
  );
}

/**
 * Ornamental SVG Line-Drawing Divider
 * Variants: `gold` | `light` | `botanical` | `haldi`
 */
export function RoyalSvgFlourish({ variant = 'gold', light = false, className = '', mount = false }) {
  const isLight = light || variant === 'light';
  const isBotanical = variant === 'botanical';
  const triggerProps = mount
    ? { initial: 'hidden', animate: 'visible' }
    : { initial: 'hidden', whileInView: 'visible', viewport: ROYAL_VIEWPORT };

  return (
    <motion.div
      className={`rm-flourish ${isLight ? 'rm-flourish--light' : ''} ${
        isBotanical ? 'rm-flourish--botanical' : ''
      } ${variant === 'haldi' ? 'rm-flourish--haldi' : ''} ${className}`}
      aria-hidden="true"
      {...triggerProps}
    >
      <svg viewBox="0 0 340 34" fill="none" className="rm-flourish__svg">
        <motion.path
          d="M8 17 H126"
          stroke="currentColor"
          strokeWidth="1.15"
          variants={{
            hidden: { pathLength: 0, opacity: 0 },
            visible: { pathLength: 1, opacity: 0.85, transition: { duration: 0.78, ease: ROYAL_EASE } },
          }}
        />
        <motion.path
          d="M332 17 H214"
          stroke="currentColor"
          strokeWidth="1.15"
          variants={{
            hidden: { pathLength: 0, opacity: 0 },
            visible: { pathLength: 1, opacity: 0.85, transition: { duration: 0.78, ease: ROYAL_EASE } },
          }}
        />
        <motion.circle cx="126" cy="17" r="2" fill="currentColor" variants={{ hidden: { scale: 0 }, visible: { scale: 1, transition: { delay: 0.3 } } }} />
        <motion.circle cx="214" cy="17" r="2" fill="currentColor" variants={{ hidden: { scale: 0 }, visible: { scale: 1, transition: { delay: 0.3 } } }} />
        {isBotanical ? (
          <>
            <motion.path
              d="M134 17 Q148 5 170 17 Q192 29 206 17"
              stroke="currentColor"
              strokeWidth="1.2"
              variants={{
                hidden: { pathLength: 0, opacity: 0 },
                visible: { pathLength: 1, opacity: 0.92, transition: { duration: 0.88, delay: 0.08, ease: ROYAL_EASE } },
              }}
            />
            <motion.path
              d="M170 17 C163 9 164 3 170 2 C176 3 177 9 170 17 Z"
              stroke="currentColor"
              strokeWidth="1.15"
              variants={{
                hidden: { pathLength: 0, opacity: 0 },
                visible: { pathLength: 1, opacity: 0.95, transition: { duration: 0.7, delay: 0.16, ease: ROYAL_EASE } },
              }}
            />
            <motion.path
              d="M170 17 C163 25 164 31 170 32 C176 31 177 25 170 17 Z"
              stroke="currentColor"
              strokeWidth="1.15"
              variants={{
                hidden: { pathLength: 0, opacity: 0 },
                visible: { pathLength: 1, opacity: 0.95, transition: { duration: 0.7, delay: 0.2, ease: ROYAL_EASE } },
              }}
            />
            <motion.path
              d="M148 17 C145 13 141 11 138 11 C138 14 142 18 148 17 Z"
              fill="currentColor"
              fillOpacity="0.35"
              stroke="currentColor"
              strokeWidth="0.9"
              variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { delay: 0.36 } } }}
            />
            <motion.path
              d="M192 17 C195 21 199 23 202 23 C202 20 198 16 192 17 Z"
              fill="currentColor"
              fillOpacity="0.35"
              stroke="currentColor"
              strokeWidth="0.9"
              variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { delay: 0.4 } } }}
            />
          </>
        ) : (
          <motion.path
            d="M138 17 C148 17, 152 6, 161 10 C166 4, 170 2, 170 2 C170 2, 174 4, 179 10 C188 6, 192 17, 202 17 C192 17, 188 28, 179 24 C174 30, 170 32, 170 32 C170 32, 166 30, 161 24 C152 28, 148 17, 138 17 Z"
            stroke="currentColor"
            strokeWidth="1.25"
            variants={{
              hidden: { pathLength: 0, opacity: 0 },
              visible: {
                pathLength: 1,
                opacity: 0.96,
                transition: { duration: 0.95, delay: 0.08, ease: ROYAL_EASE },
              },
            }}
          />
        )}
        <motion.circle
          cx="170"
          cy="17"
          r="2.8"
          fill="currentColor"
          variants={{
            hidden: { scale: 0, opacity: 0 },
            visible: { scale: 1, opacity: 0.95, transition: { duration: 0.42, delay: 0.25, ease: ROYAL_EASE } },
          }}
        />
      </svg>
    </motion.div>
  );
}

/**
 * Architectural Scalloped Kangura Band (Gwalior Fort battlement silhouette)
 */
export function RoyalSceneDivider({ tone = 'hero-to-gallery', className = '' }) {
  return (
    <div className={`rm-scene-divider rm-scene-divider--${tone} ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 1200 44"
        preserveAspectRatio="none"
        className="rm-scene-divider__svg"
        fill="none"
      >
        <path
          d="M0 44 L0 26 Q30 26 42 12 Q60 2 78 12 Q90 26 120 26 Q150 26 162 12 Q180 2 198 12 Q210 26 240 26 Q270 26 282 12 Q300 2 318 12 Q330 26 360 26 Q390 26 402 12 Q420 2 438 12 Q450 26 480 26 Q510 26 522 12 Q540 2 558 12 Q570 26 600 26 Q630 26 642 12 Q660 2 678 12 Q690 26 720 26 Q750 26 762 12 Q780 2 798 12 Q810 26 840 26 Q870 26 882 12 Q900 2 918 12 Q930 26 960 26 Q990 26 1002 12 Q1020 2 1038 12 Q1050 26 1080 26 Q1110 26 1122 12 Q1140 2 1158 12 Q1170 26 1200 26 L1200 44 Z"
          fill="currentColor"
          fillOpacity="0.96"
        />
        <path
          d="M0 26 Q30 26 42 12 Q60 2 78 12 Q90 26 120 26 Q150 26 162 12 Q180 2 198 12 Q210 26 240 26 Q270 26 282 12 Q300 2 318 12 Q330 26 360 26 Q390 26 402 12 Q420 2 438 12 Q450 26 480 26 Q510 26 522 12 Q540 2 558 12 Q570 26 600 26 Q630 26 642 12 Q660 2 678 12 Q690 26 720 26 Q750 26 762 12 Q780 2 798 12 Q810 26 840 26 Q870 26 882 12 Q900 2 918 12 Q930 26 960 26 Q990 26 1002 12 Q1020 2 1038 12 Q1050 26 1080 26 Q1110 26 1122 12 Q1140 2 1158 12 Q1170 26 1200 26"
          stroke="#B99A58"
          strokeWidth="1.2"
          strokeOpacity="0.68"
        />
      </svg>
    </div>
  );
}

/**
 * Cusped Rajput / Man Mandir Arch Crown SVG
 */
export function RoyalArchCrownSvg({ className = '', stroke = 'currentColor' }) {
  return (
    <motion.svg
      viewBox="0 0 600 96"
      fill="none"
      className={`rm-arch-crown ${className}`}
      aria-hidden="true"
      initial="hidden"
      whileInView="visible"
      viewport={ROYAL_VIEWPORT}
    >
      <motion.path
        d="M8 94 Q68 92 98 64 Q138 26 196 32 Q226 14 260 24 Q282 12 300 4 Q318 12 340 24 Q374 14 404 32 Q462 26 502 64 Q532 92 592 94"
        stroke={stroke}
        strokeWidth="1.55"
        variants={{
          hidden: { pathLength: 0, opacity: 0 },
          visible: { pathLength: 1, opacity: 0.9, transition: { duration: 1.08, ease: ROYAL_EASE } },
        }}
      />
      <motion.path
        d="M36 94 Q92 90 118 68 Q154 38 206 42 Q232 26 266 34 Q286 22 300 16 Q314 22 334 34 Q368 26 394 42 Q446 38 482 68 Q508 90 564 94"
        stroke={stroke}
        strokeWidth="0.9"
        strokeOpacity="0.65"
        variants={{
          hidden: { pathLength: 0, opacity: 0 },
          visible: { pathLength: 1, opacity: 0.65, transition: { duration: 1.02, delay: 0.14, ease: ROYAL_EASE } },
        }}
      />
      <motion.circle
        cx="300"
        cy="4"
        r="3.2"
        fill={stroke}
        variants={{
          hidden: { scale: 0, opacity: 0 },
          visible: { scale: 1, opacity: 0.95, transition: { delay: 0.42 } },
        }}
      />
    </motion.svg>
  );
}

/**
 * Calm Ceremonial Floral Canopy Reveal (outer wrapper stays unclipped!)
 */
export function FloralCanopyReveal({ children, className = '' }) {
  return (
    <motion.div
      className={className}
      aria-hidden="true"
      initial="hidden"
      whileInView="visible"
      viewport={ROYAL_VIEWPORT}
      variants={portalParentVariants}
    >
      <motion.div
        variants={{
          hidden: { opacity: 0, clipPath: 'inset(0% 0% 100% 0%)', y: -8 },
          visible: {
            opacity: 1,
            clipPath: 'inset(0% 0% 0% 0%)',
            y: 0,
            transition: { duration: 0.78, ease: ROYAL_EASE },
          },
        }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

/**
 * Delicate Individual Hanging Floral/Brass Tassel Strings (Mehendi flanks)
 */
export function RoyalTasselDrop({ side = 'left', className = '' }) {
  const strings =
    side === 'left'
      ? [
          { x: 14, h: 98, d: 0.2, dur: 5.4, color: '#D9822B' },
          { x: 34, h: 126, d: 0.8, dur: 6.2, color: '#E8B84A' },
          { x: 54, h: 82, d: 1.3, dur: 5.8, color: '#B5382A' },
        ]
      : [
          { x: 14, h: 82, d: 0.5, dur: 5.8, color: '#B5382A' },
          { x: 34, h: 126, d: 1.0, dur: 6.3, color: '#E8B84A' },
          { x: 54, h: 98, d: 0.3, dur: 5.5, color: '#D9822B' },
        ];

  return (
    <div className={`rm-tassel-cluster rm-tassel-cluster--${side} ${className}`} aria-hidden="true">
      {strings.map((s) => (
        <motion.div
          key={s.x}
          style={{ transformOrigin: 'top center' }}
          initial={{ opacity: 0, scaleY: 0.7 }}
          whileInView={{ opacity: 1, scaleY: 1 }}
          viewport={ROYAL_VIEWPORT}
          transition={{
            duration: 0.72,
            delay: 0.25 + s.d * 0.15,
            ease: ROYAL_EASE,
          }}
        >
          <svg
            viewBox="0 0 22 140"
            className="rm-tassel-strand"
            style={{
              height: `${s.h}px`,
              transformOrigin: 'top center',
              animationDuration: `${s.dur}s`,
              animationDelay: `${s.d}s`,
            }}
            fill="none"
          >
            <line x1="11" y1="0" x2="11" y2="108" stroke="#B99A58" strokeWidth="1.2" strokeDasharray="3 4" />
            <circle cx="11" cy="24" r="3" fill="#FFF8EC" stroke="#D8C398" strokeWidth="0.6" />
            <circle cx="11" cy="48" r="3.4" fill="#FFF8EC" stroke="#D8C398" strokeWidth="0.6" />
            <circle cx="11" cy="72" r="3.2" fill="#FFF8EC" stroke="#D8C398" strokeWidth="0.6" />
            <circle cx="11" cy="96" r="4.8" fill={s.color} />
            <path d="M7 110 C7 104, 15 104, 15 110 L17 118 L5 118 Z" fill="#C9A24B" />
            <circle cx="11" cy="120" r="2" fill="#8C6520" />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}

/**
 * Unified High-Contrast Royal Placard System
 */
export function RoyalPlacard({ children, variant = 'ivory', className = '', delay = 0.08 }) {
  return (
    <motion.div
      className={`vi-placard vi-placard--${variant} ${className}`}
      initial={{ opacity: 0, y: 12, scale: 0.99 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={ROYAL_VIEWPORT}
      transition={{ duration: 0.62, delay, ease: ROYAL_EASE }}
    >
      <span className="vi-placard__inset" aria-hidden="true" />
      <RoyalCornerFlourish corner="tl" className="vi-placard__corner" />
      <RoyalCornerFlourish corner="tr" className="vi-placard__corner" />
      <RoyalCornerFlourish corner="bl" className="vi-placard__corner" />
      <RoyalCornerFlourish corner="br" className="vi-placard__corner" />
      <div className="vi-placard__body">{children}</div>
    </motion.div>
  );
}

/**
 * Subtle Depth Parallax (GPU translateY only)
 */
export function DepthParallax({ children, className = '', distance = 12 }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-distance, distance]);

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y, willChange: 'transform' }}>{children}</motion.div>
    </div>
  );
}
