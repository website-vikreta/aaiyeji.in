import { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshReflectorMaterial } from '@react-three/drei';
import * as THREE from 'three';
import { ArrowRight, Sparkles } from 'lucide-react';
import { weddingConfig } from '../../config/weddingConfig';
import { SharedSpaceBackdrop } from '../3d/SharedSpaceBackdrop';
import { soundEngine } from '../../audio/soundEngine';

interface PortalEntrySceneProps {
  isMobile: boolean;
  onEnterMetaverse: () => void;
  onOpen2D: () => void;
}

function OpeningGateway3D({
  entering,
  onTransitionComplete,
  isMobile,
}: {
  entering: boolean;
  onTransitionComplete: () => void;
  isMobile: boolean;
}) {
  const outerRingRef = useRef<THREE.Mesh>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);
  const vortexRef = useRef<THREE.Mesh>(null);
  const progressRef = useRef(0);
  const completedRef = useRef(false);

  useFrame((state, delta) => {
    const speedMult = entering ? 4.2 : 1;
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z += delta * 0.22 * speedMult;
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.z -= delta * 0.35 * speedMult;
    }
    if (vortexRef.current) {
      vortexRef.current.rotation.z += delta * 0.6 * speedMult;
      const mat = vortexRef.current.material as THREE.MeshBasicMaterial;
      mat.opacity = entering ? Math.min(0.85, mat.opacity + delta * 0.9) : 0.22 + Math.sin(state.clock.elapsedTime * 1.5) * 0.05;
    }

    if (entering && !completedRef.current) {
      progressRef.current += delta * 0.58;
      const t = Math.min(1, progressRef.current);
      // Smooth cubic ease-in-out camera fly-through into portal
      const ease = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      state.camera.position.z = THREE.MathUtils.lerp(13, -1.5, ease);
      state.camera.position.y = THREE.MathUtils.lerp(2.4, 2.8, ease);
      state.camera.lookAt(0, 2.8, -12);

      if (t >= 1) {
        completedRef.current = true;
        onTransitionComplete();
      }
    } else if (!entering) {
      // Subtle cursor parallax
      state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, state.pointer.x * 1.1, 0.04);
      state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, 2.4 + state.pointer.y * 0.4, 0.04);
      state.camera.lookAt(0, 2.7, -4);
    }
  });

  const monolithPositions: [number, number, number][] = [
    [-9, 3, -16],
    [-6.5, 4.5, -20],
    [6.5, 4.2, -20],
    [9, 3, -16],
    [-12, 2.5, -12],
    [12, 2.5, -12],
  ];

  return (
    <>
      <SharedSpaceBackdrop isMobile={isMobile} primaryColor="#e5c17b" secondaryColor="#8b1538" />
      <ambientLight intensity={0.4} />
      <pointLight position={[0, 4, -2]} intensity={entering ? 45 : 18} color="#e88424" distance={25} />
      <pointLight position={[0, 6, 4]} intensity={12} color="#e5c17b" distance={20} />

      {/* Central Monumental Portal Gateway */}
      <group position={[0, 3.0, -3]}>
        <mesh ref={outerRingRef}>
          <torusGeometry args={[3.4, 0.12, 28, 120]} />
          <meshStandardMaterial
            color="#e5c17b"
            metalness={0.92}
            roughness={0.14}
            emissive="#e5c17b"
            emissiveIntensity={entering ? 1.4 : 0.35}
          />
        </mesh>

        <mesh ref={innerRingRef}>
          <torusGeometry args={[2.85, 0.07, 24, 100]} />
          <meshStandardMaterial
            color="#fdf6eb"
            metalness={0.9}
            roughness={0.1}
            emissive="#e88424"
            emissiveIntensity={entering ? 2.0 : 0.65}
          />
        </mesh>

        {/* Energy Vortex Disc */}
        <mesh ref={vortexRef}>
          <circleGeometry args={[2.75, 64]} />
          <meshBasicMaterial color="#b91c48" transparent opacity={0.22} side={THREE.DoubleSide} />
        </mesh>

        {/* Architectural Flank Pylons */}
        {[-4.2, 4.2].map((x, idx) => (
          <Float key={idx} speed={1.4} floatIntensity={0.25}>
            <mesh position={[x, -0.4, 0.4]}>
              <boxGeometry args={[0.38, 5.2, 0.5]} />
              <meshPhysicalMaterial
                color="#260914"
                metalness={0.75}
                roughness={0.18}
                emissive={idx === 0 ? '#e88424' : '#b91c48'}
                emissiveIntensity={0.25}
              />
            </mesh>
          </Float>
        ))}
      </group>

      {/* Distant Royal Palace Monoliths */}
      {monolithPositions.map((pos, idx) => (
        <mesh key={idx} position={pos}>
          <boxGeometry args={[1.4, pos[1] * 2.2, 1.4]} />
          <meshStandardMaterial
            color="#1c0710"
            metalness={0.8}
            roughness={0.25}
            emissive={idx % 2 === 0 ? '#e88424' : '#8b1538'}
            emissiveIntensity={0.18}
          />
        </mesh>
      ))}

      {/* Illuminated Runway Pathway */}
      <mesh position={[0, 0.02, 4]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[2.6, 18]} />
        <meshBasicMaterial color="#e5c17b" transparent opacity={0.14} />
      </mesh>
      {[-1.35, 1.35].map((x, i) => (
        <mesh key={i} position={[x, 0.04, 4]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.06, 18]} />
          <meshBasicMaterial color="#e5c17b" transparent opacity={0.65} />
        </mesh>
      ))}

      {/* Reflective Cosmic Floor */}
      <mesh position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[35, 64]} />
        {isMobile ? (
          <meshStandardMaterial color="#18070e" metalness={0.85} roughness={0.2} />
        ) : (
          <MeshReflectorMaterial
            blur={[260, 80]}
            resolution={512}
            mixBlur={0.9}
            mixStrength={28}
            roughness={0.28}
            depthScale={1}
            minDepthThreshold={0.4}
            maxDepthThreshold={1.4}
            color="#18070e"
            metalness={0.82}
            mirror={0.45}
          />
        )}
      </mesh>
    </>
  );
}

export function PortalEntryScene({ isMobile, onEnterMetaverse, onOpen2D }: PortalEntrySceneProps) {
  const [entering, setEntering] = useState(false);

  const handleEnter = () => {
    if (entering) return;
    setEntering(true);
  };

  return (
    <section className="relative h-screen w-full overflow-hidden bg-[#12060b]">
      <Canvas
        dpr={isMobile ? [1, 1.5] : [1, 2]}
        camera={{ position: [0, 2.4, 13], fov: 50, near: 0.1, far: 140 }}
      >
        <OpeningGateway3D
          entering={entering}
          onTransitionComplete={onEnterMetaverse}
          isMobile={isMobile}
        />
      </Canvas>

      {/* Luxury Editorial Overlay */}
      <div
        className={`pointer-events-none fixed inset-0 z-20 flex flex-col items-center justify-between px-6 py-20 text-center transition-opacity duration-700 ${
          entering ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <div className="mt-4">
          <p className="font-tech text-[11px] tracking-[0.38em] text-[#e5c17b] uppercase sm:text-xs">
            🪔 {weddingConfig.couple.partnerA.name} &amp; {weddingConfig.couple.partnerB.name} 🪔
          </p>
          <p className="mt-1 font-tech text-[10px] tracking-[0.28em] text-[#f3dfd3]/80 uppercase">
            {weddingConfig.displayDate} • {weddingConfig.realVenue.city}
          </p>
        </div>

        <div className="max-w-3xl">
          <h1 className="font-display text-3xl leading-tight tracking-[0.16em] text-gradient-holo sm:text-5xl md:text-6xl">
            {weddingConfig.headline}
          </h1>
          <p className="font-tech mt-4 text-xs tracking-[0.28em] text-[#f3dfd3]/85 uppercase sm:text-sm">
            {weddingConfig.mantra}
          </p>

          <div className="pointer-events-auto mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={handleEnter}
              className="group holo-border glass-panel flex items-center gap-3 rounded-full px-8 py-4 font-tech text-xs font-semibold tracking-[0.24em] text-white uppercase transition duration-300 hover:scale-[1.03] hover:shadow-[0_0_40px_rgba(229,193,123,0.35)] sm:text-sm"
            >
              <Sparkles className="h-4 w-4 text-[#e5c17b] transition group-hover:rotate-12" />
              Enter The Metaverse
              <ArrowRight className="h-4 w-4 text-[#e88424] transition group-hover:translate-x-1" />
            </button>

            <button
              type="button"
              onClick={onEnterMetaverse}
              className="rounded-full border border-white/15 bg-black/30 px-5 py-3.5 font-tech text-[11px] tracking-[0.2em] text-[#f3dfd3]/85 uppercase backdrop-blur-md transition hover:border-[#e5c17b]/60 hover:text-white"
            >
              Skip Intro
            </button>
          </div>
        </div>

        <div className="pointer-events-auto flex flex-col items-center gap-2">
          <button
            type="button"
            onClick={onOpen2D}
            className="font-tech text-[11px] tracking-[0.2em] text-[#f3dfd3]/70 underline decoration-white/25 underline-offset-4 transition hover:text-[#e5c17b]"
          >
            Prefer 2D Accessible Invitation? View Classic Details
          </button>
        </div>
      </div>
    </section>
  );
}
