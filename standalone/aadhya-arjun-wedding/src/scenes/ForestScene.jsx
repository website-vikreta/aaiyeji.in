import { Component, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import CameraController from "./CameraController";

class WebGLBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

function ThreeFireflies({ count = 75 }) {
  const ref = useRef(null);

  const { positions, phases, speeds } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const phs = new Float32Array(count);
    const spd = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 14;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 8;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 6;
      phs[i] = Math.random() * Math.PI * 2;
      spd[i] = 0.2 + Math.random() * 0.35;
    }
    return { positions: pos, phases: phs, speeds: spd };
  }, [count]);

  const geometry = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return g;
  }, [positions]);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime();
    const arr = ref.current.geometry.attributes.position.array;
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      arr[i3] += Math.sin(t * speeds[i] + phases[i]) * 0.0028;
      arr[i3 + 1] += Math.cos(t * speeds[i] * 0.8 + phases[i]) * 0.0024;
    }
    ref.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={ref} geometry={geometry}>
      <pointsMaterial
        color="#E9C77B"
        size={0.075}
        transparent
        opacity={0.78}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export default function ForestScene() {
  return (
    <WebGLBoundary>
      <div
        className="pointer-events-none fixed inset-0 z-10 opacity-85"
        aria-hidden="true"
      >
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 6], fov: 46 }}
          gl={{ alpha: true, antialias: false, powerPreference: "low-power" }}
        >
          <fogExp2 attach="fog" args={["#10291F", 0.055]} />
          <ambientLight intensity={0.45} color="#A9B8A4" />
          <directionalLight position={[4, 6, 3]} intensity={0.8} color="#C6A66B" />
          <CameraController />
          <ThreeFireflies count={75} />
        </Canvas>
      </div>
    </WebGLBoundary>
  );
}
