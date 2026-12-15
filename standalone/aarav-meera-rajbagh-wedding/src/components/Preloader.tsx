import { wedding } from '../config/wedding';

export default function Preloader({ show }: { show: boolean }) {
  return (
    <div className={`preloader ${show ? '' : 'done'}`} aria-hidden={!show} role="status" aria-label="Loading invitation">
      <div className="preloader-inner">
        <svg className="preloader-monogram" viewBox="0 0 260 260" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="goldG" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F5E3A0" />
              <stop offset="50%" stopColor="#D4AF5A" />
              <stop offset="100%" stopColor="#B07A2A" />
            </linearGradient>
          </defs>
          <circle className="draw" cx="130" cy="130" r="108" />
          <circle className="draw delay1" cx="130" cy="130" r="96" />
          <path className="draw delay2" d="M130 38 L138 58 L160 58 L142 72 L150 94 L130 80 L110 94 L118 72 L100 58 L122 58 Z" />
          <path className="draw delay2" d="M60 130 C60 100 90 88 112 102 C126 112 126 138 112 150 C96 166 72 160 60 130 Z" />
          <path className="draw delay2" d="M200 130 C200 100 170 88 148 102 C134 112 134 138 148 150 C164 166 188 160 200 130 Z" />
          <path className="draw delay3" d="M82 178 C100 196 160 196 178 178" />
          <path className="draw delay3" d="M92 188 C108 200 152 200 168 188" />
          <text className="draw-fill" x="130" y="142" textAnchor="middle" fontSize="52">A &amp; R</text>
        </svg>
        <p className="preloader-auspicious">{wedding.auspicious}</p>
        <p className="preloader-names">{wedding.couple.groomShort} &amp; {wedding.couple.brideShort}</p>
        <div className="preloader-line" aria-hidden="true"><span /></div>
      </div>
    </div>
  );
}
