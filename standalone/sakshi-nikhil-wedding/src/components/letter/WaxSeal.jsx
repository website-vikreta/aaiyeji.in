import { ROYAL_ASSETS } from '../../data/royalAssets';

/**
 * Authentic sculpted royal wax seal positioned where the 4 paper flaps meet.
 * Preserves the exact pressed antique-gold outer rim, recessed well, position, and click behaviour,
 * while displaying the approved ornate gold, ruby & pearl S & N royal crest inside.
 */
export default function WaxSeal({ onClick, disabled = false }) {
  return (
    <button
      type="button"
      className="env-wax-seal"
      onClick={onClick}
      disabled={disabled}
      aria-label="Open wedding invitation envelope"
    >
      <svg viewBox="0 0 120 120" className="env-wax-seal__svg" aria-hidden="true">
        <defs>
          <radialGradient id="waxGoldGrad" cx="34%" cy="28%" r="72%">
            <stop offset="0%" stopColor="#F5DD99" />
            <stop offset="44%" stopColor="#C8A04A" />
            <stop offset="82%" stopColor="#8C6820" />
            <stop offset="100%" stopColor="#5D420F" />
          </radialGradient>
          <radialGradient id="waxCrestWell" cx="48%" cy="42%" r="64%">
            <stop offset="0%" stopColor="#521620" />
            <stop offset="68%" stopColor="#320B12" />
            <stop offset="100%" stopColor="#1E0509" />
          </radialGradient>
          <clipPath id="waxInnerClip">
            <circle cx="60" cy="60" r="43" />
          </clipPath>
        </defs>

        {/* Organic pressed antique-gold wax outer rim */}
        <path
          d="M60 4 C76 3, 93 10, 103 21 C114 33, 117 47, 115 62 C114 78, 109 92, 97 103 C86 113, 72 117, 57 116 C42 115, 27 110, 17 98 C7 87, 4 72, 5 57 C6 41, 12 27, 23 17 C35 7, 46 5, 60 4 Z"
          fill="url(#waxGoldGrad)"
        />
        {/* Recessed royal maroon enamel well so gold crest, crown & pearls pop clearly */}
        <circle
          cx="60"
          cy="60"
          r="45"
          fill="url(#waxCrestWell)"
          stroke="#6A4C12"
          strokeWidth="2.2"
        />
        <circle
          cx="60"
          cy="60"
          r="42.5"
          fill="none"
          stroke="#F4DC9B"
          strokeOpacity="0.65"
          strokeWidth="1"
          strokeDasharray="2.2 2.2"
        />

        {/* Exact uploaded ornate S & N royal crest — uncropped, proportional */}
        <image
          href={ROYAL_ASSETS.monogram}
          x="22"
          y="21"
          width="76"
          height="78"
          preserveAspectRatio="xMidYMid meet"
          clipPath="url(#waxInnerClip)"
          className="env-wax-seal__crest"
        />
      </svg>
    </button>
  );
}
