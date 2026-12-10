import React, { useEffect, useRef, useState } from 'react';
import { WEDDING_CONTENT } from '../../content/wedding';
import { prefersReducedMotion } from '../../motion/gsapSetup';
import { ParticleCanvas } from '../gate/ParticleCanvas';
import { DREAMY_FILTER, VenueScene } from '../VenueScene';
import { FarmanSheet, InvitationFace, OPEN_H, SealTie } from './Farman';

interface FarmanOpeningProps {
  onUnlock: () => void;
  onAudioStart?: () => void;
}

type Stage = 'idle' | 'untie' | 'unroll' | 'read';

const UNTIE_MS = 800;
const UNROLL_MS = 1700;
// time for the staggered text reveal before handing over to the (identical) first frame of the walk
const REVEAL_MS = 1300;

/**
 * Opening: a rolled farman tied with mauli thread over the blurred venue.
 * Tap → seal bursts → scroll unrolls → invitation text → hands over to the walk, whose first
 * frame is the same farman with the same text, so the switch is invisible.
 */
export const FarmanOpening: React.FC<FarmanOpeningProps> = ({ onUnlock, onAudioStart }) => {
  const [stage, setStage] = useState<Stage>('idle');
  const timers = useRef<number[]>([]);
  const touchY = useRef<number | null>(null);

  // Page scroll stays locked until the guest enters the walk
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
      timers.current.forEach(clearTimeout);
    };
  }, []);

  const open = () => {
    if (stage !== 'idle') return;
    onAudioStart?.();
    if (prefersReducedMotion()) return onUnlock();
    setStage('untie');
    timers.current.push(
      window.setTimeout(() => setStage('unroll'), UNTIE_MS),
      window.setTimeout(() => setStage('read'), UNTIE_MS + UNROLL_MS),
      window.setTimeout(onUnlock, UNTIE_MS + UNROLL_MS + REVEAL_MS)
    );
  };

  // Scroll-down / swipe-up gesture opens it too
  const gesture = () => open();

  // Fade the venue in once its first-frame images are decoded (capped, so slow networks still see it)
  const backdropRef = useRef<HTMLDivElement>(null);
  const [sceneReady, setSceneReady] = useState(false);
  useEffect(() => {
    // low-priority layers (far scene) don't hold the reveal back
    const imgs = Array.from(backdropRef.current?.querySelectorAll<HTMLImageElement>('img:not([fetchpriority="low"])') ?? []);
    const decoded = Promise.all(imgs.map((img) => img.decode().catch(() => undefined)));
    const cap = new Promise((r) => setTimeout(r, 5000));
    let live = true;
    Promise.race([decoded, cap]).then(() => live && setSceneReady(true));
    return () => {
      live = false;
    };
  }, []);

  const unrolled = stage === 'unroll' || stage === 'read';
  const reading = stage === 'read';
  const reveal = (i: number): React.CSSProperties => ({
    opacity: reading ? 1 : 0,
    transform: reading ? 'none' : 'translateY(10px)',
    transition: `opacity 600ms ease-out ${i * 140}ms, transform 600ms ease-out ${i * 140}ms`,
  });

  return (
    <section
      aria-label={WEDDING_CONTENT.ui.invitationAria}
      onWheel={(e) => e.deltaY > 20 && gesture()}
      onTouchStart={(e) => (touchY.current = e.touches[0].clientY)}
      onTouchEnd={(e) => {
        if (touchY.current !== null && touchY.current - e.changedTouches[0].clientY > 48) gesture();
        touchY.current = null;
      }}
      className="relative h-[100lvh] w-full overflow-hidden bg-[#32190F]"
    >
      {/* Venue behind, blurred — same framing as the walk's first frame so the dissolve is seamless */}
      <div
        ref={backdropRef}
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          transform: 'translate3d(0,-2%,0) scale(1.18)',
          filter: unrolled ? DREAMY_FILTER : 'blur(7px) saturate(0.72) brightness(0.55) contrast(0.88)',
          opacity: sceneReady ? 1 : 0,
          transition: 'filter 1600ms ease-out, opacity 900ms ease-out',
        }}
      >
        <VenueScene progress={0} />
      </div>
      {unrolled && <div aria-hidden="true" className="venue-fog pointer-events-none absolute inset-0 z-20"><i /><i /><i /><i /></div>}
      <ParticleCanvas active speedMultiplier={0.6} />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: 'radial-gradient(ellipse at 50% 50%, transparent 40%, rgba(35,20,12,0.55) 100%)' }}
      />

      <div className="relative z-40 flex h-full flex-col items-center justify-center px-4 pb-[calc(100lvh-100svh)]">
        {/* the whole rolled scroll (rods included) opens on tap; open() ignores taps after idle */}
        <div onClick={open} className={stage === 'idle' ? 'cursor-pointer' : ''}>
        <FarmanSheet
          height={unrolled ? OPEN_H : 14}
          elephants
          transition={`height ${UNROLL_MS}ms cubic-bezier(.7,0,.25,1)`}
          overlay={
            <>
              <SealTie
                state={stage === 'idle' ? 'idle' : stage === 'untie' ? 'untie' : 'open'}
                onOpen={open}
                label={WEDDING_CONTENT.ui.tapToOpenAria}
              />

              {/* Idle heading above the rolled scroll */}
              <div
                className="absolute bottom-full left-1/2 mb-12 w-max -translate-x-1/2 text-center transition-opacity duration-500"
                style={{ opacity: stage === 'idle' ? 1 : 0 }}
              >
                <p className="font-serif-royal text-xl font-semibold text-[#F6D78B] drop-shadow">
                  {WEDDING_CONTENT.invocation.english}
                </p>
                <p className="font-label mt-1 text-xs font-semibold tracking-[0.3em] text-[#FBF3E4]/90">
                  {WEDDING_CONTENT.couple.combinedEn}
                </p>
              </div>

              {/* Idle CTA */}
              <button
                type="button"
                onClick={open}
                aria-label={WEDDING_CONTENT.ui.tapToOpenAria}
                className="absolute left-1/2 top-full mt-40 inline-flex w-max -translate-x-1/2 min-h-[48px] cursor-pointer items-center justify-center rounded-full border-2 border-[#B8893A] bg-[#FBF3E4]/95 px-8 py-3 font-label text-sm font-semibold tracking-[0.12em] text-[#23140C] shadow-xl transition-all duration-500 hover:border-[#8B1A1E] hover:bg-[#8B1A1E] hover:text-[#FBF3E4] focus:outline-none focus:ring-2 focus:ring-[#E8892B]"
                style={{
                  opacity: stage === 'idle' ? 1 : 0,
                  pointerEvents: stage === 'idle' ? 'auto' : 'none',
                }}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-1.5 animate-ping rounded-full border border-[#E8892B]/65"
                  style={{ animationDuration: '2.4s' }}
                />
                {WEDDING_CONTENT.ui.tapToOpen}
              </button>
            </>
          }
        >
          <div className="absolute inset-0 flex flex-col items-center justify-center px-7 text-center">
            <InvitationFace reveal={reveal} />
          </div>
        </FarmanSheet>
        </div>
      </div>
    </section>
  );
};
