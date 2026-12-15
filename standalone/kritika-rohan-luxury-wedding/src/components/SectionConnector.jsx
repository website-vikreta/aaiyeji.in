import React from 'react';

export default function SectionConnector() {
  return (
    <div
      aria-hidden="true"
      className="relative z-20 bg-[#F6EDE0] py-5 flex items-center justify-center gap-4 px-6 border-y border-gold/25"
    >
      <span className="h-px w-16 sm:w-28 bg-gradient-to-r from-transparent to-gold/60" />
      <svg viewBox="0 0 36 20" className="w-8 h-4 text-vermilion/80">
        <path
          d="M18 2 C14 7, 14 13, 18 18 C22 13, 22 7, 18 2 Z"
          fill="currentColor"
          fillOpacity="0.85"
        />
        <circle cx="7" cy="10" r="1.5" fill="#B8893A" />
        <circle cx="29" cy="10" r="1.5" fill="#B8893A" />
      </svg>
      <span className="h-px w-16 sm:w-28 bg-gradient-to-l from-transparent to-gold/60" />
    </div>
  );
}
