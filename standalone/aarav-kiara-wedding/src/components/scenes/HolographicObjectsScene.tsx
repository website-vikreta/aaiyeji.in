import { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { Download, FileText, LockOpen, Sparkles, Clock, Award, CircleDot } from 'lucide-react';
import { weddingConfig } from '../../config/weddingConfig';
import { SharedSpaceBackdrop } from '../3d/SharedSpaceBackdrop';
import { HolographicEmblem3D } from '../3d/HolographicEmblem3D';
import { soundEngine } from '../../audio/soundEngine';

type ObjectTab = 'ring' | 'capsule' | 'pass' | 'countdown';

function HolographicRing3D({
  selected,
  transformedToEmblem,
  onSelect,
}: {
  selected: boolean;
  transformedToEmblem: boolean;
  onSelect: () => void;
}) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * (selected ? 0.75 : 0.35);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        0.25 + state.pointer.y * 0.25,
        0.06
      );
    }
  });

  if (transformedToEmblem) {
    return <HolographicEmblem3D position={[0, 0.2, 0]} scale={1.45} highlight />;
  }

  return (
    <Float speed={1.5} floatIntensity={0.35}>
      <group
        ref={groupRef}
        onClick={(e) => {
          e.stopPropagation();
          soundEngine.playHoloTap();
          onSelect();
        }}
        onPointerOver={() => {
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          document.body.style.cursor = 'auto';
        }}
      >
        {/* Main Champagne Gold Band */}
        <mesh>
          <torusGeometry args={[1.35, 0.16, 36, 128]} />
          <meshStandardMaterial
            color="#e5c17b"
            metalness={0.96}
            roughness={0.1}
            emissive="#e5c17b"
            emissiveIntensity={selected ? 0.55 : 0.15}
          />
        </mesh>

        {/* Inner Rose-Gold Inlay */}
        <mesh>
          <torusGeometry args={[1.22, 0.045, 24, 100]} />
          <meshStandardMaterial
            color="#f5deb3"
            metalness={0.92}
            roughness={0.08}
            emissive="#e88424"
            emissiveIntensity={selected ? 1.1 : 0.35}
          />
        </mesh>

        {/* Crown Prong Setting & Faceted Diamond */}
        <group position={[0, 1.48, 0]}>
          <mesh position={[0, -0.08, 0]}>
            <cylinderGeometry args={[0.22, 0.14, 0.22, 8]} />
            <meshStandardMaterial color="#e5c17b" metalness={0.95} roughness={0.12} />
          </mesh>
          <mesh position={[0, 0.16, 0]}>
            <octahedronGeometry args={[0.32, 0]} />
            <meshPhysicalMaterial
              color="#fff5dc"
              emissive="#e5c17b"
              emissiveIntensity={selected ? 0.9 : 0.3}
              transmission={0.82}
              roughness={0.03}
              ior={2.4}
              thickness={0.6}
            />
          </mesh>
        </group>

        {/* Subtle Golden Energy Halo */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[2.05, 0.014, 16, 100]} />
          <meshBasicMaterial color="#e5c17b" transparent opacity={selected ? 0.75 : 0.35} />
        </mesh>
      </group>
    </Float>
  );
}

function InvitationCapsule3D({
  isOpen,
  onToggle,
}: {
  isOpen: boolean;
  onToggle: () => void;
}) {
  const topCapRef = useRef<THREE.Mesh>(null);
  const bottomCapRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    const targetOffset = isOpen ? 0.95 : 0.34;
    if (topCapRef.current) {
      topCapRef.current.position.y = THREE.MathUtils.lerp(topCapRef.current.position.y, targetOffset, 0.08);
      topCapRef.current.rotation.y += delta * 0.4;
    }
    if (bottomCapRef.current) {
      bottomCapRef.current.position.y = THREE.MathUtils.lerp(bottomCapRef.current.position.y, -targetOffset, 0.08);
      bottomCapRef.current.rotation.y -= delta * 0.4;
    }
    if (coreRef.current) {
      coreRef.current.rotation.y += delta * (isOpen ? 1.1 : 0.3);
      const s = isOpen ? 1.15 : 0.6;
      coreRef.current.scale.lerp(new THREE.Vector3(s, s, s), 0.08);
    }
  });

  return (
    <Float speed={1.4} floatIntensity={0.3}>
      <group
        onClick={(e) => {
          e.stopPropagation();
          soundEngine.playPortalChime();
          onToggle();
        }}
        onPointerOver={() => {
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          document.body.style.cursor = 'auto';
        }}
      >
        {/* Outer Transparent Chamber */}
        <mesh>
          <cylinderGeometry args={[1.45, 1.45, 3.1, 32, 1, true]} />
          <meshPhysicalMaterial
            color="#d8e4f8"
            transparent
            opacity={0.14}
            roughness={0.08}
            side={THREE.DoubleSide}
          />
        </mesh>

        {/* Chamber Top & Bottom Metallic Rings */}
        <mesh position={[0, 1.55, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.45, 0.04, 16, 64]} />
          <meshStandardMaterial color="#e88424" emissive="#e88424" emissiveIntensity={0.7} />
        </mesh>
        <mesh position={[0, -1.55, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.45, 0.04, 16, 64]} />
          <meshStandardMaterial color="#e5c17b" emissive="#e5c17b" emissiveIntensity={0.6} />
        </mesh>

        {/* Capsule Top Half */}
        <mesh ref={topCapRef} position={[0, 0.34, 0]}>
          <cylinderGeometry args={[0.45, 0.55, 0.72, 24]} />
          <meshStandardMaterial color="#e5c17b" metalness={0.92} roughness={0.14} />
        </mesh>

        {/* Capsule Bottom Half */}
        <mesh ref={bottomCapRef} position={[0, -0.34, 0]}>
          <cylinderGeometry args={[0.55, 0.45, 0.72, 24]} />
          <meshStandardMaterial color="#b91c48" metalness={0.85} roughness={0.2} emissive="#e88424" emissiveIntensity={0.3} />
        </mesh>

        {/* Inner Core */}
        <mesh ref={coreRef}>
          <octahedronGeometry args={[0.45, 0]} />
          <meshStandardMaterial
            color="#fff5dc"
            emissive={isOpen ? '#e5c17b' : '#e88424'}
            emissiveIntensity={isOpen ? 1.8 : 0.7}
          />
        </mesh>
      </group>
    </Float>
  );
}

function CountdownOrb3D() {
  const ring1 = useRef<THREE.Mesh>(null);
  const ring2 = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (ring1.current) ring1.current.rotation.z += delta * 0.5;
    if (ring2.current) ring2.current.rotation.x += delta * 0.35;
  });

  return (
    <group>
      <mesh ref={ring1}>
        <torusGeometry args={[1.8, 0.04, 16, 96]} />
        <meshStandardMaterial color="#e88424" emissive="#e88424" emissiveIntensity={0.8} />
      </mesh>
      <mesh ref={ring2} rotation={[Math.PI / 3, 0, 0]}>
        <torusGeometry args={[1.45, 0.03, 16, 96]} />
        <meshStandardMaterial color="#e5c17b" emissive="#e5c17b" emissiveIntensity={0.7} />
      </mesh>
      <HolographicEmblem3D scale={0.75} />
    </group>
  );
}

function useWeddingCountdown() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    completed: false,
  });

  useEffect(() => {
    const target = new Date(weddingConfig.weddingDateISO).getTime();

    const tick = () => {
      const now = Date.now();
      const diff = target - now;
      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0, completed: true });
        return;
      }
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
        completed: false,
      });
    };

    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  return timeLeft;
}

export function HolographicObjectsScene({ isMobile }: { isMobile: boolean }) {
  const [activeTab, setActiveTab] = useState<ObjectTab>('ring');
  const [ringSelected, setRingSelected] = useState(false);
  const [transformedToEmblem, setTransformedToEmblem] = useState(false);
  const [capsuleOpen, setCapsuleOpen] = useState(false);
  const [showConventionalInvite, setShowConventionalInvite] = useState(false);
  const [guestName, setGuestName] = useState('Honored Guest');
  const countdown = useWeddingCountdown();

  const passId = `AK-${guestName.trim().slice(0, 3).toUpperCase() || 'GST'}-2027`;

  const handleDownloadPass = () => {
    const svgContent = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="500" viewBox="0 0 900 500">
      <rect width="900" height="500" rx="28" fill="#060a16" stroke="#e5c17b" stroke-width="3"/>
      <text x="60" y="90" fill="#00e5ff" font-family="sans-serif" font-size="16" letter-spacing="6">METAVERSE DIGITAL WEDDING PASS</text>
      <text x="60" y="175" fill="#f5f7fc" font-family="serif" font-size="48">${weddingConfig.couple.partnerA.name} &amp; ${weddingConfig.couple.partnerB.name}</text>
      <text x="60" y="235" fill="#e5c17b" font-family="sans-serif" font-size="22">${weddingConfig.displayDate} • ${weddingConfig.realVenue.name}</text>
      <text x="60" y="340" fill="#d8e4f8" font-family="sans-serif" font-size="18">GUEST: ${guestName}</text>
      <text x="60" y="385" fill="#00e5ff" font-family="monospace" font-size="18">PASS ID: ${passId}</text>
    </svg>`;
    const blob = new Blob([svgContent], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `wedding-pass-${passId}.svg`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-[#12060b] pt-20 pb-24">
      {/* 3D Canvas Stage */}
      <div className="relative mx-auto w-full max-w-6xl px-4">
        <div className="holo-border h-[44vh] w-full overflow-hidden rounded-3xl bg-[#18070e] sm:h-[54vh]">
          <Canvas dpr={isMobile ? [1, 1.5] : [1, 2]} camera={{ position: [0, 0.6, 5.8], fov: 45 }}>
            <SharedSpaceBackdrop isMobile={isMobile} primaryColor="#e5c17b" secondaryColor="#8b1538" />
            <ambientLight intensity={0.5} />
            <directionalLight position={[5, 8, 5]} intensity={1.6} color="#fff5dc" />
            <pointLight position={[-4, 2, 4]} intensity={12} color="#e88424" />
            <pointLight position={[4, -2, 3]} intensity={10} color="#e5c17b" />

            {activeTab === 'ring' && (
              <HolographicRing3D
                selected={ringSelected}
                transformedToEmblem={transformedToEmblem}
                onSelect={() => setRingSelected((v) => !v)}
              />
            )}
            {activeTab === 'capsule' && (
              <InvitationCapsule3D
                isOpen={capsuleOpen}
                onToggle={() => setCapsuleOpen((v) => !v)}
              />
            )}
            {(activeTab === 'countdown' || activeTab === 'pass') && <CountdownOrb3D />}

            <OrbitControls enablePan={false} enableZoom={false} />
          </Canvas>
        </div>

        {/* Object Mode Tabs */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
          {[
            { id: 'ring', label: 'Wedding Ring', icon: CircleDot },
            { id: 'capsule', label: 'Invitation Capsule', icon: LockOpen },
            { id: 'pass', label: 'Digital Guest Pass', icon: Award },
            { id: 'countdown', label: 'Countdown Clock', icon: Clock },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  soundEngine.playHoloTap();
                  setActiveTab(tab.id as ObjectTab);
                }}
                className={`glass-panel flex items-center gap-2 rounded-full px-4 py-2 font-tech text-xs tracking-wider uppercase transition ${
                  active
                    ? 'border-[#e5c17b] text-[#e5c17b]'
                    : 'text-[#f3dfd3]/80 hover:text-white'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Panel Below 3D Stage */}
      <div className="mx-auto mt-10 max-w-4xl px-4">
        {activeTab === 'ring' && (
          <div className="glass-panel rounded-2xl p-6 text-center">
            <p className="font-tech text-xs tracking-[0.25em] text-[#e5c17b] uppercase">
              {weddingConfig.promiseQuote}
            </p>
            <h3 className="font-display mt-2 text-2xl text-white">
              {transformedToEmblem ? 'Couple Emblem Activated' : 'Holographic Wedding Ring'}
            </h3>
            <p className="mx-auto mt-2 max-w-xl text-sm text-[#d8e4f8]/80">
              {ringSelected
                ? '“Two lives woven into one luminous orbit — forged in champagne gold and starlight.”'
                : 'Drag to inspect the 3D ring, click the ring to illuminate its promise, or transform it into the couple emblem.'}
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setRingSelected((v) => !v);
                }}
                className="rounded-full border border-[#e88424]/55 bg-[#e88424]/15 px-5 py-2.5 font-tech text-xs tracking-widest text-[#e88424] uppercase"
              >
                {ringSelected ? 'Dim Illumination' : 'Illuminate Promise'}
              </button>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playPortalChime();
                  setTransformedToEmblem((v) => !v);
                }}
                className="rounded-full border border-[#e5c17b]/60 bg-[#e5c17b]/15 px-5 py-2.5 font-tech text-xs tracking-widest text-[#e5c17b] uppercase"
              >
                <Sparkles className="mr-1.5 inline h-3.5 w-3.5" />
                {transformedToEmblem ? 'Restore Wedding Ring' : 'Transform to Couple Emblem'}
              </button>
            </div>
          </div>
        )}

        {activeTab === 'capsule' && (
          <div className="glass-panel rounded-2xl p-6 text-center">
            <h3 className="font-display text-2xl text-white">Digital Wedding Invitation Capsule</h3>
            <p className="mt-2 text-sm text-[#d8e4f8]/75">
              Click the 3D capsule above or use the control below to unlock your invitation.
            </p>
            <div className="mt-4 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setCapsuleOpen((v) => !v);
                }}
                className="rounded-full border border-[#e5c17b]/60 bg-[#e5c17b]/15 px-6 py-2.5 font-tech text-xs tracking-widest text-[#e5c17b] uppercase"
              >
                {capsuleOpen ? 'Seal Capsule' : 'Unlock Digital Invitation'}
              </button>
              <button
                type="button"
                onClick={() => setShowConventionalInvite((v) => !v)}
                className="rounded-full border border-white/20 px-5 py-2.5 font-tech text-xs tracking-widest text-[#d8e4f8] uppercase"
              >
                <FileText className="mr-1.5 inline h-3.5 w-3.5" />
                {showConventionalInvite ? 'Hide Conventional Card' : 'View Conventional Invitation'}
              </button>
            </div>

            {(capsuleOpen || showConventionalInvite) && (
              <div className="glass-gold mt-6 rounded-2xl p-6 text-center">
                <p className="font-tech text-[11px] tracking-[0.3em] text-[#e5c17b] uppercase">
                  Together with their families
                </p>
                <h4 className="font-display mt-3 text-2xl text-white sm:text-3xl">
                  {weddingConfig.couple.partnerA.name} &amp; {weddingConfig.couple.partnerB.name}
                </h4>
                <p className="font-serif-luxury mt-2 text-lg italic text-[#d8e4f8]">
                  Cordially invite you to celebrate their union
                </p>
                <div className="mt-4 space-y-1 text-sm text-[#f5f7fc]/90">
                  <p>{weddingConfig.displayDate} • {weddingConfig.displayTime}</p>
                  <p className="text-[#e5c17b]">{weddingConfig.realVenue.name}</p>
                  <p className="text-xs text-[#d8e4f8]/70">{weddingConfig.realVenue.address}</p>
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'pass' && (
          <div className="glass-gold rounded-2xl p-6">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div className="space-y-3">
                <p className="font-tech text-[11px] tracking-[0.25em] text-[#e5c17b] uppercase">
                  💍 Digital Guest Pass // Personalize &amp; Save
                </p>
                <h3 className="font-display text-2xl text-white">
                  {weddingConfig.couple.partnerA.name} &amp; {weddingConfig.couple.partnerB.name}
                </h3>
                <p className="text-xs text-[#d8e4f8]/80">
                  {weddingConfig.displayDate} • {weddingConfig.realVenue.name}
                </p>
                <div className="pt-2">
                  <label className="block font-tech text-[10px] tracking-widest text-[#e5c17b] uppercase">
                    Your Name on Pass
                  </label>
                  <input
                    type="text"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    maxLength={40}
                    className="mt-1 w-full max-w-xs rounded-lg border border-white/20 bg-black/40 px-3 py-2 text-sm text-white focus:border-[#00e5ff] focus:outline-none"
                  />
                </div>
              </div>

              <div className="glass-panel rounded-2xl border border-[#e5c17b]/40 p-5 text-left md:min-w-[260px]">
                <p className="font-tech text-[10px] tracking-[0.22em] text-[#e5c17b] uppercase">
                  PASS ID: {passId}
                </p>
                <p className="font-display mt-2 text-lg text-white">{guestName || 'Honored Guest'}</p>
                <p className="mt-1 text-xs text-[#d8e4f8]/70">All Metaverse &amp; Celebration Worlds</p>
                <button
                  type="button"
                  onClick={handleDownloadPass}
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#e5c17b] px-4 py-2 font-tech text-xs font-semibold tracking-widest text-[#03050a] uppercase transition hover:bg-[#f0d192]"
                >
                  <Download className="h-3.5 w-3.5" />
                  Save Digital Pass
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'countdown' && (
          <div className="glass-panel rounded-2xl p-6 text-center">
            <p className="font-tech text-xs tracking-[0.28em] text-[#e5c17b] uppercase">
              Synchronized to {weddingConfig.displayDate} • {weddingConfig.timezoneLabel}
            </p>
            {countdown.completed ? (
              <h3 className="font-display mt-4 text-3xl text-[#e5c17b]">
                Two Universes Have Merged — Celebration Complete
              </h3>
            ) : (
              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  { label: 'Days', val: countdown.days },
                  { label: 'Hours', val: countdown.hours },
                  { label: 'Minutes', val: countdown.minutes },
                  { label: 'Seconds', val: countdown.seconds },
                ].map((unit) => (
                  <div key={unit.label} className="glass-gold rounded-2xl py-4">
                    <p className="font-display text-3xl text-white sm:text-4xl">
                      {String(unit.val).padStart(2, '0')}
                    </p>
                    <p className="font-tech mt-1 text-[10px] tracking-[0.25em] text-[#e5c17b] uppercase">
                      {unit.label}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
