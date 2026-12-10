import { lazy, Suspense, useEffect, useRef, useState } from "react";

const LazyFloatingPetals3D = lazy(
  () => import("@/components/three/FloatingPetals3D")
);

interface ClosingFloral3DProps {
  pointer: { x: number; y: number };
  reducedMotion: boolean;
}

/**
 * Viewport-gated lazy Three.js petal drift for the footer finale.
 * Only mounts the WebGL scene when the user scrolls near the closing section.
 */
export function ClosingFloral3D({
  pointer,
  reducedMotion,
}: ClosingFloral3DProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [inRange, setInRange] = useState(false);

  useEffect(() => {
    if (reducedMotion || inRange) return;
    const node = hostRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setInRange(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInRange(true);
          observer.disconnect();
        }
      },
      { rootMargin: "260px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [inRange, reducedMotion]);

  return (
    <div ref={hostRef} className="w-full h-full pointer-events-none">
      {!reducedMotion && inRange && (
        <Suspense fallback={null}>
          <LazyFloatingPetals3D
            pointer={pointer}
            reducedMotion={reducedMotion}
            count={14}
            className="w-full h-full pointer-events-none"
          />
        </Suspense>
      )}
    </div>
  );
}
