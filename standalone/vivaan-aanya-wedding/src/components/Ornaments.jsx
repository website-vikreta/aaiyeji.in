export function Sprig({ className = '' }) {
  return (
    <svg className={`sprig ${className}`} viewBox="0 0 120 300" fill="none" aria-hidden="true">
      <path
        d="M64 297C52 252 48 212 60 172c14-45 15-94 4-151"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <g stroke="currentColor" strokeWidth=".85" strokeLinecap="round">
        <path d="M61 263c-23-3-37-16-41-38 24 1 38 15 41 38Z" fill="currentColor" fillOpacity=".08" />
        <path d="M58 263c15-14 18-29 8-47-14 13-17 29-8 47Z" fill="currentColor" fillOpacity=".05" />
        <path d="M55 222c-25-3-40-18-43-42 26 2 40 18 43 42Z" fill="currentColor" fillOpacity=".07" />
        <path d="M58 221c14-15 15-32 3-50-13 15-15 32-3 50Z" fill="currentColor" fillOpacity=".04" />
        <path d="M59 180c-24-2-39-16-44-40 25 1 40 17 44 40Z" fill="currentColor" fillOpacity=".06" />
        <path d="M63 180c13-17 12-34-1-51-11 16-12 33 1 51Z" fill="currentColor" fillOpacity=".04" />
        <path d="M66 138c-20-4-33-17-36-37 21 2 33 16 36 37Z" fill="currentColor" fillOpacity=".06" />
        <path d="M70 136c10-16 8-31-4-46-8 15-8 30 4 46Z" fill="currentColor" fillOpacity=".035" />
        <path d="M69 95c-15-4-24-14-26-29 16 2 25 13 26 29Z" fill="currentColor" fillOpacity=".05" />
        <path d="M72 93c7-13 5-25-4-36-6 12-5 24 4 36Z" fill="currentColor" fillOpacity=".03" />
      </g>
      <g stroke="currentColor" strokeWidth=".7" opacity=".8">
        <path d="M26 244c9 4 16 10 22 18M69 240c-4 9-5 17-4 26M16 198c12 4 20 11 27 20M71 195c-3 10-3 18 0 27" />
      </g>
      <g transform="translate(78 112)" stroke="currentColor" strokeWidth=".8" fill="none">
        <circle r="12" fill="currentColor" fillOpacity=".05" />
        <path d="M-9-3c-2-7 5-11 9-7 4-4 11 0 9 6 4 4 0 10-5 9-3 5-10 3-10-2-5 1-7-4-3-6Z" />
        <path d="M-4-1c-1-4 3-6 5-4 3-2 6 0 5 3 2 3-1 5-3 4-2 3-5 1-5-1-2 1-3-1-2-2Z" />
        <circle r="1.6" fill="currentColor" />
      </g>
      <g transform="translate(52 58)" stroke="currentColor" strokeWidth=".8" fill="none">
        <circle r="9" fill="currentColor" fillOpacity=".04" />
        <path d="M-7-2c-1-5 4-8 7-5 3-3 8 0 7 4 3 3 0 7-4 6-2 4-7 2-7-1-4 1-5-3-3-4Z" />
        <circle r="1.2" fill="currentColor" />
      </g>
      <circle cx="84" cy="139" r="1.6" fill="currentColor" opacity=".7" />
      <circle cx="48" cy="84" r="1.3" fill="currentColor" opacity=".6" />
    </svg>
  )
}

export function Rose({ className = '' }) {
  return (
    <svg className={`rose ${className}`} viewBox="0 0 80 80" fill="none" aria-hidden="true">
      <g stroke="currentColor" strokeWidth=".9">
        <path d="M40 39c-6-3-9-9-6-15 3-6 11-8 17-4 6 4 7 12 3 18-4 6-12 8-19 5-7-3-11-11-8-19 3-8 12-13 21-10 9 3 14 13 11 22-3 9-14 14-23 11-9-3-15-14-12-24" opacity=".9" />
        <path d="M40 33c-3-2-4-6-2-9 2-3 6-4 9-2 3 2 4 6 2 9-2 3-6 4-9 2Z" opacity=".75" />
        <path d="M40 27c-1-1-1-2 0-3 1-1 2-1 3 0 1 1 1 2 0 3-1 1-2 1-3 0Z" />
      </g>
      <circle cx="40" cy="39" r="1.5" fill="currentColor" opacity=".7" />
    </svg>
  )
}

export function Divider({ className = '' }) {
  return (
    <span className={`divider ${className}`} aria-hidden="true">
      <i />
      <Rose />
      <i />
    </span>
  )
}

export function BotanicalRing({ className = '' }) {
  return (
    <svg className={`botanical-ring ${className}`} viewBox="0 0 400 400" fill="none" aria-hidden="true">
      <g stroke="currentColor" strokeWidth=".7">
        <circle cx="200" cy="200" r="196" opacity=".38" />
        <circle cx="200" cy="200" r="166" opacity=".22" strokeDasharray="1 7" />
        <circle cx="200" cy="200" r="118" opacity=".32" />
        {[...Array(24)].map((_, index) => (
          <g key={index} transform={`rotate(${index * 15} 200 200)`} opacity={index % 2 ? '.55' : '.9'}>
            <path
              d="M200 38c11 18 11 34 0 52-11-18-11-34 0-52Z"
              fill="currentColor"
              fillOpacity={index % 2 ? '.035' : '.06'}
            />
            <path d="M200 90c-7 10-7 19 0 28 7-9 7-18 0-28Z" opacity=".5" />
          </g>
        ))}
        {[...Array(12)].map((_, index) => (
          <g key={`r${index}`} transform={`rotate(${index * 30 + 15} 200 200)`} opacity=".7">
            <circle cx="200" cy="84" r="2.1" fill="currentColor" stroke="none" />
            <circle cx="200" cy="74" r="1" fill="currentColor" stroke="none" opacity=".6" />
          </g>
        ))}
        <path d="M200 4v28M200 368v28M4 200h28M368 200h28" opacity=".35" />
      </g>
    </svg>
  )
}

export function Butterfly({ className = '' }) {
  return (
    <svg className={`butterfly ${className}`} viewBox="0 0 64 48" fill="none" aria-hidden="true">
      <g className="wing wing-left" stroke="currentColor" strokeWidth=".8">
        <path d="M30 24C24 12 14 4 7 6 0 8 1 19 8 25c-8 3-9 13-2 17 7 3 18-5 24-18Z" fill="currentColor" fillOpacity=".12" />
        <path d="M27 24c-4-7-9-12-14-14M25 27c-5 4-9 9-11 14" opacity=".55" />
        <circle cx="13" cy="16" r="1.4" fill="currentColor" stroke="none" opacity=".6" />
        <circle cx="11" cy="34" r="1.1" fill="currentColor" stroke="none" opacity=".5" />
      </g>
      <g className="wing wing-right" stroke="currentColor" strokeWidth=".8">
        <path d="M34 24C40 12 50 4 57 6c7 2 6 13-1 19 8 3 9 13 2 17-7 3-18-5-24-18Z" fill="currentColor" fillOpacity=".12" />
        <path d="M37 24c4-7 9-12 14-14M39 27c5 4 9 9 11 14" opacity=".55" />
        <circle cx="51" cy="16" r="1.4" fill="currentColor" stroke="none" opacity=".6" />
        <circle cx="53" cy="34" r="1.1" fill="currentColor" stroke="none" opacity=".5" />
      </g>
      <path d="M32 17c1.4 0 2.4 1.2 2.4 3.2 0 5-1 10.4-2.4 13.8-1.4-3.4-2.4-8.8-2.4-13.8 0-2 1-3.2 2.4-3.2Z" fill="currentColor" fillOpacity=".7" />
      <path d="M31 17c-1-4-3-7-5-9M33 17c1-4 3-7 5-9" stroke="currentColor" strokeWidth=".7" strokeLinecap="round" />
    </svg>
  )
}

export function LanternIcon({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 40 60" fill="none" aria-hidden="true">
      <path d="M20 2v7" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
      <path d="M10 12h20l3 30H7l3-30Z" fill="currentColor" fillOpacity=".12" stroke="currentColor" strokeWidth=".9" />
      <path d="M8 42h24M11 47h18M14 52h12" stroke="currentColor" strokeWidth=".9" strokeLinecap="round" />
      <path d="M20 18c3 3 4 7 0 11-4-4-3-8 0-11Z" fill="currentColor" opacity=".8" />
    </svg>
  )
}

export function MapSketch({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 320 200" fill="none" aria-hidden="true">
      <rect width="320" height="200" rx="10" fill="currentColor" fillOpacity=".035" />
      <g stroke="currentColor" strokeWidth=".8" opacity=".25">
        <path d="M-10 58C48 50 74 72 118 62c48-11 70-44 120-36 40 6 62 34 102 26" />
        <path d="M-6 118c50-12 76 8 118-2 50-12 74-42 126-30 38 9 54 30 90 24" />
        <path d="M44-10c8 40 2 62 16 96 12 30 40 50 42 124" />
        <path d="M246-10c-10 36-4 60-18 92-14 32-44 48-48 128" />
        <path d="M160-10c2 32-6 54 2 86 8 30 30 50 26 134" />
      </g>
      <path d="M36 162c42-8 54-42 92-48 36-6 52 18 86 4 24-10 30-38 62-44" stroke="currentColor" strokeWidth="1" strokeDasharray="3 6" opacity=".55" />
      <g transform="translate(202 74)">
        <path d="M0 34C0 34 18 18 18 8A18 18 0 1 0-18 8c0 10 18 26 18 26Z" fill="currentColor" fillOpacity=".14" stroke="currentColor" strokeWidth="1.1" />
        <circle cy="8" r="6.2" fill="currentColor" fillOpacity=".75" />
        <circle cy="8" r="2.1" fill="#f7f2e7" />
        <circle r="30" stroke="currentColor" strokeWidth=".7" strokeDasharray="2 5" opacity=".4" />
      </g>
      <g fill="currentColor" opacity=".45" fontFamily="Georgia, serif" fontSize="8" letterSpacing="1.5">
        <text x="26" y="36">CHIPPENHAM</text>
        <text x="232" y="180">THE COTSWOLDS</text>
        <text x="116" y="112">EURIDGE</text>
      </g>
      <path d="M50 150c10-6 22-8 34-6M254 52c8 2 16 7 22 14" stroke="currentColor" strokeWidth=".7" opacity=".35" />
    </svg>
  )
}
