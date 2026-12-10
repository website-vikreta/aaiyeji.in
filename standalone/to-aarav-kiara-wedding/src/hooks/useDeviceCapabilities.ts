import { useEffect, useState } from 'react';

export interface DeviceCapabilities {
  isMobile: boolean;
  isTablet: boolean;
  prefersReducedMotion: boolean;
  webglSupported: boolean;
  vrSupported: boolean;
  arSupported: boolean;
  xrChecked: boolean;
}

export function useDeviceCapabilities(): DeviceCapabilities {
  const [caps, setCaps] = useState<DeviceCapabilities>({
    isMobile: false,
    isTablet: false,
    prefersReducedMotion: false,
    webglSupported: true,
    vrSupported: false,
    arSupported: false,
    xrChecked: false,
  });

  useEffect(() => {
    const updateViewport = () => {
      const w = window.innerWidth;
      setCaps((prev) => ({
        ...prev,
        isMobile: w < 768,
        isTablet: w >= 768 && w < 1024,
      }));
    };

    updateViewport();
    window.addEventListener('resize', updateViewport);

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotion = () =>
      setCaps((prev) => ({ ...prev, prefersReducedMotion: motionQuery.matches }));
    updateMotion();
    motionQuery.addEventListener('change', updateMotion);

    let webglSupported = false;
    try {
      const canvas = document.createElement('canvas');
      webglSupported = !!(
        window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl'))
      );
    } catch {
      webglSupported = false;
    }

    setCaps((prev) => ({ ...prev, webglSupported }));

    const checkXR = async () => {
      const nav = navigator as Navigator & {
        xr?: { isSessionSupported: (mode: string) => Promise<boolean> };
      };
      if (!nav.xr) {
        setCaps((prev) => ({ ...prev, vrSupported: false, arSupported: false, xrChecked: true }));
        return;
      }
      try {
        const [vr, ar] = await Promise.all([
          nav.xr.isSessionSupported('immersive-vr').catch(() => false),
          nav.xr.isSessionSupported('immersive-ar').catch(() => false),
        ]);
        setCaps((prev) => ({
          ...prev,
          vrSupported: vr,
          arSupported: ar,
          xrChecked: true,
        }));
      } catch {
        setCaps((prev) => ({ ...prev, vrSupported: false, arSupported: false, xrChecked: true }));
      }
    };

    void checkXR();

    return () => {
      window.removeEventListener('resize', updateViewport);
      motionQuery.removeEventListener('change', updateMotion);
    };
  }, []);

  return caps;
}
