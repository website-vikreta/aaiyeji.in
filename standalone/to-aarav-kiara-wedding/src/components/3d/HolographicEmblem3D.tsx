import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

interface HolographicEmblem3DProps {
  position?: [number, number, number];
  scale?: number;
  highlight?: boolean;
}

export function HolographicEmblem3D({
  position = [0, 0, 0],
  scale = 1,
  highlight = false,
}: HolographicEmblem3DProps) {
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const speed = highlight ? 1.2 : 0.45;
    if (ringARef.current) {
      ringARef.current.rotation.z += delta * speed;
      ringARef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.25;
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.z -= delta * speed * 0.8;
      ringBRef.current.rotation.y = Math.cos(state.clock.elapsedTime * 0.45) * 0.3;
    }
    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.7;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.35}>
      <group position={position} scale={scale}>
        {/* Interlocking Ring A - Champagne Gold */}
        <mesh ref={ringARef} position={[-0.28, 0, 0]}>
          <torusGeometry args={[0.85, 0.055, 24, 96]} />
          <meshStandardMaterial
            color="#e5c17b"
            metalness={0.92}
            roughness={0.14}
            emissive="#e5c17b"
            emissiveIntensity={highlight ? 0.55 : 0.22}
          />
        </mesh>

        {/* Interlocking Ring B - Marigold / Rose Gold */}
        <mesh ref={ringBRef} position={[0.28, 0, 0]} rotation={[Math.PI / 3, 0, 0]}>
          <torusGeometry args={[0.85, 0.055, 24, 96]} />
          <meshStandardMaterial
            color="#f5deb3"
            metalness={0.9}
            roughness={0.12}
            emissive="#e88424"
            emissiveIntensity={highlight ? 0.65 : 0.28}
          />
        </mesh>

        {/* Central Celestial Crystal */}
        <mesh ref={coreRef}>
          <octahedronGeometry args={[0.34, 0]} />
          <meshPhysicalMaterial
            color="#fff5dc"
            emissive="#e5c17b"
            emissiveIntensity={highlight ? 0.9 : 0.4}
            transmission={0.65}
            roughness={0.05}
            metalness={0.1}
            ior={1.6}
          />
        </mesh>

        {/* Outer Orbital Halo */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.55, 0.015, 16, 100]} />
          <meshBasicMaterial color="#e5c17b" transparent opacity={0.45} />
        </mesh>
      </group>
    </Float>
  );
}
