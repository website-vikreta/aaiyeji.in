/**
 * Consistent custom SVG icon family for Mehendi, Sangeet, and Haldi.
 * Uniform viewBox (32x32), matching stroke weight (1.45), and royal heritage palette.
 */
export function MehendiIcon({ size = 20, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M16 4C11.5 9.2 8 14 8 19.2C8 24 11.6 28 16 28C20.4 28 24 24 24 19.2C24 14 20.5 9.2 16 4Z"
        stroke="#D6BE86"
        strokeWidth="1.45"
        strokeLinejoin="round"
      />
      <path
        d="M16 9V25.5"
        stroke="#D9B45B"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      <path
        d="M16 14.5C13.8 14.5 12 13.1 11.4 11.5M16 14.5C18.2 14.5 20 13.1 20.6 11.5M16 19.5C13.4 19.5 11.3 17.8 10.6 15.8M16 19.5C18.6 19.5 20.7 17.8 21.4 15.8"
        stroke="#D6BE86"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <circle cx="16" cy="23.2" r="1.4" fill="#D9B45B" />
    </svg>
  );
}

export function SangeetIcon({ size = 20, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M13 21.5V9.2L24 6.5V18.5"
        stroke="#D6BE86"
        strokeWidth="1.45"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M13 12.6L24 9.9"
        stroke="#D9B45B"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <circle cx="9.8" cy="22.2" r="3.2" stroke="#D6BE86" strokeWidth="1.45" />
      <circle cx="20.8" cy="19.2" r="3.2" stroke="#D6BE86" strokeWidth="1.45" />
      <path
        d="M6.2 9.5C7.4 8.2 9.2 8.2 10.4 9.5M26.5 11.5C27.5 12.8 27.5 14.8 26.5 16.1"
        stroke="#D9B45B"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function HaldiIcon({ size = 20, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M16 5.5C17.8 5.5 19 7.8 19 9.8C19 7.8 21.3 6.6 22.8 8C24.2 9.4 23.1 11.8 21.2 12.6C23.2 12.6 25.5 13.8 25.5 15.8C25.5 17.7 23.2 18.8 21.2 18.8C23.1 19.6 24.2 22 22.8 23.5C21.3 24.9 19 23.7 19 21.7C19 23.7 17.8 26 16 26C14.2 26 13 23.7 13 21.7C13 23.7 10.7 24.9 9.2 23.5C7.8 22 8.9 19.6 10.8 18.8C8.8 18.8 6.5 17.7 6.5 15.8C6.5 13.8 8.8 12.6 10.8 12.6C8.9 11.8 7.8 9.4 9.2 8C10.7 6.6 13 7.8 13 9.8C13 7.8 14.2 5.5 16 5.5Z"
        stroke="#D9B45B"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <circle cx="16" cy="15.8" r="3.4" stroke="#FFF8EC" strokeWidth="1.35" />
      <circle cx="16" cy="15.8" r="1.4" fill="#D9B45B" />
    </svg>
  );
}

export function EventSvgIcon({ eventId, size = 18 }) {
  if (eventId === 'mehendi') return <MehendiIcon size={size} />;
  if (eventId === 'sangeet') return <SangeetIcon size={size} />;
  if (eventId === 'haldi') return <HaldiIcon size={size} />;
  return null;
}
