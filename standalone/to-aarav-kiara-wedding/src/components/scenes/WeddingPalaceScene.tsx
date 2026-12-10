import { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Html, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { Compass, ExternalLink, Glasses, MapPin, Navigation, RotateCcw, Sparkles, X } from 'lucide-react';
import { PalaceHotspot, weddingConfig } from '../../config/weddingConfig';
import { SharedSpaceBackdrop } from '../3d/SharedSpaceBackdrop';
import { HolographicEmblem3D } from '../3d/HolographicEmblem3D';
import { DeviceCapabilities } from '../../hooks/useDeviceCapabilities';
import { soundEngine } from '../../audio/soundEngine';

const TOUR_WAYPOINTS: { pos: [number, number, number]; target: [number, number, number]; label: string }[] = [
  { pos: [0, 6.5, 22], target: [0, 2.5, 0], label: 'Approaching the Celestial Palace' },
  { pos: [0, 3.2, 13], target: [0, 2.5, 0], label: 'Grand Orbital Gateway' },
  { pos: [4.5, 4.2, 5.5], target: [0, 2.6, 0], label: 'Ceremonial Mandap Stage' },
  { pos: [-8.5, 6.5, -2], target: [0, 3, -4], label: 'Horizon Glass Towers' },
  { pos: [7, 4.5, -9], target: [0, 2, -2], label: 'Real-World Venue Coordinates' },
];

function PalaceCameraRig({
  tourActive,
  tourStep,
  resetSignal,
  xrSessionActive,
  onRegisterXRGlue,
}: {
  tourActive: boolean;
  tourStep: number;
  resetSignal: number;
  xrSessionActive: boolean;
  onRegisterXRGlue: (gl: THREE.WebGLRenderer) => void;
}) {
  const { camera, gl } = useThree();

  useEffect(() => {
    gl.xr.enabled = true;
    onRegisterXRGlue(gl);
  }, [gl, onRegisterXRGlue]);

  useEffect(() => {
    if (resetSignal > 0 && !xrSessionActive) {
      camera.position.set(0, 6.5, 19);
      camera.lookAt(0, 2.4, 0);
    }
  }, [resetSignal, camera, xrSessionActive]);

  useFrame(() => {
    if (tourActive && !xrSessionActive) {
      const wp = TOUR_WAYPOINTS[tourStep % TOUR_WAYPOINTS.length];
      camera.position.lerp(new THREE.Vector3(...wp.pos), 0.035);
      camera.lookAt(...wp.target);
    }
  });

  return null;
}

function FuturisticPalace3D({
  isMobile,
  selectedHotspotId,
  onSelectHotspot,
}: {
  isMobile: boolean;
  selectedHotspotId: string | null;
  onSelectHotspot: (h: PalaceHotspot) => void;
}) {
  const towerPositions: [number, number, number][] = [
    [-7.5, 4.5, -4.5],
    [7.5, 4.5, -4.5],
    [-6.5, 3.5, 5.5],
    [6.5, 3.5, 5.5],
  ];

  return (
    <>
      <SharedSpaceBackdrop isMobile={isMobile} primaryColor="#e5c17b" secondaryColor="#8b1538" />
      <ambientLight intensity={0.45} />
      <directionalLight position={[8, 16, 10]} intensity={1.35} color="#fdf6eb" />
      <pointLight position={[0, 5.5, 0]} intensity={18} color="#e5c17b" distance={26} />
      <pointLight position={[0, 3, 10]} intensity={10} color="#e88424" distance={20} />

      {/* Main Palace Obsidian & Gold Foundation */}
      <mesh position={[0, -0.35, 0]}>
        <cylinderGeometry args={[14.5, 15.5, 0.7, 64]} />
        <meshStandardMaterial color="#240812" metalness={0.85} roughness={0.22} />
      </mesh>
      <mesh position={[0, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[13.8, 14.3, 64]} />
        <meshBasicMaterial color="#e5c17b" transparent opacity={0.65} />
      </mesh>

      {/* Illuminated Arrival Causeway */}
      <mesh position={[0, 0.05, 11.5]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[3.2, 12]} />
        <meshStandardMaterial color="#3b0c1c" emissive="#e88424" emissiveIntensity={0.22} metalness={0.7} roughness={0.2} />
      </mesh>

      {/* Central Ceremonial Mandap Stage */}
      <group position={[0, 0.35, 0]}>
        <mesh>
          <cylinderGeometry args={[4.2, 4.7, 0.65, 48]} />
          <meshStandardMaterial color="#2e0a16" metalness={0.9} roughness={0.18} />
        </mesh>
        <mesh position={[0, 0.35, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[3.8, 4.15, 48]} />
          <meshBasicMaterial color="#e5c17b" />
        </mesh>

        {/* Ceremonial Architectural Arch Rings */}
        {[0, Math.PI / 3, (2 * Math.PI) / 3].map((rot, idx) => (
          <mesh key={idx} position={[0, 2.2, 0]} rotation={[0, rot, 0]}>
            <torusGeometry args={[3.4, 0.06, 16, 64, Math.PI]} />
            <meshStandardMaterial
              color={idx === 1 ? '#e88424' : '#e5c17b'}
              emissive={idx === 1 ? '#e88424' : '#e5c17b'}
              emissiveIntensity={0.65}
              metalness={0.9}
              roughness={0.15}
            />
          </mesh>
        ))}

        {/* Floral Marigold & Rose Light Rings */}
        <mesh position={[0, 4.4, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[2.1, 0.04, 16, 64]} />
          <meshBasicMaterial color="#d45079" transparent opacity={0.75} />
        </mesh>

        <HolographicEmblem3D position={[0, 2.4, 0]} scale={0.95} highlight />
      </group>

      {/* Floating Glass Towers */}
      {towerPositions.map((pos, idx) => (
        <Float key={idx} speed={1.1} floatIntensity={0.2}>
          <group position={pos}>
            <mesh>
              <cylinderGeometry args={[0.75, 1.15, pos[1] * 2, 8]} />
              <meshPhysicalMaterial
                color="#3b0c1c"
                transmission={0.55}
                roughness={0.1}
                metalness={0.3}
                emissive={idx % 2 === 0 ? '#e88424' : '#e5c17b'}
                emissiveIntensity={0.18}
              />
            </mesh>
            <mesh position={[0, pos[1] + 0.8, 0]}>
              <coneGeometry args={[0.75, 1.6, 8]} />
              <meshStandardMaterial color="#e5c17b" metalness={0.92} roughness={0.15} />
            </mesh>
          </group>
        </Float>
      ))}

      {/* Suspended Bridges */}
      {[-5.2, 5.2].map((x, idx) => (
        <mesh key={idx} position={[x, 1.8, 0]} rotation={[0, 0, idx === 0 ? -0.15 : 0.15]}>
          <boxGeometry args={[4.8, 0.15, 1.2]} />
          <meshStandardMaterial color="#2e0a16" emissive="#e88424" emissiveIntensity={0.25} metalness={0.8} roughness={0.2} />
        </mesh>
      ))}

      {/* Interactive Palace Hotspots */}
      {weddingConfig.palaceHotspots.map((hotspot) => {
        const active = selectedHotspotId === hotspot.id;
        const color = hotspot.category === 'real-venue' ? '#e5c17b' : '#e88424';
        return (
          <group key={hotspot.id} position={hotspot.position}>
            <mesh
              onClick={(e) => {
                e.stopPropagation();
                soundEngine.playHoloTap();
                onSelectHotspot(hotspot);
              }}
              onPointerOver={() => {
                document.body.style.cursor = 'pointer';
              }}
              onPointerOut={() => {
                document.body.style.cursor = 'auto';
              }}
            >
              <octahedronGeometry args={[0.38, 0]} />
              <meshStandardMaterial
                color={color}
                emissive={color}
                emissiveIntensity={active ? 2.0 : 0.9}
              />
            </mesh>
            <Html position={[0, 0.75, 0]} center distanceFactor={14}>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playHoloTap();
                  onSelectHotspot(hotspot);
                }}
                className={`glass-panel rounded-full px-3 py-1 font-tech text-[10px] tracking-wider whitespace-nowrap uppercase transition ${
                  active ? 'border-[#e5c17b] text-[#e5c17b]' : 'text-white hover:border-[#00e5ff]'
                }`}
              >
                {hotspot.title}
              </button>
            </Html>
          </group>
        );
      })}
    </>
  );
}

export function WeddingPalaceScene({
  isMobile,
  capabilities,
}: {
  isMobile: boolean;
  capabilities: DeviceCapabilities;
}) {
  const [tourActive, setTourActive] = useState(false);
  const [tourStep, setTourStep] = useState(0);
  const [resetSignal, setResetSignal] = useState(0);
  const [selectedHotspot, setSelectedHotspot] = useState<PalaceHotspot | null>(
    weddingConfig.palaceHotspots[1]
  );
  const [vrMessage, setVrMessage] = useState<string | null>(null);
  const [xrSession, setXrSession] = useState<XRSession | null>(null);
  const glRef = useRef<THREE.WebGLRenderer | null>(null);

  useEffect(() => {
    if (!tourActive) return;
    const id = window.setInterval(() => {
      setTourStep((s) => (s + 1) % TOUR_WAYPOINTS.length);
    }, 4500);
    return () => window.clearInterval(id);
  }, [tourActive]);

  const handleEnterVR = async () => {
    setVrMessage(null);
    const nav = navigator as Navigator & {
      xr?: {
        isSessionSupported: (mode: string) => Promise<boolean>;
        requestSession: (mode: string, opts?: Record<string, unknown>) => Promise<XRSession>;
      };
    };
    if (!nav.xr || !capabilities.vrSupported) {
      setVrMessage(
        'WebXR immersive-vr is not supported on this browser or headset. You can continue exploring the full 3D Wedding Palace with drag, touch, and guided tour controls.'
      );
      return;
    }
    if (!glRef.current) {
      setVrMessage('3D renderer is still initializing. Please try again in a moment.');
      return;
    }
    try {
      const session = await nav.xr.requestSession('immersive-vr', {
        optionalFeatures: ['local-floor', 'bounded-floor'],
      });
      await glRef.current.xr.setSession(session);
      setXrSession(session);
      session.addEventListener('end', () => {
        setXrSession(null);
      });
    } catch {
      setVrMessage(
        'Could not start WebXR session. Make sure a VR headset is connected and browser permissions are granted.'
      );
    }
  };

  const handleExitVR = async () => {
    if (xrSession) {
      await xrSession.end();
      setXrSession(null);
    }
  };

  return (
    <section className="relative h-screen w-full overflow-hidden bg-[#12060b]">
      <Canvas
        dpr={isMobile ? [1, 1.5] : [1, 2]}
        camera={{ position: [0, 6.5, 19], fov: 50, near: 0.1, far: 160 }}
      >
        <PalaceCameraRig
          tourActive={tourActive}
          tourStep={tourStep}
          resetSignal={resetSignal}
          xrSessionActive={!!xrSession}
          onRegisterXRGlue={(gl) => {
            glRef.current = gl;
          }}
        />
        <FuturisticPalace3D
          isMobile={isMobile}
          selectedHotspotId={selectedHotspot?.id ?? null}
          onSelectHotspot={(h) => {
            setTourActive(false);
            setSelectedHotspot(h);
          }}
        />
        {!tourActive && !xrSession && (
          <OrbitControls
            enableDamping
            minDistance={5}
            maxDistance={32}
            maxPolarAngle={Math.PI / 2.05}
          />
        )}
      </Canvas>

      {/* Top Controls Bar */}
      <div className="pointer-events-none fixed top-16 left-4 right-4 z-20 flex flex-wrap items-center justify-between gap-2 sm:top-20 sm:left-6 sm:right-6">
        <div className="pointer-events-auto glass-panel rounded-2xl px-4 py-2.5">
          <p className="font-tech text-[10px] tracking-[0.25em] text-[#e5c17b] uppercase">
            🏰 03 // Virtual Wedding Destination
          </p>
          <h2 className="font-display text-sm text-white sm:text-base">
            The Royal Heritage Palace
          </h2>
        </div>

        <div className="pointer-events-auto flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              soundEngine.playHoloTap();
              setTourActive((v) => !v);
            }}
            className={`glass-panel flex items-center gap-1.5 rounded-full px-4 py-2 font-tech text-[11px] tracking-wider uppercase transition ${
              tourActive ? 'border-[#e5c17b] text-[#e5c17b]' : 'text-white hover:border-[#00e5ff]'
            }`}
          >
            <Navigation className="h-3.5 w-3.5" />
            {tourActive ? 'Pause Guided Tour' : 'Guided Tour'}
          </button>

          <button
            type="button"
            onClick={() => {
              setTourActive(false);
              setResetSignal((n) => n + 1);
            }}
            className="glass-panel flex items-center gap-1.5 rounded-full px-3.5 py-2 font-tech text-[11px] tracking-wider text-[#d8e4f8] uppercase hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>

          {xrSession ? (
            <button
              type="button"
              onClick={handleExitVR}
              className="rounded-full bg-[#d946ef] px-4 py-2 font-tech text-[11px] font-semibold tracking-wider text-white uppercase"
            >
              Exit VR
            </button>
          ) : (
            <button
              type="button"
              onClick={handleEnterVR}
              className="glass-gold flex items-center gap-1.5 rounded-full px-4 py-2 font-tech text-[11px] tracking-wider text-[#e5c17b] uppercase"
            >
              <Glasses className="h-3.5 w-3.5" />
              Enter Immersive VR
            </button>
          )}
        </div>
      </div>

      {/* Tour Step Banner */}
      {tourActive && (
        <div className="pointer-events-none fixed top-36 left-1/2 z-20 -translate-x-1/2">
          <div className="glass-gold rounded-full px-5 py-1.5 font-tech text-xs tracking-widest text-[#e5c17b] uppercase">
            <Compass className="mr-1.5 inline h-3.5 w-3.5" />
            {TOUR_WAYPOINTS[tourStep % TOUR_WAYPOINTS.length].label}
          </div>
        </div>
      )}

      {/* VR Notice Banner */}
      {vrMessage && (
        <div className="fixed top-36 right-4 z-30 w-[92%] max-w-md sm:right-6">
          <div className="glass-panel flex items-start justify-between gap-3 rounded-2xl border-[#00e5ff]/40 p-4">
            <p className="text-xs leading-relaxed text-[#d8e4f8]">{vrMessage}</p>
            <button
              type="button"
              onClick={() => setVrMessage(null)}
              className="text-[#d8e4f8]/60 hover:text-white"
              aria-label="Close VR message"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* Selected Hotspot + Real Venue Panel */}
      {selectedHotspot && (
        <div className="fixed bottom-20 left-4 z-20 w-[calc(100%-2rem)] max-w-md sm:left-6">
          <div className="glass-panel rounded-2xl p-4 sm:p-5">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="font-tech text-[10px] tracking-[0.22em] text-[#00e5ff] uppercase">
                  {selectedHotspot.category === 'real-venue'
                    ? 'REAL-WORLD VENUE DETAILS'
                    : 'VIRTUAL DESTINATION POINT'}
                </p>
                <h3 className="font-display mt-1 text-lg text-white">{selectedHotspot.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedHotspot(null)}
                className="rounded-full p-1 text-[#d8e4f8]/60 hover:text-white"
                aria-label="Close hotspot panel"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-1 text-xs font-medium text-[#e5c17b]">{selectedHotspot.summary}</p>
            <p className="mt-2 text-xs leading-relaxed text-[#d8e4f8]/80">
              {selectedHotspot.details}
            </p>

            <div className="mt-3 border-t border-white/10 pt-3 text-xs text-[#d8e4f8]/80">
              <p className="flex items-center gap-1.5 font-medium text-white">
                <MapPin className="h-3.5 w-3.5 text-[#e5c17b]" />
                {weddingConfig.realVenue.name}
              </p>
              <p className="mt-0.5 text-[11px] text-[#d8e4f8]/65">{weddingConfig.realVenue.address}</p>
              <a
                href={weddingConfig.realVenue.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-flex items-center gap-1 font-tech text-[11px] tracking-wider text-[#e5c17b] uppercase hover:underline"
              >
                Open Google Maps <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
