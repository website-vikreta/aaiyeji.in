import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import {
  createCourtyardFloorTexture,
  createFabricBumpMap,
  createFabricTexture,
  createSandstoneBumpMap,
  createSandstoneTexture,
  createSoftGlowTexture,
  createTileBandTexture,
  createWoodBumpMap,
  createWoodDoorTexture,
} from './fortTextures';

/**
 * Interactive 3D Gwalior Fort & Man Mandir Palace Entrance Viewer.
 * - Lives cleanly inside the Hero viewing area (never hijacks page scrolling).
 * - Horizontal drag (mouse or touch, `touch-action: pan-y`) gently orbits the camera
 *   around the royal entrance with smooth damping and sensible rotation limits.
 * - Natural vertical page scroll gently opens the heavy carved teak palace doors.
 * - Golden-hour directional lighting, real sandstone & wood bump maps, and reflecting pool.
 */
export default function PalaceHeroScene({ language = 'en' }) {
  const hostRef = useRef(null);
  const [fallback, setFallback] = useState(false);
  const [hasDragged, setHasDragged] = useState(false);

  useEffect(() => {
    const container = hostRef.current;
    if (!container) return undefined;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setFallback(true);
      return undefined;
    }

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
      });
    } catch {
      setFallback(true);
      return undefined;
    }

    const isMobile = window.innerWidth < 768;
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isMobile;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#2d1b1e');
    scene.fog = new THREE.FogExp2('#523228', 0.0082);

    const camera = new THREE.PerspectiveCamera(isMobile ? 54 : 44, width / height, 0.5, 240);

    // ------------------------------------------------------------------
    // WARM GOLDEN-HOUR SKY DOME
    // ------------------------------------------------------------------
    const skyMat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: {
        topColor: { value: new THREE.Color('#242748') },
        midColor: { value: new THREE.Color('#9c5646') },
        horizonColor: { value: new THREE.Color('#f0b97a') },
      },
      vertexShader: `
        varying vec3 vWorldPos;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        uniform vec3 topColor;
        uniform vec3 midColor;
        uniform vec3 horizonColor;
        varying vec3 vWorldPos;
        void main() {
          float h = normalize(vWorldPos).y;
          vec3 col = mix(horizonColor, midColor, smoothstep(0.0, 0.3, max(h, 0.0)));
          col = mix(col, topColor, smoothstep(0.26, 0.78, max(h, 0.0)));
          gl_FragColor = vec4(col, 1.0);
        }
      `,
    });
    scene.add(new THREE.Mesh(new THREE.SphereGeometry(170, 28, 18), skyMat));

    // Low golden sun disc
    const sunDisc = new THREE.Mesh(
      new THREE.CircleGeometry(13, 32),
      new THREE.MeshBasicMaterial({ color: '#ffe5aa', fog: false })
    );
    sunDisc.position.set(-42, 28, -95);
    sunDisc.lookAt(0, 8, 0);
    scene.add(sunDisc);

    // ------------------------------------------------------------------
    // REALISTIC GOLDEN-HOUR ARCHITECTURAL LIGHTING
    // ------------------------------------------------------------------
    scene.add(new THREE.HemisphereLight('#ffe5c2', '#4c2c1e', 1.05));

    const sunLight = new THREE.DirectionalLight('#ffd18c', 2.45);
    sunLight.position.set(-28, 34, 32);
    if (!isMobile) {
      sunLight.castShadow = true;
      sunLight.shadow.mapSize.set(1024, 1024);
      const d = 38;
      sunLight.shadow.camera.left = -d;
      sunLight.shadow.camera.right = d;
      sunLight.shadow.camera.top = d;
      sunLight.shadow.camera.bottom = -d;
    }
    scene.add(sunLight);

    const fillLight = new THREE.DirectionalLight('#7ea8c4', 0.55);
    fillLight.position.set(32, 18, -22);
    scene.add(fillLight);

    const archGlow = new THREE.PointLight('#ffbd68', 18, 28, 1.4);
    archGlow.position.set(0, 6.2, 8);
    scene.add(archGlow);

    // ------------------------------------------------------------------
    // REALISTIC PBR MATERIALS
    // ------------------------------------------------------------------
    const sandstoneBump = createSandstoneBumpMap();
    const woodBump = createWoodBumpMap();
    const fabricBump = createFabricBumpMap();
    const sandstoneTex = createSandstoneTexture('#d3a571', '#aa7c4b');
    const darkStoneTex = createSandstoneTexture('#a6784e', '#785232');
    const floorTex = createCourtyardFloorTexture();
    const tileTex = createTileBandTexture();
    const woodTex = createWoodDoorTexture();
    const maroonTex = createFabricTexture('#762b35', '#4f1820');
    const glowTex = createSoftGlowTexture();

    const sandstoneMat = new THREE.MeshStandardMaterial({
      map: sandstoneTex,
      bumpMap: sandstoneBump,
      bumpScale: 0.09,
      roughness: 0.87,
      metalness: 0.03,
    });
    const darkStoneMat = new THREE.MeshStandardMaterial({
      map: darkStoneTex,
      bumpMap: sandstoneBump,
      bumpScale: 0.11,
      roughness: 0.91,
      metalness: 0.04,
    });
    const floorMat = new THREE.MeshStandardMaterial({
      map: floorTex,
      bumpMap: sandstoneBump,
      bumpScale: 0.06,
      roughness: 0.86,
      metalness: 0.04,
    });
    const tileBandMat = new THREE.MeshStandardMaterial({
      map: tileTex,
      roughness: 0.35,
      metalness: 0.18,
    });
    const goldMat = new THREE.MeshStandardMaterial({
      color: '#cfa652',
      roughness: 0.28,
      metalness: 0.82,
      emissive: '#342006',
      emissiveIntensity: 0.2,
    });
    const brassMat = new THREE.MeshStandardMaterial({
      color: '#a6823c',
      roughness: 0.42,
      metalness: 0.72,
    });
    const woodDoorMat = new THREE.MeshStandardMaterial({
      map: woodTex,
      bumpMap: woodBump,
      bumpScale: 0.12,
      roughness: 0.78,
      metalness: 0.08,
    });
    const maroonMat = new THREE.MeshStandardMaterial({
      map: maroonTex,
      bumpMap: fabricBump,
      bumpScale: 0.05,
      roughness: 0.82,
      side: THREE.DoubleSide,
    });
    const lanternMat = new THREE.MeshBasicMaterial({ color: '#ffe49e' });

    // Subtle animated reflecting water inside the courtyard
    const waterUniforms = { uTime: { value: 0 } };
    const waterMat = new THREE.ShaderMaterial({
      uniforms: waterUniforms,
      vertexShader: `
        uniform float uTime;
        varying vec2 vUv;
        varying float vW;
        void main() {
          vUv = uv;
          vec3 p = position;
          float w = sin(p.x * 1.4 + uTime * 0.8) * 0.02 + cos(p.y * 1.8 - uTime * 0.6) * 0.015;
          p.z += w;
          vW = w;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uTime;
        varying vec2 vUv;
        varying float vW;
        void main() {
          vec3 deep = vec3(0.08, 0.18, 0.22);
          vec3 shallow = vec3(0.16, 0.35, 0.40);
          vec3 goldReflect = vec3(0.92, 0.70, 0.42);
          float d = length(vUv - vec2(0.5)) * 2.0;
          vec3 c = mix(deep, shallow, smoothstep(0.1, 0.95, d));
          float glint = smoothstep(0.76, 0.96, sin(vUv.x * 22.0 + uTime * 0.8) * cos(vUv.y * 18.0 - uTime * 0.6) * 0.5 + 0.5) * 0.18;
          c = mix(c, goldReflect, clamp(0.24 + vW * 3.5, 0.1, 0.48)) + vec3(1.0, 0.92, 0.72) * glint;
          gl_FragColor = vec4(c, 0.94);
        }
      `,
      transparent: true,
    });

    const banners = [];
    function createChhatri(radius = 2.3, pillarH = 3.0) {
      const g = new THREE.Group();
      const base = new THREE.Mesh(
        new THREE.CylinderGeometry(radius * 1.12, radius * 1.18, 0.65, 8),
        darkStoneMat
      );
      base.position.y = 0.325;
      g.add(base);

      const pGeo = new THREE.CylinderGeometry(0.17, 0.21, pillarH, 8);
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const p = new THREE.Mesh(pGeo, sandstoneMat);
        p.position.set(Math.cos(a) * radius * 0.85, 0.65 + pillarH / 2, Math.sin(a) * radius * 0.85);
        g.add(p);
      }

      const eave = new THREE.Mesh(
        new THREE.CylinderGeometry(radius * 1.02, radius * 1.32, 0.42, 8),
        darkStoneMat
      );
      eave.position.y = 0.65 + pillarH + 0.1;
      g.add(eave);

      const dome = new THREE.Mesh(
        new THREE.SphereGeometry(radius * 0.92, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.58),
        sandstoneMat
      );
      dome.scale.set(1, 1.08, 1);
      dome.position.y = 0.65 + pillarH + 0.25;
      g.add(dome);

      const finial = new THREE.Mesh(new THREE.ConeGeometry(0.22, 1.25, 8), goldMat);
      finial.position.y = 0.65 + pillarH + radius * 1.05 + 0.6;
      g.add(finial);

      const lantern = new THREE.Mesh(new THREE.OctahedronGeometry(0.26, 0), lanternMat);
      lantern.position.y = 0.65 + pillarH * 0.62;
      g.add(lantern);

      const flag = new THREE.Mesh(new THREE.PlaneGeometry(1.05, 0.46, 5, 1), maroonMat);
      flag.position.set(0.55, 0.65 + pillarH + radius * 1.05 + 0.88, 0);
      g.add(flag);
      banners.push(flag);
      return g;
    }

    function createBastion(radius = 3.2, height = 15.8) {
      const g = new THREE.Group();
      const body = new THREE.Mesh(
        new THREE.CylinderGeometry(radius * 0.94, radius * 1.08, height, 18),
        sandstoneMat
      );
      body.position.y = height / 2;
      body.castShadow = !isMobile;
      body.receiveShadow = true;
      g.add(body);

      [height * 0.34, height * 0.66, height * 0.88].forEach((y) => {
        const band = new THREE.Mesh(
          new THREE.CylinderGeometry(radius * 1.02, radius * 1.02, 1.0, 18),
          tileBandMat
        );
        band.position.y = y;
        g.add(band);
      });

      const cornice = new THREE.Mesh(
        new THREE.CylinderGeometry(radius * 1.14, radius, 0.72, 18),
        darkStoneMat
      );
      cornice.position.y = height - 0.1;
      g.add(cornice);

      const chhatri = createChhatri(radius * 0.62, 2.6);
      chhatri.position.y = height + 0.22;
      g.add(chhatri);
      return g;
    }

    // ------------------------------------------------------------------
    // GWALIOR FORT ENTRANCE, COURTYARD & BASTIONS
    // ------------------------------------------------------------------
    const plateau = new THREE.Mesh(new THREE.CylinderGeometry(64, 82, 16, 28), darkStoneMat);
    plateau.position.y = -8;
    scene.add(plateau);

    const floor = new THREE.Mesh(new THREE.PlaneGeometry(86, 86), floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = 0.02;
    floor.receiveShadow = true;
    scene.add(floor);

    const approach = new THREE.Mesh(new THREE.BoxGeometry(10.4, 0.28, 34), darkStoneMat);
    approach.position.set(0, 0.12, 26);
    scene.add(approach);

    [-5.05, 5.05].forEach((x) => {
      const curb = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.58, 34), goldMat);
      curb.position.set(x, 0.3, 26);
      scene.add(curb);
    });

    const gateZ = 10;
    const wallH = 14.0;
    [-11.2, 11.2].forEach((x) => {
      const wall = new THREE.Mesh(new THREE.BoxGeometry(13.2, wallH, 3.2), sandstoneMat);
      wall.position.set(x, wallH / 2, gateZ);
      wall.castShadow = !isMobile;
      wall.receiveShadow = true;
      scene.add(wall);

      [5.8, 10.8].forEach((by) => {
        const band = new THREE.Mesh(new THREE.BoxGeometry(13.35, 1.2, 3.35), tileBandMat);
        band.position.set(x, by, gateZ);
        scene.add(band);
      });

      // Ornate jharokha balcony
      const jharokha = new THREE.Group();
      jharokha.add(new THREE.Mesh(new THREE.BoxGeometry(3.0, 2.7, 1.6), darkStoneMat));
      const jRoof = new THREE.Mesh(new THREE.ConeGeometry(2.5, 1.35, 4), sandstoneMat);
      jRoof.rotation.y = Math.PI / 4;
      jRoof.position.y = 1.95;
      const jGlow = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.7), lanternMat);
      jGlow.position.set(0, -0.1, 0.82);
      jharokha.add(jRoof, jGlow);
      jharokha.position.set(x, 8.2, gateZ + 1.85);
      scene.add(jharokha);

      for (let mx = -5.2; mx <= 5.2; mx += 2.1) {
        const merlon = new THREE.Mesh(new THREE.BoxGeometry(1.05, 1.45, 0.95), darkStoneMat);
        merlon.position.set(x + mx, wallH + 0.72, gateZ);
        scene.add(merlon);
      }
    });

    const archHeader = new THREE.Mesh(new THREE.BoxGeometry(10.2, 5.0, 3.4), sandstoneMat);
    archHeader.position.set(0, 11.5, gateZ);
    scene.add(archHeader);

    const archBand = new THREE.Mesh(new THREE.BoxGeometry(10.4, 1.15, 3.55), tileBandMat);
    archBand.position.set(0, 12.2, gateZ);
    scene.add(archBand);

    const gateChhatri = createChhatri(2.5, 2.9);
    gateChhatri.position.set(0, 14.0, gateZ);
    scene.add(gateChhatri);

    // Fluted Gwalior Fort Bastions
    [
      [-19.2, gateZ + 0.5, 3.3, 16.0],
      [19.2, gateZ + 0.5, 3.3, 16.0],
      [-23, -12, 3.0, 15.0],
      [23, -12, 3.0, 15.0],
    ].forEach(([x, z, r, h]) => {
      const b = createBastion(r, h);
      b.position.set(x, 0, z);
      scene.add(b);
    });

    // Heavy teak wood doors (gently open as visitor scrolls down from top)
    const doorH = 8.9;
    const doorW = 4.55;
    const leftDoor = new THREE.Group();
    leftDoor.position.set(-doorW, 0, gateZ + 0.25);
    const rightDoor = new THREE.Group();
    rightDoor.position.set(doorW, 0, gateZ + 0.25);

    function makeLeaf(isLeft) {
      const g = new THREE.Group();
      const slab = new THREE.Mesh(new THREE.BoxGeometry(doorW - 0.05, doorH, 0.5), woodDoorMat);
      slab.position.set(isLeft ? doorW / 2 : -doorW / 2, doorH / 2, 0);
      g.add(slab);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.4, 0.08, 10, 20), brassMat);
      ring.position.set(isLeft ? doorW - 0.85 : -(doorW - 0.85), 4.0, 0.32);
      g.add(ring);
      return g;
    }
    leftDoor.add(makeLeaf(true));
    rightDoor.add(makeLeaf(false));
    scene.add(leftDoor, rightDoor);

    // Inner courtyard glimpse behind the doors: reflecting pool + warm palace facade
    const poolFrame = new THREE.Mesh(new THREE.BoxGeometry(10.0, 0.36, 11.0), darkStoneMat);
    poolFrame.position.set(0, 0.18, -1.5);
    scene.add(poolFrame);

    const water = new THREE.Mesh(new THREE.PlaneGeometry(9.0, 10.0, 24, 24), waterMat);
    water.rotation.x = -Math.PI / 2;
    water.position.set(0, 0.4, -1.5);
    scene.add(water);

    const rearHall = new THREE.Mesh(new THREE.BoxGeometry(36, 13.5, 4.0), sandstoneMat);
    rearHall.position.set(0, 6.75, -16);
    scene.add(rearHall);

    const rearBand = new THREE.Mesh(new THREE.BoxGeometry(36.2, 1.1, 4.2), tileBandMat);
    rearBand.position.set(0, 9.8, -16);
    scene.add(rearBand);

    [-9, 0, 9].forEach((x, i) => {
      const c = createChhatri(i === 1 ? 2.8 : 2.0, i === 1 ? 3.2 : 2.4);
      c.position.set(x, 13.5, -16);
      scene.add(c);
    });

    // Subtle sunlit dust motes
    const pCount = isMobile ? 70 : 140;
    const pArr = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i++) {
      pArr[i * 3] = (Math.random() - 0.5) * 44;
      pArr[i * 3 + 1] = Math.random() * 20 + 1;
      pArr[i * 3 + 2] = (Math.random() - 0.5) * 44 + 8;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pArr, 3));
    const particles = new THREE.Points(
      pGeo,
      new THREE.PointsMaterial({
        map: glowTex,
        color: '#ffe099',
        size: isMobile ? 0.55 : 0.46,
        transparent: true,
        opacity: 0.72,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    scene.add(particles);

    // ------------------------------------------------------------------
    // INTUITIVE HORIZONTAL DRAG-TO-EXPLORE (ZERO VERTICAL SCROLL CONFLICT!)
    // ------------------------------------------------------------------
    let targetYaw = 0;
    let currentYaw = 0;
    let targetPitch = 0;
    let currentPitch = 0;
    let isDragging = false;
    let startX = 0;
    let startY = 0;
    let lastX = 0;
    let lastY = 0;
    let dragIntent = null; // 'horizontal' | 'vertical' | null

    const onPointerDown = (e) => {
      isDragging = true;
      startX = lastX = e.clientX;
      startY = lastY = e.clientY;
      dragIntent = null;
    };

    const onPointerMove = (e) => {
      if (!isDragging) return;
      const dxTotal = Math.abs(e.clientX - startX);
      const dyTotal = Math.abs(e.clientY - startY);

      if (!dragIntent && (dxTotal > 6 || dyTotal > 6)) {
        dragIntent = dxTotal >= dyTotal ? 'horizontal' : 'vertical';
        if (dragIntent === 'horizontal') {
          setHasDragged(true);
        }
      }

      if (dragIntent === 'horizontal') {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        targetYaw = THREE.MathUtils.clamp(targetYaw - dx * 0.0045, -0.58, 0.58);
        targetPitch = THREE.MathUtils.clamp(targetPitch + dy * 0.0018, -0.14, 0.16);
      }

      lastX = e.clientX;
      lastY = e.clientY;
    };

    const onPointerUp = () => {
      isDragging = false;
      dragIntent = null;
    };

    const dom = renderer.domElement;
    dom.style.touchAction = 'pan-y';
    dom.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);

    // Natural scroll-linked door opening as user scrolls down from top
    let doorTarget = 0.22; // Slightly welcoming ajar at load
    let doorCurrent = 0.22;
    const onScroll = () => {
      const heroH = Math.max(container.clientHeight, 360);
      const scrollRatio = THREE.MathUtils.clamp(window.scrollY / (heroH * 0.65), 0, 1);
      doorTarget = 0.22 + scrollRatio * 1.28;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const onResize = () => {
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.fov = window.innerWidth < 768 ? 54 : 44;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    // ------------------------------------------------------------------
    // CALM ANIMATION LOOP
    // ------------------------------------------------------------------
    const clock = new THREE.Clock();
    let rafId;
    const focusPoint = new THREE.Vector3(0, 7.2, gateZ);

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();
      waterUniforms.uTime.value = elapsed;

      currentYaw += (targetYaw - currentYaw) * 0.07;
      currentPitch += (targetPitch - currentPitch) * 0.07;
      doorCurrent += (doorTarget - doorCurrent) * 0.07;

      leftDoor.rotation.y = -doorCurrent;
      rightDoor.rotation.y = doorCurrent;

      // Gentle orbit around the grand palace entrance
      const radius = window.innerWidth < 768 ? 31.5 : 27.5;
      const idleSway = Math.sin(elapsed * 0.25) * 0.04;
      const yaw = currentYaw + idleSway;
      const baseY = window.innerWidth < 768 ? 7.4 : 6.8;

      camera.position.set(
        Math.sin(yaw) * radius,
        baseY + currentPitch * 7.5,
        gateZ + Math.cos(yaw) * radius
      );
      camera.lookAt(focusPoint);

      archGlow.intensity = 18 + Math.sin(elapsed * 3.2) * 1.6;
      banners.forEach((f, idx) => {
        f.rotation.y = Math.sin(elapsed * 1.8 + idx) * 0.18;
      });

      const posAttr = pGeo.getAttribute('position');
      for (let i = 0; i < pCount; i++) {
        let y = posAttr.getY(i) - 0.018;
        if (y < 0.8) y = 21;
        posAttr.setY(i, y);
      }
      posAttr.needsUpdate = true;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      dom.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          mats.forEach((m) => m.dispose());
        }
      });
      sandstoneBump.dispose();
      woodBump.dispose();
      fabricBump.dispose();
      sandstoneTex.dispose();
      darkStoneTex.dispose();
      floorTex.dispose();
      tileTex.dispose();
      woodTex.dispose();
      maroonTex.dispose();
      glowTex.dispose();
      renderer.dispose();
      if (dom.parentNode === container) container.removeChild(dom);
    };
  }, []);

  return (
    <div className="palace-viewer">
      {fallback ? (
        <img
          src={`${import.meta.env.BASE_URL}assets/backgrounds/gwalior-fort-hero.jpg`}
          alt="Gwalior Fort and Man Mandir Palace at golden hour"
          className="palace-viewer__fallback"
        />
      ) : (
        <div
          ref={hostRef}
          className="palace-viewer__canvas"
          role="region"
          aria-label={
            language === 'hi'
              ? 'ग्वालियर किले का इंटरैक्टिव 3D दृश्य — देखने के लिए बाएँ या दाएँ खींचें'
              : 'Interactive 3D view of Gwalior Fort — drag horizontally to explore'
          }
        />
      )}

      {!fallback && (
        <div
          className={`palace-viewer__hint ${hasDragged ? 'is-dismissed' : ''}`}
          aria-hidden="true"
        >
          <span>&#8596;</span>
          <span>{language === 'hi' ? 'देखने के लिए खींचें' : 'Drag to explore'}</span>
        </div>
      )}
    </div>
  );
}
