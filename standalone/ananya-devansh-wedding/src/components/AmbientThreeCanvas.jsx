import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function GoldenDustField({ count = 90 }) {
  const pointsRef = useRef(null);

  const { positions, speeds, phases } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const spd = new Float32Array(count);
    const phs = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 14;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 9;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 5;
      spd[i] = 0.12 + Math.random() * 0.25;
      phs[i] = Math.random() * Math.PI * 2;
    }
    return { positions: pos, speeds: spd, phases: phs };
  }, [count]);

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return geo;
  }, [positions]);

  useFrame(({ clock, pointer }) => {
    if (!pointsRef.current) return;
    const t = clock.getElapsedTime();
    const attr = pointsRef.current.geometry.attributes.position;

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      let y = attr.array[i3 + 1] + speeds[i] * 0.008;
      if (y > 4.6) y = -4.6;
      attr.array[i3 + 1] = y;
      attr.array[i3] += Math.sin(t * 0.45 + phases[i]) * 0.0018;
    }
    attr.needsUpdate = true;

    // Gentle 3D camera-like parallax response to mouse
    pointsRef.current.rotation.y = THREE.MathUtils.lerp(
      pointsRef.current.rotation.y,
      pointer.x * 0.08,
      0.04
    );
    pointsRef.current.rotation.x = THREE.MathUtils.lerp(
      pointsRef.current.rotation.x,
      -pointer.y * 0.05,
      0.04
    );
  });

  return (
    <points ref={pointsRef} geometry={geometry}>
      <pointsMaterial
        color="#B99A65"
        size={0.055}
        transparent
        opacity={0.55}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export default function AmbientThreeCanvas() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-20 opacity-75"
      aria-hidden="true"
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 5.5], fov: 48 }}
        gl={{ alpha: true, antialias: false, powerPreference: "low-power" }}
      >
        <GoldenDustField count={85} />
      </Canvas>
    </div>
  );
}
