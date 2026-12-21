import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { WEDDING_DATA } from '../../data/weddingData';
import { interpolateStops } from './fortStops';
import {
  applyCoverUV,
  createCourtyardFloorTexture,
  createFabricBumpMap,
  createFabricTexture,
  createMandalaTexture,
  createPlaqueTexture,
  createSandstoneBumpMap,
  createSandstoneTexture,
  createSoftGlowTexture,
  createTileBandTexture,
  createWoodBumpMap,
  createWoodDoorTexture,
} from './fortTextures';

/**
 * Fully polished, Steadicam-smooth 3D Gwalior Fort & Man Mandir Palace:
 * - Centripetal Catmull-Rom spline camera (zero velocity kinks)
 * - Exact aspect-preserving portrait cover mapping (zero stretched faces)
 * - Zero Z-fighting or plaque/cutout/pool/mandap overlaps
 * - Live EN/HI Devanagari redraw of all 3D wall plaques & nameplates
 * - Soft radial glow sprites, twilight stars, animated GLSL courtyard water
 * - Zero 60fps React re-renders (progress bar updated via direct DOM ref)
 */
export default function GwaliorFortScene({
  language = 'en',
  progressBarRef,
  onStopChange,
  onRsvpVisibilityChange,
  onCueVisibilityChange,
  onFirstDrag,
}) {
  const containerRef = useRef(null);
  const plaqueUpdaterRef = useRef(null);
  const callbacksRef = useRef({
    onStopChange,
    onRsvpVisibilityChange,
    onCueVisibilityChange,
    onFirstDrag,
  });
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    callbacksRef.current = {
      onStopChange,
      onRsvpVisibilityChange,
      onCueVisibilityChange,
      onFirstDrag,
    };
  }, [onStopChange, onRsvpVisibilityChange, onCueVisibilityChange, onFirstDrag]);

  // Redraw 3D wall plaques smoothly whenever the user switches EN <-> हिंदी
  useEffect(() => {
    if (plaqueUpdaterRef.current) {
      plaqueUpdaterRef.current(language === 'hi');
    }
  }, [language]);

  useEffect(() => {
    const container = containerRef.current;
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
    const isHoverDevice = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.shadowMap.enabled = !isMobile;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#2c1c20');
    scene.fog = new THREE.FogExp2('#4b2e26', 0.0088);

    const camera = new THREE.PerspectiveCamera(
      isMobile ? 60 : 48,
      window.innerWidth / window.innerHeight,
      0.4,
      260
    );

    // ------------------------------------------------------------------
    // SKY DOME + TWILIGHT STARS
    // ------------------------------------------------------------------
    const skyMat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: {
        topColor: { value: new THREE.Color('#1e1c38') },
        midColor: { value: new THREE.Color('#8a4b43') },
        horizonColor: { value: new THREE.Color('#e8ac6e') },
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
          vec3 col = mix(horizonColor, midColor, smoothstep(0.0, 0.28, max(h, 0.0)));
          col = mix(col, topColor, smoothstep(0.24, 0.78, max(h, 0.0)));
          gl_FragColor = vec4(col, 1.0);
        }
      `,
    });
    scene.add(new THREE.Mesh(new THREE.SphereGeometry(180, 32, 20), skyMat));

    const sunDisc = new THREE.Mesh(
      new THREE.CircleGeometry(14, 32),
      new THREE.MeshBasicMaterial({ color: '#ffdf9e', fog: false })
    );
    sunDisc.position.set(-46, 36, -120);
    sunDisc.lookAt(0, 10, 0);
    scene.add(sunDisc);

    // Subtle twilight stars high in the sky dome
    const starCount = isMobile ? 80 : 150;
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.random() * Math.PI * 0.34;
      const r = 155;
      starPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      starPositions[i * 3 + 1] = r * Math.cos(phi) + 12;
      starPositions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    const glowSpriteTex = createSoftGlowTexture();
    scene.add(
      new THREE.Points(
        starGeo,
        new THREE.PointsMaterial({
          map: glowSpriteTex,
          color: '#fff4d6',
          size: 1.9,
          transparent: true,
          opacity: 0.55,
          depthWrite: false,
          fog: false,
        })
      )
    );

    // ------------------------------------------------------------------
    // LIGHTING
    // ------------------------------------------------------------------
    scene.add(new THREE.HemisphereLight('#ffe0b8', '#4a2c20', 0.98));

    const sunLight = new THREE.DirectionalLight('#ffd08a', 2.15);
    sunLight.position.set(-34, 42, 26);
    if (!isMobile) {
      sunLight.castShadow = true;
      sunLight.shadow.mapSize.set(1024, 1024);
      const d = 48;
      sunLight.shadow.camera.left = -d;
      sunLight.shadow.camera.right = d;
      sunLight.shadow.camera.top = d;
      sunLight.shadow.camera.bottom = -d;
    }
    scene.add(sunLight);

    const rimLight = new THREE.DirectionalLight('#6c9cb8', 0.65);
    rimLight.position.set(35, 22, -45);
    scene.add(rimLight);

    // ------------------------------------------------------------------
    // REALISTIC PBR-STYLE MATERIALS & BUMP MAPS
    // ------------------------------------------------------------------
    const sandstoneBump = createSandstoneBumpMap();
    const woodBump = createWoodBumpMap();
    const fabricBump = createFabricBumpMap();
    const courtyardFloorTex = createCourtyardFloorTexture();
    const mandalaTex = createMandalaTexture();
    const sandstoneTex = createSandstoneTexture('#cfa26e', '#a87b4b');
    const darkStoneTex = createSandstoneTexture('#a2754c', '#775232');
    const tileBandTex = createTileBandTexture();
    const woodDoorTex = createWoodDoorTexture();
    const ivoryFabricTex = createFabricTexture('#fff4de', '#e5d4b2');
    const maroonFabricTex = createFabricTexture('#6f252f', '#4b141c');
    const loadedTextures = [];

    const sandstoneMat = new THREE.MeshStandardMaterial({
      map: sandstoneTex,
      bumpMap: sandstoneBump,
      bumpScale: 0.08,
      roughness: 0.88,
      metalness: 0.03,
    });
    const courtyardFloorMat = new THREE.MeshStandardMaterial({
      map: courtyardFloorTex,
      bumpMap: sandstoneBump,
      bumpScale: 0.06,
      roughness: 0.86,
      metalness: 0.04,
    });
    const darkStoneMat = new THREE.MeshStandardMaterial({
      map: darkStoneTex,
      bumpMap: sandstoneBump,
      bumpScale: 0.1,
      roughness: 0.92,
      metalness: 0.04,
    });
    const tileBandMat = new THREE.MeshStandardMaterial({
      map: tileBandTex,
      roughness: 0.36,
      metalness: 0.18,
    });
    const goldMat = new THREE.MeshStandardMaterial({
      color: '#cfa652',
      roughness: 0.28,
      metalness: 0.82,
      emissive: '#342006',
      emissiveIntensity: 0.22,
    });
    const antiqueBrassMat = new THREE.MeshStandardMaterial({
      color: '#a8843f',
      roughness: 0.42,
      metalness: 0.72,
      emissive: '#261704',
      emissiveIntensity: 0.16,
    });
    const mandalaMat = new THREE.MeshStandardMaterial({
      map: mandalaTex,
      roughness: 0.68,
      metalness: 0.16,
    });
    const ivoryFabricMat = new THREE.MeshStandardMaterial({
      map: ivoryFabricTex,
      bumpMap: fabricBump,
      bumpScale: 0.045,
      roughness: 0.84,
      metalness: 0.02,
    });
    const maroonFabricMat = new THREE.MeshStandardMaterial({
      map: maroonFabricTex,
      bumpMap: fabricBump,
      bumpScale: 0.055,
      roughness: 0.8,
      metalness: 0.05,
    });
    const emeraldMat = new THREE.MeshStandardMaterial({
      color: '#346342',
      roughness: 0.78,
    });
    const sageMat = new THREE.MeshStandardMaterial({
      color: '#5a7f61',
      roughness: 0.82,
    });
    const roseMat = new THREE.MeshStandardMaterial({
      color: '#c97b84',
      roughness: 0.72,
    });
    const mustardMat = new THREE.MeshStandardMaterial({
      color: '#d4ae50',
      roughness: 0.72,
    });
    const woodDoorMat = new THREE.MeshStandardMaterial({
      map: woodDoorTex,
      bumpMap: woodBump,
      bumpScale: 0.11,
      roughness: 0.78,
      metalness: 0.08,
    });
    const marigoldMat = new THREE.MeshStandardMaterial({
      color: '#eea41f',
      emissive: '#6e3a04',
      emissiveIntensity: 0.28,
      roughness: 0.72,
    });
    const saffronMat = new THREE.MeshStandardMaterial({
      color: '#e67e22',
      emissive: '#592804',
      emissiveIntensity: 0.24,
      roughness: 0.74,
    });
    const lanternGlowMat = new THREE.MeshBasicMaterial({ color: '#ffdf8e' });

    // Custom animated GLSL reflecting courtyard water shader
    const waterUniforms = {
      uTime: { value: 0 },
      uShallowColor: { value: new THREE.Color('#214f5c') },
      uDeepColor: { value: new THREE.Color('#0f262e') },
      uReflectColor: { value: new THREE.Color('#e8b26e') },
      uGlintColor: { value: new THREE.Color('#ffe8ad') },
    };
    const waterShaderMat = new THREE.ShaderMaterial({
      uniforms: waterUniforms,
      vertexShader: `
        uniform float uTime;
        varying vec2 vUv;
        varying float vWave;
        void main() {
          vUv = uv;
          vec3 pos = position;
          float w1 = sin(pos.x * 1.4 + uTime * 0.85) * 0.024;
          float w2 = cos(pos.y * 1.85 - uTime * 0.65) * 0.018;
          float w3 = sin((pos.x + pos.y) * 2.5 + uTime * 1.05) * 0.01;
          pos.z += w1 + w2 + w3;
          vWave = w1 + w2 + w3;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform vec3 uShallowColor;
        uniform vec3 uDeepColor;
        uniform vec3 uReflectColor;
        uniform vec3 uGlintColor;
        varying vec2 vUv;
        varying float vWave;
        void main() {
          float distCenter = length(vUv - vec2(0.5)) * 2.0;
          vec3 baseCol = mix(uDeepColor, uShallowColor, smoothstep(0.15, 0.98, distCenter));
          float ripple = sin(vUv.x * 24.0 + uTime * 0.85) * cos(vUv.y * 18.0 - uTime * 0.65);
          float fresnel = pow(1.0 - max(0.0, 0.55 - vWave * 2.0), 2.1);
          float glint = smoothstep(0.74, 0.96, ripple * 0.5 + 0.5) * 0.2;
          vec3 col = mix(baseCol, uReflectColor, clamp(fresnel * 0.44 + vWave * 2.4, 0.1, 0.54));
          col += uGlintColor * glint;
          gl_FragColor = vec4(col, 0.94);
        }
      `,
      transparent: true,
    });

    const banners = [];
    const diyaLights = [];
    const plaqueRegistry = [];

    function registerPlaque(faceMat, getOptions) {
      const entry = { faceMat, getOptions, currentTex: null };
      const redraw = (isHindi) => {
        const nextTex = createPlaqueTexture({ ...getOptions(isHindi), isHindi });
        if (entry.currentTex) entry.currentTex.dispose();
        entry.currentTex = nextTex;
        faceMat.map = nextTex;
        faceMat.needsUpdate = true;
      };
      redraw(language === 'hi');
      plaqueRegistry.push({ redraw, entry });
    }

    function createCarvedPillar(height = 8.4) {
      const g = new THREE.Group();
      const plinth = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.55, 1.15), darkStoneMat);
      plinth.position.y = 0.275;
      g.add(plinth);

      const baseRing = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.58, 0.55, 10), sandstoneMat);
      baseRing.position.y = 0.82;
      g.add(baseRing);

      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.42, height - 2.0, 12), sandstoneMat);
      shaft.position.y = 1.1 + (height - 2.0) / 2;
      g.add(shaft);

      const goldBand = new THREE.Mesh(new THREE.CylinderGeometry(0.41, 0.41, 0.22, 12), goldMat);
      goldBand.position.y = height - 1.35;
      g.add(goldBand);

      const capital = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.62, 1.12), darkStoneMat);
      capital.position.y = height - 0.62;
      g.add(capital);
      return g;
    }

    function createChhatri(radius = 2.4, pillarHeight = 3.2) {
      const g = new THREE.Group();
      const base = new THREE.Mesh(
        new THREE.CylinderGeometry(radius * 1.12, radius * 1.18, 0.7, 8),
        darkStoneMat
      );
      base.position.y = 0.35;
      g.add(base);

      const pillarGeo = new THREE.CylinderGeometry(0.18, 0.22, pillarHeight, 8);
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const p = new THREE.Mesh(pillarGeo, sandstoneMat);
        p.position.set(
          Math.cos(a) * radius * 0.85,
          0.7 + pillarHeight / 2,
          Math.sin(a) * radius * 0.85
        );
        g.add(p);
      }

      const eave = new THREE.Mesh(
        new THREE.CylinderGeometry(radius * 1.02, radius * 1.32, 0.45, 8),
        darkStoneMat
      );
      eave.position.y = 0.7 + pillarHeight + 0.1;
      g.add(eave);

      const dome = new THREE.Mesh(
        new THREE.SphereGeometry(radius * 0.92, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.58),
        sandstoneMat
      );
      dome.scale.set(1, 1.08, 1);
      dome.position.y = 0.7 + pillarHeight + 0.25;
      g.add(dome);

      const finial = new THREE.Mesh(new THREE.ConeGeometry(0.24, 1.35, 8), goldMat);
      finial.position.y = 0.7 + pillarHeight + radius * 1.05 + 0.65;
      g.add(finial);

      const orb = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 10), goldMat);
      orb.position.y = 0.7 + pillarHeight + radius * 1.05 + 0.1;
      g.add(orb);

      const lantern = new THREE.Mesh(new THREE.OctahedronGeometry(0.28, 0), lanternGlowMat);
      lantern.position.y = 0.7 + pillarHeight * 0.62;
      g.add(lantern);

      const flag = new THREE.Mesh(
        new THREE.PlaneGeometry(1.1, 0.48, 6, 1),
        new THREE.MeshStandardMaterial({
          color: '#762b35',
          side: THREE.DoubleSide,
          roughness: 0.78,
        })
      );
      flag.position.set(0.55, 0.7 + pillarHeight + radius * 1.05 + 0.95, 0);
      g.add(flag);
      banners.push(flag);
      return g;
    }

    function createBastionTower(radius = 3.2, height = 16) {
      const g = new THREE.Group();
      const body = new THREE.Mesh(
        new THREE.CylinderGeometry(radius * 0.94, radius * 1.08, height, 18),
        sandstoneMat
      );
      body.position.y = height / 2;
      g.add(body);

      [height * 0.34, height * 0.66, height * 0.88].forEach((y) => {
        const band = new THREE.Mesh(
          new THREE.CylinderGeometry(radius * 1.02, radius * 1.02, 1.05, 18),
          tileBandMat
        );
        band.position.y = y;
        g.add(band);
      });

      const cornice = new THREE.Mesh(
        new THREE.CylinderGeometry(radius * 1.14, radius * 1.0, 0.75, 18),
        darkStoneMat
      );
      cornice.position.y = height - 0.1;
      g.add(cornice);

      const chhatri = createChhatri(radius * 0.62, 2.7);
      chhatri.position.y = height + 0.25;
      g.add(chhatri);
      return g;
    }

    function mountPlaque(getOptions, width3d, height3d, pos, rotY = 0, rotX = 0) {
      const frame = new THREE.Group();
      const backing = new THREE.Mesh(
        new THREE.BoxGeometry(width3d + 0.42, height3d + 0.42, 0.24),
        goldMat
      );
      frame.add(backing);

      const initialOpts = getOptions(language === 'hi');
      const faceMat = new THREE.MeshStandardMaterial({
        roughness: 0.45,
        metalness: 0.04,
        emissive: initialOpts.darkTheme ? '#281512' : '#241a10',
        emissiveIntensity: 0.22,
      });
      registerPlaque(faceMat, getOptions);

      const face = new THREE.Mesh(new THREE.PlaneGeometry(width3d, height3d), faceMat);
      face.position.z = 0.14;
      frame.add(face);

      frame.position.set(pos[0], pos[1], pos[2]);
      frame.rotation.y = rotY;
      frame.rotation.x = rotX;
      scene.add(frame);
      return frame;
    }

    // ------------------------------------------------------------------
    // 1. CLIFF PLATEAU, COURTYARD & APPROACH RAMP
    // ------------------------------------------------------------------
    const cliffPlateau = new THREE.Mesh(
      new THREE.CylinderGeometry(68, 86, 18, 28),
      darkStoneMat
    );
    cliffPlateau.position.y = -9;
    scene.add(cliffPlateau);

    const floor = new THREE.Mesh(new THREE.PlaneGeometry(92, 92), courtyardFloorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = 0.02;
    scene.add(floor);

    const approach = new THREE.Mesh(new THREE.BoxGeometry(10.5, 0.3, 38), darkStoneMat);
    approach.position.set(0, 0.1, 35);
    scene.add(approach);

    [-5.1, 5.1].forEach((x) => {
      const curb = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.65, 38), goldMat);
      curb.position.set(x, 0.35, 35);
      scene.add(curb);
    });

    // ------------------------------------------------------------------
    // 2. GRAND PALACE ENTRANCE + HEAVY REALISTIC WOODEN DOORS
    // ------------------------------------------------------------------
    const frontZ = 18;
    const wallHeight = 14.5;

    [-11.5, 11.5].forEach((x) => {
      const wall = new THREE.Mesh(new THREE.BoxGeometry(13.5, wallHeight, 3.2), sandstoneMat);
      wall.position.set(x, wallHeight / 2, frontZ);
      scene.add(wall);

      [6.2, 11.2].forEach((by) => {
        const band = new THREE.Mesh(new THREE.BoxGeometry(13.6, 1.25, 3.35), tileBandMat);
        band.position.set(x, by, frontZ);
        scene.add(band);
      });

      const jharokha = new THREE.Group();
      jharokha.add(new THREE.Mesh(new THREE.BoxGeometry(3.2, 2.8, 1.6), darkStoneMat));
      const jRoof = new THREE.Mesh(new THREE.ConeGeometry(2.6, 1.4, 4), sandstoneMat);
      jRoof.rotation.y = Math.PI / 4;
      jRoof.position.y = 2.0;
      const jGlow = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.8), lanternGlowMat);
      jGlow.position.set(0, -0.1, 0.82);
      jharokha.add(jRoof, jGlow);
      jharokha.position.set(x, 8.6, frontZ + 1.9);
      scene.add(jharokha);

      for (let mx = -5.5; mx <= 5.5; mx += 2.2) {
        const merlon = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.5, 1.0), darkStoneMat);
        merlon.position.set(x + mx, wallHeight + 0.75, frontZ);
        scene.add(merlon);
      }
    });

    const archHeader = new THREE.Mesh(new THREE.BoxGeometry(10.5, 5.2, 3.4), sandstoneMat);
    archHeader.position.set(0, 12.1, frontZ);
    scene.add(archHeader);

    const gateChhatri = createChhatri(2.6, 3.0);
    gateChhatri.position.set(0, 14.6, frontZ);
    scene.add(gateChhatri);

    mountPlaque(
      (isHi) => ({
        kicker: isHi ? 'हमारे परिवारों के आशीर्वाद से' : 'With the blessings of our families',
        title: isHi ? 'साक्षी एवं निखिल' : 'SAKSHI & NIKHIL',
        lines: [
          {
            text: isHi
              ? 'आपको अपने विवाह समारोह में सादर आमंत्रित करते हैं'
              : 'Invite you to celebrate their wedding',
          },
          {
            text: isHi
              ? '27 जनवरी 2027 · ग्वालियर, मध्य प्रदेश'
              : '27 JANUARY 2027 · GWALIOR, MADHYA PRADESH',
            accent: true,
            bold: true,
          },
        ],
        accent: '#d6be86',
        bg: '#4b1a22',
        innerBg: '#3b1319',
        titleColor: '#fff8ec',
        textColor: '#f3dfb6',
        darkTheme: true,
        width: 1200,
        height: 460,
      }),
      9.4,
      3.8,
      [0, 12.0, frontZ + 1.85]
    );

    [
      [-19.5, frontZ + 0.5, 3.3, 16.5],
      [19.5, frontZ + 0.5, 3.3, 16.5],
      [-24, -4, 2.9, 14.8],
      [24, -4, 2.9, 14.8],
      [-21, -28, 3.4, 17.5],
      [21, -28, 3.4, 17.5],
    ].forEach(([x, z, r, h]) => {
      const b = createBastionTower(r, h);
      b.position.set(x, 0, z);
      scene.add(b);
    });

    // Heavy teak wood palace doors pivoted accurately at outer jamb hinges
    const doorHeight = 9.2;
    const doorWidth = 4.65;
    const leftDoorPivot = new THREE.Group();
    leftDoorPivot.position.set(-doorWidth, 0, frontZ + 0.3);
    const rightDoorPivot = new THREE.Group();
    rightDoorPivot.position.set(doorWidth, 0, frontZ + 0.3);

    function buildDoorLeaf(isLeft) {
      const leaf = new THREE.Group();
      const slab = new THREE.Mesh(
        new THREE.BoxGeometry(doorWidth - 0.04, doorHeight, 0.52),
        woodDoorMat
      );
      slab.position.set(isLeft ? doorWidth / 2 : -doorWidth / 2, doorHeight / 2, 0);
      leaf.add(slab);

      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.085, 10, 22), antiqueBrassMat);
      ring.position.set(isLeft ? doorWidth - 0.85 : -(doorWidth - 0.85), 4.1, 0.34);
      leaf.add(ring);
      return leaf;
    }

    leftDoorPivot.add(buildDoorLeaf(true));
    rightDoorPivot.add(buildDoorLeaf(false));
    scene.add(leftDoorPivot, rightDoorPivot);

    // ------------------------------------------------------------------
    // 3. INNER COURTYARD, REALISTIC REFLECTING WATER & FAMILY INSCRIPTION
    //    Fixed overlap: pool at z=8.4 (4.6..12.2), family pedestal at z=2.4
    // ------------------------------------------------------------------
    [-22, 22].forEach((x) => {
      const sideWall = new THREE.Mesh(new THREE.BoxGeometry(2.6, 11.4, 50), sandstoneMat);
      sideWall.position.set(x, 5.7, -5.5);
      scene.add(sideWall);

      const sideBand = new THREE.Mesh(new THREE.BoxGeometry(2.8, 1.0, 50.2), tileBandMat);
      sideBand.position.set(x, 9.6, -5.5);
      scene.add(sideBand);
    });

    // Symmetrical pillars strictly BETWEEN bays (ZERO occlusion!)
    [11.25, 3.75, -3.75, -11.25].forEach((pz) => {
      const westPillar = createCarvedPillar(8.8);
      westPillar.position.set(-19.0, 0, pz);
      scene.add(westPillar);

      const eastPillar = createCarvedPillar(8.8);
      eastPillar.position.set(19.0, 0, pz);
      scene.add(eastPillar);
    });

    [-19.0, 19.0].forEach((bx) => {
      const beam = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.75, 24.5), darkStoneMat);
      beam.position.set(bx, 8.95, 0);
      scene.add(beam);
    });

    // Shallow Reflecting Courtyard Pool cleanly BETWEEN gate and inscription
    const poolCenterZ = 8.5;
    const poolFrame = new THREE.Mesh(new THREE.BoxGeometry(10.6, 0.42, 7.8), darkStoneMat);
    poolFrame.position.set(0, 0.21, poolCenterZ);
    scene.add(poolFrame);

    const water = new THREE.Mesh(new THREE.PlaneGeometry(9.6, 6.8, 36, 28), waterShaderMat);
    water.rotation.x = -Math.PI / 2;
    water.position.set(0, 0.46, poolCenterZ);
    scene.add(water);

    for (let i = -2; i <= 2; i++) {
      [-4.6, 4.6].forEach((sideX) => {
        const z = poolCenterZ + i * 1.3;
        const flower = new THREE.Mesh(
          new THREE.SphereGeometry(i % 2 === 0 ? 0.26 : 0.21, 8, 8),
          i % 2 === 0 ? marigoldMat : saffronMat
        );
        flower.position.set(sideX, 0.5, z);
        scene.add(flower);

        if (i % 2 === 0) {
          const flame = new THREE.Mesh(new THREE.OctahedronGeometry(0.14, 0), lanternGlowMat);
          flame.position.set(sideX * 0.78, 0.58, z);
          scene.add(flame);
        }
      });
    }

    // Family Inscription Pedestal cleanly seated on DRY sandstone behind the pool
    const familyPedestal = new THREE.Mesh(new THREE.BoxGeometry(7.8, 1.3, 0.9), darkStoneMat);
    familyPedestal.position.set(0, 0.65, 2.4);
    scene.add(familyPedestal);

    mountPlaque(
      (isHi) => ({
        kicker: isHi ? 'शाही निमंत्रण' : 'Royal Invitation',
        title: isHi ? 'प्रेम और संगम का उत्सव' : 'A Celebration of Love & Togetherness',
        lines: [
          {
            text: isHi
              ? 'वधू पक्ष: Sumat Kumar Jain & Krishna Jain'
              : "Bride's Family: Sumat Kumar Jain & Krishna Jain",
            bold: true,
          },
          {
            text: isHi
              ? 'वर पक्ष: Late Dr. Sunil Kumar Jain & Madhu Jain'
              : "Groom's Family: Late Dr. Sunil Kumar Jain & Madhu Jain",
            bold: true,
          },
        ],
        accent: '#b99a58',
        bg: '#762b35',
        innerBg: '#fff8ec',
        titleColor: '#762b35',
        textColor: '#49372c',
        width: 1120,
        height: 520,
      }),
      7.2,
      3.5,
      [0, 3.6, 2.4]
    );

    // ------------------------------------------------------------------
    // 4. WEST CORRIDOR: PORTRAIT GALLERY (EXACT COVER CROP + UNIFIED DATUM!)
    // ------------------------------------------------------------------
    const loader = new THREE.TextureLoader();

    const dadoLedge = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.35, 22.8), darkStoneMat);
    dadoLedge.position.set(-20.25, 2.48, 0.0);
    scene.add(dadoLedge);

    const galleryFrames = [
      {
        src: WEDDING_DATA.gallery.bride[0].src,
        labelEn: 'Sakshi Jain',
        labelHi: 'Sakshi Jain',
        subEn: 'The Bride',
        subHi: 'वधू',
        z: 7.5,
        w: 3.1,
        h: 4.5,
        focusY: 0.72,
      },
      {
        src: WEDDING_DATA.coupleHeroPhoto,
        labelEn: 'Sakshi Jain & Nikhil Jain',
        labelHi: 'Sakshi Jain & Nikhil Jain',
        subEn: 'The Couple',
        subHi: 'वर-वधू',
        z: 0.0,
        w: 3.8,
        h: 4.9,
        focusY: 0.62,
      },
      {
        src: WEDDING_DATA.gallery.groom[0].src,
        labelEn: 'Nikhil Jain',
        labelHi: 'Nikhil Jain',
        subEn: 'The Groom',
        subHi: 'वर',
        z: -7.5,
        w: 3.45,
        h: 4.4,
        focusY: 0.68,
      },
    ];

    const nameplateDatumY = 1.92;
    const photoBottomDatumY = 2.75;

    galleryFrames.forEach((item) => {
      const photoCenterY = photoBottomDatumY + item.h / 2;
      const group = new THREE.Group();

      const niche = new THREE.Mesh(
        new THREE.BoxGeometry(0.48, item.h + 0.85, item.w + 0.9),
        darkStoneMat
      );
      group.add(niche);

      const frame = new THREE.Mesh(
        new THREE.BoxGeometry(0.6, item.h + 0.38, item.w + 0.38),
        goldMat
      );
      frame.position.x = 0.08;
      group.add(frame);

      const photoMat = new THREE.MeshStandardMaterial({
        color: '#ffffff',
        roughness: 0.38,
        metalness: 0.02,
      });
      loader.load(item.src, (tex) => {
        loadedTextures.push(tex);
        tex.colorSpace = THREE.SRGBColorSpace;
        applyCoverUV(
          tex,
          tex.image.naturalWidth || tex.image.width,
          tex.image.naturalHeight || tex.image.height,
          item.w,
          item.h,
          item.focusY
        );
        photoMat.map = tex;
        photoMat.needsUpdate = true;
      });

      const photoMesh = new THREE.Mesh(new THREE.PlaneGeometry(item.w, item.h), photoMat);
      photoMesh.position.x = 0.4;
      photoMesh.rotation.y = Math.PI / 2;
      group.add(photoMesh);

      group.position.set(-20.4, photoCenterY, item.z);
      scene.add(group);

      const plateBacking = new THREE.Mesh(
        new THREE.BoxGeometry(0.22, 0.98, 4.35),
        goldMat
      );
      plateBacking.position.set(-20.1, nameplateDatumY, item.z);
      scene.add(plateBacking);

      const plateMat = new THREE.MeshBasicMaterial();
      registerPlaque(plateMat, (isHi) => ({
        kicker: isHi ? item.subHi : item.subEn,
        title: isHi ? item.labelHi : item.labelEn,
        compact: true,
        accent: '#d6be86',
        bg: '#4f1a22',
        innerBg: '#3b1319',
        titleColor: '#fff8ec',
        darkTheme: true,
        width: 960,
        height: 210,
      }));
      const plate = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 0.88), plateMat);
      plate.position.set(-19.97, nameplateDatumY, item.z);
      plate.rotation.y = Math.PI / 2;
      scene.add(plate);

      const pLight = new THREE.PointLight('#ffe4b5', 7, 15, 1.5);
      pLight.position.set(-16.0, 7.6, item.z);
      scene.add(pLight);
    });

    // ------------------------------------------------------------------
    // 5. EAST CORRIDOR: THREE EVENT BAYS (ZERO OVERLAP, TRUE ASPECT RATIOS!)
    //    Plaque spans y = 3.95 .. 7.35; freestanding cutout sits cleanly y = 0.04 .. 3.50
    // ------------------------------------------------------------------
    const eventSpaces = [
      {
        id: 'mehendi',
        z: 7.5,
        trimMat: emeraldMat,
        plaqueY: 4.95,
        plaqueH: 3.7,
        getPlaque: (isHi) => ({
          kicker: isHi ? '25 जनवरी 2027 · शाम 4:00 बजे' : '25 January 2027 · 4:00 PM',
          title: isHi ? 'मेहंदी' : 'MEHENDI',
          lines: [
            { text: isHi ? 'स्वीट होम' : 'Sweet Home', bold: true },
            {
              text: isHi
                ? 'फ्लैट नं. G-1, गिरराज अपार्टमेंट, कृष्णापुरी, मुरार, ग्वालियर।'
                : 'Flat No. G-1, Girraj Apartment, Krishnapuri, Morar, Gwalior.',
            },
          ],
          accent: '#4a7c58',
          bg: '#2c4f36',
          innerBg: '#eff6f0',
          titleColor: '#2c4f36',
          textColor: '#36493b',
        }),
      },
      {
        id: 'sangeet',
        z: 0.0,
        trimMat: maroonFabricMat,
        plaqueY: 5.55,
        plaqueH: 2.95,
        cutout: {
          src: `${import.meta.env.BASE_URL}assets/sangeet/sangeet-pavilion.webp`,
          w: 4.1,
          h: 3.4, // Exact 1.206 aspect ratio!
        },
        getPlaque: (isHi) => ({
          kicker: isHi ? '26 जनवरी 2027 · शाम 6:00 बजे' : '26 January 2027 · 6:00 PM',
          title: isHi ? 'संगीत' : 'SANGEET',
          lines: [
            { text: isHi ? 'संस्कृत बैंक्वेट हॉल' : 'Sanskrit Banquet Hall', bold: true },
            {
              text: isHi
                ? 'मेला ग्राउंड रोड, ग्वालियर, मध्य प्रदेश।'
                : 'Mela Ground Road, Gwalior, Madhya Pradesh.',
            },
          ],
          accent: '#d6be86',
          bg: '#591e27',
          innerBg: '#f9efe6',
          titleColor: '#762b35',
          textColor: '#49372c',
        }),
      },
      {
        id: 'haldi',
        z: -7.5,
        trimMat: mustardMat,
        plaqueY: 5.55,
        plaqueH: 2.95,
        cutout: {
          src: `${import.meta.env.BASE_URL}assets/haldi/haldi-pavilion.webp`,
          w: 4.4,
          h: 3.2, // Exact 1.374 aspect ratio!
        },
        getPlaque: (isHi) => ({
          kicker: isHi ? '27 जनवरी 2027 · सुबह 10:00 बजे' : '27 January 2027 · 10:00 AM',
          title: isHi ? 'हल्दी' : 'HALDI',
          lines: [
            {
              text: isHi
                ? 'संस्कृत गार्डन, मेला ग्राउंड रोड, ग्वालियर।'
                : 'Sanskrit Garden, Mela Ground Road, Gwalior.',
            },
            { text: isHi ? 'पोशाक: पीला' : 'Dress Code: Yellow', accent: true, bold: true },
          ],
          accent: '#c2921c',
          bg: '#8a6508',
          innerBg: '#fdf6dd',
          titleColor: '#8a6508',
          textColor: '#4d3c14',
        }),
      },
    ];

    eventSpaces.forEach((ev) => {
      const bay = new THREE.Mesh(new THREE.BoxGeometry(0.55, 7.6, 6.4), ev.trimMat);
      bay.position.set(20.4, 3.8, ev.z);
      scene.add(bay);

      const lintel = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.55, 6.8), goldMat);
      lintel.position.set(20.1, 7.85, ev.z);
      scene.add(lintel);

      if (ev.id === 'mehendi') {
        // Lush emerald foliage & muted dusty-rose floral arch garland
        [-2.4, -1.6, -0.8, 0, 0.8, 1.6, 2.4].forEach((dz, idx) => {
          const isFlower = idx % 2 === 1;
          const orb = new THREE.Mesh(
            new THREE.SphereGeometry(isFlower ? 0.2 : 0.24, 8, 8),
            isFlower ? roseMat : emeraldMat
          );
          orb.position.set(19.62, 7.32, ev.z + dz);
          scene.add(orb);
        });
        // Botanical planter urns flanking the Mehendi plaque
        [-2.35, 2.35].forEach((dz) => {
          const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.3, 0.9, 10), antiqueBrassMat);
          pot.position.set(19.45, 0.45, ev.z + dz);
          scene.add(pot);
          const shrub = new THREE.Mesh(
            new THREE.SphereGeometry(0.56, 10, 10),
            dz < 0 ? emeraldMat : sageMat
          );
          shrub.position.set(19.45, 1.25, ev.z + dz);
          scene.add(shrub);
        });
      }

      if (ev.id === 'sangeet') {
        [-2.2, 2.2].forEach((dz) => {
          const lantern = new THREE.Mesh(new THREE.OctahedronGeometry(0.32, 0), lanternGlowMat);
          lantern.position.set(19.2, 7.05, ev.z + dz);
          scene.add(lantern);
        });
      }

      if (ev.id === 'haldi') {
        [-2.4, -1.2, 0, 1.2, 2.4].forEach((dz, idx) => {
          const mg = new THREE.Mesh(
            new THREE.SphereGeometry(idx % 2 === 0 ? 0.27 : 0.22, 8, 8),
            idx % 2 === 0 ? marigoldMat : saffronMat
          );
          mg.position.set(19.65, 7.3, ev.z + dz);
          scene.add(mg);
        });
      }

      if (ev.cutout) {
        const cutMat = new THREE.MeshBasicMaterial({
          transparent: true,
          alphaTest: 0.08,
        });
        loader.load(ev.cutout.src, (tex) => {
          loadedTextures.push(tex);
          tex.colorSpace = THREE.SRGBColorSpace;
          cutMat.map = tex;
          cutMat.needsUpdate = true;
        });
        const cutMesh = new THREE.Mesh(
          new THREE.PlaneGeometry(ev.cutout.w, ev.cutout.h),
          cutMat
        );
        // Cleanly forward of the bay wall, strictly BELOW the raised plaque (y = 0.05..3.45 vs plaque bottom 3.87!)
        cutMesh.position.set(19.65, ev.cutout.h / 2 + 0.04, ev.z);
        cutMesh.rotation.y = -Math.PI / 2;
        scene.add(cutMesh);
      }

      mountPlaque(
        ev.getPlaque,
        5.5,
        ev.plaqueH,
        [19.95, ev.plaqueY, ev.z],
        -Math.PI / 2
      );

      const evLight = new THREE.PointLight(
        ev.id === 'haldi' ? '#ffd966' : '#ffcf8a',
        11,
        18,
        1.4
      );
      evLight.position.set(15.2, 6.9, ev.z);
      scene.add(evLight);
      diyaLights.push(evLight);
    });

    // ------------------------------------------------------------------
    // 6. GRAND WEDDING MANDAP PAVILION (UNOBSTRUCTED VIEW + LECTERN PLAQUE)
    // ------------------------------------------------------------------
    const mandap = new THREE.Group();
    mandap.position.set(0, 0, -10.5);

    const lowerDais = new THREE.Mesh(new THREE.BoxGeometry(11.6, 0.55, 11.6), darkStoneMat);
    lowerDais.position.y = 0.275;
    mandap.add(lowerDais);

    const upperDais = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.55, 9.6), sandstoneMat);
    upperDais.position.y = 0.82;
    mandap.add(upperDais);

    const carpet = new THREE.Mesh(new THREE.BoxGeometry(8.8, 0.1, 8.8), maroonFabricMat);
    carpet.position.y = 1.12;
    mandap.add(carpet);

    const medallion = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 2.6, 0.12, 32), mandalaMat);
    medallion.position.y = 1.14;
    mandap.add(medallion);

    [
      [-3.8, -3.8],
      [3.8, -3.8],
      [-3.8, 3.8],
      [3.8, 3.8],
      [-1.9, -3.8],
      [1.9, -3.8],
      [-1.9, 3.8],
      [1.9, 3.8],
    ].forEach(([px, pz], idx) => {
      const p = createCarvedPillar(5.9);
      p.scale.set(idx < 4 ? 0.86 : 0.66, 1, idx < 4 ? 0.86 : 0.66);
      p.position.set(px, 1.1, pz);
      mandap.add(p);

      const collar = new THREE.Mesh(
        new THREE.TorusGeometry(idx < 4 ? 0.45 : 0.34, 0.14, 8, 16),
        marigoldMat
      );
      collar.rotation.x = Math.PI / 2;
      collar.position.set(px, 6.3, pz);
      mandap.add(collar);
    });

    const canopyTrim = new THREE.Mesh(new THREE.BoxGeometry(9.8, 0.55, 9.8), goldMat);
    canopyTrim.position.y = 7.0;
    mandap.add(canopyTrim);

    const canopyIvory = new THREE.Mesh(new THREE.BoxGeometry(9.2, 0.32, 9.2), ivoryFabricMat);
    canopyIvory.position.y = 6.6;
    mandap.add(canopyIvory);

    const canopyRoof = new THREE.Mesh(new THREE.ConeGeometry(7.0, 2.7, 4), maroonFabricMat);
    canopyRoof.rotation.y = Math.PI / 4;
    canopyRoof.position.y = 8.55;
    mandap.add(canopyRoof);

    const mandapFinial = new THREE.Mesh(new THREE.ConeGeometry(0.36, 1.6, 8), goldMat);
    mandapFinial.position.y = 10.5;
    mandap.add(mandapFinial);

    const kund = new THREE.Mesh(new THREE.BoxGeometry(1.65, 0.55, 1.65), darkStoneMat);
    kund.position.y = 1.42;
    mandap.add(kund);

    const havanFire = new THREE.Mesh(
      new THREE.ConeGeometry(0.58, 1.25, 7),
      new THREE.MeshBasicMaterial({ color: '#ffae3d' })
    );
    havanFire.position.y = 2.08;
    mandap.add(havanFire);

    const mandapLight = new THREE.PointLight('#ffaa44', 24, 32, 1.35);
    mandapLight.position.set(0, 4.2, 0);
    mandap.add(mandapLight);
    diyaLights.push(mandapLight);

    scene.add(mandap);

    // Angled low lectern plaque mounted at the front dais edge — ZERO view blocking!
    mountPlaque(
      (isHi) => ({
        kicker: isHi ? '27 जनवरी 2027 · शाम 4:00 बजे' : '27 January 2027 · 4:00 PM',
        title: isHi ? 'विवाह समारोह' : 'THE WEDDING',
        lines: [
          {
            text: isHi
              ? 'संस्कृत गार्डन, मेला ग्राउंड रोड, ग्वालियर।'
              : 'Sanskrit Garden, Mela Ground Road, Gwalior.',
            bold: true,
          },
        ],
        accent: '#d6be86',
        bg: '#4b1a22',
        innerBg: '#3b1319',
        titleColor: '#fff8ec',
        textColor: '#f3dfb6',
        darkTheme: true,
        width: 1024,
        height: 360,
      }),
      5.8,
      2.0,
      [0, 1.4, -4.35],
      0,
      -0.38
    );

    // ------------------------------------------------------------------
    // 7. REAR PALACE HALL: RSVP SANCTUARY (spacious clearance behind Mandap)
    // ------------------------------------------------------------------
    const rearZ = -28;
    const rearPalace = new THREE.Mesh(new THREE.BoxGeometry(38, 15.5, 4.5), sandstoneMat);
    rearPalace.position.set(0, 7.75, rearZ);
    scene.add(rearPalace);

    [10.8, 14.1].forEach((y) => {
      const rb = new THREE.Mesh(new THREE.BoxGeometry(38.2, 1.1, 4.7), tileBandMat);
      rb.position.set(0, y, rearZ);
      scene.add(rb);
    });

    [-10, 0, 10].forEach((x, idx) => {
      const ch = createChhatri(idx === 1 ? 3.2 : 2.1, idx === 1 ? 3.8 : 2.6);
      ch.position.set(x, 15.5, rearZ);
      scene.add(ch);
    });

    [-7.8, 7.8].forEach((sx) => {
      const sconce = new THREE.Mesh(new THREE.OctahedronGeometry(0.36, 0), lanternGlowMat);
      sconce.position.set(sx, 6.2, rearZ + 2.5);
      scene.add(sconce);
    });

    // Framed Royal Maroon & Antique-Gold Heart Mural physically mounted on the rear sanctuary wall
    const wallHeartFrame = new THREE.Mesh(
      new THREE.BoxGeometry(14.56, 8.42, 0.24),
      goldMat
    );
    wallHeartFrame.position.set(0, 5.2, rearZ + 2.28);
    scene.add(wallHeartFrame);

    const heartBgMat = new THREE.MeshStandardMaterial({
      roughness: 0.58,
      metalness: 0.14,
      emissive: '#22080c',
      emissiveIntensity: 0.22,
    });
    loader.load(`${import.meta.env.BASE_URL}assets/rsvp/royal-maroon-heart-bg.jpg`, (tex) => {
      loadedTextures.push(tex);
      tex.colorSpace = THREE.SRGBColorSpace;
      heartBgMat.map = tex;
      heartBgMat.needsUpdate = true;
    });
    const rsvpBackdrop = new THREE.Mesh(new THREE.PlaneGeometry(14.12, 8.0), heartBgMat);
    rsvpBackdrop.position.set(0, 5.2, rearZ + 2.42);
    scene.add(rsvpBackdrop);

    const sanctuaryLight = new THREE.PointLight('#ffd699', 15, 22, 1.35);
    sanctuaryLight.position.set(0, 6.2, rearZ + 6.4);
    scene.add(sanctuaryLight);
    diyaLights.push(sanctuaryLight);

    // ------------------------------------------------------------------
    // 8. AMBIENT GOLDEN DUST MOTES (SOFT RADIAL GLOW SPRITES!)
    // ------------------------------------------------------------------
    const particleCount = isMobile ? 120 : 220;
    const pPositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      pPositions[i * 3] = (Math.random() - 0.5) * 62;
      pPositions[i * 3 + 1] = Math.random() * 26 + 1;
      pPositions[i * 3 + 2] = (Math.random() - 0.5) * 74 + 8;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    const particles = new THREE.Points(
      particleGeo,
      new THREE.PointsMaterial({
        map: glowSpriteTex,
        color: '#ffd67a',
        size: isMobile ? 0.65 : 0.55,
        transparent: true,
        opacity: 0.85,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    scene.add(particles);

    // Expose live bilingual plaque updater + redraw once web fonts finish loading
    plaqueUpdaterRef.current = (isHi) => {
      plaqueRegistry.forEach(({ redraw }) => redraw(isHi));
    };
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (plaqueUpdaterRef.current) {
          plaqueUpdaterRef.current(document.documentElement.lang === 'hi');
        }
      });
    }

    // ------------------------------------------------------------------
    // SILKY-SMOOTH STEADICAM LOOP (ZERO 60FPS REACT RE-RENDERS!)
    // ------------------------------------------------------------------
    let targetProgress = 0;
    let currentProgress = 0;
    let pointerX = 0;
    let pointerY = 0;
    let targetDragYaw = 0;
    let currentDragYaw = 0;
    let targetDragPitch = 0;
    let currentDragPitch = 0;
    let isDragging = false;
    let dragIntent = null;
    let startX = 0;
    let startY = 0;
    let lastX = 0;
    let lastY = 0;
    let draggedOnce = false;
    let lastStopId = '';
    let lastShowRsvp = false;
    let lastShowCue = true;

    const updateScroll = () => {
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      targetProgress = THREE.MathUtils.clamp(window.scrollY / maxScroll, 0, 1);
      // Gently recenter look offset when user scrolls to the next architectural space
      targetDragYaw *= 0.88;
      targetDragPitch *= 0.88;
    };
    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });

    const onPointerDown = (e) => {
      if (
        e.target &&
        e.target.closest &&
        e.target.closest('button, a, input, label, header, aside, .scroll-rsvp-destination, .scroll-event-strip')
      ) {
        return;
      }
      isDragging = true;
      dragIntent = null;
      startX = lastX = e.clientX;
      startY = lastY = e.clientY;
    };

    const handlePointer = (e) => {
      if (isHoverDevice && !isDragging) {
        pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
        pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
      }
      if (!isDragging) return;
      const dxTotal = Math.abs(e.clientX - startX);
      const dyTotal = Math.abs(e.clientY - startY);
      if (!dragIntent && (dxTotal > 8 || dyTotal > 8)) {
        dragIntent = dxTotal > dyTotal * 1.2 ? 'horizontal' : 'vertical';
        if (dragIntent === 'horizontal' && !draggedOnce) {
          draggedOnce = true;
          callbacksRef.current.onFirstDrag?.();
        }
      }
      if (dragIntent === 'horizontal') {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        targetDragYaw = THREE.MathUtils.clamp(targetDragYaw - dx * 0.0028, -0.32, 0.32);
        targetDragPitch = THREE.MathUtils.clamp(targetDragPitch + dy * 0.0012, -0.1, 0.1);
      }
      lastX = e.clientX;
      lastY = e.clientY;
    };

    const onPointerUp = () => {
      isDragging = false;
      dragIntent = null;
    };

    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointermove', handlePointer, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    window.addEventListener('pointercancel', onPointerUp, { passive: true });

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.fov = window.innerWidth < 768 ? 60 : 48;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    const clock = new THREE.Clock();
    let rafId;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();
      waterUniforms.uTime.value = elapsed;

      currentProgress += (targetProgress - currentProgress) * 0.085;

      // Update vertical progress bar DOM directly — ZERO React re-renders!
      if (progressBarRef?.current) {
        progressBarRef.current.style.height = `${(currentProgress * 100).toFixed(2)}%`;
      }

      // Realistic heavy teak door movement (~90° smoothly inside arch recess)
      const doorT = THREE.MathUtils.clamp(currentProgress / 0.14, 0, 1);
      const doorEased = doorT * doorT * (3 - 2 * doorT);
      leftDoorPivot.rotation.y = -doorEased * 1.56;
      rightDoorPivot.rotation.y = doorEased * 1.56;

      const useMobile = window.innerWidth < 768;
      const { cam, look, activeStop } = interpolateStops(currentProgress, useMobile);

      // Damp subtle pointer parallax & drag look offset to zero once parked inside RSVP
      const rsvpDamp = 1 - THREE.MathUtils.smoothstep(currentProgress, 0.9, 0.98);
      currentDragYaw += (targetDragYaw - currentDragYaw) * 0.08;
      currentDragPitch += (targetDragPitch - currentDragPitch) * 0.08;

      camera.position.set(
        cam[0] + pointerX * 0.45 * rsvpDamp,
        cam[1] - pointerY * 0.22 * rsvpDamp + Math.sin(elapsed * 0.45) * 0.08 * rsvpDamp,
        cam[2]
      );

      // Apply natural horizontal drag look-around relative to camera forward direction
      const lookVec = new THREE.Vector3(look[0], look[1], look[2]).sub(camera.position);
      const yawAngle = currentDragYaw * rsvpDamp;
      if (Math.abs(yawAngle) > 0.0005) {
        lookVec.applyAxisAngle(new THREE.Vector3(0, 1, 0), yawAngle);
      }
      lookVec.y += currentDragPitch * 5.0 * rsvpDamp;
      camera.lookAt(camera.position.clone().add(lookVec));

      const cbs = callbacksRef.current;
      if (cbs.onStopChange && activeStop.id !== lastStopId) {
        lastStopId = activeStop.id;
        cbs.onStopChange(activeStop);
      }

      // Show RSVP ONLY after the camera has fully arrived & stopped inside the rear sanctuary hall
      const isAtDestination = currentProgress >= 0.985;
      const isCameraStopped = Math.abs(targetProgress - currentProgress) < 0.004;
      const showRsvp = lastShowRsvp
        ? currentProgress >= 0.972
        : isAtDestination && isCameraStopped;
      if (cbs.onRsvpVisibilityChange && showRsvp !== lastShowRsvp) {
        lastShowRsvp = showRsvp;
        cbs.onRsvpVisibilityChange(showRsvp);
      }

      const showCue = currentProgress < 0.04;
      if (cbs.onCueVisibilityChange && showCue !== lastShowCue) {
        lastShowCue = showCue;
        cbs.onCueVisibilityChange(showCue);
      }

      diyaLights.forEach((light, i) => {
        light.intensity =
          (light === mandapLight ? 24 : 11) + Math.sin(elapsed * 4.2 + i * 1.7) * 1.4;
      });
      havanFire.scale.set(
        1 + Math.sin(elapsed * 6.5) * 0.06,
        1 + Math.sin(elapsed * 5.8) * 0.11,
        1 + Math.cos(elapsed * 6.2) * 0.06
      );
      banners.forEach((flag, bi) => {
        flag.rotation.y = Math.sin(elapsed * 2.0 + bi) * 0.2;
      });

      const posAttr = particleGeo.getAttribute('position');
      for (let i = 0; i < particleCount; i++) {
        let y = posAttr.getY(i) - 0.022;
        if (y < 0.8) y = 26;
        posAttr.setY(i, y);
      }
      posAttr.needsUpdate = true;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      plaqueUpdaterRef.current = null;
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', handlePointer);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
      window.removeEventListener('resize', handleResize);
      plaqueRegistry.forEach(({ entry }) => {
        if (entry.currentTex) entry.currentTex.dispose();
      });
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
      courtyardFloorTex.dispose();
      mandalaTex.dispose();
      sandstoneTex.dispose();
      darkStoneTex.dispose();
      tileBandTex.dispose();
      woodDoorTex.dispose();
      ivoryFabricTex.dispose();
      maroonFabricTex.dispose();
      glowSpriteTex.dispose();
      loadedTextures.forEach((t) => t.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [progressBarRef]);

  // Accessibility / WebGL-unavailable scroll fallback so RSVP & HUD still work seamlessly
  useEffect(() => {
    if (!fallback) return undefined;
    const onFallbackScroll = () => {
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      const p = THREE.MathUtils.clamp(window.scrollY / maxScroll, 0, 1);
      if (progressBarRef?.current) {
        progressBarRef.current.style.height = `${(p * 100).toFixed(2)}%`;
      }
      const { activeStop } = interpolateStops(p, window.innerWidth < 768);
      const cbs = callbacksRef.current;
      if (cbs.onStopChange) cbs.onStopChange(activeStop);
      if (cbs.onCueVisibilityChange) cbs.onCueVisibilityChange(p < 0.04);
      if (cbs.onRsvpVisibilityChange) cbs.onRsvpVisibilityChange(p >= 0.94);
    };
    onFallbackScroll();
    window.addEventListener('scroll', onFallbackScroll, { passive: true });
    return () => window.removeEventListener('scroll', onFallbackScroll);
  }, [fallback, progressBarRef]);

  if (fallback) {
    return (
      <div className="fort-canvas-fallback" aria-hidden="true">
        <img src={`${import.meta.env.BASE_URL}assets/backgrounds/gwalior-fort-hero.jpg`} alt="" />
      </div>
    );
  }

  return <div ref={containerRef} className="fort-canvas-host" aria-hidden="true" />;
}
