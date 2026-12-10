import { lazy, Suspense } from "react";

const LazyFloatingPetals3D = lazy(
  () => import("@/components/three/FloatingPetals3D")
);

interface OpeningScene3DProps {
  parted: boolean;
  pointer: { x: number; y: number };
  reducedMotion: boolean;
  onRingClick?: () => void;
}

/**
 * Lazy-loaded Three.js floating petal atmosphere for the Opening Experience.
 * Avoids blocking first paint and skips WebGL initialization when reduced motion is enabled.
 */
export function OpeningScene3D({
  parted,
  pointer,
  reducedMotion,
}: OpeningScene3DProps) {
  if (reducedMotion) {
    return null;
  }

  return (
    <Suspense fallback={null}>
      <LazyFloatingPetals3D
        pointer={pointer}
        reducedMotion={reducedMotion}
        flutterBoost={parted}
        count={20}
        className="w-full h-full pointer-events-none"
      />
    </Suspense>
  );
}
