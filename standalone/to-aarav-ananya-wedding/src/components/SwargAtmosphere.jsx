import { useMemo } from 'react';
import { motion } from 'framer-motion';

export function DriftingClouds({ className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <motion.div
        animate={{ x: ['-8%', '10%', '-8%'] }}
        transition={{ duration: 36, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-12 -left-24 w-[520px] h-44 rounded-full bg-white/60 blur-3xl"
      />
      <motion.div
        animate={{ x: ['10%', '-10%', '10%'] }}
        transition={{ duration: 42, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-16 -right-24 w-[600px] h-52 rounded-full bg-[#F6E2E0]/55 blur-3xl"
      />
      <motion.div
        animate={{ x: ['-6%', '8%', '-6%'] }}
        transition={{ duration: 30, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-12 left-1/4 w-[460px] h-40 rounded-full bg-[#E4F0F7]/50 blur-3xl"
      />
    </div>
  );
}

export function FlyingDoves({ count = 3 }) {
  const doves = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        top: `${14 + i * 16}%`,
        delay: i * 4.5,
        duration: 18 + i * 3,
        scale: 0.75 + (i % 2) * 0.25,
      })),
    [count]
  );

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden z-10"
    >
      {doves.map((dove) => (
        <motion.div
          key={dove.id}
          initial={{ x: '-10vw', y: 0, opacity: 0 }}
          animate={{
            x: ['-10vw', '110vw'],
            y: [0, -24, 10, -18, 0],
            opacity: [0, 0.85, 0.85, 0],
          }}
          transition={{
            duration: dove.duration,
            delay: dove.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
          style={{ top: dove.top, scale: dove.scale }}
          className="absolute left-0"
        >
          <svg viewBox="0 0 64 40" className="w-12 h-8 drop-shadow-sm">
            <path
              d="M6 22 C16 14, 24 8, 32 16 C39 6, 50 4, 58 10 C48 14, 44 20, 38 22 C44 25, 50 28, 54 32 C42 30, 34 26, 26 24 C18 28, 10 26, 6 22 Z"
              fill="#FFFFFF"
              fillOpacity="0.92"
            />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}

export function FallingPetals({ count = 24 }) {
  const petals = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: `${(i * 6.9 + (i % 3) * 4) % 96}%`,
        delay: (i * 0.75) % 10,
        duration: 11 + (i % 4) * 2.3,
        size: 12 + (i % 3) * 4,
        drift: (i % 2 === 0 ? 1 : -1) * (20 + (i % 3) * 14),
        isJasmine: i % 3 === 0,
      })),
    [count]
  );

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden z-10"
    >
      {petals.map((p) => (
        <motion.div
          key={p.id}
          initial={{ y: -30, x: 0, opacity: 0, rotate: 0 }}
          animate={{
            y: ['0vh', '105vh'],
            x: [0, p.drift, -p.drift * 0.6, p.drift * 0.4],
            opacity: [0, 0.92, 0.9, 0],
            rotate: [0, 240],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
          style={{ left: p.left, width: p.size, height: p.size * 1.2 }}
          className="absolute top-0 will-change-transform"
        >
          <svg viewBox="0 0 24 28" className="w-full h-full drop-shadow-[0_1px_2px_rgba(255,255,255,0.6)]">
            <path
              d="M12 1 C17 7, 21 13, 19 20 C17 25, 14 27, 12 27 C10 27, 7 25, 5 20 C3 13, 7 7, 12 1 Z"
              fill={p.isJasmine ? '#FFFFFF' : '#F8B4B8'}
              fillOpacity={p.isJasmine ? '0.94' : '0.88'}
            />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}

export function FloatingHearts({ count = 8 }) {
  const hearts = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: `${(i * 12.3 + 6) % 92}%`,
        delay: (i * 1.6) % 9,
        duration: 13 + (i % 4) * 2.4,
        size: 10 + (i % 3) * 3,
        drift: (i % 2 === 0 ? 1 : -1) * (12 + (i % 3) * 8),
        isGold: i % 2 === 0,
      })),
    [count]
  );

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden z-10"
    >
      {hearts.map((h) => (
        <motion.div
          key={h.id}
          initial={{ y: '100%', x: 0, opacity: 0, scale: 0.7 }}
          animate={{
            y: ['100%', '-12%'],
            x: [0, h.drift, -h.drift * 0.5],
            opacity: [0, 0.55, 0.45, 0],
            scale: [0.7, 1, 0.85],
          }}
          transition={{
            duration: h.duration,
            delay: h.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{ left: h.left, width: h.size, height: h.size }}
          className="absolute bottom-0 will-change-transform"
        >
          <svg viewBox="0 0 24 24" className="w-full h-full">
            <path
              d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
              fill={h.isGold ? '#D9B86C' : '#E5A4A4'}
              fillOpacity="0.65"
            />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}

export function AngelicDust({ count = 12 }) {
  const specks = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: `${(i * 8.4 + 4) % 94}%`,
        top: `${(i * 11.7 + 8) % 88}%`,
        size: 3 + (i % 3) * 2,
        delay: (i * 0.7) % 5,
        duration: 4.5 + (i % 4) * 1.4,
        isWhite: i % 3 === 0,
      })),
    [count]
  );

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden z-10"
    >
      {specks.map((s) => (
        <motion.span
          key={s.id}
          animate={{
            opacity: [0.15, 0.75, 0.15],
            y: [0, -14, 0],
            scale: [0.8, 1.25, 0.8],
          }}
          transition={{
            duration: s.duration,
            delay: s.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{
            left: s.left,
            top: s.top,
            width: s.size,
            height: s.size,
          }}
          className={`absolute rounded-full ${
            s.isWhite
              ? 'bg-white shadow-[0_0_8px_rgba(255,255,255,0.9)]'
              : 'bg-[#E7D2A2] shadow-[0_0_10px_rgba(198,156,77,0.65)]'
          }`}
        />
      ))}
    </div>
  );
}

export function DelicateButterflies({ count = 2 }) {
  const items = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        top: `${22 + i * 38}%`,
        left: i % 2 === 0 ? '12%' : '80%',
        delay: i * 1.8,
        duration: 9 + i * 2.5,
      })),
    [count]
  );

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden z-20"
    >
      {items.map((b) => (
        <motion.div
          key={b.id}
          animate={{
            x: [0, 28, -16, 22, 0],
            y: [0, -22, -8, -26, 0],
            rotate: [-6, 8, -4, 6, -6],
          }}
          transition={{
            duration: b.duration,
            delay: b.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{ top: b.top, left: b.left }}
          className="absolute"
        >
          <motion.svg
            viewBox="0 0 36 28"
            animate={{ scaleX: [1, 0.55, 1] }}
            transition={{ duration: 0.65, repeat: Infinity, ease: 'easeInOut' }}
            className="w-7 h-5 opacity-80"
          >
            <path
              d="M18 14 C12 4, 2 4, 4 13 C6 18, 12 17, 18 14 Z"
              fill="#F6E2E0"
              stroke="#C69C4D"
              strokeWidth="0.9"
            />
            <path
              d="M18 14 C24 4, 34 4, 32 13 C30 18, 24 17, 18 14 Z"
              fill="#F6E2E0"
              stroke="#C69C4D"
              strokeWidth="0.9"
            />
            <path
              d="M18 14 C13 18, 8 24, 12 26 C15 26, 17 20, 18 14 Z"
              fill="#FAF6F0"
              stroke="#C69C4D"
              strokeWidth="0.8"
            />
            <path
              d="M18 14 C23 18, 28 24, 24 26 C21 26, 19 20, 18 14 Z"
              fill="#FAF6F0"
              stroke="#C69C4D"
              strokeWidth="0.8"
            />
          </motion.svg>
        </motion.div>
      ))}
    </div>
  );
}

export function LoveTransitionAccent() {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0, scaleX: 0.4 }}
      whileInView={{ opacity: 1, scaleX: 1 }}
      viewport={{ once: true, amount: 0.8 }}
      transition={{ duration: 1.0, ease: 'easeOut' }}
      className="relative h-0 flex items-center justify-center overflow-visible z-20 pointer-events-none"
    >
      <div className="w-48 h-[1px] bg-gradient-to-r from-transparent via-[#C69C4D]/55 to-transparent flex items-center justify-center">
        <span className="w-2 h-2 rounded-full bg-[#E5A4A4]/80 shadow-[0_0_8px_rgba(229,164,164,0.8)]" />
      </div>
    </motion.div>
  );
}

export function OrnamentalDivider({ label = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, scaleX: 0.4 }}
      whileInView={{ opacity: 1, scaleX: 1 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.75, ease: 'easeOut' }}
      className="flex items-center justify-center gap-4 my-5 max-w-xs mx-auto"
    >
      <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#C69C4D]/70" />
      <svg viewBox="0 0 32 24" className="w-7 h-5 shrink-0 text-[#C69C4D]">
        <path
          d="M16 2 C19 8, 24 12, 16 22 C8 12, 13 8, 16 2 Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <path
          d="M6 14 C10 12, 13 15, 16 21 C19 15, 22 12, 26 14"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
        />
      </svg>
      {label && (
        <span className="font-devanagari text-xs text-[#9C7832] tracking-wider">
          {label}
        </span>
      )}
      <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#C69C4D]/70" />
    </motion.div>
  );
}

export function IndianWeddingInstrumentsBg() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden z-0 opacity-[0.12] flex items-center justify-between px-4 sm:px-14"
    >
      <svg viewBox="0 0 180 220" className="w-36 sm:w-56 h-auto text-[#9C7832]">
        <path
          d="M25 180 C55 150, 95 110, 125 65 L155 40 C162 55, 158 75, 142 82 L125 65"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M35 200 L105 115 L125 98 C132 108, 128 122, 115 126 L105 115"
          fill="none"
          stroke="#C25E76"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="85" cy="145" r="3" fill="currentColor" />
        <circle cx="72" cy="158" r="3" fill="currentColor" />
      </svg>

      <svg viewBox="0 0 200 220" className="w-40 sm:w-60 h-auto text-[#9C7832]">
        <ellipse cx="105" cy="85" rx="46" ry="28" fill="none" stroke="currentColor" strokeWidth="2.5" />
        <ellipse cx="65" cy="85" rx="12" ry="26" fill="none" stroke="#C25E76" strokeWidth="2" />
        <ellipse cx="145" cy="85" rx="12" ry="26" fill="none" stroke="#C25E76" strokeWidth="2" />
        <path d="M72 62 L92 108 L112 62 L132 108" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <line x1="45" y1="35" x2="95" y2="75" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="165" y1="35" x2="115" y2="75" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M68 155 Q105 198 142 155 Z" fill="none" stroke="currentColor" strokeWidth="2.2" />
        <ellipse cx="105" cy="155" rx="37" ry="10" fill="none" stroke="#C25E76" strokeWidth="2" />
      </svg>
    </div>
  );
}

export function SectionBackdrop({
  image,
  alt = 'Indian Wedding Venue',
  veilClass = 'from-[#FDF2F5]/72 via-[#FCE4EA]/58 to-[#FDFBF7]/82',
  imgOpacity = 'opacity-50',
}) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      <img
        src={image}
        alt={alt}
        className={`w-full h-full object-cover object-center ${imgOpacity}`}
      />
      <div className={`absolute inset-0 bg-gradient-to-b ${veilClass}`} />
    </div>
  );
}

export function GracefulSwans() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none flex items-center justify-center gap-2 z-20"
    >
      {[0, 1].map((idx) => (
        <motion.svg
          key={idx}
          viewBox="0 0 72 56"
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 3.6 + idx * 0.4, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transform: idx === 1 ? 'scaleX(-1)' : 'none' }}
          className="w-12 h-10 sm:w-14 sm:h-11 drop-shadow-sm"
        >
          <path
            d="M16 42 C10 42, 8 34, 16 30 C26 26, 36 28, 42 32 C46 22, 42 10, 48 8 C53 6, 56 12, 52 16 C48 20, 50 32, 56 38 C46 46, 26 46, 16 42 Z"
            fill="#FFFFFF"
            stroke="#C69C4D"
            strokeWidth="1.2"
          />
        </motion.svg>
      ))}
    </div>
  );
}

export function BotanicalCornerGreenery() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-between px-2 sm:px-6 z-20 opacity-90"
    >
      {[0, 1].map((side) => (
        <svg
          key={side}
          viewBox="0 0 140 120"
          style={{ transform: side === 1 ? 'scaleX(-1)' : 'none' }}
          className="w-24 h-20 sm:w-36 sm:h-28"
        >
          <path d="M12 115 Q20 70 55 55 Q35 90 12 115 Z" fill="#4D7C62" fillOpacity="0.7" />
          <path d="M26 115 Q45 80 82 78 Q55 102 26 115 Z" fill="#214E3D" fillOpacity="0.65" />
          <path d="M8 100 Q10 55 34 32 Q28 70 8 100 Z" fill="#6B9E7E" fillOpacity="0.7" />
          <circle cx="32" cy="78" r="10" fill="#F8B4B8" stroke="#C69C4D" strokeWidth="1" />
          <circle cx="32" cy="78" r="5" fill="#F2848E" />
          <circle cx="54" cy="94" r="8" fill="#FAD2DC" stroke="#C69C4D" strokeWidth="1" />
          <circle cx="20" cy="56" r="7" fill="#FFFDF8" stroke="#C69C4D" strokeWidth="1" />
        </svg>
      ))}
    </div>
  );
}
