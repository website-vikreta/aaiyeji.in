import { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Html, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { ArrowUpRight } from 'lucide-react';
import { PortalDefinition, PortalDestinationId, weddingConfig } from '../../config/weddingConfig';
import { SharedSpaceBackdrop } from '../3d/SharedSpaceBackdrop';
import { HolographicEmblem3D } from '../3d/HolographicEmblem3D';
import { soundEngine } from '../../audio/soundEngine';

interface MetaverseHubSceneProps {
  isMobile: boolean;
  onSelectPortal: (dest: PortalDestinationId) => void;
}

function InteractivePortal3D({
  portal,
  isHovered,
  onHover,
  onSelect,
}: {
  portal: PortalDefinition;
  isHovered: boolean;
  onHover: (id: string | null) => void;
  onSelect: (id: PortalDestinationId) => void;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * (isHovered ? 1.8 : 0.45);
    }
    if (groupRef.current) {
      const targetScale = isHovered ? 1.14 : 1;
      groupRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
    }
  });

  const renderUniquePortalCore = () => {
    switch (portal.id) {
      case 'universes':
        return (
          <group>
            <mesh position={[-0.45, 0, 0]}>
              <sphereGeometry args={[0.34, 24, 24]} />
              <meshStandardMaterial color="#e88424" emissive="#e5c17b" emissiveIntensity={0.8} metalness={0.5} roughness={0.2} />
            </mesh>
            <mesh position={[0.45, 0, 0]}>
              <sphereGeometry args={[0.34, 24, 24]} />
              <meshStandardMaterial color="#b91c48" emissive="#e5c17b" emissiveIntensity={0.8} metalness={0.5} roughness={0.2} />
            </mesh>
            <mesh rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.04, 0.04, 0.9, 12]} />
              <meshBasicMaterial color="#e5c17b" />
            </mesh>
          </group>
        );
      case 'story':
        return (
          <group>
            <mesh>
              <octahedronGeometry args={[0.52, 0]} />
              <meshPhysicalMaterial color="#d45079" emissive="#e5c17b" emissiveIntensity={0.45} transmission={0.5} roughness={0.1} />
            </mesh>
            {[-0.75, 0.75].map((x, idx) => (
              <mesh key={idx} position={[x, idx === 0 ? 0.25 : -0.25, 0.2]} rotation={[0, idx === 0 ? 0.4 : -0.4, 0]}>
                <boxGeometry args={[0.32, 0.42, 0.04]} />
                <meshStandardMaterial color="#fdf6eb" emissive="#d45079" emissiveIntensity={0.55} />
              </mesh>
            ))}
          </group>
        );
      case 'destination':
        return (
          <group>
            <mesh position={[0, -0.1, 0]}>
              <coneGeometry args={[0.55, 1.35, 6]} />
              <meshStandardMaterial color="#e5c17b" emissive="#e5c17b" emissiveIntensity={0.4} metalness={0.88} roughness={0.18} />
            </mesh>
            <mesh position={[0, -0.75, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.85, 0.04, 16, 48]} />
              <meshBasicMaterial color="#b91c48" />
            </mesh>
          </group>
        );
      case 'celebrations':
        return (
          <group>
            {[
              [-0.4, 0.35, 0],
              [0.4, 0.35, 0],
              [-0.35, -0.35, 0.2],
              [0.35, -0.35, -0.2],
            ].map((p, i) => (
              <mesh key={i} position={p as [number, number, number]}>
                <icosahedronGeometry args={[0.24, 1]} />
                <meshStandardMaterial
                  color={['#e5c17b', '#268c5e', '#d45079', '#b91c48'][i]}
                  emissive={['#e5c17b', '#268c5e', '#d45079', '#b91c48'][i]}
                  emissiveIntensity={0.65}
                />
              </mesh>
            ))}
          </group>
        );
      case 'invitation':
        return (
          <group>
            <mesh>
              <capsuleGeometry args={[0.26, 0.58, 8, 24]} />
              <meshStandardMaterial color="#e5c17b" emissive="#e88424" emissiveIntensity={0.5} metalness={0.9} roughness={0.1} />
            </mesh>
            <mesh>
              <cylinderGeometry args={[0.62, 0.62, 1.35, 24, 1, true]} />
              <meshPhysicalMaterial color="#fdf6eb" transparent opacity={0.22} roughness={0.1} side={THREE.DoubleSide} />
            </mesh>
          </group>
        );
      case 'rsvp':
      default:
        return (
          <group>
            <mesh rotation={[0.15, 0.4, 0]}>
              <boxGeometry args={[0.65, 1.05, 0.14]} />
              <meshStandardMaterial color="#260914" emissive="#e5c17b" emissiveIntensity={0.45} metalness={0.85} roughness={0.15} />
            </mesh>
          </group>
        );
    }
  };

  return (
    <Float speed={1.6} rotationIntensity={0.12} floatIntensity={0.35}>
      <group
        ref={groupRef}
        position={portal.position}
        onPointerOver={(e) => {
          e.stopPropagation();
          document.body.style.cursor = 'pointer';
          onHover(portal.id);
        }}
        onPointerOut={() => {
          document.body.style.cursor = 'auto';
          onHover(null);
        }}
        onClick={(e) => {
          e.stopPropagation();
          soundEngine.playPortalChime();
          onSelect(portal.id);
        }}
      >
        {/* Outer Portal Frame */}
        <mesh ref={ringRef}>
          <torusGeometry args={[1.35, 0.055, 20, 72]} />
          <meshStandardMaterial
            color={portal.accentColor}
            emissive={portal.accentColor}
            emissiveIntensity={isHovered ? 1.8 : 0.7}
            metalness={0.8}
            roughness={0.15}
          />
        </mesh>

        {/* Translucent Energy Disc */}
        <mesh>
          <circleGeometry args={[1.28, 48]} />
          <meshBasicMaterial
            color={portal.secondaryColor}
            transparent
            opacity={isHovered ? 0.34 : 0.14}
            side={THREE.DoubleSide}
          />
        </mesh>

        {renderUniquePortalCore()}

        {/* Pathway Light Beacon */}
        <pointLight
          position={[0, 0, 0.8]}
          color={portal.accentColor}
          intensity={isHovered ? 14 : 5}
          distance={7}
        />

        {/* Floating HTML Label */}
        <Html position={[0, -1.85, 0]} center distanceFactor={11}>
          <button
            type="button"
            onClick={() => {
              onSelect(portal.id);
            }}
            className={`glass-panel group min-w-[176px] rounded-xl px-3.5 py-2 text-center transition duration-200 ${
              isHovered ? 'border-[#e5c17b] scale-105' : 'border-white/15'
            }`}
          >
            <p className="font-tech text-[10px] tracking-[0.22em] uppercase" style={{ color: portal.accentColor }}>
              {portal.emoji} Portal {portal.code}
            </p>
            <p className="font-display mt-0.5 text-xs tracking-wider text-white">{portal.title}</p>
          </button>
        </Html>
      </group>
    </Float>
  );
}

export function MetaverseHubScene({ isMobile, onSelectPortal }: MetaverseHubSceneProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const hoveredPortal = weddingConfig.portals.find((p) => p.id === hoveredId) ?? null;

  return (
    <section className="relative h-screen w-full overflow-hidden bg-[#12060b]">
      <Canvas
        dpr={isMobile ? [1, 1.5] : [1, 2]}
        camera={{ position: [0, 5.2, 13.5], fov: 52, near: 0.1, far: 140 }}
      >
        <SharedSpaceBackdrop isMobile={isMobile} primaryColor="#e5c17b" secondaryColor="#8b1538" />
        <ambientLight intensity={0.45} />
        <directionalLight position={[6, 12, 6]} intensity={1.2} color="#fdf6eb" />
        <pointLight position={[0, 3.5, 0]} intensity={14} color="#e5c17b" distance={22} />

        {/* Central Circular Glass Platform */}
        <mesh position={[0, -0.35, 0]}>
          <cylinderGeometry args={[9.5, 10.2, 0.45, 64]} />
          <meshStandardMaterial color="#240812" metalness={0.85} roughness={0.22} />
        </mesh>
        <mesh position={[0, -0.1, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[9.1, 9.45, 64]} />
          <meshBasicMaterial color="#e88424" transparent opacity={0.55} />
        </mesh>
        <mesh position={[0, -0.09, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[3.1, 3.25, 64]} />
          <meshBasicMaterial color="#e5c17b" transparent opacity={0.6} />
        </mesh>

        {/* Central Holographic Couple Emblem */}
        <HolographicEmblem3D position={[0, 2.2, 0]} scale={1.15} highlight={!!hoveredPortal} />

        {/* Illuminated Pathways to each Portal */}
        {weddingConfig.portals.map((portal) => {
          const angle = Math.atan2(portal.position[0], portal.position[2]);
          const dist = Math.hypot(portal.position[0], portal.position[2]) * 0.72;
          return (
            <mesh
              key={`path-${portal.id}`}
              position={[Math.sin(angle) * (dist * 0.5), -0.08, Math.cos(angle) * (dist * 0.5)]}
              rotation={[-Math.PI / 2, 0, -angle]}
            >
              <planeGeometry args={[0.16, dist]} />
              <meshBasicMaterial color={portal.accentColor} transparent opacity={0.4} />
            </mesh>
          );
        })}

        {/* Six Interactive 3D Portals */}
        {weddingConfig.portals.map((portal) => (
          <InteractivePortal3D
            key={portal.id}
            portal={portal}
            isHovered={hoveredId === portal.id}
            onHover={setHoveredId}
            onSelect={onSelectPortal}
          />
        ))}

        <OrbitControls
          enablePan={false}
          minDistance={6}
          maxDistance={20}
          maxPolarAngle={Math.PI / 2.08}
          minPolarAngle={Math.PI / 6}
          autoRotate={!hoveredPortal}
          autoRotateSpeed={0.35}
        />
      </Canvas>

      {/* Hub Info Overlay */}
      <div className="pointer-events-none fixed top-20 left-1/2 z-20 w-full max-w-xl -translate-x-1/2 px-4 text-center">
        <div className="glass-panel inline-block rounded-2xl px-6 py-3">
          <p className="font-tech text-[10px] tracking-[0.28em] text-[#e5c17b] uppercase">
            Central Metaverse Hub // Drag to Orbit • Select Any Portal
          </p>
          <h2 className="font-display mt-1 text-base tracking-[0.16em] text-white sm:text-lg">
            {hoveredPortal
              ? `${hoveredPortal.emoji} ${hoveredPortal.code} — ${hoveredPortal.title}`
              : `${weddingConfig.couple.combinedMonogram} — Royal Wedding Universe`}
          </h2>
          <p className="mt-1 text-xs text-[#f3dfd3]/80">
            {hoveredPortal
              ? hoveredPortal.description
              : 'Explore our Engagement 💍, Mehendi 🌿✋, Sangeet 🎶, Sacred Vows 🪔💑, and Royal Palace 🏰.'}
          </p>
        </div>
      </div>

      {/* Mobile Quick Portal Cards */}
      <div className="pointer-events-auto fixed bottom-4 left-0 right-0 z-20 flex gap-2.5 overflow-x-auto px-4 pb-1 lg:hidden">
        {weddingConfig.portals.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => {
              onSelectPortal(p.id);
            }}
            className="glass-panel flex shrink-0 items-center gap-2 rounded-xl px-4 py-2.5 text-left"
          >
            <div>
              <p className="font-tech text-[10px] tracking-widest uppercase" style={{ color: p.accentColor }}>
                {p.emoji} {p.code}
              </p>
              <p className="font-display text-xs text-white whitespace-nowrap">{p.title}</p>
            </div>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#f3dfd3]/70" />
          </button>
        ))}
      </div>
    </section>
  );
}
