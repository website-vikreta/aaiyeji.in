import Image from "next/image";
import type { EventArt } from "@/lib/wedding";

function quadPoint(
  t: number,
  p0: [number, number],
  p1: [number, number],
  p2: [number, number],
): [number, number] {
  const one = 1 - t;
  return [
    one * one * p0[0] + 2 * one * t * p1[0] + t * t * p2[0],
    one * one * p0[1] + 2 * one * t * p1[1] + t * t * p2[1],
  ];
}

function StringLights({
  start,
  control,
  end,
  count,
  id,
}: {
  start: [number, number];
  control: [number, number];
  end: [number, number];
  count: number;
  id: string;
}) {
  return (
    <g>
      <path
        d={`M${start[0]} ${start[1]} Q${control[0]} ${control[1]} ${end[0]} ${end[1]}`}
        fill="none"
        stroke="#e8c97f"
        strokeOpacity=".24"
        strokeWidth="1"
      />
      {Array.from({ length: count }, (_, index) => {
        const t = (index + 0.6) / (count + 0.2);
        const [x, y] = quadPoint(t, start, control, end);
        return (
          <g key={`${id}-${index}`}>
            <circle cx={x} cy={y} r="9" fill="#f4c96e" opacity=".08" />
            <circle cx={x} cy={y} r="2.6" fill="#ffe9b0" />
            <circle cx={x} cy={y} r="4.6" fill="none" stroke="#e8c97f" strokeOpacity=".2" />
          </g>
        );
      })}
    </g>
  );
}

function HangingLantern({
  x,
  y,
  length,
  scale = 1,
  id,
}: {
  x: number;
  y: number;
  length: number;
  scale?: number;
  id: string;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d={`M0 0v${length}`} stroke="#dcb973" strokeOpacity=".5" strokeWidth="1.2" />
      <circle cx="0" cy={length + 10} r="24" fill="#ffb45c" opacity=".1" filter={`url(#${id}-blur)`} />
      <path
        d={`M-13 ${length + 2}h26l8 18-8 30h-26l-8-30 8-18Z`}
        fill="url(#${id}-lantern)"
        stroke="#f4dba1"
        strokeOpacity=".5"
      />
      <path d={`M-11 ${length + 12}h22M-11 ${length + 42}h22`} stroke="#a45a24" strokeOpacity=".55" />
      <path d={`M0 ${length + 50}v9`} stroke="#f4dba1" strokeOpacity=".55" />
      <circle cx="0" cy={length + 18} r="9" fill="#ffd58a" opacity=".28" />
    </g>
  );
}

function SangeetArt() {
  const windows = [
    [300, 790],
    [352, 790],
    [404, 790],
    [456, 790],
    [250, 856],
    [315, 856],
    [385, 856],
    [455, 856],
    [525, 856],
  ];

  return (
    <svg
      className="event-art-svg"
      viewBox="0 0 800 960"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="A moonlit palace terrace with strings of lights and a sitar"
    >
      <defs>
        <linearGradient id="sangeet-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#09102d" />
          <stop offset="48%" stopColor="#1a1439" />
          <stop offset="78%" stopColor="#351b3d" />
          <stop offset="100%" stopColor="#15132b" />
        </linearGradient>
        <radialGradient id="sangeet-moon" cx="40%" cy="38%" r="68%">
          <stop offset="0%" stopColor="#fff3cc" />
          <stop offset="60%" stopColor="#e6cf9b" />
          <stop offset="100%" stopColor="#c9a566" />
        </radialGradient>
        <linearGradient id="sangeet-lantern" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffd58a" />
          <stop offset="48%" stopColor="#f2a752" />
          <stop offset="100%" stopColor="#9d4b2a" />
        </linearGradient>
        <linearGradient id="sangeet-palace" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#140f2c" />
          <stop offset="100%" stopColor="#080a1c" />
        </linearGradient>
        <filter id="sangeet-glow" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="20" />
        </filter>
        <filter id="sangeet-blur" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
      </defs>
      <rect width="800" height="960" fill="url(#sangeet-sky)" />
      <circle cx="590" cy="245" r="148" fill="#f4dfaa" opacity=".08" filter="url(#sangeet-glow)" />
      <circle cx="590" cy="245" r="92" fill="url(#sangeet-moon)" />
      <circle cx="590" cy="245" r="92" fill="none" stroke="#fff2c9" strokeOpacity=".25" />
      <g fill="#f6e5bc">
        {[
          [85, 95, 1.8],
          [168, 160, 1.2],
          [260, 70, 2],
          [380, 120, 1.3],
          [705, 90, 1.8],
          [742, 320, 1.4],
          [107, 350, 1.7],
          [475, 195, 1.1],
          [330, 240, 1.6],
          [65, 520, 1.2],
          [730, 495, 1.7],
          [510, 415, 1.2],
        ].map(([x, y, r], index) => (
          <circle key={index} cx={x} cy={y} r={r} opacity={0.3 + (index % 4) * 0.14} />
        ))}
      </g>

      <g opacity=".8">
        <path
          d="M50 915c20-78 76-118 144-132l-4-72h488l-5 72c72 14 122 55 143 132H50Z"
          fill="url(#sangeet-palace)"
          opacity=".9"
        />
        <path
          d="M188 790c0-40 19-64 48-82 30 18 49 42 49 82H188Z"
          fill="#0c0d24"
          stroke="#d8b56a"
          strokeOpacity=".24"
        />
        <path
          d="M515 790c0-40 19-64 48-82 30 18 49 42 49 82H515Z"
          fill="#0c0d24"
          stroke="#d8b56a"
          strokeOpacity=".24"
        />
        <path
          d="M320 755c0-66 36-101 80-133 44 32 80 67 80 133H320Z"
          fill="#110f2a"
          stroke="#d8b56a"
          strokeOpacity=".28"
        />
        <path d="M398 622v-38" stroke="#d8b56a" strokeOpacity=".45" />
        <circle cx="398" cy="577" r="4" fill="#f3d18b" />
        <rect x="250" y="755" width="300" height="165" fill="#0a0a1e" stroke="#d8b56a" strokeOpacity=".2" />
        {windows.map(([x, y], index) => (
          <g key={index}>
            <path
              d={`M${x} ${y}h27v55c0 8-6 14-13.5 14s-13.5-6-13.5-14v-55Z`}
              fill="#f2be6d"
              opacity={0.35 + (index % 3) * 0.14}
            />
            <path
              d={`M${x + 6} ${y + 10}h15v42c0 5-3 8-7.5 8s-7.5-3-7.5-8V${y + 10}Z`}
              fill="#ffdf9a"
              opacity=".4"
            />
          </g>
        ))}
        <path d="M50 915h700v45H50z" fill="#080918" />
      </g>

      <StringLights start={[36, 140]} control={[400, 310]} end={[764, 130]} count={22} id="one" />
      <StringLights start={[20, 240]} control={[400, 410]} end={[780, 225]} count={25} id="two" />
      <StringLights start={[130, 50]} control={[390, 200]} end={[660, 48]} count={16} id="three" />

      <HangingLantern x={95} y={-20} length={130} scale={0.9} id="sangeet" />
      <HangingLantern x={165} y={-20} length={215} scale={0.7} id="sangeet" />
      <HangingLantern x={700} y={-20} length={185} scale={0.82} id="sangeet" />
      <HangingLantern x={758} y={-10} length={105} scale={0.6} id="sangeet" />

      <g transform="translate(645 650) rotate(15)" opacity=".92">
        <rect x="-10" y="-330" width="20" height="335" rx="8" fill="#070817" stroke="#d8b56a" strokeOpacity=".5" />
        <path d="M-19-346c11-11 27-11 38 0v24h-38v-24Z" fill="#0b0b20" stroke="#d8b56a" strokeOpacity=".5" />
        <path
          d="M0 -8C-70 8-116 70-100 135c14 58 85 78 134 44 52-36 45-117-14-146C2 24-20 16-40 4"
          fill="#080918"
          stroke="#d8b56a"
          strokeOpacity=".62"
          strokeWidth="2"
        />
        <path
          d="M-87 137c10-54 45-90 91-105M-102 104c25 6 63 25 83 53M-83 63c27 14 51 35 63 61"
          stroke="#d8b56a"
          strokeOpacity=".38"
          fill="none"
        />
        <path d="M0 0v-305M-3 10v120" stroke="#f3d18b" strokeOpacity=".45" />
        {Array.from({ length: 9 }, (_, index) => (
          <path
            key={index}
            d={`M-13 ${-260 + index * 25}h26`}
            stroke="#d8b56a"
            strokeOpacity=".45"
          />
        ))}
        <ellipse cx="-2" cy="90" rx="32" ry="50" fill="#050511" />
        <circle cx="-2" cy="92" r="10" fill="#d8b56a" opacity=".3" />
      </g>

      <g transform="translate(130 820)" opacity=".92">
        <ellipse cx="0" cy="0" rx="56" ry="50" fill="#090a1d" stroke="#d8b56a" strokeOpacity=".55" />
        <ellipse cx="0" cy="-8" rx="39" ry="21" fill="#1b1532" stroke="#e8c77e" strokeOpacity=".5" />
        <path d="M-55-15C-35-55 35-55 55-15" stroke="#d8b56a" strokeOpacity=".25" fill="none" />
        <path d="M-55 15C-35 55 35 55 55 15" stroke="#d8b56a" strokeOpacity=".25" fill="none" />
      </g>

      <g fill="#e8b4b2" opacity=".6">
        <path d="M208 460c10-16 30-9 30 9s-20 28-30 36c-10-8-30-18-30-36s20-25 30-9Z" transform="rotate(20 208 480) scale(.4)" />
        <path d="M610 480c12-18 34-10 34 10s-22 31-34 40c-12-9-34-20-34-40s22-28 34-10Z" transform="rotate(-30 610 500) scale(.3)" />
      </g>
    </svg>
  );
}

function SkyLantern({
  x,
  y,
  scale,
  opacity,
}: {
  x: number;
  y: number;
  scale: number;
  opacity: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={opacity}>
      <circle cx="0" cy="12" r="74" fill="#f6b45f" opacity=".12" filter="url(#pritibhoj-blur)" />
      <path d="M-32-34h64l16 48-16 54h-64l-16-54 16-48Z" fill="url(#pritibhoj-lantern)" />
      <path
        d="M-32-34h64l16 48-16 54h-64l-16-54 16-48Z"
        fill="none"
        stroke="#ffe1a3"
        strokeOpacity=".55"
      />
      <path d="M-32 14h64" stroke="#9a5526" strokeOpacity=".45" />
      <ellipse cx="0" cy="14" rx="24" ry="16" fill="#fff0bd" opacity=".35" />
      <path d="M0 68v18M-8 86h16" stroke="#efcf8d" strokeOpacity=".5" />
      <circle cx="0" cy="18" r="5" fill="#ffe8ad" opacity=".85" />
    </g>
  );
}

function PritibhojArt() {
  return (
    <svg
      className="event-art-svg"
      viewBox="0 0 800 960"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="Lanterns rising over a candlelit farewell table at the palace"
    >
      <defs>
        <linearGradient id="pritibhoj-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#060a1d" />
          <stop offset="52%" stopColor="#0c1434" />
          <stop offset="82%" stopColor="#222044" />
          <stop offset="100%" stopColor="#14132e" />
        </linearGradient>
        <radialGradient id="pritibhoj-moon" cx="40%" cy="35%" r="68%">
          <stop offset="0%" stopColor="#fff4d1" />
          <stop offset="65%" stopColor="#e8d4a5" />
          <stop offset="100%" stopColor="#c6a368" />
        </radialGradient>
        <linearGradient id="pritibhoj-lantern" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffe7a9" />
          <stop offset="42%" stopColor="#f6b15f" />
          <stop offset="100%" stopColor="#a64e2a" />
        </linearGradient>
        <linearGradient id="pritibhoj-palace" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#13132f" />
          <stop offset="100%" stopColor="#090a1b" />
        </linearGradient>
        <linearGradient id="pritibhoj-cloth" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f8f0dd" />
          <stop offset="100%" stopColor="#c7b48e" />
        </linearGradient>
        <filter id="pritibhoj-blur" x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="18" />
        </filter>
        <filter id="pritibhoj-candle" x="-120%" y="-120%" width="340%" height="340%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
      </defs>
      <rect width="800" height="960" fill="url(#pritibhoj-sky)" />
      <circle cx="148" cy="210" r="142" fill="#efe1b2" opacity=".08" filter="url(#pritibhoj-blur)" />
      <path
        d="M190 155a88 88 0 1 0 32 142 76 76 0 1 1-32-142Z"
        fill="url(#pritibhoj-moon)"
      />
      <g fill="#f6e5bc">
        {[
          [90, 80, 1.7],
          [250, 120, 1.3],
          [365, 55, 2],
          [480, 120, 1.1],
          [700, 80, 1.7],
          [740, 260, 1.5],
          [620, 195, 1.2],
          [287, 300, 1.8],
          [55, 420, 1.3],
          [735, 440, 1.8],
          [460, 335, 1.1],
        ].map(([x, y, r], index) => (
          <circle key={index} cx={x} cy={y} r={r} opacity={0.3 + (index % 4) * 0.14} />
        ))}
      </g>

      <g opacity=".9">
        <path
          d="M80 890h640l-38-46H118l-38 46Z"
          fill="#0a0b1d"
          stroke="#d8b56a"
          strokeOpacity=".3"
        />
        <path
          d="M0 805c100-32 178-41 266-40l-22-52h312l-22 52c88-1 166 8 266 40v115H0V805Z"
          fill="url(#pritibhoj-palace)"
        />
        <path
          d="M311 715c0-65 35-101 89-138 54 37 89 73 89 138H311Z"
          fill="#0f1030"
          stroke="#d8b56a"
          strokeOpacity=".22"
        />
        <path d="M400 577v-34" stroke="#e2c17c" strokeOpacity=".5" />
        <path
          d="M176 710c0-38 21-61 52-80 31 19 52 42 52 80H176ZM520 710c0-38 21-61 52-80 31 19 52 42 52 80H520Z"
          fill="#0c0d25"
          stroke="#d8b56a"
          strokeOpacity=".2"
        />
        {[
          [240, 764],
          [303, 764],
          [366, 764],
          [434, 764],
          [497, 764],
          [560, 764],
          [205, 812],
          [275, 812],
          [345, 812],
          [415, 812],
          [485, 812],
          [555, 812],
          [625, 812],
        ].map(([x, y], index) => (
          <path
            key={index}
            d={`M${x} ${y}h20v37c0 6-4.5 10-10 10s-10-4-10-10v-37Z`}
            fill="#f2c273"
            opacity={0.3 + (index % 3) * 0.18}
          />
        ))}
        <path
          d="M110 855h580M150 878h500"
          stroke="#d8b56a"
          strokeOpacity=".16"
        />
      </g>

      <SkyLantern x={158} y={432} scale={0.58} opacity={0.86} />
      <SkyLantern x={282} y={315} scale={0.38} opacity={0.7} />
      <SkyLantern x={432} y={405} scale={0.74} opacity={0.92} />
      <SkyLantern x={590} y={275} scale={0.45} opacity={0.73} />
      <SkyLantern x={676} y={440} scale={0.64} opacity={0.86} />
      <SkyLantern x={518} y={235} scale={0.28} opacity={0.55} />
      <SkyLantern x={92} y={260} scale={0.3} opacity={0.6} />

      <g>
        <path d="M80 850h640l-26 110H106L80 850Z" fill="url(#pritibhoj-cloth)" />
        <path d="M80 850h640" stroke="#f7e8c4" strokeWidth="2" />
        <path d="M106 960h588" stroke="#a89268" strokeOpacity=".45" />
        <path
          d="M82 850c0 30 18 60 74 60s74-30 74-60M570 850c0 30 18 60 74 60s74-30 74-60"
          fill="none"
          stroke="#d8b56a"
          strokeOpacity=".35"
        />
        <g>
          <path d="M116 870h568" stroke="#b79d70" strokeOpacity=".35" strokeDasharray="1 9" />
          {Array.from({ length: 11 }, (_, index) => (
            <g key={index} transform={`translate(${170 + index * 46} 866)`}>
              <circle cx="0" cy="0" r="12" fill="#d7c092" opacity=".8" />
              <circle cx="-8" cy="-7" r="8" fill="#f7efdb" opacity=".9" />
              <circle cx="8" cy="-6" r="8" fill="#ecd6b2" opacity=".9" />
              <circle cx="0" cy="-12" r="7" fill="#f8f0dd" opacity=".9" />
              <circle cx="-3" cy="-4" r="2.6" fill="#c9a85d" />
            </g>
          ))}
        </g>
        {[300, 400, 500].map((x, index) => (
          <g key={index} transform={`translate(${x} 822)`}>
            <path d="M0 0v-94" stroke="#e5c47d" strokeWidth="2.4" />
            <path d="M-20 0h40M-12-94h24" stroke="#e5c47d" strokeWidth="2.4" />
            {[-96, -122, -148].map((y, candleIndex) => (
              <g key={candleIndex}>
                <rect x="-5" y={y} width="10" height="24" rx="2" fill="#f6e7c1" />
                <circle cx="0" cy={y - 6} r="13" fill="#ffca74" opacity=".14" filter="url(#pritibhoj-candle)" />
                <path d="M0-6c7-9 4-18 0-23-4 5-7 14 0 23Z" fill="#ffd88d" transform={`translate(0 ${y + 2})`} />
              </g>
            ))}
            <path d="M-28 0h56" stroke="#e5c47d" strokeOpacity=".5" />
          </g>
        ))}
        <g transform="translate(400 902)">
          <path d="M-54-8h108l16 56H-70l16-56Z" fill="#0b0d24" stroke="#d8b56a" strokeOpacity=".45" />
          <path d="M-26-8c0-26 10-38 26-38s26 12 26 38" fill="none" stroke="#d8b56a" strokeOpacity=".3" />
          <circle cx="0" cy="20" r="13" fill="#e8c77e" opacity=".3" />
        </g>
      </g>

      <g opacity=".55" fill="#f1c97e">
        <path d="M60 150c11-14 28-5 27 11s-18 26-27 33c-9-7-26-17-27-33s16-25 27-11Z" transform="scale(.35) translate(180 300)" />
        <path d="M60 150c11-14 28-5 27 11s-18 26-27 33c-9-7-26-17-27-33s16-25 27-11Z" transform="scale(.28) translate(2050 780)" />
      </g>
    </svg>
  );
}

export default function EventArtwork({ type }: { type: EventArt }) {
  if (type === "haldi") {
    return (
      <Image
        src="/assets/art-haldi.webp"
        alt="Marigold garlands, a haldi bowl and petals in warm golden light"
        fill
        sizes="(max-width: 900px) 90vw, 440px"
        className="event-art__image"
      />
    );
  }

  if (type === "wedding") {
    return (
      <Image
        src="/assets/art-mandap.webp"
        alt="A flower-covered wedding mandap glowing at dusk"
        fill
        sizes="(max-width: 900px) 90vw, 440px"
        className="event-art__image"
      />
    );
  }

  if (type === "sangeet") {
    return <SangeetArt />;
  }

  return <PritibhojArt />;
}
