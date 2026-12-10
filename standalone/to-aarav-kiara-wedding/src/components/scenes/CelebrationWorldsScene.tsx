import { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { Calendar, Clock, MapPin, Shirt } from 'lucide-react';
import { CelebrationEvent, weddingConfig } from '../../config/weddingConfig';
import { SharedSpaceBackdrop } from '../3d/SharedSpaceBackdrop';
import { soundEngine } from '../../audio/soundEngine';

function EventWorld3D({ event }: { event: CelebrationEvent }) {
  const ringRef = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.4;
    }
  });

  return (
    <>
      <ambientLight intensity={0.45} />
      <pointLight position={[0, 4, 3]} intensity={16} color={event.primaryColor} />
      <pointLight position={[0, -2, -3]} intensity={10} color={event.accentColor} />

      <Float speed={1.5} floatIntensity={0.3}>
        <group>
          <mesh position={[0, -0.7, 0]}>
            <cylinderGeometry args={[3.4, 3.8, 0.4, 48]} />
            <meshStandardMaterial color="#240812" metalness={0.85} roughness={0.2} />
          </mesh>
          <mesh ref={ringRef} position={[0, 1.1, 0]}>
            <torusGeometry args={[2.1, 0.07, 24, 96]} />
            <meshStandardMaterial
              color={event.primaryColor}
              emissive={event.primaryColor}
              emissiveIntensity={0.95}
              metalness={0.8}
              roughness={0.15}
            />
          </mesh>
          <mesh position={[0, 1.1, 0]}>
            <icosahedronGeometry args={[0.95, 1]} />
            <meshPhysicalMaterial
              color={event.accentColor}
              emissive={event.primaryColor}
              emissiveIntensity={0.45}
              transmission={0.55}
              roughness={0.1}
            />
          </mesh>
        </group>
      </Float>
    </>
  );
}

export function CelebrationWorldsScene({ isMobile }: { isMobile: boolean }) {
  const [activeId, setActiveId] = useState(weddingConfig.celebrations[0].id);
  const current =
    weddingConfig.celebrations.find((c) => c.id === activeId) ?? weddingConfig.celebrations[0];

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-[#12060b] pt-20 pb-24">
      <div className="mx-auto max-w-6xl px-4">
        <div className="text-center">
          <p className="font-tech text-[11px] tracking-[0.3em] text-[#e5c17b] uppercase">
            🎶 04 // Royal Wedding Functions
          </p>
          <h2 className="font-display mt-1 text-2xl tracking-[0.14em] text-white sm:text-4xl">
            Celebration Worlds
          </h2>
          <p className="mt-1 text-xs text-[#f3dfd3]/75">
            💍 Engagement • 🌿✋ Mehendi • 🎶 Sangeet • 🪔💑 Sacred Vows • ✨ Reception
          </p>
        </div>

        {/* World Switcher */}
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          {weddingConfig.celebrations.map((ev) => {
            const active = ev.id === current.id;
            return (
              <button
                key={ev.id}
                type="button"
                onClick={() => {
                  setActiveId(ev.id);
                }}
                className={`glass-panel rounded-full px-4 py-2 font-tech text-xs tracking-wider uppercase transition ${
                  active ? 'border-[#e5c17b] text-[#e5c17b]' : 'text-[#f3dfd3]/80 hover:text-white'
                }`}
              >
                {ev.eventName}
              </button>
            );
          })}
        </div>

        {/* 3D World Canvas */}
        <div className="holo-border mt-4 h-[42vh] w-full overflow-hidden rounded-3xl bg-[#18070e]">
          <Canvas dpr={isMobile ? [1, 1.5] : [1, 2]} camera={{ position: [0, 1.6, 7.5], fov: 46 }}>
            <SharedSpaceBackdrop
              isMobile={isMobile}
              primaryColor={current.primaryColor}
              secondaryColor={current.accentColor}
            />
            <EventWorld3D event={current} />
            <OrbitControls enablePan={false} enableZoom={false} />
          </Canvas>
        </div>

        {/* Event Info Card */}
        <div className="glass-gold mt-6 rounded-3xl p-6">
          <p
            className="font-tech text-[11px] tracking-[0.25em] uppercase"
            style={{ color: current.primaryColor }}
          >
            {current.worldName}
          </p>
          <h3 className="font-display mt-1 text-2xl text-white sm:text-3xl">{current.eventName}</h3>
          <p className="mt-2 text-sm text-[#d8e4f8]/85">{current.description}</p>

          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-white/10 bg-black/30 p-3">
              <p className="flex items-center gap-1.5 font-tech text-[10px] tracking-widest text-[#e5c17b] uppercase">
                <Calendar className="h-3.5 w-3.5" /> Date
              </p>
              <p className="mt-1 text-sm text-white">{current.date}</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-black/30 p-3">
              <p className="flex items-center gap-1.5 font-tech text-[10px] tracking-widest text-[#e5c17b] uppercase">
                <Clock className="h-3.5 w-3.5" /> Time
              </p>
              <p className="mt-1 text-sm text-white">{current.time}</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-black/30 p-3">
              <p className="flex items-center gap-1.5 font-tech text-[10px] tracking-widest text-[#e5c17b] uppercase">
                <MapPin className="h-3.5 w-3.5" /> Venue
              </p>
              <p className="mt-1 text-sm text-white">{current.venue}</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-black/30 p-3">
              <p className="flex items-center gap-1.5 font-tech text-[10px] tracking-widest text-[#e5c17b] uppercase">
                <Shirt className="h-3.5 w-3.5" /> Dress Code
              </p>
              <p className="mt-1 text-sm text-white">{current.dressCode}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
