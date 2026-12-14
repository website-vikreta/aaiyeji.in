import { useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { Float, Html, OrbitControls } from '@react-three/drei';
import { Calendar, MapPin, X } from 'lucide-react';
import { StoryMilestone, weddingConfig } from '../../config/weddingConfig';
import { SharedSpaceBackdrop } from '../3d/SharedSpaceBackdrop';
import { soundEngine } from '../../audio/soundEngine';

export function LoveStoryScene({ isMobile }: { isMobile: boolean }) {
  const [selected, setSelected] = useState<StoryMilestone | null>(
    weddingConfig.storyMilestones[0]
  );

  const crystalPositions: [number, number, number][] = [
    [-4.8, 0.4, 1.2],
    [-1.6, 1.2, -0.8],
    [1.6, 0.9, -0.8],
    [4.8, 0.5, 1.2],
  ];

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-[#12060b] pt-20 pb-24">
      <div className="mx-auto max-w-6xl px-4">
        <div className="text-center">
          <p className="font-tech text-[11px] tracking-[0.3em] text-[#e5c17b] uppercase">
            🪷 02 // Sacred Memory Constellation
          </p>
          <h2 className="font-display mt-1 text-2xl tracking-[0.14em] text-white sm:text-4xl">
            Our Love Story
          </h2>
          <p className="mt-1 text-xs text-[#f3dfd3]/75">
            Select any floating memory crystal to unlock its milestone.
          </p>
        </div>

        <div className="holo-border mt-4 h-[44vh] w-full overflow-hidden rounded-3xl bg-[#18070e]">
          <Canvas dpr={isMobile ? [1, 1.5] : [1, 2]} camera={{ position: [0, 1.8, 9.5], fov: 48 }}>
            <SharedSpaceBackdrop isMobile={isMobile} primaryColor="#d45079" secondaryColor="#e5c17b" />
            <ambientLight intensity={0.45} />
            <pointLight position={[0, 4, 4]} intensity={14} color="#e5c17b" />

            {/* Timeline Connection Beam */}
            <mesh position={[0, 0.7, 0]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.025, 0.025, 10.5, 16]} />
              <meshBasicMaterial color="#e5c17b" transparent opacity={0.45} />
            </mesh>

            {weddingConfig.storyMilestones.map((m, idx) => {
              const pos = crystalPositions[idx % crystalPositions.length];
              const isSelected = selected?.id === m.id;
              return (
                <Float key={m.id} speed={1.5} floatIntensity={0.35}>
                  <group position={pos}>
                    <mesh
                      onClick={(e) => {
                        e.stopPropagation();
                        soundEngine.playHoloTap();
                        setSelected(m);
                      }}
                      onPointerOver={() => {
                        document.body.style.cursor = 'pointer';
                      }}
                      onPointerOut={() => {
                        document.body.style.cursor = 'auto';
                      }}
                    >
                      <octahedronGeometry args={[isSelected ? 0.85 : 0.65, 0]} />
                      <meshPhysicalMaterial
                        color={m.crystalColor}
                        emissive={m.crystalColor}
                        emissiveIntensity={isSelected ? 1.2 : 0.45}
                        transmission={0.5}
                        roughness={0.08}
                        metalness={0.2}
                      />
                    </mesh>
                    <Html position={[0, -1.25, 0]} center distanceFactor={11}>
                      <button
                        type="button"
                        onClick={() => {
                          soundEngine.playHoloTap();
                          setSelected(m);
                        }}
                        className={`glass-panel rounded-full px-3 py-1 font-tech text-[10px] tracking-wider whitespace-nowrap uppercase ${
                          isSelected ? 'border-[#e5c17b] text-[#e5c17b]' : 'text-white'
                        }`}
                      >
                        {m.emoji} {m.dateLabel}
                      </button>
                    </Html>
                  </group>
                </Float>
              );
            })}
            <OrbitControls enablePan={false} enableZoom={false} />
          </Canvas>
        </div>

        {/* Selected Memory Panel */}
        {selected && (
          <div className="glass-panel mt-6 grid gap-6 rounded-3xl p-5 md:grid-cols-[1.1fr_1.4fr] md:items-center">
            <img
              src={selected.image}
              alt={selected.title}
              className="h-56 w-full rounded-2xl border border-white/15 object-cover"
            />
            <div>
              <div className="flex items-start justify-between">
                <p className="font-tech text-[11px] tracking-[0.25em] text-[#e5c17b] uppercase">
                  {selected.phase}
                </p>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="text-[#d8e4f8]/60 hover:text-white"
                  aria-label="Close memory panel"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <h3 className="font-display mt-2 text-2xl text-white">{selected.title}</h3>
              <div className="mt-2 flex flex-wrap gap-4 text-xs text-[#e88424]">
                <span className="flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5" /> {selected.dateLabel}
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" /> {selected.location}
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#d8e4f8]/85">{selected.summary}</p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
