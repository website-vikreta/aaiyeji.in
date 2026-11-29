import { useRef, type ReactNode } from 'react';
import { m, useReducedMotion, useScroll, useTransform } from 'framer-motion';

type PhotoMomentProps = {
  src: string;
  alt: string;
  /** CSS object-position for the crop on a phone screen. */
  focus?: string;
  /** Colour the photo fades into at the bottom (matches the next block). */
  fadeTo?: string;
  /** Optional caption laid over the bottom of the photo. */
  children?: ReactNode;
  className?: string;
  eager?: boolean;
};

/**
 * A full-bleed photograph given the whole screen width and most of its height.
 * No frame, no card and no veil over the subject — only a soft fade at the
 * bottom edge so the caption stays legible and the photo melts into the next block.
 */
export function PhotoMoment({
  src,
  alt,
  focus = 'center',
  fadeTo = '#4a0a20',
  children,
  className = '',
  eager = false,
}: PhotoMomentProps) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  return (
    <figure ref={ref} className={`relative h-[82svh] min-h-[520px] w-full overflow-hidden ${className}`}>
      <m.img
        src={src}
        alt={alt}
        width="1290"
        height="1935"
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className="absolute inset-x-0 -top-[7%] h-[114%] w-full object-cover will-change-transform"
        style={reduced ? { objectPosition: focus } : { objectPosition: focus, y }}
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[45%]"
        style={{ background: `linear-gradient(to bottom, transparent, ${fadeTo}cc 62%, ${fadeTo})` }}
        aria-hidden="true"
      />
      {children && (
        <figcaption className="absolute inset-x-0 bottom-0 z-10 px-6 pb-10 text-center">
          {children}
        </figcaption>
      )}
    </figure>
  );
}
