import * as THREE from 'three';

/**
 * Applies aspect-ratio-preserving "object-fit: cover" UV mapping to a Texture
 * on a PlaneGeometry so portraits never stretch or squish.
 */
export function applyCoverUV(texture, imgWidth, imgHeight, frameWidth, frameHeight, focusY = 0.62) {
  const imgAspect = imgWidth / Math.max(imgHeight, 1);
  const frameAspect = frameWidth / Math.max(frameHeight, 1);

  if (imgAspect > frameAspect) {
    // Image is wider than frame -> crop left/right symmetrically
    const repeatX = frameAspect / imgAspect;
    texture.repeat.set(repeatX, 1);
    texture.offset.set((1 - repeatX) * 0.5, 0);
  } else {
    // Image is taller than frame -> crop top/bottom biased toward faces (focusY > 0.5 keeps heads in frame)
    const repeatY = imgAspect / frameAspect;
    texture.repeat.set(1, repeatY);
    const maxOffset = 1 - repeatY;
    texture.offset.set(0, Math.min(maxOffset, Math.max(0, maxOffset * focusY)));
  }
  texture.needsUpdate = true;
}

/**
 * High-detail weathered sandstone ashlar texture (512x512) with tonal variation
 * and subtle grain so Gwalior Fort reads like authentic historic masonry.
 */
export function createSandstoneTexture(baseHex = '#cfa26e', stripeHex = '#a87b4b') {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 512, 512);

  const blockH = 64;
  const blockW = 128;
  for (let row = 0; row < 512 / blockH; row++) {
    const offset = row % 2 === 0 ? 0 : blockW / 2;
    for (let col = -1; col < 512 / blockW + 1; col++) {
      const shade = ((row * 7 + col * 13 + 35) % 5) - 2;
      ctx.fillStyle =
        shade > 0
          ? `rgba(255, 240, 212, ${0.035 * shade})`
          : `rgba(74, 42, 20, ${0.038 * Math.abs(shade)})`;
      ctx.fillRect(col * blockW + offset, row * blockH, blockW - 2, blockH - 2);

      ctx.strokeStyle = stripeHex;
      ctx.lineWidth = 3;
      ctx.strokeRect(col * blockW + offset, row * blockH, blockW, blockH);
      ctx.strokeStyle = 'rgba(42, 24, 12, 0.25)';
      ctx.lineWidth = 1;
      ctx.strokeRect(col * blockW + offset + 1, row * blockH + 1, blockW - 2, blockH - 2);
    }
  }

  for (let i = 0; i < 4200; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const sz = Math.random() > 0.85 ? 2.5 : 1.3;
    ctx.fillStyle =
      Math.random() > 0.48
        ? 'rgba(255, 242, 218, 0.08)'
        : 'rgba(62, 34, 16, 0.1)';
    ctx.fillRect(x, y, sz, sz);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(3, 2);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/**
 * Matching procedural bump map for sandstone relief and mortar depth.
 */
export function createSandstoneBumpMap() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#909090';
  ctx.fillRect(0, 0, 512, 512);

  for (let row = 0; row < 8; row++) {
    const offset = row % 2 === 0 ? 0 : 64;
    for (let col = -1; col < 5; col++) {
      ctx.strokeStyle = '#383838';
      ctx.lineWidth = 4;
      ctx.strokeRect(col * 128 + offset, row * 64, 128, 64);
    }
  }

  for (let i = 0; i < 3600; i++) {
    const v = 110 + Math.floor(Math.random() * 70);
    ctx.fillStyle = `rgb(${v},${v},${v})`;
    ctx.fillRect(Math.random() * 512, Math.random() * 512, 2, 2);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 2);
  return tex;
}

/**
 * Realistic carved teak wood palace door texture with grain, plank seams & brass rivets.
 */
export function createWoodDoorTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#3d1d14';
  ctx.fillRect(0, 0, 512, 512);

  for (let x = 0; x < 512; x += 64) {
    ctx.fillStyle = (x / 64) % 2 === 0 ? 'rgba(255,205,160,0.035)' : 'rgba(18,8,5,0.12)';
    ctx.fillRect(x, 0, 64, 512);
    ctx.fillStyle = 'rgba(16,6,4,0.52)';
    ctx.fillRect(x, 0, 3, 512);
  }

  for (let i = 0; i < 900; i++) {
    const x = Math.random() * 512;
    ctx.strokeStyle =
      Math.random() > 0.5 ? 'rgba(84,42,26,0.22)' : 'rgba(22,9,6,0.28)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.bezierCurveTo(
      x + (Math.random() - 0.5) * 8,
      170,
      x + (Math.random() - 0.5) * 8,
      340,
      x,
      512
    );
    ctx.stroke();
  }

  // Carved arched inner relief panel on each door leaf
  ctx.strokeStyle = 'rgba(185, 154, 88, 0.55)';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(76, 404);
  ctx.lineTo(76, 178);
  ctx.quadraticCurveTo(256, 78, 436, 178);
  ctx.lineTo(436, 404);
  ctx.closePath();
  ctx.stroke();

  // Horizontal brass-studded crossbars
  [88, 256, 424].forEach((y) => {
    ctx.fillStyle = '#2a110b';
    ctx.fillRect(0, y - 16, 512, 32);
    ctx.strokeStyle = '#b99a58';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(4, y - 14, 504, 28);

    for (let sx = 32; sx < 512; sx += 64) {
      ctx.fillStyle = '#d4ae58';
      ctx.beginPath();
      ctx.arc(sx, y, 6.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#6f4e18';
      ctx.beginPath();
      ctx.arc(sx + 2, y + 2, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/**
 * Woven royal fabric texture with subtle pleats for the Wedding Mandap canopy & drapes.
 */
export function createFabricTexture(baseHex = '#6e242e', foldHex = '#4f1720') {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 256, 256);

  for (let x = 0; x < 256; x += 24) {
    const grad = ctx.createLinearGradient(x, 0, x + 24, 0);
    grad.addColorStop(0, foldHex);
    grad.addColorStop(0.5, 'rgba(255,228,196,0.09)');
    grad.addColorStop(1, foldHex);
    ctx.fillStyle = grad;
    ctx.fillRect(x, 0, 24, 256);
  }

  for (let y = 0; y < 256; y += 6) {
    ctx.fillStyle = 'rgba(255,235,205,0.03)';
    ctx.fillRect(0, y, 256, 2);
  }

  // Delicate gold zari edge embroidery hint
  ctx.fillStyle = 'rgba(214, 180, 96, 0.35)';
  ctx.fillRect(0, 236, 256, 6);
  ctx.fillRect(0, 246, 256, 3);

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 1);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Man Mandir Palace iconic turquoise, cobalt blue & mustard glazed tile frieze.
 */
export function createTileBandTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#c99c66';
  ctx.fillRect(0, 0, 256, 64);

  ctx.fillStyle = '#1b6d8a';
  ctx.fillRect(0, 10, 256, 44);

  for (let x = 0; x < 256; x += 32) {
    ctx.fillStyle = '#dfb54c';
    ctx.beginPath();
    ctx.moveTo(x + 16, 14);
    ctx.lineTo(x + 28, 32);
    ctx.lineTo(x + 16, 50);
    ctx.lineTo(x + 4, 32);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#154473';
    ctx.beginPath();
    ctx.arc(x + 16, 32, 6, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#fff5dd';
    ctx.beginPath();
    ctx.arc(x + 16, 32, 2.2, 0, Math.PI * 2);
    ctx.fill();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.repeat.set(4, 1);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/**
 * Matching wood grain bump map for realistic teak plank seams & carved relief.
 */
export function createWoodBumpMap() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#9a9a9a';
  ctx.fillRect(0, 0, 512, 512);

  for (let x = 0; x < 512; x += 64) {
    ctx.fillStyle = '#2c2c2c';
    ctx.fillRect(x, 0, 3, 512);
  }

  for (let i = 0; i < 650; i++) {
    const x = Math.random() * 512;
    const v = 120 + Math.floor(Math.random() * 65);
    ctx.strokeStyle = `rgb(${v},${v},${v})`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.bezierCurveTo(x + (Math.random() - 0.5) * 6, 170, x + (Math.random() - 0.5) * 6, 340, x, 512);
    ctx.stroke();
  }

  [88, 256, 424].forEach((y) => {
    ctx.fillStyle = '#d8d8d8';
    ctx.fillRect(0, y - 16, 512, 32);
    ctx.fillStyle = '#ffffff';
    for (let sx = 32; sx < 512; sx += 64) {
      ctx.beginPath();
      ctx.arc(sx, y, 7, 0, Math.PI * 2);
      ctx.fill();
    }
  });

  return new THREE.CanvasTexture(canvas);
}

/**
 * Large sandstone palace courtyard flagstone paving texture (distinct from wall ashlar).
 */
export function createCourtyardFloorTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#c4986a';
  ctx.fillRect(0, 0, 512, 512);

  const step = 128;
  for (let y = 0; y < 512; y += step) {
    for (let x = 0; x < 512; x += step) {
      const shade = (((x / step) * 5 + (y / step) * 11) % 5) - 2;
      ctx.fillStyle =
        shade > 0
          ? `rgba(255, 240, 210, ${0.04 * shade})`
          : `rgba(68, 38, 18, ${0.045 * Math.abs(shade)})`;
      ctx.fillRect(x + 3, y + 3, step - 6, step - 6);

      ctx.strokeStyle = 'rgba(72, 44, 24, 0.36)';
      ctx.lineWidth = 4;
      ctx.strokeRect(x, y, step, step);

      // Subtle inner bevel highlight
      ctx.strokeStyle = 'rgba(255, 238, 204, 0.14)';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(x + 5, y + 5, step - 10, step - 10);
    }
  }

  for (let i = 0; i < 3200; i++) {
    ctx.fillStyle =
      Math.random() > 0.5 ? 'rgba(255, 242, 218, 0.06)' : 'rgba(58, 32, 16, 0.08)';
    ctx.fillRect(Math.random() * 512, Math.random() * 512, 2, 2);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(9, 9);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/**
 * Ceremonial Indian lotus mandala floor medallion texture for the Wedding Mandap dais.
 */
export function createMandalaTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  const cx = 256;
  const cy = 256;

  ctx.fillStyle = '#5c1e28';
  ctx.fillRect(0, 0, 512, 512);

  // Outer gold & ivory concentric rings
  [
    [244, '#cfa652'],
    [226, '#fff4dc'],
    [214, '#762b35'],
    [198, '#b99a58'],
  ].forEach(([r, col]) => {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fillStyle = col;
    ctx.fill();
  });

  // 16 outer lotus petals
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(a);
    ctx.beginPath();
    ctx.moveTo(0, -190);
    ctx.quadraticCurveTo(22, -148, 0, -108);
    ctx.quadraticCurveTo(-22, -148, 0, -190);
    ctx.fillStyle = i % 2 === 0 ? '#fff5e0' : '#d9b45b';
    ctx.fill();
    ctx.strokeStyle = '#762b35';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();
  }

  // Inner scalloped star medallion
  ctx.beginPath();
  ctx.arc(cx, cy, 102, 0, Math.PI * 2);
  ctx.fillStyle = '#4e1820';
  ctx.fill();
  ctx.strokeStyle = '#d4ae5a';
  ctx.lineWidth = 4;
  ctx.stroke();

  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(a);
    ctx.beginPath();
    ctx.moveTo(0, -88);
    ctx.quadraticCurveTo(18, -50, 0, -24);
    ctx.quadraticCurveTo(-18, -50, 0, -88);
    ctx.fillStyle = '#d4ae5a';
    ctx.fill();
    ctx.restore();
  }

  ctx.beginPath();
  ctx.arc(cx, cy, 24, 0, Math.PI * 2);
  ctx.fillStyle = '#fff5e0';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(cx, cy, 10, 0, Math.PI * 2);
  ctx.fillStyle = '#762b35';
  ctx.fill();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/**
 * Woven vertical pleat bump map for silk canopy & drapes.
 */
export function createFabricBumpMap() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  for (let x = 0; x < 256; x += 24) {
    const g = ctx.createLinearGradient(x, 0, x + 24, 0);
    g.addColorStop(0, '#505050');
    g.addColorStop(0.5, '#d8d8d8');
    g.addColorStop(1, '#505050');
    ctx.fillStyle = g;
    ctx.fillRect(x, 0, 24, 256);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 1);
  return tex;
}

/**
 * Soft circular glow sprite for golden atmospheric dust & marigold motes
 * (eliminates blocky square WebGL points).
 */
export function createSoftGlowTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
  grad.addColorStop(0, 'rgba(255, 238, 178, 1)');
  grad.addColorStop(0.35, 'rgba(244, 198, 98, 0.7)');
  grad.addColorStop(1, 'rgba(244, 198, 98, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(canvas);
}

function drawOrnateBorder(ctx, w, h, borderColor, bg, innerBg) {
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = borderColor;
  ctx.lineWidth = 10;
  ctx.strokeRect(18, 18, w - 36, h - 36);

  ctx.fillStyle = innerBg;
  ctx.fillRect(34, 34, w - 68, h - 68);

  ctx.strokeStyle = borderColor;
  ctx.lineWidth = 3;
  ctx.strokeRect(34, 34, w - 68, h - 68);

  const cs = 14;
  [
    [34, 34],
    [w - 34, 34],
    [34, h - 34],
    [w - 34, h - 34],
  ].forEach(([cx, cy]) => {
    ctx.fillStyle = borderColor;
    ctx.beginPath();
    ctx.moveTo(cx, cy - cs);
    ctx.lineTo(cx + cs, cy);
    ctx.lineTo(cx, cy + cs);
    ctx.lineTo(cx - cs, cy);
    ctx.closePath();
    ctx.fill();
  });
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = String(text).split(' ');
  let line = '';
  let curY = y;
  for (let i = 0; i < words.length; i++) {
    const testLine = line + words[i] + ' ';
    if (ctx.measureText(testLine).width > maxWidth && i > 0) {
      ctx.fillText(line.trim(), x, curY);
      line = words[i] + ' ';
      curY += lineHeight;
    } else {
      line = testLine;
    }
  }
  ctx.fillText(line.trim(), x, curY);
  return curY + lineHeight;
}

/**
 * Engraved architectural inscription plaque texture supporting both Latin & Devanagari fonts.
 */
export function createPlaqueTexture({
  kicker = '',
  title = '',
  lines = [],
  accent = '#b99a58',
  bg = '#42191e',
  innerBg = '#fff8ec',
  titleColor = '#762b35',
  textColor = '#49372c',
  width = 1024,
  height = 640,
  darkTheme = false,
  compact = false,
  isHindi = false,
}) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  drawOrnateBorder(ctx, width, height, accent, bg, innerBg);

  const serifFont = isHindi
    ? '"Noto Serif Devanagari", Georgia, serif'
    : '"Cormorant Garamond", Georgia, serif';
  const sansFont = isHindi
    ? '"Noto Sans Devanagari", Poppins, sans-serif'
    : 'Poppins, sans-serif';

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  if (compact) {
    if (kicker) {
      ctx.fillStyle = '#e4c273';
      ctx.font = `500 ${isHindi ? 30 : 26}px ${sansFont}`;
      ctx.fillText(isHindi ? kicker : kicker.toUpperCase(), width / 2, height * 0.32);
    }
    ctx.fillStyle = titleColor;
    ctx.font = `600 ${isHindi ? 52 : 56}px ${serifFont}`;
    ctx.fillText(title, width / 2, height * (kicker ? 0.69 : 0.52));
  } else {
    let cursorY = kicker ? Math.round(height * 0.21) : Math.round(height * 0.28);

    if (kicker) {
      ctx.fillStyle = darkTheme ? '#e4c273' : '#9c7d3c';
      ctx.font = `600 ${isHindi ? 29 : 25}px ${sansFont}`;
      ctx.fillText(isHindi ? kicker : kicker.toUpperCase(), width / 2, cursorY);
      cursorY += isHindi ? 64 : 62;
    }

    ctx.fillStyle = titleColor;
    const titleSize = lines.length > 0 ? (isHindi ? 58 : 66) : (isHindi ? 62 : 70);
    ctx.font = `700 ${titleSize}px ${serifFont}`;
    cursorY = wrapText(ctx, title, width / 2, cursorY, width - 150, titleSize + 10);

    if (lines.length > 0) {
      ctx.strokeStyle = accent;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(width / 2 - 120, cursorY - 14);
      ctx.lineTo(width / 2 + 120, cursorY - 14);
      ctx.stroke();

      cursorY += 32;
      lines.forEach((entry) => {
        const isBold = typeof entry === 'object' && entry.bold;
        const isAccent = typeof entry === 'object' && entry.accent;
        const txt = typeof entry === 'object' ? entry.text : entry;
        ctx.fillStyle = isAccent ? (darkTheme ? '#f5cf72' : '#762b35') : textColor;
        const size = isBold ? (isHindi ? 30 : 30) : (isHindi ? 27 : 27);
        ctx.font = `${isBold ? 600 : 400} ${size}px ${sansFont}`;
        cursorY = wrapText(ctx, txt, width / 2, cursorY, width - 150, size + 14);
        cursorY += 6;
      });
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}
