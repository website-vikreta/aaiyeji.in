import { useId, useState } from 'react'

function PerchedParrot({ onTap }) {
  return (
    <svg viewBox="0 0 220 310" className="perched-svg" role="presentation">
      <defs>
        <linearGradient id="pp-body" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7fbf4d" />
          <stop offset="0.48" stopColor="#3d8b3f" />
          <stop offset="1" stopColor="#1f5c33" />
        </linearGradient>
        <linearGradient id="pp-head" x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0" stopColor="#a9d36b" />
          <stop offset="0.5" stopColor="#5fa84a" />
          <stop offset="1" stopColor="#2d7137" />
        </linearGradient>
        <linearGradient id="pp-wing" x1="0.1" y1="0" x2="0.9" y2="1">
          <stop offset="0" stopColor="#2d7a3f" />
          <stop offset="0.55" stopColor="#1c5d3b" />
          <stop offset="1" stopColor="#103f2e" />
        </linearGradient>
        <linearGradient id="pp-tail" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4d9a43" />
          <stop offset="1" stopColor="#174a30" />
        </linearGradient>
        <linearGradient id="pp-beak" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f48363" />
          <stop offset="0.55" stopColor="#cf3f34" />
          <stop offset="1" stopColor="#8f1f25" />
        </linearGradient>
        <linearGradient id="pp-brass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f3d99a" />
          <stop offset="0.45" stopColor="#c69a4e" />
          <stop offset="1" stopColor="#8a632c" />
        </linearGradient>
        <linearGradient id="pp-rose" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e8968f" />
          <stop offset="1" stopColor="#ab4b50" />
        </linearGradient>
        <filter id="pp-soft" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="3" />
        </filter>
      </defs>

      {/* hanging brass swing */}
      <g className="perch-swing">
        <path d="M43 0 C47 24 55 34 76 40" fill="none" stroke="#b38c4b" strokeWidth="1.5" opacity=".75" />
        <path d="M177 0 C173 24 165 34 144 40" fill="none" stroke="#b38c4b" strokeWidth="1.5" opacity=".75" />
        <path d="M70 236 H150" stroke="url(#pp-brass)" strokeWidth="8" strokeLinecap="round" />
        <path d="M70 236 H150" stroke="#f6e3b1" strokeWidth="1.4" strokeLinecap="round" opacity=".5" />
        <circle cx="66" cy="236" r="7" fill="url(#pp-brass)" />
        <circle cx="154" cy="236" r="7" fill="url(#pp-brass)" />
        <path d="M66 236 C69 205 66 151 82 116" fill="none" stroke="#a98246" strokeWidth="1.1" opacity=".65" />
        <path d="M154 236 C151 205 154 151 138 116" fill="none" stroke="#a98246" strokeWidth="1.1" opacity=".65" />
        <ellipse cx="110" cy="247" rx="54" ry="5" fill="#6b3d1e" opacity=".1" filter="url(#pp-soft)" />
      </g>

      <g className="perched-bird">
        {/* long tail feathers */}
        <g className="parrot-tail">
          <path d="M104 175 C93 217 76 265 66 292 C84 282 94 269 101 253 Z" fill="#123f2b" />
          <path d="M112 180 C111 225 104 273 101 303 C115 291 121 271 122 250 Z" fill="url(#pp-tail)" />
          <path d="M118 177 C130 218 143 258 152 284 C136 277 127 263 120 248 Z" fill="#1c5434" />
          <path d="M108 190 C108 223 106 257 104 285" fill="none" stroke="#8abb58" strokeWidth=".8" opacity=".35" />
          <path d="M115 192 C123 223 132 253 141 274" fill="none" stroke="#8abb58" strokeWidth=".7" opacity=".28" />
        </g>

        {/* body */}
        <path d="M100 97 C78 112 72 153 80 182 C87 205 101 216 116 215 C137 213 151 191 149 165 C147 132 137 108 119 99 C112 96 106 95 100 97 Z" fill="url(#pp-body)" />
        <path d="M84 158 C79 177 84 198 99 209 C86 194 85 177 91 158 Z" fill="#a1ca65" opacity=".35" />

        {/* folded wing with scalloped feathers */}
        <g className="parrot-wing">
          <path d="M103 111 C84 127 77 158 88 185 C97 207 119 214 138 197 C151 184 154 157 144 135 C134 114 119 105 103 111 Z" fill="url(#pp-wing)" />
          <path d="M111 121 C101 141 100 165 111 185 C124 207 143 200 149 180" fill="none" stroke="#0b3527" strokeWidth="1.1" opacity=".7" />
          <path d="M98 137 C92 153 96 173 109 188" fill="none" stroke="#4e9550" strokeWidth="1" opacity=".6" />
          <path d="M108 128 C98 147 97 171 105 193" fill="none" stroke="#76ad5b" strokeWidth=".8" opacity=".38" />
          {[0, 1, 2, 3].map((i) => (
            <path
              key={i}
              d={`M${94 + i * 14} ${145 + i * 8} q6 12 1 22 q-9 -4 -10 -16`}
              fill="none"
              stroke="#b9a05d"
              strokeWidth=".9"
              opacity=".55"
            />
          ))}
          <path d="M132 135 C123 149 123 171 135 190 C144 202 154 198 158 187 C163 170 156 145 143 135 Z" fill="#1b5b3c" opacity=".9" />
          <path d="M139 143 q-4 18 2 32 q8 -8 6 -24" fill="none" stroke="#82b16a" strokeWidth=".9" opacity=".45" />
        </g>

        {/* feet */}
        <g className="parrot-feet" stroke="#c96f54" strokeWidth="4.2" strokeLinecap="round" fill="none">
          <path d="M102 207 C100 218 100 227 99 235" />
          <path d="M124 209 C125 219 125 228 125 235" />
          <path d="M99 235 l-7 5 M99 235 l0 7 M99 235 l7 5" strokeWidth="2.8" />
          <path d="M125 235 l-7 5 M125 235 l0 7 M125 235 l7 5" strokeWidth="2.8" />
        </g>

        {/* head */}
        <g className="parrot-head">
          <circle cx="122" cy="74" r="34" fill="url(#pp-head)" />
          <path d="M95 58 C105 46 130 41 146 52 C135 45 108 47 95 58 Z" fill="#b9d97e" opacity=".55" />
          {/* neck ring */}
          <path d="M94 102 C103 116 137 116 150 99" fill="none" stroke="#d5a55f" strokeWidth="2.2" opacity=".8" />
          <path d="M91 95 C104 112 139 112 153 93" fill="none" stroke="#3d1f2b" strokeWidth="5" opacity=".85" />
          <path d="M93 96 C106 109 138 109 152 94" fill="none" stroke="url(#pp-rose)" strokeWidth="2.2" />
          {/* cheek */}
          <circle cx="143" cy="82" r="8.5" fill="#e9b96f" opacity=".45" />
          <circle cx="145" cy="79" r="3.6" fill="#ec8a68" opacity=".55" />
          {/* beak */}
          <path d="M151 67 C166 67 171 80 159 88 C152 93 148 86 150 80 Z" fill="url(#pp-beak)" />
          <path d="M151 83 C158 85 161 89 158 95 C153 100 147 94 148 88 Z" fill="#a92d2d" />
          <path d="M154 70 C161 72 163 77 159 81" fill="none" stroke="#ffc7a1" strokeWidth="1" opacity=".55" />
          {/* eye */}
          <circle cx="135" cy="69" r="9" fill="#f6ead3" />
          <circle cx="136" cy="69" r="6.2" fill="#db9c3f" />
          <circle cx="137" cy="69" r="3.6" fill="#1b1713" />
          <circle cx="135.8" cy="67.2" r="1.3" fill="#fff8e8" />
          <path d="M123 70 C128 65 137 63 146 65" fill="none" stroke="#b3d47b" strokeWidth="1.1" opacity=".5" />
          {/* crown feather */}
          <path d="M100 48 C97 38 103 30 113 26 C108 35 109 41 113 46" fill="#6ba84c" />
          <path d="M109 44 C111 33 120 27 128 28 C120 35 118 41 119 47" fill="#8fbe59" opacity=".8" />
          {/* blink */}
          <ellipse className="parrot-eyelid" cx="136" cy="69" rx="9.4" ry="9.4" fill="#4f8d42" />
        </g>
      </g>
    </svg>
  )
}

export function ParrotPerch() {
  const [flying, setFlying] = useState(false)
  const [sparks, setSparks] = useState([])

  const flutter = () => {
    if (flying) return
    setFlying(true)
    const id = Date.now()
    setSparks((s) => [...s, id])
    window.setTimeout(() => {
      setFlying(false)
      setSparks((s) => s.filter((x) => x !== id))
    }, 2400)
  }

  return (
    <div className={`parrot-perch ${flying ? 'is-flying' : ''}`}>
      <button
        type="button"
        className="parrot-hit"
        onClick={flutter}
        aria-label="Tap the parrot to make it flutter"
      >
        <PerchedParrot />
        <span className="parrot-hint">tap me</span>
      </button>
      {sparks.map((id) => (
        <div className="parrot-sparks" key={id} aria-hidden="true">
          <i /><i /><i /><i /><i />
        </div>
      ))}
    </div>
  )
}

function FlyingParrotSvg() {
  const raw = useId()
  const uid = raw.replace(/[^a-zA-Z0-9]/g, '')
  return (
    <svg viewBox="0 0 300 190" className="flying-svg" role="presentation">
      <defs>
        <linearGradient id={`fb-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8cc554" />
          <stop offset=".5" stopColor="#3e8d42" />
          <stop offset="1" stopColor="#1d5c35" />
        </linearGradient>
        <linearGradient id={`fw-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2e7a42" />
          <stop offset=".6" stopColor="#1b5937" />
          <stop offset="1" stopColor="#0d3a2b" />
        </linearGradient>
        <linearGradient id={`ft-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#123f2d" />
          <stop offset="1" stopColor="#4f9a46" />
        </linearGradient>
        <linearGradient id={`fk-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f39a72" />
          <stop offset="1" stopColor="#a72b2e" />
        </linearGradient>
      </defs>
      <ellipse cx="153" cy="126" rx="62" ry="8" fill="#25130d" opacity=".08" />
      <g className="flying-bird">
        <g className="far-wing">
          <path d="M158 86 C139 54 111 25 78 12 C88 43 108 69 143 92 Z" fill="#2e6d40" />
          <path d="M111 45 C123 61 139 78 158 91" fill="none" stroke="#5d9452" strokeWidth="1" opacity=".5" />
        </g>
        {/* tail */}
        <g className="flying-tail">
          <path d="M127 94 C87 88 41 69 5 43 C47 63 84 84 121 111 Z" fill="#184c31" />
          <path d="M128 98 C87 99 45 92 13 75 C52 91 91 107 124 116 Z" fill={`url(#ft-${uid})`} />
          <path d="M132 103 C99 115 67 121 38 116 C74 125 107 122 136 112 Z" fill="#245f39" />
          <path d="M126 100 C88 88 55 73 29 57" fill="none" stroke="#9cc565" strokeWidth=".8" opacity=".3" />
        </g>
        {/* body */}
        <path d="M135 82 C148 66 183 61 207 74 C223 83 225 105 211 116 C193 130 156 125 139 109 C129 99 128 91 135 82 Z" fill={`url(#fb-${uid})`} />
        <path d="M154 84 C174 76 198 81 209 94" fill="none" stroke="#b5d87b" strokeWidth="1.3" opacity=".4" />
        {/* near wing */}
        <g className="near-wing">
          <path d="M167 85 C160 49 154 20 164 10 C177 37 186 61 189 86 Z" fill={`url(#fw-${uid})`} />
          <path d="M166 83 C151 50 136 26 121 15 C128 48 144 74 171 93 Z" fill="#1c5c3b" />
          <path d="M168 84 C170 55 174 33 183 18 C183 45 182 68 177 87 Z" fill="#3b8247" opacity=".8" />
          {[0, 1, 2, 3].map((i) => (
            <path key={i} d={`M${151 + i * 7} ${82 - i * 13} q-6 -${12 + i * 2} -14 -${16 + i * 3}`} fill="none" stroke="#6fa75b" strokeWidth=".8" opacity=".45" />
          ))}
        </g>
        {/* head */}
        <g className="flying-head">
          <circle cx="213" cy="74" r="21" fill={`url(#fb-${uid})`} />
          <path d="M201 90 C209 99 230 98 237 86" fill="none" stroke="#d7ad67" strokeWidth="1.5" opacity=".8" />
          <path d="M199 87 C209 96 228 95 236 84" fill="none" stroke="#3d202a" strokeWidth="3.2" opacity=".8" />
          <path d="M222 88 C226 91 226 96 221 98" fill="none" stroke="#d7ad67" strokeWidth="1.3" />
          <path d="M229 66 C241 66 246 76 236 82 C231 85 228 80 229 75 Z" fill={`url(#fk-${uid})`} />
          <path d="M230 80 C235 82 236 86 233 89 C230 91 227 87 228 83 Z" fill="#92262b" />
          <circle cx="219" cy="69" r="5.6" fill="#f4e6cf" />
          <circle cx="219.8" cy="69" r="3.8" fill="#d99b3a" />
          <circle cx="220.4" cy="69" r="2.2" fill="#19140f" />
          <circle cx="219.6" cy="67.9" r=".8" fill="#fff8e8" />
          <path d="M205 54 C208 48 216 45 224 47 C216 50 211 54 208 58 Z" fill="#78b452" />
        </g>
        {/* feet tucked */}
        <path d="M168 114 C160 122 152 126 148 124 M170 115 C165 124 159 129 155 128" fill="none" stroke="#bf6048" strokeWidth="2.6" strokeLinecap="round" />
      </g>
    </svg>
  )
}

export function FlyingParrots() {
  return (
    <div className="parrot-sky" aria-hidden="true">
      <div className="flying-parrot flight-a">
        <FlyingParrotSvg />
      </div>
      <div className="flying-parrot flight-b">
        <FlyingParrotSvg />
      </div>
    </div>
  )
}
