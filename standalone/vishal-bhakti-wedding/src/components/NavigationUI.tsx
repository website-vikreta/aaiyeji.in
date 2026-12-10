import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { WEDDING_CONTENT } from '../content/wedding';

export const AudioToggle: React.FC<{
  musicOn: boolean;
  onToggle: () => void;
}> = ({ musicOn, onToggle }) => (
  <button
    type="button"
    onClick={onToggle}
    aria-label={musicOn ? WEDDING_CONTENT.ui.muteAria : WEDDING_CONTENT.ui.musicAria}
    className={`pointer-events-auto inline-flex min-h-[44px] min-w-[44px] items-center gap-1.5 rounded-full border px-4 font-sans-clean text-xs sm:text-sm font-bold shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md active:scale-95 focus:outline-none focus:ring-2 focus:ring-[#B8893A] cursor-pointer ${
      musicOn
        ? 'border-[#8B1A1E] bg-[#8B1A1E] text-[#FBF3E4]'
        : 'border-[#B8893A]/70 bg-[#FBF3E4]/95 text-[#23140C]'
    }`}
  >
    {musicOn ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
    <span>{musicOn ? WEDDING_CONTENT.ui.mute : WEDDING_CONTENT.ui.music}</span>
  </button>
);
