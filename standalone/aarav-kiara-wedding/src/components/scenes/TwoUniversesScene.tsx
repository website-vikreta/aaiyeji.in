import { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { Sparkles } from 'lucide-react';
import { weddingConfig } from '../../config/weddingConfig';
import { SharedSpaceBackdrop } from '../3d/SharedSpaceBackdrop';

function MergingUniverses3D({ mergeProgress }: { mergeProgress: number }) {
  const uniARef = useRef<THREE.Group>(null);
  const uniBRef = useRef<THREE.Group>(null);
  const fieldRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    const separation = THREE.MathUtils.lerp(4.4, 0.35, mergeProgress);
    if (uniARef.current) {
      uniARef.current.position.x = THREE.MathUtils.lerp(uniARef.current.position.x, -separation, 0.1);
      uniARef.current.rotation.y += delta * 0.4;
    }
    if (uniBRef.current) {
      uniBRef.current.position.x = THREE.MathUtils.lerp(uniBRef.current.position.x, separation, 0.1);
      uniBRef.current.rotation.y -= delta * 0.4;
    }
    if (fieldRef.current) {
      const s = 0.2 + mergeProgress * 2.1;
      fieldRef.current.scale.lerp(new THREE.Vector3(s, s, s), 0.1);
      fieldRef.current.rotation.z += delta * 0.8;
    }
  });

  return (
    <>
      <ambientLight intensity={0.45} />
      <pointLight position={[-4, 2, 3]} intensity={14} color="#e88424" />
      <pointLight position={[4, 2, 3]} intensity={14} color="#e5c17b" />

      {/* Universe A — Surya Saffron & Gold */}
      <Float speed={1.4} floatIntensity={0.3}>
        <group ref={uniARef} position={[-4.4, 0, 0]}>
          <mesh>
            <octahedronGeometry args={[1.35, 1]} />
            <meshStandardMaterial
              color="#e88424"
              emissive="#e5c17b"
              emissiveIntensity={0.6}
              wireframe
            />
          </mesh>
          <mesh>
            <sphereGeometry args={[0.82, 24, 24]} />
            <meshStandardMaterial color="#e5c17b" emissive="#e88424" emissiveIntensity={0.7} metalness={0.8} roughness={0.2} />
          </mesh>
        </group>
      </Float>

      {/* Universe B — Royal Crimson & Champagne Gold */}
      <Float speed={1.4} floatIntensity={0.3}>
        <group ref={uniBRef} position={[4.4, 0, 0]}>
          <mesh>
            <icosahedronGeometry args={[1.35, 1]} />
            <meshStandardMaterial
              color="#b91c48"
              emissive="#e5c17b"
              emissiveIntensity={0.6}
              wireframe
            />
          </mesh>
          <mesh>
            <sphereGeometry args={[0.82, 24, 24]} />
            <meshStandardMaterial color="#e5c17b" emissive="#b91c48" emissiveIntensity={0.65} metalness={0.85} roughness={0.18} />
          </mesh>
        </group>
      </Float>

      {/* Central Merging Energy Field */}
      <mesh ref={fieldRef} position={[0, 0, 0]}>
        <torusGeometry args={[1.2, 0.06, 20, 96]} />
        <meshBasicMaterial color="#e5c17b" transparent opacity={0.15 + mergeProgress * 0.75} />
      </mesh>
    </>
  );
}

export function TwoUniversesScene({ isMobile }: { isMobile: boolean }) {
  const [mergePct, setMergePct] = useState(20);
  const mergeProgress = mergePct / 100;
  const merged = mergePct >= 88;

  return (
    <section
      className="relative min-h-screen w-full overflow-hidden bg-[#12060b] pt-20 pb-24"
      onWheel={(e) => {
        setMergePct((prev) => Math.max(0, Math.min(100, prev + (e.deltaY > 0 ? 6 : -6))));
      }}
    >
      <div className="mx-auto max-w-6xl px-4">
        <div className="text-center">
          <p className="font-tech text-[11px] tracking-[0.3em] text-[#e5c17b] uppercase">
            🪐 01 // Two Souls. One Universe.
          </p>
          <h2 className="font-display mt-1 text-2xl tracking-[0.14em] text-white sm:text-4xl">
            {merged ? 'One Unified Universe' : 'Scroll or Slide to Merge Both Universes'}
          </h2>
        </div>

        {/* 3D Merging Canvas */}
        <div className="holo-border mt-4 h-[44vh] w-full overflow-hidden rounded-3xl bg-[#18070e] sm:h-[48vh]">
          <Canvas dpr={isMobile ? [1, 1.5] : [1, 2]} camera={{ position: [0, 0.5, 9.5], fov: 46 }}>
            <SharedSpaceBackdrop isMobile={isMobile} primaryColor="#e88424" secondaryColor="#b91c48" />
            <MergingUniverses3D mergeProgress={mergeProgress} />
            <OrbitControls enablePan={false} enableZoom={false} />
          </Canvas>
        </div>

        {/* Merge Slider */}
        <div className="glass-panel mx-auto mt-4 flex max-w-xl flex-col items-center gap-2 rounded-2xl px-6 py-4">
          <div className="flex w-full items-center justify-between font-tech text-[11px] tracking-widest uppercase">
            <span className="text-[#e88424]">Universe Alpha</span>
            <span className="text-[#e5c17b]">{mergePct}% Convergence</span>
            <span className="text-[#d45079]">Universe Omega</span>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            value={mergePct}
            onChange={(e) => setMergePct(Number(e.target.value))}
            aria-label="Merge universes progress"
            className="w-full cursor-pointer accent-[#e5c17b]"
          />
        </div>

        {/* Couple Cards */}
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {[weddingConfig.couple.partnerA, weddingConfig.couple.partnerB].map((partner, idx) => (
            <div
              key={partner.name}
              className="glass-panel flex flex-col gap-4 rounded-2xl p-5 sm:flex-row sm:items-center"
            >
              <img
                src={partner.portrait}
                alt={partner.name}
                className="h-36 w-28 shrink-0 rounded-xl border border-white/15 object-cover"
              />
              <div>
                <p
                  className="font-tech text-[10px] tracking-[0.22em] uppercase"
                  style={{ color: idx === 0 ? '#e88424' : '#e5c17b' }}
                >
                  {partner.universeName}
                </p>
                <h3 className="font-display mt-1 text-xl text-white">{partner.name}</h3>
                <p className="font-tech text-xs text-[#d8e4f8]/60">{partner.origin}</p>
                <p className="mt-2 text-sm leading-relaxed text-[#d8e4f8]/80">{partner.essence}</p>
              </div>
            </div>
          ))}
        </div>

        {merged && (
          <div className="glass-gold mt-5 rounded-2xl p-5 text-center">
            <Sparkles className="mx-auto h-5 w-5 text-[#e5c17b]" />
            <p className="font-display mt-2 text-xl text-white">
              {weddingConfig.couple.partnerA.name} &amp; {weddingConfig.couple.partnerB.name}
            </p>
            <p className="mt-1 text-xs tracking-[0.25em] text-[#e5c17b] uppercase">
              {weddingConfig.mantra}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
