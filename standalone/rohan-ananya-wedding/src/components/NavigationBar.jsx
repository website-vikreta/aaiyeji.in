import { useState } from 'react';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';

function KatanaUnderline({ className = '' }) {
  return (
    <svg
      viewBox="0 0 120 14"
      className={`h-3 w-full overflow-visible ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="navKatanaBlade" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#b8b2a6" />
          <stop offset="60%" stopColor="#f7f3eb" />
          <stop offset="100%" stopColor="#c6a769" />
        </linearGradient>
      </defs>
      {/* Tsuka (hilt) */}
      <rect x="2" y="5.5" width="22" height="3.5" rx="1" fill="#8c1d18" stroke="#c6a769" strokeWidth="0.6" />
      {/* Tsuba (sword guard) */}
      <rect x="24" y="2.5" width="2.5" height="9.5" rx="1" fill="#c6a769" />
      {/* Curved Katana Blade tapering to Kissaki tip */}
      <path
        d="M26.5 6.2 Q72 4.5 118 6.8 L112 8.8 Q72 7.2 26.5 8.5 Z"
        fill="url(#navKatanaBlade)"
      />
    </svg>
  );
}

export default function NavigationBar({ activeScene, hasEntered }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollToScene = (id) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (!hasEntered) return null;

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 border-b border-[#c6a769]/20 bg-[#0d0c0b]/95">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 md:px-8">
          <button
            type="button"
            onClick={() => scrollToScene('gateway')}
            className="flex items-center gap-3 text-left"
          >
            <span className="flex h-8 w-8 items-center justify-center border border-[#8c1d18] bg-[#8c1d18]/25 font-jp text-sm text-[#c6a769]">
              {weddingConfig.couple.monogram}
            </span>
            <div>
              <p className="font-serif-editorial text-sm tracking-[0.22em] text-[#f7f3eb] uppercase">
                {weddingConfig.brand.title}
              </p>
              <p className="font-jp text-[10px] tracking-[0.25em] text-[#c6a769]/85">
                {weddingConfig.brand.japaneseTitle}
              </p>
            </div>
          </button>

          <nav className="hidden items-center gap-5 lg:flex" aria-label="Wedding scenes">
            {weddingConfig.scenes.map((scene) => {
              const isActive = activeScene === scene.id;
              return (
                <button
                  key={scene.id}
                  type="button"
                  onClick={() => scrollToScene(scene.id)}
                  className={`group relative flex flex-col items-center pb-2.5 text-[11px] tracking-[0.16em] uppercase transition-colors ${
                    isActive ? 'text-[#f7f3eb]' : 'text-[#9c958b] hover:text-[#f7f3eb]'
                  }`}
                >
                  <span>{scene.label}</span>
                  {isActive ? (
                    <motion.div
                      layoutId="active-katana-underline"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute -bottom-0.5 left-0 right-0"
                    >
                      <KatanaUnderline />
                    </motion.div>
                  ) : (
                    <span className="absolute bottom-0 left-0 right-0 h-[1px] scale-x-0 bg-[#c6a769]/40 transition-transform duration-300 group-hover:scale-x-100" />
                  )}
                </button>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="flex items-center gap-2 border border-[#c6a769]/35 px-3 py-1.5 text-xs tracking-[0.18em] text-[#f7f3eb] uppercase lg:hidden"
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            <span>Menu</span>
          </button>
        </div>
      </header>

      {menuOpen && (
        <div className="fixed inset-0 z-30 flex flex-col justify-center bg-[#0d0c0b]/95 px-8 backdrop-blur-lg lg:hidden">
          <div className="space-y-5">
            {weddingConfig.scenes.map((scene) => {
              const isActive = activeScene === scene.id;
              return (
                <button
                  key={scene.id}
                  type="button"
                  onClick={() => scrollToScene(scene.id)}
                  className="flex w-full flex-col border-b border-[#c6a769]/15 pb-3 text-left"
                >
                  <div className="flex w-full items-center justify-between">
                    <span
                      className={`font-serif-editorial text-2xl tracking-[0.12em] uppercase ${
                        isActive ? 'text-[#c6a769]' : 'text-[#f7f3eb]'
                      }`}
                    >
                      {scene.label}
                    </span>
                    <span className="font-jp text-lg text-[#c6a769]">{scene.kanji}</span>
                  </div>
                  {isActive && (
                    <div className="mt-1.5 w-36">
                      <KatanaUnderline />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </>
  );
}
