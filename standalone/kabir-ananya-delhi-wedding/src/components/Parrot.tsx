import { useId } from 'react'

type ParrotProps = {
  flip?: boolean
  variant?: 'rose' | 'plain'
  className?: string
}

export function Parrot({ flip = false, variant = 'rose', className = '' }: ParrotProps) {
  const uid = useId().replace(/:/g, '')
  const bodyId = `parrot-body-${uid}`
  const headId = `parrot-head-${uid}`
  const cheekId = `parrot-cheek-${uid}`
  const wingId = `parrot-wing-${uid}`
  const tailId = `parrot-tail-${uid}`

  return (
    <div className={`parrot${flip ? ' parrot--flip' : ''}${className ? ` ${className}` : ''}`} aria-hidden="true">
      <svg className="parrot-svg" viewBox="0 0 200 220" fill="none">
        <defs>
          <linearGradient id={bodyId} x1="84" y1="70" x2="122" y2="150" gradientUnits="userSpaceOnUse">
            <stop stopColor="#B4DC66" />
            <stop offset="0.5" stopColor="#7FBA40" />
            <stop offset="1" stopColor="#3E7424" />
          </linearGradient>
          <linearGradient id={headId} x1="116" y1="30" x2="152" y2="70" gradientUnits="userSpaceOnUse">
            <stop stopColor="#CDE882" />
            <stop offset="0.55" stopColor="#93C64A" />
            <stop offset="1" stopColor="#5F9A30" />
          </linearGradient>
          <radialGradient id={cheekId} cx="0.5" cy="0.5" r="0.5">
            <stop stopColor="#D9EFA2" />
            <stop offset="1" stopColor="#D9EFA2" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={wingId} x1="104" y1="72" x2="86" y2="140" gradientUnits="userSpaceOnUse">
            <stop stopColor="#77B438" />
            <stop offset="0.55" stopColor="#457B26" />
            <stop offset="1" stopColor="#264C15" />
          </linearGradient>
          <linearGradient id={tailId} x1="94" y1="126" x2="50" y2="208" gradientUnits="userSpaceOnUse">
            <stop stopColor="#84BE41" />
            <stop offset="0.5" stopColor="#4F8928" />
            <stop offset="1" stopColor="#2B5619" />
          </linearGradient>
        </defs>

        <g className="parrot-tail">
          <path d="M88 124C76 150 60 178 44 202c18-14 34-38 46-70z" fill={`url(#${tailId})`} opacity=".9" />
          <path d="M92 126C82 156 68 186 54 208c18-16 34-42 44-74z" fill={`url(#${tailId})`} />
          <path d="M96 128C90 158 80 190 70 212c16-18 28-46 32-76z" fill={`url(#${tailId})`} opacity=".92" />
          <path
            d="M84 132C72 152 60 172 48 190M90 136C80 158 70 180 62 198"
            stroke="#274F16"
            strokeWidth=".7"
            opacity=".55"
          />
        </g>

        <path
          d="M124 64c14 10 18 30 10 50-8 20-24 32-38 30-14-2-24-14-22-30 2-18 14-34 28-44 8-5 16-8 22-6z"
          fill={`url(#${bodyId})`}
          stroke="#33591D"
          strokeWidth="1"
        />

        <path
          d="M120 116c5 5 8 11 9 17M112 124c4 5 7 10 8 15M106 132c3 4 5 8 6 12"
          stroke="#BCDD7C"
          strokeWidth=".8"
          opacity=".45"
          strokeLinecap="round"
        />

        <g className="parrot-wing">
          <path
            d="M116 74c-12 10-22 26-26 44-2 10 0 18 6 24-10-4-18-16-18-30 0-16 12-32 28-42z"
            fill={`url(#${wingId})`}
          />
          <path d="M108 84c-10 10-17 24-19 38 8-4 15-10 19-18 3-7 3-14 0-20z" fill="#4E8429" opacity=".9" />
          <path d="M104 96c-8 9-13 19-15 30 7-3 13-9 16-16 2-5 2-10-1-14z" fill="#3C6B20" opacity=".95" />
          <path d="M100 108c-6 7-10 15-12 23 6-2 11-7 13-13 2-3 1-7-1-10z" fill="#2E5519" />
          <path
            d="M108 84c-10 10-17 24-19 38M104 96c-8 9-13 19-15 30M100 108c-6 7-10 15-12 23"
            stroke="#9CC45A"
            strokeWidth=".7"
            opacity=".6"
          />
        </g>

        <g className="parrot-head">
          <circle cx="134" cy="50" r="20" fill={`url(#${headId})`} stroke="#3F6B22" strokeWidth=".9" />
          <circle cx="136" cy="56" r="12" fill={`url(#${cheekId})`} opacity=".8" />
          {variant === 'rose' ? (
            <>
              <path d="M108 63c8 11 22 14 35 9" stroke="#232B12" strokeWidth="4.6" strokeLinecap="round" />
              <path d="M104 69c9 12 25 15 39 9" stroke="#D98C6C" strokeWidth="4.2" strokeLinecap="round" />
            </>
          ) : (
            <path d="M108 64c8 11 22 14 35 9" stroke="#4C7A28" strokeWidth="4" strokeLinecap="round" opacity=".8" />
          )}
          <path
            d="M150 41c9 1 15 7 15 14 0 6-4 11-10 14 3-6 3-13-1-18-2-3-4-6-4-10z"
            fill="#D9704C"
            stroke="#A84E30"
            strokeWidth=".8"
            strokeLinejoin="round"
          />
          <path d="M150 66c4 1 5 5 2 8-2 2-5 1-6-2 2-1 3-3 4-6z" fill="#BC5636" />
          <circle cx="143" cy="46" r="6" fill="#EFE4C2" opacity=".95" />
          <circle cx="143" cy="46" r="3.1" fill="#17130D" />
          <circle cx="144.2" cy="44.8" r="1" fill="#fff" opacity=".85" />
          <path d="M120 36c5-4 12-6 18-4" stroke="#DCEF9E" strokeWidth="1.2" strokeLinecap="round" opacity=".7" />
        </g>

        <path
          d="M104 142c-3 5-3 9 0 12M111 143c-2 6 0 10 3 12M118 141c-1 5 1 9 4 11"
          stroke="#8E6238"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <path
          d="M100 155l-5 2M107 156l-4 3M114 154l-3 3M121 153l-2 3"
          stroke="#6F4A28"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
    </div>
  )
}
