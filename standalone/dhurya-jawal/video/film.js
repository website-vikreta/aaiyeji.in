// The invitation film for चि. धुर्य's जावळ: real geometry, physical gold, marigolds, and a virtual lens.
// Engine taken from to-khushbu-jitesh-wedding/video/film.js. Each frame is the average of many renders, with time and
// the lens position shifted slightly in each one: true motion blur, focus blur and soft shadows.
// window.renderAt(seconds) draws one frame. WORDS (shaped Marathi outlines) comes from build.mjs.
import * as THREE from 'three';
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { TexturePass } from 'three/examples/jsm/postprocessing/TexturePass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { FullScreenQuad } from 'three/examples/jsm/postprocessing/Pass.js';

const W = 1080, H = 1920, SAMPLES = Number(new URLSearchParams(location.search).get('samples')) || 20;
const { PI, sin, cos, min, max } = Math;
const clamp = (x, a = 0, b = 1) => min(b, max(a, x));
const ramp = (t, a, b) => clamp((t - a) / (b - a));
const out = (p) => 1 - (1 - p) ** 4;
const inOut = (p) => (p < 0.5 ? 8 * p ** 4 : 1 - (-2 * p + 2) ** 4 / 2);
const glide = (p) => p * p * p * (p * (6 * p - 15) + 10); // the slowest top speed of the eases: for slides
const back = (p) => 1 + 2.2 * (p - 1) ** 3 + 1.2 * (p - 1) ** 2;
const mix = (a, b, p) => a + (b - a) * p;
const rnd = (i, k = 1) => { const x = sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };

const renderer = new THREE.WebGLRenderer({ alpha: location.search.includes('sprites'), antialias: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
renderer.setSize(W, H, false);
renderer.toneMapping = THREE.NeutralToneMapping; // applied once, by OutputPass
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
document.body.append(renderer.domElement);

// ---------- studio: softboxes that the metal reflects ----------
const env = (() => {
  const s = new THREE.Scene();
  s.background = new THREE.Color(0x5a2c14);
  const box = (x, y, z, w, h, color, power) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(power), side: THREE.DoubleSide }));
    m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m);
  };
  box(-6, 3, 5, 2.4, 9, 0xfff1d8, 9);
  box(7, 2, 3, 1.4, 10, 0xffd9a0, 8);
  box(0, 9, 1, 9, 3, 0xffffff, 7);
  box(0, -8, 4, 10, 3, 0x8c1f2c, 2.5);
  box(0, 1, 11, 10, 9, 0xffdfae, 0.75);
  box(2, 1, 10, 3, 1.2, 0xffe6c0, 2);
  box(-3, 0, -9, 8, 5, 0xb34a2a, 1.6);
  const pm = new THREE.PMREMGenerator(renderer);
  return pm.fromScene(s, 0.025).texture;
})();

const gold = new THREE.MeshPhysicalMaterial({ color: 0xffcb74, metalness: 1, roughness: 0.2, clearcoat: 0.4, clearcoatRoughness: 0.1 });
const satin = new THREE.MeshPhysicalMaterial({ color: 0xe9a53f, metalness: 1, roughness: 0.42 });
const maroon = new THREE.MeshPhysicalMaterial({ color: 0x66031a, roughness: 0.55, metalness: 0, clearcoat: 0.35, clearcoatRoughness: 0.3, envMapIntensity: 0.45 });

// ---------- helpers for pictures and lettering ----------
const loadImage = (src) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(new Error(src)); i.src = src; });
const canvas = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d', { willReadFrequently: true }), w, h); return c; };
const tex = (c, srgb) => { const t = new THREE.CanvasTexture(c); t.anisotropy = 16; if (srgb) t.colorSpace = THREE.SRGBColorSpace; return t; };

// white drawing on black -> a normal map, as if the drawing were struck into metal
const normalMap = (art, blur, strength) => {
  const { width: w, height: h } = art;
  const soft = canvas(w, h, (x) => { x.fillStyle = '#000'; x.fillRect(0, 0, w, h); x.filter = `blur(${blur}px)`; x.drawImage(art, 0, 0); x.filter = `blur(${blur * 0.3}px)`; x.globalAlpha = 0.5; x.drawImage(art, 0, 0); });
  const d = soft.getContext('2d').getImageData(0, 0, w, h).data;
  const at = (x, y) => d[(clamp(y, 0, h - 1) * w + clamp(x, 0, w - 1)) * 4] / 255;
  return tex(canvas(w, h, (g) => {
    const o = g.createImageData(w, h);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const nx = (at(x - 1, y) - at(x + 1, y)) * strength, ny = (at(x, y + 1) - at(x, y - 1)) * strength, l = Math.hypot(nx, ny, 1), i = (y * w + x) * 4;
      o.data[i] = (nx / l * 0.5 + 0.5) * 255; o.data[i + 1] = (ny / l * 0.5 + 0.5) * 255; o.data[i + 2] = (1 / l * 0.5 + 0.5) * 255; o.data[i + 3] = 255;
    }
    g.putImageData(o, 0, 0);
  }));
};

const red = new THREE.MeshPhysicalMaterial({ color: 0x96071c, roughness: 0.3, metalness: 0.25, clearcoat: 1, clearcoatRoughness: 0.12, envMapIntensity: 0.8 }); // the name
const bright = new THREE.MeshPhysicalMaterial({ color: 0xffd98c, metalness: 0.75, roughness: 0.34, emissive: 0xffb648, emissiveIntensity: 0.28 }); // gold that reads on maroon
const MAROON = '#7d0f1f', NAVY = '#1f2f6b';
// printed lettering. lines: [text, font, y, colour]
const ink = (wUnits, wPx, hPx, lines) => {
  const c = canvas(wPx, hPx, (x) => {
    x.textAlign = 'center'; x.textBaseline = 'middle';
    for (const [text, font, y, colour = MAROON] of lines) {
      x.font = font; x.fillStyle = colour; const w = x.measureText(text).width;
      if (w > wPx - 16) throw new Error(`"${text}" is ${Math.round(w)} px wide, the sheet is ${wPx}`); // never cut a name
      x.fillText(text, wPx / 2, y);
    }
  });
  return new THREE.Mesh(new THREE.PlaneGeometry(wUnits, (wUnits * hPx) / wPx), new THREE.MeshBasicMaterial({ map: tex(c, true), transparent: true, depthWrite: false, depthTest: false })); // petals never cover words
};

// a Marathi word in solid metal, centred, `size` units high per em
const word = (text, size, depth, material = gold) => {
  const { glyphs, w, upem } = WORDS[text], k = size / upem, g = new THREE.Group();
  for (const { d, x, y } of glyphs) {
    const shapes = new SVGLoader().parse(`<svg xmlns="http://www.w3.org/2000/svg"><path d="${d}"/></svg>`).paths.flatMap((p) => p.toShapes());
    const geo = new THREE.ExtrudeGeometry(shapes, { depth: depth / k, curveSegments: 14, bevelEnabled: true, bevelThickness: upem * 0.03, bevelSize: upem * 0.012, bevelSegments: 6 });
    geo.translate(x - w / 2, y, -depth / k / 2); geo.scale(k, k, k);
    const m = new THREE.Mesh(geo, material); m.castShadow = true; g.add(m);
  }
  const box = new THREE.Box3().setFromObject(g), c = box.getCenter(new THREE.Vector3());
  for (const m of g.children) m.position.set(-c.x, -c.y, 0);
  g.userData.w = box.max.x - box.min.x; return g;
};
const fit = (g, w) => { g.userData.fit = w / g.userData.w; g.scale.setScalar(g.userData.fit); return g; };

// ---------- props ----------
const lathe = (pts, mat, seg = 96) => { const m = new THREE.Mesh(new THREE.LatheGeometry(new THREE.SplineCurve(pts.map(([x, y]) => new THREE.Vector2(max(x, 0.0001), y))).getPoints(pts.length * 10), seg), mat); m.castShadow = m.receiveShadow = true; mat.side = THREE.DoubleSide; return m; };
const flameMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1, 0.36, 0.015) });
const flame = (s = 1) => {
  const m = new THREE.Mesh(new THREE.LatheGeometry([[0, 0], [0.075, 0.07], [0.085, 0.14], [0.05, 0.27], [0.015, 0.4], [0, 0.46]].map(([x, y]) => new THREE.Vector2(x, y)), 20), flameMat);
  m.scale.setScalar(s); m.userData.flame = rnd(flame.n = (flame.n || 0) + 1) * 9; m.userData.s = s; return m;
};
const kalash = () => {
  const g = new THREE.Group(), copper = new THREE.MeshPhysicalMaterial({ color: 0xe08a45, metalness: 1, roughness: 0.25, clearcoat: 0.5 });
  g.add(lathe([[0, 0], [0.45, 0], [0.5, 0.06], [0.4, 0.14], [0.8, 0.42], [1.02, 0.85], [0.92, 1.3], [0.56, 1.55], [0.46, 1.68], [0.62, 1.84], [0.68, 1.88], [0.6, 1.9], [0.42, 1.72]], copper));
  for (const [r, y, w] of [[1.02, 0.78, 0.03], [1.015, 0.98, 0.03], [0.5, 1.62, 0.05]]) { const t = new THREE.Mesh(new THREE.TorusGeometry(r, w, 16, 96), w > 0.04 ? new THREE.MeshStandardMaterial({ color: 0xa30f1d, roughness: 0.7 }) : gold); t.rotation.x = PI / 2; t.position.y = y; g.add(t); }
  for (let i = 0; i < 30; i++) { const a = (i / 30) * PI * 2, b = new THREE.Mesh(new THREE.SphereGeometry(0.045, 16, 12), gold); b.position.set(cos(a) * 1.02, 0.88, sin(a) * 1.02); g.add(b); }
  const leafGeo = new THREE.PlaneGeometry(0.46, 1.35, 8, 20), p = leafGeo.attributes.position;
  for (let i = 0; i < p.count; i++) { const v = p.getY(i) / 1.35 + 0.5, u = p.getX(i) / 0.23, w = sin(PI * clamp(v * 0.94 + 0.04)) ** 0.75; p.setXYZ(i, u * 0.2 * w, v * 1.15 - v * v * 0.35, v * v * 0.75 + Math.abs(u) * 0.06 * w); }
  leafGeo.computeVertexNormals();
  const leafMat = new THREE.MeshPhysicalMaterial({ color: 0x2f7a2c, roughness: 0.38, clearcoat: 0.6, side: THREE.DoubleSide });
  for (let i = 0; i < 9; i++) { const l = new THREE.Mesh(leafGeo, leafMat), h = new THREE.Group(); l.position.z = 0.36; h.add(l); h.rotation.y = (i / 9) * PI * 2; h.position.y = 1.78; l.castShadow = true; g.add(h); }
  const nutGeo = new THREE.SphereGeometry(0.52, 64, 48), q = nutGeo.attributes.position;
  for (let i = 0; i < q.count; i++) { const y = q.getY(i) / 0.52, a = Math.atan2(q.getZ(i), q.getX(i)), k = 1 + 0.014 * sin(a * 46 + y * 5) + 0.008 * sin(a * 91), tip = y > 0 ? 1 - y * y * 0.3 : 1; q.setXYZ(i, q.getX(i) * k * tip, q.getY(i) * (y > 0 ? 1.45 : 1), q.getZ(i) * k * tip); }
  nutGeo.computeVertexNormals();
  const nut = new THREE.Mesh(nutGeo, new THREE.MeshStandardMaterial({ color: 0x7a4420, roughness: 0.85 })); nut.position.y = 2.3; nut.castShadow = true; g.add(nut);
  return g;
};
const samai = () => {
  const g = new THREE.Group();
  g.add(lathe([[0, 0], [0.8, 0], [0.86, 0.08], [0.6, 0.2], [0.24, 0.32], [0.14, 0.5], [0.24, 0.64], [0.12, 0.8], [0.11, 1.3], [0.22, 1.42], [0.11, 1.56], [0.1, 2.1], [0.2, 2.2], [0.1, 2.3], [0.1, 2.75], [0.17, 2.9], [0.06, 3.1], [0, 3.3]], gold.clone()));
  for (const [y, r, n] of [[1.35, 0.95, 9], [2.2, 0.66, 7]]) {
    const d = lathe([[0.08, 0], [r * 0.7, 0.04], [r, 0.16], [r * 0.97, 0.19], [r * 0.66, 0.09], [0.08, 0.06]], gold.clone()); d.position.y = y; g.add(d);
    for (let i = 0; i < n; i++) { const a = (i / n) * PI * 2, f = flame(0.75); f.position.set(cos(a) * r * 0.9, y + 0.15, sin(a) * r * 0.9); g.add(f); }
  }
  return g;
};
// the card's cartouche: gold rim, maroon enamel
const plaque = (w, h) => {
  const g = new THREE.Group(), shape = (w, h, r) => { const s = new THREE.Shape(), a = w / 2, b = h / 2; s.moveTo(-a + r, -b); s.lineTo(a - r, -b); s.quadraticCurveTo(a - r, -b + r * 0.8, a, -b + r); s.lineTo(a, b - r); s.quadraticCurveTo(a - r, b - r * 0.8, a - r, b); s.lineTo(-a + r, b); s.quadraticCurveTo(-a + r, b - r * 0.8, -a, b - r); s.lineTo(-a, -b + r); s.quadraticCurveTo(-a + r, -b + r * 0.8, -a + r, -b); return s; };
  const slab = (w, h, r, d, mat, z) => { const m = new THREE.Mesh(new THREE.ExtrudeGeometry(shape(w, h, r), { depth: d, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.04, bevelSegments: 6, curveSegments: 24 }), mat); m.position.z = z; m.castShadow = m.receiveShadow = true; g.add(m); };
  slab(w, h, h * 0.2, 0.16, gold, -0.2); slab(w - 0.16, h - 0.16, h * 0.18, 0.05, maroon, 0);
  return g;
};
const bell = () => {
  const g = new THREE.Group(), brass = gold.clone(); g.add(lathe([[0, 0], [0.07, 0], [0.1, -0.05], [0.16, -0.12], [0.19, -0.3], [0.23, -0.44], [0.32, -0.54], [0.31, -0.57], [0.2, -0.48], [0.15, -0.3], [0, -0.1]], brass, 64));
  const ball = new THREE.Mesh(new THREE.SphereGeometry(0.06, 24, 16), gold); ball.position.y = -0.59; g.add(ball);
  const hook = new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.016, 12, 32), gold); hook.position.y = 0.04; g.add(hook);
  return g;
};
const modaks = () => {
  const g = new THREE.Group(); g.add(lathe([[0, 0], [1.05, 0], [1.3, 0.16], [1.36, 0.24], [1.3, 0.25], [1.02, 0.08], [0, 0.07]], gold.clone()));
  const geo = new THREE.SphereGeometry(0.42, 120, 60), p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) { // pleats gather into the tip
    const v = p.getY(i) / 0.42, a = Math.atan2(p.getZ(i), p.getX(i)), r = Math.hypot(p.getX(i), p.getZ(i)), up = max(0, v), k = (1 + 0.1 * cos(a * 13) * sin(PI * clamp(v * 0.5 + 0.5))) * (1 - 0.42 * up ** 1.5);
    p.setXYZ(i, cos(a) * r * k, v > 0 ? 0.42 * (v + 0.75 * v ** 5) : 0.16 * v, sin(a) * r * k);
  }
  geo.computeVertexNormals();
  const dough = new THREE.MeshPhysicalMaterial({ color: 0xe0c08c, roughness: 0.6, clearcoat: 0.15, envMapIntensity: 0.35 });
  for (const [x, z, y] of [[-0.38, 0.42, 0.14], [0.38, 0.42, 0.14], [0, -0.42, 0.14], [0.74, -0.22, 0.14], [-0.74, -0.22, 0.14], [0, 0.06, 0.46]]) { const m = new THREE.Mesh(geo, dough); m.position.set(x, y, z); m.rotation.y = x * 5; m.castShadow = m.receiveShadow = true; g.add(m); }
  return g;
};

// ---------- marigolds ----------
const marigold = (() => {
  const all = [];
  for (let ringNo = 0; ringNo < 6; ringNo++) for (let i = 0, n = [15, 14, 12, 10, 7, 4][ringNo]; i < n; i++) {
    const q = new THREE.PlaneGeometry(0.62, 0.62, 4, 3), p = q.attributes.position;
    for (let j = 0; j < p.count; j++) { const u = p.getX(j) / 0.31, v = p.getY(j) / 0.62 + 0.5; p.setXYZ(j, u * 0.31 * (0.45 + 0.55 * v), v * 0.6 + 0.05 * cos(u * 7) * v, 0.16 * v * v + 0.05 * cos(u * 6) * v); }
    q.rotateX(PI / 2 - [0.05, 0.35, 0.65, 0.95, 1.2, 1.45][ringNo]); q.translate(0, ringNo * 0.07, 0.42 - ringNo * 0.075); q.rotateY((i / n) * PI * 2 + ringNo * 0.4 + 0.15 * rnd(i, ringNo + 1)); all.push(q);
  }
  const heart = new THREE.SphereGeometry(0.17, 16, 10); heart.translate(0, 0.4, 0); heart.attributes.uv.array.fill(0.75); all.push(heart); // closes the middle
  const g = mergeGeometries(all); g.rotateX(PI / 2); g.computeVertexNormals();
  const c = []; for (let i = 0; i < g.attributes.position.count; i++) { const v = g.attributes.uv.getY(i), k = 0.3 + 0.7 * v ** 1.3; c.push(k, k * k, k * k); } // dark where petals meet
  g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); return g;
})();
const petalStuff = (shaded = false) => new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9, side: THREE.DoubleSide, envMapIntensity: 0.3, vertexColors: shaded });
const flowers = (spots) => { // [x, y, z, size, shade]
  const m = new THREE.InstancedMesh(marigold, petalStuff(true), spots.length), o = new THREE.Object3D(), tint = [0xe86200, 0xf09a00, 0xd84a00, 0xf2a800].map((c) => new THREE.Color(c));
  spots.forEach(([x, y, z, s, c], i) => { o.position.set(x, y, z); o.rotation.set(0.5 * (rnd(i, 41) - 0.5), 0.6 * (rnd(i, 42) - 0.5), rnd(i, 43) * 6); o.scale.setScalar(s); o.updateMatrix(); m.setMatrixAt(i, o.matrix); m.setColorAt(i, tint[c % 4]); });
  m.castShadow = true; m.frustumCulled = false; return m;
};
const leafGeo = (() => { const g = new THREE.PlaneGeometry(1, 1, 8, 16), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const v = 0.5 - p.getY(i), u = p.getX(i) * 2, w = sin(PI * clamp(v * 0.95 + 0.04)) ** 0.8; p.setXYZ(i, u * 0.13 * w, -v * 0.62, 0.05 * Math.abs(u) * w + 0.08 * sin(v * 3)); } g.computeVertexNormals(); return g; })();
const leafMat = new THREE.MeshPhysicalMaterial({ color: 0x1d5a17, roughness: 0.5, clearcoat: 0.3, envMapIntensity: 0.4, side: THREE.DoubleSide });

// a door garland that stays at the top of the picture, 9 units from the lens (view there: 3 x 5.33)
const toran = () => {
  const g = new THREE.Group(), spots = [], swags = 3, W2 = 3.5, top = 2.62, z = -9; g.userData.bells = [];
  for (let s = 0; s < swags; s++) for (let i = 0; i <= 9; i++) { const u = i / 9, x = -W2 / 2 + (s + u) * (W2 / swags); spots.push([x, top - 0.34 * 4 * u * (1 - u), z, 0.1, i]); }
  for (let s = 0; s <= swags; s++) { const x = -W2 / 2 + s * (W2 / swags); for (let i = 0; i < (s % 3 ? 2 : 9); i++) spots.push([x, top - 0.02 - i * 0.14, z + 0.04, 0.105, i + (i % 2)]); }
  g.add(flowers(spots));
  for (let i = 0; i < 25; i++) { const l = new THREE.Mesh(leafGeo, leafMat); l.position.set(-W2 / 2 + (i / 24) * W2, top + 0.16, z - 0.1); l.rotation.z = 0.12 * (rnd(i, 31) - 0.5); l.castShadow = true; g.add(l); }
  for (const x of [-W2 / 6, W2 / 6]) { const h = new THREE.Group(), b = bell(); h.position.set(x, top - 0.2, z + 0.06); b.position.y = -0.12; b.scale.setScalar(0.56); h.add(b); g.add(h); g.userData.bells.push(h); }
  return g;
};

// ---------- air: marigold petals, gold dust, soft lights, a rangoli far behind ----------
const disc = tex(canvas(128, 128, (x) => { const g = x.createRadialGradient(64, 64, 0, 64, 64, 62); g.addColorStop(0, 'rgba(255,255,255,.75)'); g.addColorStop(0.86, 'rgba(255,255,255,.9)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); }), true);
const rangoli = tex(canvas(1600, 1600, (x) => {
  x.translate(800, 800); x.strokeStyle = x.fillStyle = '#fff';
  for (const [r, w] of [[770, 7], [745, 3], [560, 5], [350, 5], [150, 4]]) { x.lineWidth = w; x.beginPath(); x.arc(0, 0, r, 0, PI * 2); x.stroke(); }
  const around = (n, f) => { for (let i = 0; i < n; i++) { x.save(); x.rotate((i / n) * PI * 2); f(i); x.restore(); } };
  x.lineWidth = 5; const petal = (a, b, w) => { x.beginPath(); x.moveTo(0, -a); x.bezierCurveTo(w, -a - (b - a) * 0.35, w * 0.8, -a - (b - a) * 0.75, 0, -b); x.bezierCurveTo(-w * 0.8, -a - (b - a) * 0.75, -w, -a - (b - a) * 0.35, 0, -a); x.stroke(); };
  around(24, () => { petal(565, 735, 70); petal(595, 690, 32); }); around(16, () => { petal(355, 550, 85); petal(390, 500, 40); }); around(8, () => { petal(155, 345, 80); petal(190, 300, 38); }); around(8, () => petal(20, 145, 45));
  around(72, () => { x.beginPath(); x.arc(0, -757, 6, 0, PI * 2); x.fill(); }); around(32, () => { x.beginPath(); x.arc(0, -372, 7, 0, PI * 2); x.fill(); });
}), true);
const petalGeo = (() => {
  const g = new THREE.PlaneGeometry(1, 1, 10, 12), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const v = p.getY(i) + 0.5, u = p.getX(i) * 2, w = sin(PI * clamp(v * 0.86 + 0.1)) ** 0.6; p.setXYZ(i, u * 0.42 * w, v - 0.5, 0.28 * u * u * w + 0.3 * (v - 0.4) ** 2); }
  g.computeVertexNormals(); return g;
})();
const air = (scene, { petals = 44, area = [7, 13, 12] } = {}) => {
  const mesh = new THREE.InstancedMesh(petalGeo, petalStuff(), petals), o = new THREE.Object3D();
  const tint = [0xf56a00, 0xffa200, 0xc8203c, 0xff8400].map((c) => new THREE.Color(c));
  for (let i = 0; i < petals; i++) mesh.setColorAt(i, tint[i % 4]);
  mesh.frustumCulled = false; scene.add(mesh);
  const dust = [];
  for (let i = 0; i < 60; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: disc, color: 0xe09a1e, depthWrite: false, transparent: true })); s.scale.setScalar(0.015 + rnd(i, 5) ** 3 * 0.035); scene.add(s); dust.push(s); }
  return (t, yAt, xAt) => {
    for (let i = 0; i < petals; i++) {
      const sp = 0.6 + rnd(i, 4) * 0.6, y = area[1] / 2 - ((rnd(i, 2) * area[1] + t * sp) % area[1]), pz = (rnd(i, 3) - 0.6) * area[2], px = (rnd(i, 1) - 0.5) * area[0];
      const wide = pz > -1 ? (px < 0 ? -1 : 1) * max(1.15, 1.98 - pz * 0.16) : 0; // near petals keep to the sides, off faces and words
      o.position.set(xAt + (wide ? wide + px * 0.03 : px) + sin(t * 0.8 + i) * (wide ? 0.05 : 0.5), y + yAt, pz);
      o.rotation.set(t * (0.8 + rnd(i, 5)) + i, t * 0.6 + i * 2, t * (0.5 + rnd(i, 6)) + i); o.scale.setScalar(0.15 + rnd(i, 7) * 0.1); o.updateMatrix(); mesh.setMatrixAt(i, o.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
    dust.forEach((s, i) => { s.position.set(xAt + (rnd(i, 11) - 0.5) * 8 + sin(t * 0.5 + i) * 0.4, yAt + ((rnd(i, 12) * 13 + t * (0.15 + rnd(i, 14) * 0.4)) % 13) - 6.5, -1.5 - rnd(i, 13) * 5); s.material.opacity = 0.2 + 0.5 * Math.abs(sin(t * (1 + rnd(i, 15) * 2) + i)); });
  };
};

const stage = (opts) => {
  const scene = new THREE.Scene(); scene.environment = env; scene.environmentIntensity = 1;
  const rig = new THREE.Group(); scene.add(rig); // rides with the camera: backdrop, rangoli, toran
  const sky = new THREE.Mesh(new THREE.PlaneGeometry(40, 60), new THREE.ShaderMaterial({ depthWrite: false, vertexShader: 'varying vec2 p; void main(){ p = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: 'varying vec2 p; void main(){ float d = length(vec2(p.x * 1.25, p.y - .8)) / 11.; gl_FragColor = vec4(mix(vec3(1.02, .93, .78), vec3(.93, .64, .33), smoothstep(.12, 1.15, d)), 1.); }' }));
  sky.position.z = -32; sky.renderOrder = -3; rig.add(sky);
  const floral = new THREE.Mesh(new THREE.PlaneGeometry(6.2, 6.2), new THREE.MeshBasicMaterial({ map: rangoli, color: 0xc9781a, transparent: true, opacity: 0.22, depthWrite: false })); floral.position.set(0, 0.3, -14.5); floral.renderOrder = -2; rig.add(floral);
  for (let i = 0; i < 16; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: disc, color: [0xffffff, 0xffc861, 0xff9d3d][i % 3], opacity: 0.05 + rnd(i, 3) * 0.09, depthWrite: false, transparent: true })); s.scale.setScalar(0.8 + rnd(i, 4) * 2.2); s.position.set((rnd(i, 51) - 0.5) * 11, (rnd(i, 57) - 0.5) * 17, -29); s.renderOrder = -1; rig.add(s); }
  const garland = toran(); rig.add(garland);
  const hemi = new THREE.HemisphereLight(0xfff4dc, 0xe0a560, 0.9); scene.add(hemi);
  const key = new THREE.SpotLight(0xfff0d8, 230, 60, 0.6, 0.8); key.position.set(-4, 7, 8); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); key.shadow.bias = -0.0004; key.shadow.normalBias = 0.02; scene.add(key, key.target);
  const sweep = new THREE.PointLight(0xfff6e0, 0, 30); scene.add(sweep);
  const cam = new THREE.PerspectiveCamera(33, W / H, 0.1, 100), blow = air(scene, opts);
  return { scene, key, sweep, cam, rig, look: new THREE.Vector3(), focus: 11, lens: 0.05,
    air(t) { blow(t, cam.position.y, cam.position.x); floral.rotation.z = t * 0.05; garland.position.y = 0.03 * sin(t * 0.9); garland.userData.bells.forEach((b, i) => { b.rotation.z = 0.2 * sin(t * 2.6 + i * 1.3); }); } };
};
const flicker = (root, t) => root.traverse((o) => { if (o.userData.flame !== undefined) { const f = o.userData.flame, s = o.userData.s; o.scale.set(s, s * (1 + 0.13 * sin(t * 11 + f) + 0.08 * sin(t * 23 + f * 2)), s); o.rotation.z = 0.07 * sin(t * 7 + f); } });

// a photograph in a thick gold frame. crop = [x, y, w] in the photo's own pixels, h follows the frame; lift brightens
const framed = (img, [cx, cy, cw], w, h, lift = 1.12, warm = 1) => {
  const g = new THREE.Group(), body = new THREE.Mesh(new RoundedBoxGeometry(w + 0.26, h + 0.26, 0.22, 8, 0.09), gold); body.castShadow = true; g.add(body);
  g.add(new THREE.Mesh(new RoundedBoxGeometry(w + 0.08, h + 0.08, 0.24, 6, 0.04), maroon));
  const ch = (cw * h) / w; if (cx < 0 || cy < 0 || cx + cw > img.width + 1 || cy + ch > img.height + 1) throw new Error(`crop outside photo ${img.src}`);
  const pic = canvas(1080, Math.round((1080 * h) / w), (x, pw, ph) => { x.imageSmoothingQuality = 'high'; x.drawImage(img, cx, cy, cw, ch, 0, 0, pw, ph);
    const d = x.getImageData(0, 0, pw, ph); for (let j = 0; j < d.data.length; j++) if (j % 4 < 3) d.data[j] = 255 * (1 - (1 - d.data[j] / 255) ** lift) * (j % 4 === 2 ? warm : 1); x.putImageData(d, 0, 0); });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex(pic, true) })); m.position.z = 0.125; g.add(m);
  g.add(flowers([[-w / 2 - 0.08, h / 2 + 0.08, 0.16, 0.2, 0], [-w / 2 + 0.22, h / 2 + 0.12, 0.14, 0.14, 1], [-w / 2 - 0.1, h / 2 - 0.22, 0.14, 0.14, 3], [w / 2 + 0.08, -h / 2 - 0.08, 0.16, 0.2, 0], [w / 2 - 0.22, -h / 2 - 0.1, 0.14, 0.14, 1], [w / 2 + 0.1, -h / 2 + 0.22, 0.14, 0.14, 3]]));
  return g;
};

const kit = {}; // pieces the website also uses
// ---------- the shots ----------
const build = async () => {
  await Promise.all(['40px Yatra', '600 40px Mukta', '700 40px Mukta'].map((f) => document.fonts.load(f, 'अ')));
  const photo = {}, art = await loadImage('ganesha.webp');
  await Promise.all(Object.entries({ beach: '02-beach-smile', laugh: '04-kurta-laugh', smile: '05-kurta-smile-front', curls: '08-palms-portrait', farm: '11-farm-clapping', clap: '12-laughing-clapping', warkari: '13-warkari-dholki', crawl: '15-striped-crawling', paper: '17-newspaper', bonnet: '19-newborn-bonnet' }).map(async ([k, f]) => { photo[k] = await loadImage(`photos/${f}.png`); }));
  const shots = [];

  { // 1. Ganesh on a gold medallion, under the toran
    const s = stage(), S = 1400, R = 1.45, coin = new THREE.Group();
    const struck = canvas(S, S, (x) => {
      x.translate(S / 2, S / 2); x.strokeStyle = x.fillStyle = '#fff';
      for (const [r, w] of [[640, 12], [520, 6]]) { x.lineWidth = w; x.beginPath(); x.arc(0, 0, r, 0, PI * 2); x.stroke(); }
      for (let i = 0; i < 40; i++) { x.save(); x.rotate((i / 40) * PI * 2); x.beginPath(); x.ellipse(0, -580, 17, 40, 0, 0, PI * 2); x.fill(); x.restore(); }
      x.drawImage(canvas(1200, 1440, (y) => { y.imageSmoothingQuality = 'high'; y.filter = 'blur(2px)'; y.drawImage(art, 0, 0, 1200, 1440); y.globalCompositeOperation = 'source-in'; y.filter = 'none'; y.fillStyle = '#fff'; y.fillRect(0, 0, 1200, 1440); }), -345, -415, 690, 828);
    });
    const onto = (bg, filter = 'none') => canvas(S, S, (x) => { x.fillStyle = bg; x.fillRect(0, 0, S, S); x.filter = filter; x.drawImage(struck, 0, 0); });
    const face = new THREE.MeshPhysicalMaterial({ color: 0xffcb74, metalness: 1, roughness: 1, clearcoat: 0.35, normalMap: normalMap(struck, 7, 7), map: tex(onto('#b87a3c', 'blur(2px)'), true), roughnessMap: tex(canvas(S, S, (x) => { x.fillStyle = '#707070'; x.fillRect(0, 0, S, S); x.drawImage(canvas(S, S, (y) => { y.filter = 'blur(2px)'; y.drawImage(struck, 0, 0); y.globalCompositeOperation = 'source-in'; y.filter = 'none'; y.fillStyle = '#2c2c2c'; y.fillRect(0, 0, S, S); }), 0, 0); })) });
    for (const side of [1, -1]) { const f = new THREE.Mesh(new THREE.CircleGeometry(R, 128), face); f.position.z = 0.09 * side; if (side < 0) f.rotation.y = PI; const t = new THREE.Mesh(new THREE.TorusGeometry(R, 0.055, 20, 160), gold); t.position.z = 0.1 * side; t.castShadow = true; coin.add(f, t); }
    const edge = new THREE.Mesh(new THREE.CylinderGeometry(R + 0.03, R + 0.03, 0.26, 240, 1, true), gold); edge.rotation.x = PI / 2; coin.add(edge); coin.position.y = 0.35; s.scene.add(coin);
    const wreath = flowers([...Array(30)].map((_, i) => { const a = (i / 30) * PI * 2; return [cos(a) * 1.72, 0.35 + sin(a) * 1.72, -0.2, 0.215, i]; })); s.scene.add(wreath); kit.medallion = [coin, wreath];
    const line = ink(3.5, 1500, 260, [['॥ श्री गजानन प्रसन्न ॥', '150px Yatra', 130]]); line.position.y = -2.2; s.scene.add(line);
    shots.push({ in: 0, to: 3.7, s, update(t) {
      const e = out(ramp(t, 0, 2)); coin.rotation.y = -PI * 2 * (1 - e) + 0.16 * sin(t * 1.3); s.cam.position.set(mix(0.8, 0, e), mix(0.6, 0, e), mix(8.6, 11.6, inOut(ramp(t, 0, 2)))); s.look.set(0, 0, 0); s.focus = s.cam.position.z; s.lens = 0.035;
      const p = out(ramp(t, 0.7, 1.5)); line.material.opacity = p; line.position.z = -1.5 * (1 - p); s.sweep.intensity = 14; s.sweep.position.set(mix(-5, 5, ramp(t, 0.6, 3)), 1.5, 3);
    } });
  }

  // photographs side by side; the lens rests on each group, then glides on, clear of the caption
  const album = (from, to, groups, hold, move, capY, captions) => {
    const s = stage(), GAP = 4.8, REST = 0.9, list = [];
    groups.forEach((group, i) => group.forEach(([img, crop, w, h, x, y, lift], j) => { const g = framed(img, crop, w, h, lift); g.position.set(x + i * GAP, y, j * 0.12); s.scene.add(g); list.push({ g, i, j }); }));
    const caps = captions.map(([lines, a, b]) => { const c = ink(3.55, 1500, 330, lines); s.scene.add(c); return { c, a, b }; });
    shots.push({ in: from, to, s, update(t) {
      const step = hold + move, u = max(0, t - REST), n = min(groups.length - 1, Math.floor(u / step)), k = min(groups.length - 1, n + glide(ramp(u - n * step, hold, step)));
      list.forEach(({ g, i, j }) => { const near = out(ramp(k, i - 0.6, i - (i ? 0.05 : 0))); g.rotation.set(0.03 * sin(t + i + j), (j % 2 ? -1 : 1) * (0.1 + (i ? 0.5 * (1 - near) : 0)) + 0.05 * sin(t * 1.1 + i), (j % 2 ? -1 : 1) * 0.04); });
      s.cam.position.set(k * GAP, 0, 12.3 - 0.35 * ramp(t, 0, to - from)); s.look.set(k * GAP, 0, 0); s.focus = 12; s.lens = 0.05;
      s.key.position.set(k * GAP - 4, 7, 8); s.key.target.position.set(k * GAP, 0, 0); s.sweep.intensity = 5; s.sweep.position.set(k * GAP + 3 * sin(t * 1.6), 0, 4);
      caps.forEach(({ c, a, b }) => { const q = out(ramp(t, a, a + 0.6)) * (1 - ramp(t, b - 0.35, b)); c.material.opacity = q; c.visible = q > 0; c.position.set(s.cam.position.x, capY - 0.15 * (1 - out(ramp(t, a, a + 0.6))), 0.6); });
    } });
  };
  const big = '128px Yatra', cap = '700 92px Mukta';
  album(2.9, 8.1, [[[photo.farm, [575, 0, 620], 3, 3.45, 0, 0, 1.1]], [[photo.clap, [500, 0, 620], 3, 3.45, 0, 0, 1.1]]], 1.1, 0.95, -2.72, [[[['चिमुकल्याचा खास दिवस,', big, 90], ['मोठा आशीर्वाद!', big, 240]], 0.3, 99]]);
  album(7.2, 14.4, [
    [[photo.bonnet, [0, 110, 720], 2.35, 2.05, -0.36, 1.06, 1.1], [photo.paper, [0, 330, 720], 2.35, 2.05, 0.36, -1.24, 1.1]],
    [[photo.crawl, [380, 20, 768], 2.35, 2.05, -0.36, 1.06, 1.2], [photo.warkari, [0, 370, 720], 2.35, 2.05, 0.36, -1.24, 1.15]],
    [[photo.curls, [0, 220, 720], 2.35, 2.05, -0.36, 1.06, 1.15], [photo.beach, [760, 110, 560], 2.35, 2.05, 0.36, -1.24, 1.1]]], 1.05, 0.95, -2.98, [[[['आमच्या लाडक्या चिमुकल्याच्या', cap, 100], ['आयुष्यातील हा एक खास क्षण', cap, 220]], 0.4, 99]]);

  { // 4. the name
    const s = stage(), R = 1.12, medal = new THREE.Group(); s.scene.add(medal);
    const pic = canvas(1000, 1000, (x) => { x.imageSmoothingQuality = 'high'; x.drawImage(photo.laugh, 645, 140, 390, 390, 0, 0, 1000, 1000); const d = x.getImageData(0, 0, 1000, 1000); for (let j = 0; j < d.data.length; j++) if (j % 4 < 3) d.data[j] = 255 * (1 - (1 - d.data[j] / 255) ** 1.25) * (j % 4 === 2 ? 0.9 : 1); x.putImageData(d, 0, 0); });
    const m = new THREE.Mesh(new THREE.CircleGeometry(R, 128), new THREE.MeshBasicMaterial({ map: tex(pic, true) })); m.position.z = 0.06;
    const rim = new THREE.Mesh(new THREE.TorusGeometry(R + 0.04, 0.08, 24, 160), gold); rim.castShadow = true; const back1 = new THREE.Mesh(new THREE.CircleGeometry(R + 0.08, 96), maroon); back1.rotation.y = PI; back1.position.z = -0.02;
    medal.add(m, rim, back1, flowers([...Array(26)].map((_, i) => { const a = (i / 26) * PI * 2; return [cos(a) * 1.33, sin(a) * 1.33, -0.12, 0.19, i]; }))); medal.position.y = 1.28;
    const chi = ink(0.9, 300, 220, [['चि.', '170px Yatra', 115]]), name = fit(word('धुर्य', 1, 0.22, red), 1.8); s.scene.add(chi, name);
    const board = plaque(3.35, 1.32), l1 = fit(word('जावळाचा', 1, 0.1, bright), 1.95), l2 = fit(word('सोहळा', 1, 0.1, bright), 1.45), tag = new THREE.Group(); l1.position.set(0, 0.27, 0.16); l2.position.set(0, -0.31, 0.16); tag.add(board, l1, l2); s.scene.add(tag);
    const folk = ink(3.5, 1500, 250, [['सौ. प्रियंका व पवन शैलेंद्र पाटील', '700 92px Mukta', 70, NAVY], ['यांचे चिरंजीव', '600 74px Mukta', 180, NAVY]]); s.scene.add(folk);
    shots.push({ in: 13.5, to: 19.6, s, update(t) {
      const a = back(ramp(t, 0.1, 1.1)), b = out(ramp(t, 0.6, 1.7)), c = back(ramp(t, 1.5, 2.5)), d = out(ramp(t, 2.3, 3));
      medal.scale.setScalar(max(0.001, 0.84 * a)); medal.rotation.y = (1 - out(ramp(t, 0.1, 1.3))) * -2.6 + 0.08 * sin(t);
      name.position.set(0.3, -0.58, 4 * (1 - b)); name.rotation.y = (1 - b) * 2.4 + 0.1 * sin(t * 1.1); name.visible = b > 0; chi.position.set(-1.1, -0.6, 0); chi.material.opacity = b;
      tag.position.set(0, -1.88 - 1.4 * (1 - c), 0); tag.rotation.x = (1 - c) * -1.5; tag.scale.setScalar(max(0.001, 0.86 * c)); folk.material.opacity = d; folk.position.set(0, -2.88, 0.1);
      const D = mix(12.6, 11.9, ramp(t, 0, 5.5)), yaw = mix(-0.1, 0.08, ramp(t, 0, 5.5)); s.cam.position.set(sin(yaw) * D, 0, cos(yaw) * D); s.look.set(0, 0, 0); s.focus = D; s.lens = 0.04;
      s.sweep.intensity = 8; s.sweep.position.set(mix(-5, 5, ramp(t, 1.8, 4.6)), -1, 3);
    } });
  }

  { // 5. when, where, and lunch: each on its own card, carried round on a turntable
    const s = stage(), R = 9, table = new THREE.Group(); s.scene.add(table); table.position.z = -R;
    const date = new THREE.Group(), num = fit(word('१२', 1, 0.3, red), 1.75); date.add(num); for (const x of [-1.32, 1.32]) { const l = samai(); l.scale.setScalar(0.48); l.position.set(x, -0.72, -0.5); date.add(l); }
    const items = [
      [date, 1, 0.78, 0, [['शुक्रवार', '150px Yatra'], ['१२ फेब्रुवारी २०२७', '700 128px Mukta']]],
      [kalash(), 0.6, 0.02, 0.5, [['स्थळ', '120px Yatra'], ['अग्रसेन भवन', '190px Yatra'], ['रावेर', '700 130px Mukta']]],
      [modaks(), 0.95, 0.3, 0.5, [['स्नेहभोजन', '170px Yatra'], ['सकाळी ११ ते', '700 124px Mukta'], ['दुपारी २ वाजेपर्यंत', '700 124px Mukta']]],
    ].map(([prop, size, y, spin, lines], i) => {
      const CW = 1240, CH = 800, g = new THREE.Group(); g.rotation.y = i * 0.5; table.add(g);
      const print = canvas(CW, CH, (x) => {
        x.strokeStyle = x.fillStyle = '#fff'; for (const [o, w, r] of [[40, 7, 46], [62, 3, 34]]) { x.lineWidth = w; x.beginPath(); x.roundRect(o, o, CW - 2 * o, CH - 2 * o, r); x.stroke(); }
        x.textAlign = 'center'; x.textBaseline = 'middle'; const size = (f) => Number(f.match(/(\d+)px/)[1]) * 1.28, all = lines.reduce((n, l) => n + size(l[1]), 0); let yy = (CH - all) / 2;
        for (const [text, f] of lines) { x.font = f; if (x.measureText(text).width > CW - 160) throw new Error(`"${text}" does not fit its card`); x.fillText(text, CW / 2, yy + size(f) / 2 + 6); yy += size(f); }
      });
      const mask = tex(canvas(CW, CH, (x) => { x.fillStyle = '#000'; x.fillRect(0, 0, CW, CH); x.drawImage(print, 0, 0); }));
      const colour = tex(canvas(CW, CH, (x) => { x.fillStyle = '#6b0320'; x.fillRect(0, 0, CW, CH); x.drawImage(canvas(CW, CH, (y2) => { y2.drawImage(print, 0, 0); y2.globalCompositeOperation = 'source-in'; y2.fillStyle = '#ffdc94'; y2.fillRect(0, 0, CW, CH); }), 0, 0); }), true);
      const card = new THREE.Group(), slab = new THREE.Mesh(new RoundedBoxGeometry(3.5, 2.3, 0.16, 8, 0.075), gold); slab.castShadow = true;
      const front = new THREE.Mesh(new THREE.PlaneGeometry(3.39, 2.19), new THREE.MeshPhysicalMaterial({ map: colour, roughness: 0.5, normalMap: normalMap(print, 2.5, 1.2), emissive: 0xffc25e, emissiveMap: mask, emissiveIntensity: 0.12, clearcoat: 0.15, envMapIntensity: 0.4 })); front.position.z = 0.083; front.receiveShadow = true;
      card.add(slab, front); card.position.set(0, -1.65, R); g.add(card);
      const hold = new THREE.Group(); hold.position.set(0, y, R - 0.3); prop.scale.setScalar(size); hold.add(prop); g.add(hold);
      return { g, card, hold, spin };
    });
    const T = 3.0;
    shots.push({ in: 18.7, to: 28.5, s, update(t) {
      const u = max(0, t - 0.7), n = clamp(Math.floor(u / T), 0, 2), k = min(2, n + glide(ramp(u - n * T, T - 0.95, T))); table.rotation.y = -k * 0.5;
      items.forEach(({ g, card, hold, spin }, i) => { g.visible = Math.abs(k - i) < 0.97; const e = i ? u - i * T + 0.85 : t, p = back(ramp(e, 0, 0.9));
        card.rotation.set((1 - p) * -1.2 - 0.03 + 0.03 * sin(t * 1.7 + i), 0.07 * sin(e * 1.6 - 0.8), 0); card.position.y = -1.65 - (1 - p) * 1.4; hold.rotation.y = spin ? e * spin : 0.12 * sin(e * 1.3) - (1 - out(ramp(e, 0, 1.1))) * 2; if (spin) hold.rotation.x = 0.16; hold.scale.setScalar(0.5 + 0.5 * p); });
      flicker(s.scene, t); s.cam.position.set(0.3 * sin(t * 0.5), 0.35, 12.2 + 0.7 * sin(PI * (k % 1))); s.look.set(0, 0, 0); s.focus = s.cam.position.z; s.lens = 0.05; s.sweep.intensity = 3; s.sweep.position.set(mix(-5, 5, (t % T) / T), 0.5, 3.2);
    } });
  }

  { // 6. closing: his smile, the blessing line, the hosts
    const s = stage(), g = framed(photo.smile, [500, 120, 580], 3, 2.6, 1.3, 0.9); s.scene.add(g); g.position.y = 0.72;
    const a = ink(3.6, 1500, 350, [['आपली उपस्थिती हीच', '132px Yatra', 95], ['धुर्यसाठी प्रेमाचा आशीर्वाद', '132px Yatra', 255]]);
    const b = ink(3.6, 1500, 400, [['आपले आगमनाभिलाषी', '600 76px Mukta', 60, '#b4531a'], ['सौ. पुष्पलता वाणी', '700 104px Mukta', 185, NAVY], ['गोपाल गणपती वाणी', '700 104px Mukta', 315, NAVY]]); s.scene.add(a, b);
    shots.push({ in: 27.6, to: 36, s, update(t) {
      const p = out(ramp(t, 0, 1.1)), q = out(ramp(t, 0.8, 1.6)), r = out(ramp(t, 1.9, 2.7)); g.rotation.set(0.02 * sin(t), (1 - p) * -0.5 + 0.06 * sin(t * 0.9), 0.015 * sin(t * 0.7)); 
      a.material.opacity = q; a.position.set(0, -1.28 - 0.2 * (1 - q), 0.2); b.material.opacity = r; b.position.set(0, -2.32 - 0.2 * (1 - r), 0.2);
      s.cam.position.set(0, 0, mix(12.3, 11.7, ramp(t, 0, 7))); s.look.set(0, 0, 0); s.focus = s.cam.position.z; s.lens = 0.035; s.sweep.intensity = 9; s.sweep.position.set(mix(-5, 5, ramp(t, 0.5, 4)), 1, 3);
    } });
  }
  return shots;
};

// ---------- the virtual camera body ----------
const half = { type: THREE.HalfFloatType };
const frame = new THREE.WebGLRenderTarget(W, H, { ...half, samples: 4 }), total = new THREE.WebGLRenderTarget(W, H, half);
const add = new FullScreenQuad(new THREE.ShaderMaterial({ uniforms: { t: { value: frame.texture }, k: { value: 0 } }, vertexShader: 'varying vec2 u; void main(){ u = uv; gl_Position = vec4(position.xy, 0., 1.); }', fragmentShader: 'uniform sampler2D t; uniform float k; varying vec2 u; void main(){ gl_FragColor = vec4(min(texture2D(t, u).rgb, vec3(14.)) * k, 1.); }', blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, depthTest: false, depthWrite: false }));
const composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(W, H, half));
composer.addPass(new TexturePass(total.texture));
composer.addPass(new UnrealBloomPass(new THREE.Vector2(W / 2, H / 2), 0.17, 0.6, 1));
composer.addPass(new OutputPass());
const grade = new ShaderPass({ uniforms: { tDiffuse: { value: null }, time: { value: 0 }, fade: { value: 1 } }, vertexShader: 'varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
  fragmentShader: 'uniform sampler2D tDiffuse; uniform float time, fade; varying vec2 u; float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233)) + time * 7.13) * 43758.5453); } void main(){ vec2 d = u - .5; float a = dot(d, d) * .006; vec3 c = vec3(texture2D(tDiffuse, u - d * a).r, texture2D(tDiffuse, u).g, texture2D(tDiffuse, u + d * a).b); c *= 1. - dot(d, d) * .22; c += (h(gl_FragCoord.xy) - .5) * .012; gl_FragColor = vec4(mix(vec3(1., .965, .89), c, fade), 1.); }' });
composer.addPass(grade);

const ready = build();
const right = new THREE.Vector3(), up = new THREE.Vector3();
const drawShot = (shot, t, i, slide, from, to) => { // slide: screens moved; from..to: the band of the picture it fills
  const { s } = shot, { cam } = s, local = t - shot.in;
  shot.update(local);
  const lift = -slide * 2 * Math.tan((cam.fov * PI) / 360) * cam.position.distanceTo(s.look), lit = [s.key.position, s.key.target.position, s.sweep.position];
  cam.position.y += lift; s.look.y += lift; for (const p of lit) p.y += lift; s.air(t);
  const r = Math.sqrt((i + 0.5) / SAMPLES) * s.lens, a = i * 2.39996; // a spiral over the lens
  cam.up.set(0, 1, 0); cam.lookAt(s.look); cam.updateMatrixWorld(); right.setFromMatrixColumn(cam.matrixWorld, 0); up.setFromMatrixColumn(cam.matrixWorld, 1);
  s.rig.position.copy(cam.position); s.rig.quaternion.copy(cam.quaternion);
  const dx = cos(a) * r, dy = sin(a) * r; cam.position.addScaledVector(right, dx).addScaledVector(up, dy);
  cam.updateProjectionMatrix(); const m = cam.projectionMatrix.elements; m[8] -= (dx * m[0]) / s.focus; m[9] -= (dy * m[5]) / s.focus; cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
  s.key.position.x += (rnd(i, 21) - 0.5) * 0.9; s.key.position.y += (rnd(i, 22) - 0.5) * 0.9;
  renderer.setRenderTarget(frame); renderer.clear(); renderer.render(s.scene, cam);
  s.key.position.x -= (rnd(i, 21) - 0.5) * 0.9; s.key.position.y -= (rnd(i, 22) - 0.5) * 0.9;
  for (const p of lit) p.y -= lift;
  total.scissor.set(0, Math.round(from * H), W, Math.round(to * H) - Math.round(from * H)); total.scissorTest = true; add.material.uniforms.k.value = 1 / SAMPLES; renderer.autoClear = false; renderer.setRenderTarget(total); add.render(renderer); renderer.autoClear = true;
};
window.renderAt = async (t) => {
  const shots = await ready;
  renderer.setClearColor(0, 1); total.scissorTest = false; renderer.setRenderTarget(total); renderer.clear();
  for (let i = 0; i < SAMPLES; i++) {
    const ti = t + ((i + 0.5) / SAMPLES - 0.5) * (0.5 / 30); // 180 degree shutter
    const live = shots.filter((x) => ti >= x.in && ti < x.to), next = live[1], p = next ? glide(ramp(ti, next.in, live[0].to)) : 0;
    if (live[0] && p < 0.999) drawShot(live[0], ti, i, p, p, 1);
    if (next && p > 0.001) drawShot(next, ti, i, p - 1, 0, p);
  }
  renderer.setRenderTarget(null); grade.uniforms.time.value = t; grade.uniforms.fade.value = ramp(t, 0, 0.4) * (1 - ramp(t, 34.2, 35));
  composer.render(); return 'ok';
};

// the website's transparent art: [objects, centre x, centre y, width, height] in scene units -> PNG (tools/render-sprites.mjs)
window.sprite = async (name) => {
  await ready; const at = (o, x = 0, y = 0, z = 0, k = 1) => { o.position.set(x, y, z); o.scale.multiplyScalar(k); return o; }, tilt = (o, a = 0.16) => { o.rotation.x = a; return o; };
  const make = {
    medallion: () => [kit.medallion, 0, 0.35, 4.3, 4.3],
    toran: () => { const g = toran(); g.userData.bells.forEach((b) => g.remove(b)); g.position.z = 9; return [[g], -3.5 / 6, 2.4, 3.5 / 3, 0.86]; },
    bell: () => [[bell()], 0, -0.28, 0.8, 0.8],
    name: () => [[fit(word('धुर्य', 1, 0.22, red), 2)], 0, 0, 2.3, 1.85],
    plaque: () => { const l1 = at(fit(word('जावळाचा', 1, 0.1, bright), 1.95), 0, 0.27, 0.16), l2 = at(fit(word('सोहळा', 1, 0.1, bright), 1.45), 0, -0.31, 0.16); return [[plaque(3.35, 1.32), l1, l2], 0, 0, 3.6, 1.55]; },
    samai: () => [[samai()], 0, 1.72, 2.3, 3.8], kalash: () => [[tilt(kalash())], 0, 1.45, 2.9, 3.5], modak: () => [[tilt(modaks(), 0.3)], 0, 0.45, 3, 1.9],
    date: () => [[fit(word('१२', 1, 0.3, red), 2)], 0, 0, 2.4, 2.1],
    marigold: () => [[flowers([[0, 0, 0, 1, 0]])], 0, 0, 2.2, 2.2], marigold2: () => [[flowers([[0, 0, 0, 1, 1]])], 0, 0, 2.2, 2.2],
    wreath: () => [[kit.medallion[1]], 0, 0.35, 4.3, 4.3], rangoli: () => null,
  };
  if (!make[name]) return Object.keys(make);
  if (name === 'rangoli') return rangoli.image.toDataURL('image/png');
  const [objects, x, y, w, h] = make[name](), scene = new THREE.Scene(), size = 2400, k = size / max(w, h); scene.environment = env; scene.add(...objects, new THREE.HemisphereLight(0xfff4dc, 0xe0a560, 0.9));
  const key = new THREE.SpotLight(0xfff0d8, 230, 60, 0.6, 0.8); key.position.set(x - 4, y + 7, 8); key.target.position.set(x, y, 0); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -0.0004; key.shadow.normalBias = 0.02; scene.add(key, key.target);
  const cam = new THREE.OrthographicCamera(-w / 2, w / 2, h / 2, -h / 2, 0.1, 60); cam.position.set(x, y, 20);
  scene.traverse((o) => { if (o.material === flameMat) o.material = new THREE.MeshBasicMaterial({ color: 0xff9a1f }); });
  renderer.setRenderTarget(null); renderer.setClearColor(0, 0); renderer.setSize(Math.round(w * k), Math.round(h * k), false); renderer.clear(); renderer.render(scene, cam);
  return renderer.domElement.toDataURL('image/png');
};
