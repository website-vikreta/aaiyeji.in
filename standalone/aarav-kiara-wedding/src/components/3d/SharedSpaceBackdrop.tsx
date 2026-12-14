import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Stars, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

interface SharedSpaceBackdropProps {
  isMobile?: boolean;
  primaryColor?: string;
  secondaryColor?: string;
}

export function SharedSpaceBackdrop({
  isMobile = false,
  primaryColor = '#e5c17b',
  secondaryColor = '#8b1538',
}: SharedSpaceBackdropProps) {
  const nebulaRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (nebulaRef.current) {
      nebulaRef.current.rotation.y += delta * 0.015;
    }
  });

  return (
    <group>
      <color attach="background" args={['#12060b']} />
      <fog attach="fog" args={['#12060b', 18, 68]} />

      <Stars
        radius={55}
        depth={40}
        count={isMobile ? 1200 : 3200}
        factor={3.2}
        saturation={0.5}
        fade
        speed={0.4}
      />

      <Sparkles
        count={isMobile ? 45 : 110}
        scale={[36, 18, 36]}
        size={1.8}
        speed={0.25}
        opacity={0.45}
        color={primaryColor}
      />

      <group ref={nebulaRef}>
        <mesh position={[-18, 9, -32]}>
          <sphereGeometry args={[10, 24, 24]} />
          <meshBasicMaterial color={primaryColor} transparent opacity={0.04} depthWrite={false} />
        </mesh>
        <mesh position={[20, 12, -36]}>
          <sphereGeometry args={[12, 24, 24]} />
          <meshBasicMaterial color={secondaryColor} transparent opacity={0.05} depthWrite={false} />
        </mesh>
      </group>
    </group>
  );
}
