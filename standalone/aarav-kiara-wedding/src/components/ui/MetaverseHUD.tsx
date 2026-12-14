import { useState } from 'react';
import {
  Compass,
  Glasses,
  LayoutGrid,
  Menu,
  X,
  Eye,
} from 'lucide-react';
import { PortalDestinationId, weddingConfig } from '../../config/weddingConfig';
import { DeviceCapabilities } from '../../hooks/useDeviceCapabilities';

interface MetaverseHUDProps {
  currentScene: PortalDestinationId;
  onNavigate: (dest: PortalDestinationId) => void;
  is2DFallback: boolean;
  onToggle2DFallback: () => void;
  capabilities: DeviceCapabilities;
  onOpenVRModal: () => void;
}

export function MetaverseHUD({
  currentScene,
  onNavigate,
  is2DFallback,
  onToggle2DFallback,
  capabilities,
  onOpenVRModal,
}: MetaverseHUDProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (dest: PortalDestinationId) => {
    onNavigate(dest);
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header className="pointer-events-none fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-4 py-3 sm:px-6 sm:py-4">
        {/* Brand / Hub Home */}
        <div className="pointer-events-auto flex items-center gap-2">
          <button
            type="button"
            onClick={() => handleNav('hub')}
            className="glass-panel flex items-center gap-2.5 rounded-full px-3.5 py-2 text-left transition hover:border-[#e5c17b]/70"
            aria-label="Return to Central Metaverse Hub"
          >
            <Compass className="h-4 w-4 text-[#e5c17b]" />
            <span className="font-display text-xs tracking-[0.22em] text-[#fdf6eb] sm:text-sm">
              {weddingConfig.couple.combinedMonogram}
            </span>
            <span className="hidden font-tech text-[10px] tracking-[0.2em] text-[#e5c17b] sm:inline">
              ROYAL METAVERSE
            </span>
          </button>

          {currentScene !== 'entry' && currentScene !== 'hub' && (
            <button
              type="button"
              onClick={() => handleNav('hub')}
              className="glass-panel hidden items-center gap-1.5 rounded-full px-3 py-2 font-tech text-[11px] tracking-[0.15em] text-[#f3dfd3] uppercase transition hover:border-[#e5c17b]/70 hover:text-white md:flex"
            >
              <LayoutGrid className="h-3.5 w-3.5 text-[#e5c17b]" />
              Hub
            </button>
          )}
        </div>

        {/* Right Controls */}
        <div className="pointer-events-auto flex items-center gap-2">
          {/* VR Button */}
          <button
            type="button"
            onClick={onOpenVRModal}
            className="glass-panel flex items-center gap-1.5 rounded-full px-3 py-2 font-tech text-[11px] tracking-[0.14em] text-[#f3dfd3] uppercase transition hover:border-[#e5c17b]/70 hover:text-white"
            title="WebXR Immersive VR Status"
          >
            <Glasses className="h-3.5 w-3.5 text-[#e5c17b]" />
            <span className="hidden sm:inline">
              {capabilities.vrSupported ? 'Enter VR' : 'VR Ready Check'}
            </span>
          </button>

          {/* 2D Accessible Fallback Toggle */}
          <button
            type="button"
            onClick={onToggle2DFallback}
            className={`glass-panel flex items-center gap-1.5 rounded-full px-3 py-2 font-tech text-[11px] tracking-[0.14em] uppercase transition ${
              is2DFallback
                ? 'border-[#e5c17b] text-[#e5c17b]'
                : 'text-[#f3dfd3] hover:border-[#e5c17b]/70 hover:text-white'
            }`}
          >
            <Eye className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{is2DFallback ? '3D View' : '2D Classic'}</span>
          </button>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="glass-panel rounded-full p-2 text-[#fdf6eb] lg:hidden"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </header>

      {/* Desktop Bottom Portal Bar */}
      {currentScene !== 'entry' && !is2DFallback && (
        <nav
          aria-label="Metaverse Portals"
          className="pointer-events-none fixed bottom-4 left-1/2 z-40 hidden -translate-x-1/2 lg:block"
        >
          <div className="pointer-events-auto glass-panel flex items-center gap-1 rounded-full px-2 py-1.5">
            <button
              type="button"
              onClick={() => handleNav('hub')}
              className={`rounded-full px-3 py-1.5 font-tech text-[11px] tracking-[0.14em] uppercase transition ${
                currentScene === 'hub'
                  ? 'bg-[#e5c17b]/20 text-[#e5c17b] border border-[#e5c17b]/50'
                  : 'text-[#f3dfd3]/80 hover:text-white'
              }`}
            >
              Hub
            </button>
            {weddingConfig.portals.map((p) => {
              const active = currentScene === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => handleNav(p.id)}
                  className={`rounded-full px-3 py-1.5 font-tech text-[11px] tracking-[0.12em] uppercase transition whitespace-nowrap ${
                    active
                      ? 'bg-[#e5c17b]/20 text-[#e5c17b] border border-[#e5c17b]/55'
                      : 'text-[#f3dfd3]/80 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <span className="mr-1.5">{p.emoji}</span>
                  {p.title}
                </button>
              );
            })}
          </div>
        </nav>
      )}

      {/* Mobile & Tablet Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex flex-col justify-between bg-[#12060b]/95 p-6 backdrop-blur-xl lg:hidden">
          <div className="flex items-center justify-between">
            <span className="font-display text-sm tracking-[0.25em] text-[#e5c17b]">
              ROYAL PORTALS
            </span>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-full border border-[#e5c17b]/30 p-2 text-white"
              aria-label="Close navigation menu"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="my-auto grid gap-2.5">
            <button
              type="button"
              onClick={() => handleNav('hub')}
              className="glass-panel flex items-center justify-between rounded-xl px-4 py-3.5 text-left"
            >
              <div>
                <p className="font-tech text-xs tracking-[0.2em] text-[#e5c17b] uppercase">00 // CENTRAL</p>
                <p className="font-display text-base text-white">Metaverse Hub</p>
              </div>
            </button>
            {weddingConfig.portals.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => handleNav(p.id)}
                className="glass-panel flex items-center justify-between rounded-xl px-4 py-3.5 text-left"
              >
                <div>
                  <p className="font-tech text-[11px] tracking-[0.2em] uppercase" style={{ color: p.accentColor }}>
                    {p.emoji} {p.code} // {p.subtitle}
                  </p>
                  <p className="font-display text-base text-white">{p.title}</p>
                </div>
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              onToggle2DFallback();
              setMobileMenuOpen(false);
            }}
            className="glass-gold w-full rounded-full py-3 font-tech text-xs tracking-[0.2em] text-[#e5c17b] uppercase"
          >
            {is2DFallback ? 'Switch to 3D Universe' : 'Open 2D Accessible View'}
          </button>
        </div>
      )}
    </>
  );
}
