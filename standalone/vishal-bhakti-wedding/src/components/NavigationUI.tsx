import React from 'react';
import { Music2 } from 'lucide-react';
import { WEDDING_CONTENT } from '../content/wedding';

/** Round maroon + gold music button, bottom-right. Halo rings pulse while music plays; a slash shows when muted. */
export const AudioToggle: React.FC<{
  musicOn: boolean;
  onToggle: () => void;
}> = ({ musicOn, onToggle }) => (
  <button
    type="button"
    onClick={onToggle}
    aria-label={musicOn ? WEDDING_CONTENT.ui.muteAria : WEDDING_CONTENT.ui.musicAria}
    aria-pressed={musicOn}
    className="music-fab pointer-events-auto relative grid h-12 w-12 cursor-pointer place-items-center rounded-full border-2 border-[#C8933A] bg-[radial-gradient(circle_at_35%_30%,#A8323A,#6E1215_75%)] text-[#FBF3E4] shadow-[0_6px_18px_rgba(60,20,10,0.45)] transition-transform duration-300 active:scale-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F3D27E]"
  >
    {musicOn && (
      <>
        <span aria-hidden="true" className="music-ring absolute inset-0 rounded-full border border-[#C8933A]" />
        <span aria-hidden="true" className="music-ring absolute inset-0 rounded-full border border-[#C8933A]" style={{ animationDelay: '1.1s' }} />
      </>
    )}
    <Music2 className={`h-5 w-5 transition-opacity duration-300 ${musicOn ? 'music-bob' : 'opacity-70'}`} strokeWidth={2.2} />
    <svg aria-hidden="true" viewBox="0 0 48 48" className="pointer-events-none absolute inset-0 h-full w-full">
      <line
        x1="13" y1="35" x2="35" y2="13"
        stroke="#FBF3E4" strokeWidth="3" strokeLinecap="round"
        style={{ strokeDasharray: 31, strokeDashoffset: musicOn ? 31 : 0, transition: 'stroke-dashoffset 350ms ease' }}
      />
    </svg>
  </button>
);
