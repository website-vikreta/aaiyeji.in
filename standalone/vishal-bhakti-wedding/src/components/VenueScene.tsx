import React, { useEffect, useMemo, useRef, useState } from 'react';
import archWebp from '../assets/walk/walk-arch-fg-left.webp';
import archAvif from '../assets/walk/walk-arch-fg-left.avif';
import colonnadeWebp from '../assets/walk/walk-colonnade-left.webp';
import colonnadeAvif from '../assets/walk/walk-colonnade-left.avif';
import garlandWebp from '../assets/walk/walk-garland-canopy.webp';
import garlandAvif from '../assets/walk/walk-garland-canopy.avif';
import mandapWebp from '../assets/walk/walk-mandap.webp';
import mandapAvif from '../assets/walk/walk-mandap.avif';
import capitalWebp from '../assets/walk/walk-capital-bouquet.webp';
import capitalAvif from '../assets/walk/walk-capital-bouquet.avif';
import keystoneWebp from '../assets/walk/walk-keystone-bouquet.webp';
import keystoneAvif from '../assets/walk/walk-keystone-bouquet.avif';
import mandapSideWebp from '../assets/walk/walk-mandap-side-left.webp';
import mandapSideAvif from '../assets/walk/walk-mandap-side-left.avif';
import pondWebp from '../assets/walk/footer-lotus-pond.webp';
import pondAvif from '../assets/walk/footer-lotus-pond.avif';
import pondWideWebp from '../assets/walk/footer-pond-wide.webp';
import pondWideAvif from '../assets/walk/footer-pond-wide.avif';
import skyDesktopUrl from '../assets/walk/walk-sky-desktop.webp';
import skyMobileUrl from '../assets/walk/walk-sky-mobile.webp';

/**
 * Layered one-point-perspective venue. Every layer is projected from world units
 * (x right, y up, z into screen) with a pinhole camera walking down the aisle:
 *   screenX = cx + x * f / z,   screenY = horizon - y * f / z  (camera at height CAM_H)
 * Mobile-first: aisle narrows on tall screens so pillars stay in frame; arches that
 * would cross the centre line are clipped by half-screen wrappers.
 */

// AVIF when the browser decodes it (checked in index.html before the app starts), WebP otherwise.
const LAYERS = {
  archUrl: [archAvif, archWebp],
  colonnadeUrl: [colonnadeAvif, colonnadeWebp],
  garlandUrl: [garlandAvif, garlandWebp],
  mandapUrl: [mandapAvif, mandapWebp],
  capitalUrl: [capitalAvif, capitalWebp],
  keystoneUrl: [keystoneAvif, keystoneWebp],
  mandapSideUrl: [mandapSideAvif, mandapSideWebp],
  pondUrl: [pondAvif, pondWebp],
  pondWideUrl: [pondWideAvif, pondWideWebp],
};
const avifOk = () => (window as unknown as { __avifOk?: boolean }).__avifOk === true;
const pickLayers = () =>
  Object.fromEntries(Object.entries(LAYERS).map(([k, [avif, webp]]) => [k, avifOk() ? avif : webp])) as Record<
    keyof typeof LAYERS,
    string
  >;

const HORIZON = 0.58; // fraction of height — matches sky art & GPT prompts
const FOCAL = 0.9; // focal length as fraction of height
const CAM_H = 1.6;
const CAM_TRAVEL = 9; // camera z at progress = 1

const MANDAP = { z: 14, w: 3.9, aspect: 1440 / 1023 };
const PILLAR = { w: 2.2, aspect: 1519 / 975, centre: 0.16 };
const PILLAR_ZS = [2.5, 4.5, 6.5, 8.5, 10.5];
const GARLAND_ZS = [4.5, 8.5];
// Portrait screens: half the colonnade and one garland, so the scene breathes around the farman
const PILLAR_ZS_PORTRAIT = [2.5, 6.5, 10.5];
const GARLAND_ZS_PORTRAIT = [6.5];
const GARLAND_ASPECT = 591 / 1536;
const KEYSTONE = { w: 0.8, aspect: 1168 / 942 }; // hides the join where arch halves meet
const CAPITAL = { w: 0.95, aspect: 987 / 1484 }; // hides garland ends on the pillar capital
const MANDAP_SIDE = { w: 2.3, aspect: 1517 / 1023, overlap: 0.35 }; // banana + samai cluster

/** Light grade for the venue behind the farman; the drifting .venue-fog clouds do the dreaming. */
export const DREAMY_FILTER = 'saturate(0.86) brightness(0.97) contrast(0.94)';

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const smooth = (a: number, b: number, v: number) => {
  const t = clamp((v - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

function useSize(ref: React.RefObject<HTMLDivElement | null>) {
  const [size, setSize] = useState({ w: 390, h: 844 });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) =>
      setSize({ w: e.contentRect.width, h: e.contentRect.height })
    );
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref]);
  return size;
}

/** Half-screen clip wrapper; right side is the mirror of the left. */
const Half: React.FC<{ side: 'l' | 'r'; z: number; children: React.ReactNode }> = ({
  side,
  z,
  children,
}) => (
  <div
    className="absolute top-0 h-full w-1/2 overflow-hidden"
    style={{ left: side === 'l' ? 0 : '50%', zIndex: z, transform: side === 'r' ? 'scaleX(-1)' : undefined }}
  >
    {children}
  </div>
);

export const VenueScene: React.FC<{ progress: number }> = ({ progress }) => {
  const { archUrl, colonnadeUrl, garlandUrl, mandapUrl, capitalUrl, keystoneUrl, mandapSideUrl, pondUrl, pondWideUrl } =
    useMemo(pickLayers, []);
  const rootRef = useRef<HTMLDivElement>(null);
  const { w: W, h: H } = useSize(rootRef);
  const p = clamp(progress, 0, 1);

  const cx = W / 2;
  const yh = H * HORIZON;
  const f = H * FOCAL;
  const cam = p * CAM_TRAVEL;
  const portrait = W / H < 0.8;
  const aisle = 1.83 * clamp(W / H / 1.2, 0.7, 1); // pillar centre-line distance from aisle centre
  const depthZ = (z: number) => Math.round(1000 - z * 40);

  // Projected rect of an object standing on the floor at depth zr (relative to camera)
  const floorY = (zr: number) => yh + (CAM_H * f) / zr;

  // ---- Pillars (left half; right half mirrors) ----
  const garlandZs = portrait ? GARLAND_ZS_PORTRAIT : GARLAND_ZS;
  const pillars = (portrait ? PILLAR_ZS_PORTRAIT : PILLAR_ZS).map((z) => {
    const zr = z - cam;
    if (zr < 0.5) return null;
    const s = f / zr;
    const w = PILLAR.w * s;
    const h = w * PILLAR.aspect;
    const left = cx - (aisle + PILLAR.centre * PILLAR.w) * s;
    const style: React.CSSProperties = {
      position: 'absolute',
      maxWidth: 'none',
      left,
      top: floorY(zr) - h,
      width: w,
      height: h,
      opacity: smooth(0.5, 1.1, zr),
    };
    const top = floorY(zr) - h;
    const fade = smooth(0.5, 1.1, zr);
    const capW = CAPITAL.w * s;
    const capH = capW * CAPITAL.aspect;
    const keyW = KEYSTONE.w * s;
    const keyH = keyW * KEYSTONE.aspect;
    return (
      <React.Fragment key={`p${z}`}>
        {(['l', 'r'] as const).map((side) => (
          <Half key={side} side={side} z={depthZ(z)}>
            <img src={colonnadeUrl} alt="" draggable={false} style={style} />
            {garlandZs.includes(z) && (
              <img
                src={capitalUrl}
                alt=""
                draggable={false}
                className="absolute max-w-none"
                style={{
                  left: cx - aisle * s - capW / 2,
                  top: top + h * 0.14 - capH / 2,
                  width: capW,
                  height: capH,
                  opacity: fade,
                  zIndex: 1,
                }}
              />
            )}
          </Half>
        ))}
        <img
          src={keystoneUrl}
          alt=""
          draggable={false}
          className="absolute max-w-none"
          style={{
            left: cx - keyW / 2,
            top: top + h * 0.06 - keyH * 0.33,
            width: keyW,
            height: keyH,
            opacity: fade,
            zIndex: depthZ(z - 0.1),
          }}
        />
      </React.Fragment>
    );
  });

  // ---- Garland torans spanning the aisle at pillar pairs ----
  const garlands = (portrait ? GARLAND_ZS_PORTRAIT : GARLAND_ZS).map((z) => {
    const zr = z + 0.05 - cam;
    if (zr < 0.5) return null;
    const s = f / zr;
    const w = aisle * 2.08 * s;
    const pillarH = PILLAR.w * PILLAR.aspect;
    return (
      <img
        key={`g${z}`}
        src={garlandUrl}
        alt=""
        draggable={false}
        className="absolute max-w-none"
        style={{
          left: cx - w / 2,
          top: floorY(zr) - pillarH * 0.93 * s,
          width: w,
          height: w * GARLAND_ASPECT,
          zIndex: depthZ(z + 0.05),
          opacity: smooth(0.5, 1.1, zr),
        }}
      />
    );
  });

  // ---- Mandap at the end of the aisle ----
  const mz = MANDAP.z - cam;
  const ms = f / mz;
  const mw = MANDAP.w * ms;
  const mh = mw * MANDAP.aspect;

  // ---- Banana + samai clusters flanking the mandap (fill wide screens at the end) ----
  const sideZr = MANDAP.z - 0.4 - cam;
  const sideS = f / sideZr;
  const sideW = MANDAP_SIDE.w * sideS;
  const sideH = sideW * MANDAP_SIDE.aspect;
  const sideX = (MANDAP.w / 2 - MANDAP_SIDE.overlap * MANDAP_SIDE.w) * sideS; // inner edge from centre
  const sideStyle = (left: boolean): React.CSSProperties => ({
    left: left ? cx - sideX - sideW : cx + sideX,
    top: floorY(sideZr) - sideH,
    width: sideW,
    height: sideH,
    zIndex: depthZ(MANDAP.z - 0.4),
    transform: left ? undefined : 'scaleX(-1)',
  });

  // ---- Carpet (trapezoid from mandap steps to bottom edge) ----
  const nearZ = (CAM_H * f) / (H - yh); // depth where floor meets screen bottom
  const farZ = mz - 0.1;
  const carpet = (half: number) => {
    const xf = (half * f) / farZ;
    const xn = (half * f) / nearZ;
    return `${cx - xf},${floorY(farZ)} ${cx + xf},${floorY(farZ)} ${cx + xn},${H} ${cx - xn},${H}`;
  };
  const carpetHalf = aisle * 0.52;

  // Lozenge motifs fixed on the carpet in world space — they stream toward the viewer.
  const pt = (x: number, zr: number) => `${(cx + (x * f) / zr).toFixed(1)},${floorY(zr).toFixed(1)}`;
  const lozenges: React.ReactNode[] = [];
  for (let z = 1.2; z < MANDAP.z - 0.6; z += 1.2) {
    const zr = z - cam;
    if (zr < nearZ * 0.8 || zr > farZ) continue;
    const dx = carpetHalf * 0.42;
    const dz = 0.32;
    const diamond = (k: number) =>
      `${pt(0, zr - dz * k)} ${pt(dx * k, zr)} ${pt(0, zr + dz * k)} ${pt(-dx * k, zr)}`;
    lozenges.push(
      <g key={z}>
        <polygon points={diamond(1)} fill="#D9A84E" />
        <polygon points={diamond(0.62)} fill="#8B1A1E" />
        <polygon points={diamond(0.28)} fill="#F2CF7A" />
        {[-1, 1].map((side) => (
          <polygon
            key={side}
            points={`${pt(side * carpetHalf * 0.76, zr - 0.12)} ${pt(side * carpetHalf * 0.82, zr)} ${pt(side * carpetHalf * 0.76, zr + 0.12)} ${pt(side * carpetHalf * 0.7, zr)}`}
            fill="#E2B964"
          />
        ))}
      </g>
    );
  }

  // ---- Foreground entrance arch: screen-space, flies past the camera in the first 12% ----
  const archH = Math.max(H, (W / 2) * 1.5);
  const archW = archH / 1.5;
  // Portrait: image is wider than half the screen — slide it outward so only the pillar
  // edge and hanging garland frame the view instead of covering it.
  const archShift = -Math.min(archW * 0.18, Math.max(0, archW - W / 2) * 0.5);
  const archT = smooth(0, 0.12, p);
  const archScale = 1 / (1 - archT * 0.8);
  const archOpacity = 1 - smooth(0.06, 0.12, p);

  // ---- Lotus pond rises at the closing ----
  const pondT = smooth(0.9, 1, p);

  return (
    <div ref={rootRef} className="pointer-events-none absolute inset-0 overflow-hidden select-none">
      {/* Sky — barely moves (infinitely far) */}
      <picture>
        <source media="(min-aspect-ratio: 1/1)" srcSet={skyDesktopUrl} />
        <img
          src={skyMobileUrl}
          alt="Golden-hour wedding garden with pavilions"
          className="absolute inset-0 h-full w-full object-cover"
          style={{ transform: `scale(${1 + p * 0.06})`, transformOrigin: `50% ${HORIZON * 100}%` }}
        />
      </picture>

      {/* Carpet */}
      <svg className="absolute inset-0 h-full w-full" viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
        <defs>
          <linearGradient id="vs-carpet" x1="0" y1={floorY(farZ)} x2="0" y2={H} gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#B4483A" />
            <stop offset="1" stopColor="#7A1418" />
          </linearGradient>
        </defs>
        <polygon points={carpet(carpetHalf)} fill="#C99A45" />
        <polygon points={carpet(carpetHalf * 0.9)} fill="url(#vs-carpet)" />
        <polygon points={carpet(carpetHalf * 0.62)} fill="none" stroke="#E2B964" strokeWidth={1.5} strokeOpacity={0.7} />
        {lozenges}
      </svg>

      {/* Mandap */}
      <img
        src={mandapUrl}
        alt="Decorated wedding mandap"
        draggable={false}
        className="absolute max-w-none"
        style={{ left: cx - mw / 2, top: floorY(mz) - mh * 0.985, width: mw, height: mh, zIndex: depthZ(MANDAP.z) }}
      />

      <img src={mandapSideUrl} alt="" draggable={false} fetchPriority="low" className="absolute max-w-none" style={sideStyle(true)} />
      <img src={mandapSideUrl} alt="" draggable={false} fetchPriority="low" className="absolute max-w-none" style={sideStyle(false)} />

      {pillars}
      {garlands}

      {/* Foreground arch, scaled about the vanishing point */}
      {archOpacity > 0.01 && (
        <div
          className="absolute inset-0"
          style={{
            zIndex: 2000,
            opacity: archOpacity,
            transform: `scale(${archScale.toFixed(4)})`,
            transformOrigin: `50% ${HORIZON * 100}%`,
          }}
        >
          {(['l', 'r'] as const).map((side) => (
            <Half key={side} side={side} z={1}>
              <img
                src={archUrl}
                alt=""
                draggable={false}
                className="absolute bottom-0 left-0"
                style={{ height: archH, width: archW, left: archShift, maxWidth: 'none' }}
              />
            </Half>
          ))}
        </div>
      )}

      {/* Closing lotus pond */}
      {pondT > 0 && (
        <picture>
          <source media="(min-aspect-ratio: 1/1)" srcSet={pondWideUrl} />
          <img
            src={pondUrl}
            alt=""
            draggable={false}
            fetchPriority="low"
            className="absolute bottom-0 left-0 h-[min(30%,60vw)] w-full object-cover object-bottom [mask-image:linear-gradient(to_bottom,transparent,black_40%)]"
            style={{
              zIndex: 2001,
              opacity: pondT,
              transform: `translateY(${((1 - pondT) * 40).toFixed(1)}%)`,
            }}
          />
        </picture>
      )}
    </div>
  );
};
