import React from 'react';
import ganeshUrl from '../../assets/ceremony/ganesh.webp';
import kalashUrl from '../../assets/ceremony/kalash.webp';
import ringsUrl from '../../assets/ceremony/rings.webp';
import haldiUrl from '../../assets/ceremony/haldi.webp';
import mandapUrl from '../../assets/ceremony/mandap.webp';
import pairUrl from '../../assets/farman/elephant-pair.webp';

/** Ceremony art: transparent photo cut-outs (src/assets/ceremony), sized by className with object-contain. */
interface IconProps {
  className?: string;
  title?: string;
}

const photo = (src: string, w: number, h: number, fallback: string): React.FC<IconProps> => {
  const Photo: React.FC<IconProps> = ({ className = '', title = fallback }) => (
    <img
      src={src}
      alt={title}
      width={w}
      height={h}
      decoding="async"
      className={`object-contain drop-shadow-[0_6px_8px_rgba(60,30,10,0.22)] ${className}`}
    />
  );
  return Photo;
};

export const GaneshIcon = photo(ganeshUrl, 262, 304, 'Lord Ganesha');
export const KalashIcon = photo(kalashUrl, 515, 584, 'Mangal kalash');
export const RingsIcon = photo(ringsUrl, 720, 307, 'Engagement rings');
export const HaldiIcon = photo(haldiUrl, 640, 338, 'Haldi');
export const MandapIcon = photo(mandapUrl, 476, 526, 'Wedding mandap');
export const ElephantPairIcon = photo(pairUrl, 560, 262, 'Wedding elephants with a kalash');
