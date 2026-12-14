import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { ThreeErrorBoundary } from "@/components/three/ThreeErrorBoundary";

interface PetalSpec {
  id: number;
  basePos: [number, number, number];
  rot: [number, number, number];
  scale: number;
  color: string;
  speed: number;
  phase: number;
  radius: number;
}

const PETAL_COLORS = [
  "#F4A7A9", // soft rose coral
  "#E96B4B", // marigold tangerine
  "#F5C85B", // haldi butter gold
  "#FFF7EA", // mogra ivory jasmine
  "#D96B59", // hibiscus vermilion
] as const;

function createCurvedPetalGeometry(): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(0, -0.34);
  shape.bezierCurveTo(0.24, -0.22, 0.34, 0.14, 0.16, 0.34);
  shape.bezierCurveTo(0.06, 0.42, -0.06, 0.42, -0.16, 0.34);
  shape.bezierCurveTo(-0.34, 0.14, -0.24, -0.22, 0, -0.34);

  const geom = new THREE.ShapeGeometry(shape, 10);
  const pos = geom.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const cup = (x * x) * 0.48 - (y * y) * 0.22 + Math.sin((y + 0.34) * 3.1) * 0.05;
    pos.setZ(i, cup);
  }
  geom.computeVertexNormals();
  return geom;
}

interface PetalFieldProps {
  pointer: { x: number; y: number };
  reducedMotion: boolean;
  flutterBoost?: boolean;
  count?: number;
}

function PetalField({
  pointer,
  reducedMotion,
  flutterBoost = false,
  count = 20,
}: PetalFieldProps) {
  const worldRef = useRef<THREE.Group>(null);
  const petalRefs = useRef<(THREE.Mesh | null)[]>([]);

  // Share 1 geometry + 5 materials across all petals and dispose on unmount
  const petalGeometry = useMemo(() => createCurvedPetalGeometry(), []);
  const materials = useMemo(
    () =>
      PETAL_COLORS.map(
        (color) =>
          new THREE.MeshStandardMaterial({
            color,
            roughness: 0.58,
            metalness: 0.04,
            side: THREE.DoubleSide,
            transparent: true,
            opacity: 0.92,
          })
      ),
    []
  );

  useEffect(() => {
    return () => {
      petalGeometry.dispose();
      materials.forEach((m) => m.dispose());
    };
  }, [petalGeometry, materials]);

  const petals = useMemo<PetalSpec[]>(() => {
    const items: PetalSpec[] = [];
    for (let i = 0; i < count; i++) {
      const theta = i * 2.39996;
      const ringRadius = 1.65 + (i % 5) * 0.46;
      const x = Math.cos(theta) * ringRadius * 1.35;
      const y = Math.sin(theta) * (ringRadius * 0.78);
      const z = ((i % 4) - 1.5) * 0.45;
      items.push({
        id: i,
        basePos: [x, y, z],
        rot: [(i % 3) * 0.45, (i % 5) * 0.4, (i % 7) * 0.35],
        scale: 0.32 + (i % 4) * 0.11,
        color: PETAL_COLORS[i % PETAL_COLORS.length],
        speed: 0.38 + (i % 5) * 0.09,
        phase: i * 0.73,
        radius: 0.14 + (i % 3) * 0.06,
      });
    }
    return items;
  }, [count]);

  useFrame(({ clock }, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = clock.getElapsedTime();

    if (worldRef.current) {
      const targetRotY = pointer.x * 0.16;
      const targetRotX = -pointer.y * 0.1;
      worldRef.current.rotation.y = THREE.MathUtils.lerp(
        worldRef.current.rotation.y,
        targetRotY,
        dt * 3.5
      );
      worldRef.current.rotation.x = THREE.MathUtils.lerp(
        worldRef.current.rotation.x,
        targetRotX,
        dt * 3.5
      );

      const targetScale = flutterBoost ? 1.18 : 1;
      const nextScale = THREE.MathUtils.lerp(worldRef.current.scale.x, targetScale, dt * 3);
      worldRef.current.scale.setScalar(nextScale);
    }

    if (reducedMotion) return;

    const accel = flutterBoost ? 2.1 : 1;
    petals.forEach((p, idx) => {
      const mesh = petalRefs.current[idx];
      if (!mesh) return;
      const localT = t * p.speed * accel + p.phase;
      mesh.position.x = p.basePos[0] + Math.sin(localT * 0.85) * p.radius;
      mesh.position.y = p.basePos[1] + Math.cos(localT) * (p.radius * 1.15);
      mesh.rotation.x = p.rot[0] + Math.sin(localT * 0.9) * 0.42;
      mesh.rotation.y = p.rot[1] + Math.cos(localT * 0.7) * 0.45;
      mesh.rotation.z = p.rot[2] + Math.sin(localT * 0.5) * 0.32;
    });
  });

  return (
    <group ref={worldRef}>
      {petals.map((petal, idx) => (
        <mesh
          key={petal.id}
          ref={(el) => {
            petalRefs.current[idx] = el;
          }}
          geometry={petalGeometry}
          material={materials[idx % materials.length]}
          position={petal.basePos}
          rotation={petal.rot}
          scale={petal.scale}
        />
      ))}
    </group>
  );
}

export interface FloatingPetals3DProps {
  pointer: { x: number; y: number };
  reducedMotion: boolean;
  flutterBoost?: boolean;
  count?: number;
  className?: string;
}

export function StaticPetalsFallback() {
  return (
    <svg viewBox="0 0 320 180" fill="none" aria-hidden="true" className="w-64 h-36 mx-auto opacity-75">
      <ellipse cx="70" cy="54" rx="10" ry="5" transform="rotate(-24 70 54)" fill="#F4A7A9" />
      <ellipse cx="250" cy="48" rx="9" ry="4.5" transform="rotate(28 250 48)" fill="#E96B4B" />
      <ellipse cx="105" cy="136" rx="8" ry="4" transform="rotate(18 105 136)" fill="#F5C85B" />
      <ellipse cx="226" cy="128" rx="10" ry="5" transform="rotate(-18 226 128)" fill="#FFF7EA" />
    </svg>
  );
}

/**
 * Lightweight Three.js backdrop of shared sculptural rose, mogra, and marigold petals.
 */
export function FloatingPetals3D({
  pointer,
  reducedMotion,
  flutterBoost = false,
  count = 20,
  className = "w-full h-full",
}: FloatingPetals3DProps) {
  return (
    <ThreeErrorBoundary fallback={<StaticPetalsFallback />}>
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 5.2], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        className={className}
      >
        <ambientLight intensity={1.4} color="#FFF8EB" />
        <hemisphereLight args={["#FFFDF8", "#F8E8CE", 1.5]} />
        <directionalLight position={[4, 6, 5]} intensity={1.6} color="#FFF3DA" />
        <PetalField
          pointer={pointer}
          reducedMotion={reducedMotion}
          flutterBoost={flutterBoost}
          count={count}
        />
      </Canvas>
    </ThreeErrorBoundary>
  );
}

export default FloatingPetals3D;
