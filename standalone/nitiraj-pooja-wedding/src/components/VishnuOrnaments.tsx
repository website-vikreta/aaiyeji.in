import React from 'react';
import { MASTER_ASSETS } from '../data/masterAssets';

/**
 * Subtle Vishnu-inspired Hindu mythological vector ornaments:
 * - Sudarshan Chakra sacred wheel filigree
 * - Panchajanya Shankha (Conch) & Padma (Lotus) symmetric divider
 * - Subtle Sheshnaag-inspired royal temple arch crest
 */

export const SudarshanChakraHalo: React.FC<{
  size?: number;
  className?: string;
  spinning?: boolean;
}> = ({ size = 160, className = '', spinning = true }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 200 200"
    fill="none"
    aria-hidden="true"
    className={className}
    style={
      spinning
        ? { animation: 'chakraSlowSpin 56s linear infinite' }
        : undefined
    }
  >
    <circle cx="100" cy="100" r="94" stroke="#C99A43" strokeOpacity="0.35" strokeWidth="1" strokeDasharray="3 4" />
    <circle cx="100" cy="100" r="82" stroke="#C99A43" strokeOpacity="0.55" strokeWidth="1.2" />
    <circle cx="100" cy="100" r="64" stroke="#C99A43" strokeOpacity="0.4" strokeWidth="1" />
    <circle cx="100" cy="100" r="24" stroke="#C99A43" strokeOpacity="0.65" strokeWidth="1.3" />
    <circle cx="100" cy="100" r="9" fill="#C99A43" fillOpacity="0.45" />
    {Array.from({ length: 16 }).map((_, idx) => {
      const angle = idx * 22.5;
      return (
        <g key={idx} transform={`rotate(${angle} 100 100)`}>
          {/* Outer flame point */}
          <path
            d="M100 4 L104 17 L96 17 Z"
            fill="#C99A43"
            fillOpacity="0.55"
          />
          {/* Inner lotus spoke */}
          <path
            d="M100 24 C104 44 104 60 100 82 C96 60 96 44 100 24 Z"
            stroke="#C99A43"
            strokeOpacity="0.48"
            strokeWidth="1"
          />
        </g>
      );
    })}
  </svg>
);

export const VishnuDivider: React.FC<{
  tone?: 'gold-on-light' | 'gold-on-dark';
  withFeather?: boolean;
  compact?: boolean;
}> = ({ tone = 'gold-on-light', withFeather = false, compact = false }) => {
  const stroke = tone === 'gold-on-dark' ? '#E5C174' : '#C99A43';
  const accent = tone === 'gold-on-dark' ? '#E58BA7' : '#087D83';

  return (
    <div
      aria-hidden="true"
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        margin: compact ? '12px auto' : '22px auto',
        width: '100%',
        maxWidth: compact ? '280px' : '420px',
      }}
    >
      {withFeather && (
        <img
          src={MASTER_ASSETS.peacockFeather}
          alt=""
          loading="lazy"
          style={{
            width: compact ? '58px' : '78px',
            height: 'auto',
            marginBottom: '-4px',
            filter: 'drop-shadow(0 6px 14px rgba(9,29,56,0.22))',
            animation: 'featherGentleSway 7s ease-in-out infinite',
          }}
        />
      )}
      <svg
        width="100%"
        height="30"
        viewBox="0 0 360 30"
        fill="none"
        style={{ overflow: 'visible' }}
      >
        {/* Left tapering temple line */}
        <path
          d="M8 15 H132"
          stroke={`url(#vd-left-${tone})`}
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        {/* Right tapering temple line */}
        <path
          d="M228 15 H352"
          stroke={`url(#vd-right-${tone})`}
          strokeWidth="1.2"
          strokeLinecap="round"
        />

        {/* Left Shankha-inspired spiral curve */}
        <path
          d="M140 15 C145 9 153 9 157 15 C153 20 147 19 145 15"
          stroke={stroke}
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        {/* Right Shankha-inspired spiral curve */}
        <path
          d="M220 15 C215 9 207 9 203 15 C207 20 213 19 215 15"
          stroke={stroke}
          strokeWidth="1.2"
          strokeLinecap="round"
        />

        {/* Central Sacred Padma (Lotus) & Sudarshan Jewel */}
        <path
          d="M180 3 C185 9 186 15 180 21 C174 15 175 9 180 3 Z"
          fill={accent}
          fillOpacity="0.2"
          stroke={stroke}
          strokeWidth="1.25"
        />
        <path
          d="M180 21 C172 19 166 14 166 9 C172 10 177 14 180 21 Z"
          stroke={stroke}
          strokeWidth="1.1"
        />
        <path
          d="M180 21 C188 19 194 14 194 9 C188 10 183 14 180 21 Z"
          stroke={stroke}
          strokeWidth="1.1"
        />
        <circle cx="180" cy="25" r="2" fill={stroke} />
        <circle cx="133" cy="15" r="2" fill={stroke} />
        <circle cx="227" cy="15" r="2" fill={stroke} />

        <defs>
          <linearGradient id={`vd-left-${tone}`} x1="8" y1="15" x2="132" y2="15" gradientUnits="userSpaceOnUse">
            <stop stopColor={stroke} stopOpacity="0" />
            <stop offset="1" stopColor={stroke} stopOpacity="0.85" />
          </linearGradient>
          <linearGradient id={`vd-right-${tone}`} x1="228" y1="15" x2="352" y2="15" gradientUnits="userSpaceOnUse">
            <stop stopColor={stroke} stopOpacity="0.85" />
            <stop offset="1" stopColor={stroke} stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
};

export const TempleArchCrest: React.FC<{ tone?: 'gold' | 'ivory' }> = ({
  tone = 'gold',
}) => {
  const color = tone === 'ivory' ? '#FFF8EA' : '#C99A43';
  return (
    <svg
      width="132"
      height="34"
      viewBox="0 0 132 34"
      fill="none"
      aria-hidden="true"
    >
      {/* Subtle 5-arched Sheshnaag / Kalash temple crown */}
      <path
        d="M12 30 C24 30 30 18 42 18 C48 18 51 23 54 23 C58 12 62 5 66 2 C70 5 74 12 78 23 C81 23 84 18 90 18 C102 18 108 30 120 30"
        stroke={color}
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      <circle cx="66" cy="15" r="3" fill={color} fillOpacity="0.7" />
      <circle cx="52" cy="18" r="1.8" fill={color} fillOpacity="0.55" />
      <circle cx="80" cy="18" r="1.8" fill={color} fillOpacity="0.55" />
      <circle cx="38" cy="23" r="1.5" fill={color} fillOpacity="0.45" />
      <circle cx="94" cy="23" r="1.5" fill={color} fillOpacity="0.45" />
      <path d="M24 31 H108" stroke={color} strokeOpacity="0.45" strokeWidth="1" />
    </svg>
  );
};
