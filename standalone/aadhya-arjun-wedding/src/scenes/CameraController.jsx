import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function CameraController() {
  useFrame(({ camera, pointer, clock }) => {
    const t = clock.getElapsedTime();
    const targetX = pointer.x * 0.35 + Math.sin(t * 0.25) * 0.08;
    const targetY = pointer.y * 0.2 + Math.cos(t * 0.2) * 0.06;

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, 0.04);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, 0.04);
    camera.lookAt(0, 0, 0);
  });

  return null;
}
