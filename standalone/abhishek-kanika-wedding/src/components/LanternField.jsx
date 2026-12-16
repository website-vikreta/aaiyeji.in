import React from 'react';
import Lantern from './Lantern';

// 30 individually configured lanterns across 3 depth layers (18 shown on mobile, all 30 on desktop)
const LANTERN_CONFIGS = [
  // Background layer: small distant lanterns (24px - 40px)
  { id: 'bg-1', left: '4%', staticTop: 18, width: 26, depth: 'background', variant: 1, duration: 39, delay: -8, glowDuration: 4.1, opacity: 0.56, swayA: 10, swayB: -12, swayC: 6, rotStart: -1.5, rotMid: 2, rotEnd: -1, scale: 0.95 },
  { id: 'bg-2', left: '12%', staticTop: 42, width: 34, depth: 'background', variant: 2, duration: 35, delay: -24, glowDuration: 4.8, opacity: 0.62, swayA: -12, swayB: 10, swayC: -8, rotStart: 2, rotMid: -1.5, rotEnd: 2, scale: 1, desktopOnly: true },
  { id: 'bg-3', left: '22%', staticTop: 26, width: 28, depth: 'background', variant: 3, duration: 41, delay: -15, glowDuration: 3.9, opacity: 0.54, swayA: 9, swayB: -13, swayC: 8, rotStart: -2, rotMid: 1.5, rotEnd: -2, scale: 0.92 },
  { id: 'bg-4', left: '31%', staticTop: 58, width: 36, depth: 'background', variant: 1, duration: 37, delay: -31, glowDuration: 5.1, opacity: 0.6, swayA: -11, swayB: 13, swayC: -7, rotStart: 1.5, rotMid: -2, rotEnd: 1, scale: 1, desktopOnly: true },
  { id: 'bg-5', left: '43%', staticTop: 14, width: 25, depth: 'background', variant: 2, duration: 42, delay: -5, glowDuration: 4.3, opacity: 0.52, swayA: 11, swayB: -9, swayC: 7, rotStart: -1, rotMid: 2, rotEnd: -1.5, scale: 0.95 },
  { id: 'bg-6', left: '55%', staticTop: 22, width: 32, depth: 'background', variant: 3, duration: 36, delay: -19, glowDuration: 4.6, opacity: 0.58, swayA: -10, swayB: 12, swayC: -6, rotStart: 2, rotMid: -1, rotEnd: 2, scale: 0.96, desktopOnly: true },
  { id: 'bg-7', left: '66%', staticTop: 48, width: 38, depth: 'background', variant: 1, duration: 34, delay: -28, glowDuration: 3.8, opacity: 0.64, swayA: 13, swayB: -10, swayC: 8, rotStart: -1.5, rotMid: 2, rotEnd: -1, scale: 1 },
  { id: 'bg-8', left: '76%', staticTop: 31, width: 29, depth: 'background', variant: 2, duration: 40, delay: -11, glowDuration: 5.0, opacity: 0.55, swayA: -9, swayB: 11, swayC: -8, rotStart: 1.5, rotMid: -2, rotEnd: 1.5, scale: 0.94, desktopOnly: true },
  { id: 'bg-9', left: '85%', staticTop: 19, width: 35, depth: 'background', variant: 3, duration: 38, delay: -34, glowDuration: 4.4, opacity: 0.6, swayA: 10, swayB: -12, swayC: 7, rotStart: -2, rotMid: 1.5, rotEnd: -1, scale: 0.98 },
  { id: 'bg-10', left: '93%', staticTop: 54, width: 30, depth: 'background', variant: 1, duration: 33, delay: -16, glowDuration: 4.7, opacity: 0.58, swayA: -11, swayB: 9, swayC: -7, rotStart: 2, rotMid: -1.5, rotEnd: 1.5, scale: 0.95 },

  // Middle ground layer: crisp medium lanterns (64px - 106px)
  { id: 'mid-1', left: '3%', staticTop: 44, width: 78, depth: 'midground', variant: 2, duration: 26, delay: -4, glowDuration: 4.2, opacity: 0.94, swayA: 18, swayB: -20, swayC: 12, rotStart: -2.5, rotMid: 2.5, rotEnd: -2, scale: 1 },
  { id: 'mid-2', left: '11%', staticTop: 22, width: 92, depth: 'midground', variant: 1, duration: 24, delay: -17, glowDuration: 3.9, opacity: 0.96, swayA: -16, swayB: 18, swayC: -11, rotStart: 2, rotMid: -2.5, rotEnd: 1.5, scale: 1.02, desktopOnly: true },
  { id: 'mid-3', left: '19%', staticTop: 62, width: 70, depth: 'midground', variant: 3, duration: 28, delay: -10, glowDuration: 4.9, opacity: 0.9, swayA: 20, swayB: -16, swayC: 11, rotStart: -3, rotMid: 2, rotEnd: -1.5, scale: 0.98 },
  { id: 'mid-4', left: '28%', staticTop: 34, width: 84, depth: 'midground', variant: 2, duration: 25, delay: -22, glowDuration: 4.5, opacity: 0.92, swayA: -15, swayB: 19, swayC: -10, rotStart: 1.5, rotMid: -2, rotEnd: 2.5, scale: 1, desktopOnly: true },
  { id: 'mid-5', left: '38%', staticTop: 16, width: 66, depth: 'midground', variant: 1, duration: 29, delay: -7, glowDuration: 5.2, opacity: 0.86, swayA: 15, swayB: -14, swayC: 9, rotStart: -2, rotMid: 2.5, rotEnd: -1.5, scale: 0.95 },
  { id: 'mid-6', left: '49%', staticTop: 72, width: 74, depth: 'midground', variant: 3, duration: 27, delay: -14, glowDuration: 4.1, opacity: 0.88, swayA: -14, swayB: 16, swayC: -9, rotStart: 2, rotMid: -2, rotEnd: 2, scale: 0.98, desktopOnly: true },
  { id: 'mid-7', left: '59%', staticTop: 24, width: 88, depth: 'midground', variant: 2, duration: 23, delay: -20, glowDuration: 4.6, opacity: 0.94, swayA: 17, swayB: -19, swayC: 10, rotStart: -2, rotMid: 3, rotEnd: -2, scale: 1 },
  { id: 'mid-8', left: '68%', staticTop: 56, width: 76, depth: 'midground', variant: 1, duration: 30, delay: -12, glowDuration: 3.7, opacity: 0.9, swayA: -18, swayB: 15, swayC: -11, rotStart: 2.5, rotMid: -2, rotEnd: 1.5, scale: 0.96, desktopOnly: true },
  { id: 'mid-9', left: '77%', staticTop: 38, width: 98, depth: 'midground', variant: 3, duration: 22, delay: -3, glowDuration: 4.3, opacity: 0.95, swayA: 16, swayB: -20, swayC: 12, rotStart: -2.5, rotMid: 2, rotEnd: -2, scale: 1.03 },
  { id: 'mid-10', left: '86%', staticTop: 66, width: 72, depth: 'midground', variant: 2, duration: 26, delay: -23, glowDuration: 5.0, opacity: 0.91, swayA: -13, swayB: 17, swayC: -9, rotStart: 2, rotMid: -2.5, rotEnd: 2, scale: 0.96 },
  { id: 'mid-11', left: '94%', staticTop: 28, width: 82, depth: 'midground', variant: 1, duration: 25, delay: -9, glowDuration: 4.4, opacity: 0.92, swayA: -16, swayB: 14, swayC: -10, rotStart: -1.5, rotMid: 2, rotEnd: -1.5, scale: 1, desktopOnly: true },
  { id: 'mid-12', left: '63%', staticTop: 12, width: 64, depth: 'midground', variant: 3, duration: 31, delay: -26, glowDuration: 4.8, opacity: 0.85, swayA: 13, swayB: -15, swayC: 8, rotStart: 1.5, rotMid: -2, rotEnd: 1.5, scale: 0.94 },

  // Foreground layer: significantly larger cinematic lanterns (165px - 230px)
  { id: 'fg-1', left: '-2%', staticTop: 52, width: 178, depth: 'foreground', variant: 1, duration: 19, delay: -6, glowDuration: 4.0, opacity: 0.94, swayA: 24, swayB: -26, swayC: 16, rotStart: -3, rotMid: 2.5, rotEnd: -2, scale: 1 },
  { id: 'fg-2', left: '9%', staticTop: 20, width: 215, depth: 'foreground', variant: 3, duration: 17, delay: -14, glowDuration: 4.7, opacity: 0.9, swayA: -26, swayB: 22, swayC: -16, rotStart: 2.5, rotMid: -3, rotEnd: 2, scale: 1.04, desktopOnly: true },
  { id: 'fg-3', left: '21%', staticTop: 68, width: 168, depth: 'foreground', variant: 2, duration: 21, delay: -11, glowDuration: 3.8, opacity: 0.88, swayA: 22, swayB: -24, swayC: 14, rotStart: -2.5, rotMid: 2.5, rotEnd: -2, scale: 0.98, desktopOnly: true },
  { id: 'fg-4', left: '69%', staticTop: 26, width: 205, depth: 'foreground', variant: 1, duration: 18, delay: -15, glowDuration: 4.5, opacity: 0.92, swayA: -22, swayB: 24, swayC: -14, rotStart: 3, rotMid: -2.5, rotEnd: 2, scale: 1.02 },
  { id: 'fg-5', left: '80%', staticTop: 58, width: 228, depth: 'foreground', variant: 2, duration: 16, delay: -2, glowDuration: 4.2, opacity: 0.95, swayA: -20, swayB: 24, swayC: -15, rotStart: -2, rotMid: 3, rotEnd: -2.5, scale: 1.04 },
  { id: 'fg-6', left: '88%', staticTop: 18, width: 175, depth: 'foreground', variant: 3, duration: 20, delay: -12, glowDuration: 5.1, opacity: 0.89, swayA: -18, swayB: 20, swayC: -12, rotStart: 2, rotMid: -2, rotEnd: 2.5, scale: 0.98, desktopOnly: true },
  { id: 'fg-7', left: '14%', staticTop: 76, width: 185, depth: 'foreground', variant: 2, duration: 22, delay: -19, glowDuration: 4.4, opacity: 0.9, swayA: 20, swayB: -22, swayC: 13, rotStart: -2.5, rotMid: 2, rotEnd: -1.5, scale: 1 },
  { id: 'fg-8', left: '74%', staticTop: 74, width: 192, depth: 'foreground', variant: 3, duration: 19, delay: -9, glowDuration: 4.6, opacity: 0.91, swayA: -21, swayB: 19, swayC: -12, rotStart: 2, rotMid: -2.5, rotEnd: 2, scale: 1, desktopOnly: true },
];

export default function LanternField({ reducedMotion = false, density = 'full' }) {
  const lanterns = density === 'compact' ? LANTERN_CONFIGS.slice(0, 14) : LANTERN_CONFIGS;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {lanterns.map((item) => (
        <Lantern key={item.id} {...item} reducedMotion={reducedMotion} />
      ))}
    </div>
  );
}
