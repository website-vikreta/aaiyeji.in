// Turns the Gemini PNGs in art-src/ into web-ready WebP in public/img/.
// Keys out #FF00FF, removes the ✦ watermark, trims, resizes.
// sharp isn't a dependency here; run with the copy in aaiyeji:
//   NODE_PATH=../aaiyeji/node_modules node tools/process-art.cjs
const sharp = require("sharp");
const path = require("path");
const SRC = path.join(__dirname, "../art-src/");
const OUT = path.join(__dirname, "../public/img/");

async function raw(file, extract) {
  let img = sharp(SRC + file + ".png").ensureAlpha();
  if (extract) img = img.extract(extract);
  const { data, info } = await img.raw().toBuffer({ resolveWithObject: true });
  return { data, w: info.width, h: info.height };
}
const px = (im, x, y) => (y * im.w + x) * 4;

// Copy a box from (sx,sy) onto (dx,dy); flip mirrors it horizontally.
function patch(im, sx, sy, dx, dy, s, flip) {
  for (let y = 0; y < s; y++)
    for (let x = 0; x < s; x++) {
      const from = px(im, sx + (flip ? s - 1 - x : x), sy + y), to = px(im, dx + x, dy + y);
      for (let c = 0; c < 4; c++) im.data[to + c] = im.data[from + c];
    }
}
function fill(im, cx, cy, s) {
  for (let y = cy - s; y < cy + s; y++)
    for (let x = cx - s; x < cx + s; x++) { const i = px(im, x, y); im.data[i] = 255; im.data[i + 1] = 0; im.data[i + 2] = 255; }
}
// Magenta → alpha, un-mixing the magenta from soft edges. Pixels within 3px of
// the background get a looser key so the pink fringe goes, while the
// rani-pink pheta inside the figure is left alone.
function key(im) {
  const d = im.data, src = Buffer.from(d);
  const mag = (i) => Math.min(src[i], src[i + 2]) - src[i + 1];
  const set = (i, a) => {
    if (a === 0) { d[i + 3] = 0; return; }
    if (a < 1) {
      d[i] = Math.max(0, Math.min(255, (src[i] - (1 - a) * 255) / a));
      d[i + 1] = Math.min(255, src[i + 1] / a);
      d[i + 2] = Math.max(0, Math.min(255, (src[i + 2] - (1 - a) * 255) / a));
    }
    d[i + 3] = Math.round(a * 255);
  };
  const clamp = (v) => Math.max(0, Math.min(1, v));
  for (let i = 0; i < d.length; i += 4) set(i, clamp((210 - mag(i)) / 90));
  const bg = new Uint8Array(im.w * im.h);
  for (let k = 0; k < bg.length; k++) bg[k] = d[k * 4 + 3] === 0;
  const R = 3;
  for (let y = 0; y < im.h; y++) for (let x = 0; x < im.w; x++) {
    const i = px(im, x, y);
    if (d[i + 3] === 0) continue;
    let near = false;
    for (let dy = -R; dy <= R && !near; dy++) for (let dx = -R; dx <= R; dx++) {
      const yy = y + dy, xx = x + dx;
      if (yy >= 0 && yy < im.h && xx >= 0 && xx < im.w && bg[yy * im.w + xx]) { near = true; break; }
    }
    if (near) set(i, clamp((150 - mag(i)) / 110));
  }
}
// Key out an arbitrary flat background colour (Gemini sometimes paints hot pink
// instead of #FF00FF). Distance-based, so the pink lotus is kept.
function keyColor(im, bg) {
  const d = im.data, src = Buffer.from(d);
  const dist = (i) => Math.hypot(src[i] - bg[0], src[i + 1] - bg[1], src[i + 2] - bg[2]);
  for (let i = 0; i < d.length; i += 4) {
    const a = Math.max(0, Math.min(1, (dist(i) - 45) / 70));
    if (a === 0) { d[i + 3] = 0; continue; }
    if (a < 1) for (let c = 0; c < 3; c++) d[i + c] = Math.max(0, Math.min(255, (src[i + c] - (1 - a) * bg[c]) / a));
    d[i + 3] = Math.round(a * 255);
  }
}
// Lamp glows painted over magenta stay pink after keying; turn leftover pink warm gold.
// Only for art with no pink of its own (pergola), since it would eat a rani-pink pheta.
function goldGlow(im) {
  const d = im.data;
  for (let i = 0; i < d.length; i += 4) {
    if (!d[i + 3]) continue;
    const pink = Math.min(d[i], d[i + 2]) - d[i + 1];
    if (pink > 30) { const t = Math.min(1, (pink - 30) / 80); d[i] = 255; d[i + 1] = Math.round(d[i + 1] * (1 - t) + 196 * t); d[i + 2] = Math.round(d[i + 2] * (1 - t) + 110 * t); }
  }
}
function clear(im, cx, cy, r) {
  for (let y = cy - r; y < cy + r; y++) for (let x = cx - r; x < cx + r; x++) im.data[px(im, x, y) + 3] = 0;
}
// Crop to the box of non-transparent pixels.
function bbox(im) {
  let x0 = im.w, y0 = im.h, x1 = 0, y1 = 0;
  for (let y = 0; y < im.h; y++) for (let x = 0; x < im.w; x++)
    if (im.data[px(im, x, y) + 3] > 8) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  return { left: x0, top: y0, width: x1 - x0 + 1, height: y1 - y0 + 1 };
}
async function save(im, name, width, q = 80) {
  await sharp(im.data, { raw: { width: im.w, height: im.h, channels: 4 } })
    .extract(bbox(im)).resize({ width, withoutEnlargement: true })
    .webp({ quality: q, alphaQuality: 90, effort: 6 }).toFile(OUT + name + ".webp");
}
const WM = [1307, 2434, 54]; // watermark box (x, y, size) on 1449×2576

(async () => {
  require("fs").mkdirSync(OUT, { recursive: true });

  // Doors: keep only the leaf, cut the bottom strip that carries the watermark.
  await save(await raw("door-left", { left: 0, top: 0, width: 833, height: 2420 }), "door-l", 700);
  // Gemini's right leaf doesn't line up with the left one's medallion, so the
  // right door is the left one mirrored (temple doors are symmetric anyway).
  await sharp(OUT + "door-l.webp").flop().toFile(OUT + "door-r.webp");

  let im = await raw("garland"); fill(im, 2500, 570, 45); key(im); await save(im, "garland", 1400);
  for (const f of ["haldi-top", "vivah-top", "vivah-couple"]) {
    im = await raw(f); fill(im, WM[0] + 27, WM[1] + 27, 40); key(im); await save(im, f, 1000);
  }
  im = await raw("haldi-couple"); patch(im, 1257, WM[1], WM[0], WM[1], WM[2], true); key(im); await save(im, "haldi-couple", 1000);

  // Sides: split into the left (lamp) and right (kalash) groups.
  im = await raw("vivah-sides", { left: 0, top: 1000, width: 520, height: 1576 }); key(im); await save(im, "vivah-side-l", 420);
  im = await raw("vivah-sides", { left: 929, top: 1000, width: 520, height: 1576 });
  patch(im, WM[0] - 929 - 56, WM[1] - 1000, WM[0] - 929, WM[1] - 1000, WM[2]); key(im); await save(im, "vivah-side-r", 420);

  im = await raw("closing"); patch(im, WM[0] + 62, WM[1], WM[0], WM[1], WM[2]); await save(im, "closing", 1000, 78);
  im = await raw("paper"); patch(im, WM[0] - 200, WM[1], WM[0], WM[1], WM[2]); await save(im, "paper", 900, 60);
  // Hero: sky, frame (top-anchored, full width) and couple (bottom-anchored, full width).
  im = await raw("hero-bg"); patch(im, WM[0] - 120, WM[1], WM[0], WM[1], WM[2]); await save(im, "hero-bg", 1000, 72);
  im = await raw("hero-frame"); fill(im, WM[0] + 27, WM[1] + 27, 40); key(im); await save(im, "hero-frame", 1000);
  im = await raw("hero-couple"); patch(im, WM[0] - 90, WM[1], WM[0], WM[1], WM[2]); key(im); await save(im, "hero-couple", 1000);

  // WhatsApp/OG share card: 1200×630 crop of the master around the couple and sun.
  for (const n of ["og-mr", "og-en"])
    await sharp(SRC + "hero-master.png").extract({ left: 0, top: 1420, width: 1449, height: 761 })
      .resize(1200, 630).jpeg({ quality: 82, mozjpeg: true }).toFile(OUT + n + ".jpg");
  // Venue florals (painted on hot pink).
  im = await raw("florals-corner"); keyColor(im, [228, 30, 131]); clear(im, 1818, 1818, 60); await save(im, "florals-corner", 640);
  im = await raw("florals-sprig"); keyColor(im, [231, 23, 132]); clear(im, 2463, 1335, 60); await save(im, "florals-sprig", 720);
  // Mandap pergola (Scene 9): fill the ✦ watermark with magenta, then key.
  im = await raw("pergola-arch"); fill(im, 1625, 2175, 34); key(im); goldGlow(im); await save(im, "pergola-arch", 900);
  im = await raw("pergola-top"); fill(im, 2540, 592, 30); key(im); goldGlow(im); await save(im, "pergola-top", 1400);
  // Arched doorway at the hero's bottom edge (Scene 10). Watermark sits on the right
  // pillar, so patch it from the mirrored left pillar. The cream inside the arch is
  // flood-filled out, so the page's paper texture shows through.
  im = await raw("hero-arch-edge"); patch(im, 4, 800, 2542, 800, 30, true); key(im);
  {
    const H = im.h, seen = new Uint8Array(im.w * H), st = [[1288, 820]], d = im.data;
    const cream = (i) => d[i] > 235 && d[i + 1] > 228 && d[i + 2] > 205 && d[i] - d[i + 2] < 40;
    while (st.length) {
      const [x, y] = st.pop(), k = y * im.w + x;
      if (x < 0 || y < 0 || x >= im.w || y >= H || seen[k] || !cream(k * 4)) continue;
      seen[k] = 1;
      d[k * 4 + 3] = 0;
      st.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]);
    }
  }
  await sharp(im.data, { raw: { width: im.w, height: im.h, channels: 4 } }).resize({ width: 1400 }).webp({ quality: 80, alphaQuality: 90, effort: 6 }).toFile(OUT + "hero-arch-edge.webp");

  // Scene 11: terrace step under the hero. Watermark patched from the cream to its left.
  im = await raw("hero-step"); patch(im, 2380, 534, 2471, 534, 60); await save(im, "hero-step", 1600, 78);
  // Scene 12: stone frame for the invite (cream cut out so the page paper shows) and the couple.
  im = await raw("invite-frame"); patch(im, 84, 2067, 1515, 2067, 60, true);
  {
    const d = im.data, seen = new Uint8Array(im.w * im.h);
    const st = [[830, 1200], [5, 5], [im.w - 5, 5], [5, im.h - 5], [im.w - 5, im.h - 5], [600, 522], [1060, 522]];
    const cream = (i) => d[i] > 232 && d[i + 1] > 222 && d[i + 2] > 195 && d[i] - d[i + 2] < 45;
    while (st.length) {
      const [x, y] = st.pop(), k = y * im.w + x;
      if (x < 0 || y < 0 || x >= im.w || y >= im.h || seen[k] || !cream(k * 4)) continue;
      seen[k] = 1; d[k * 4 + 3] = 0;
      st.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]);
    }
  }
  await sharp(im.data, { raw: { width: im.w, height: im.h, channels: 4 } }).resize({ width: 1000 }).webp({ quality: 80, alphaQuality: 90, effort: 6 }).toFile(OUT + "invite-frame.webp");
  im = await raw("invite-couple"); fill(im, 1632, 2216, 45); key(im);
  // The step shadow under their feet was painted magenta-dark; turn it into a soft brown shadow.
  for (let y = 2060; y < im.h; y++) for (let x = 0; x < im.w; x++) {
    const i = px(im, x, y), d = im.data;
    if (d[i + 3] && Math.min(d[i], d[i + 2]) - d[i + 1] > 20) { d[i] = 70; d[i + 1] = 45; d[i + 2] = 30; d[i + 3] = Math.round(d[i + 3] * .45); }
  }
  await save(im, "invite-couple", 700);

  // Scene 13: one frame for every event. The foot (fern corner) is also cut out on its own so a card
  // taller than 3:4 keeps the fern at its bottom edge.
  im = await raw("event-frame", { left: 0, top: 0, width: 1659, height: 1600 });
  // fade the bottom 160px to transparent so a taller card shows no cut line through the leaves
  for (let y = 1440; y < 1600; y++) for (let x = 0; x < im.w; x++) im.data[px(im, x, y) + 3] = Math.round(255 * (1600 - y) / 160);
  await sharp(im.data, { raw: { width: im.w, height: im.h, channels: 4 } }).resize({ width: 1000 }).webp({ quality: 78, alphaQuality: 80, effort: 6 }).toFile(OUT + "event-top.webp");
  im = await raw("event-frame", { left: 0, top: 1500, width: 1659, height: 712 });
  for (let y = 0; y < 140; y++) for (let x = 0; x < im.w; x++) im.data[px(im, x, y) + 3] = Math.round(255 * y / 140);
  await sharp(im.data, { raw: { width: im.w, height: im.h, channels: 4 } }).resize({ width: 1000 }).webp({ quality: 78, alphaQuality: 80, effort: 6 }).toFile(OUT + "event-foot.webp");
  // Mehendi bride (Scene 13B) on magenta; ✦ watermark bottom-right.
  im = await raw("mehendi-bride"); fill(im, 1610, 1935, 45); key(im); await save(im, "mehendi-bride", 700);
  // Scene 12: Haldi frame base. Cropped so its pillar shafts land exactly on the event frame's
  // shafts (inner edges at 3.5% / 96.5% of the card): base x 130..1317 → card 0..100%.
  im = await raw("haldi-base"); patch(im, 80, 2448, 1328, 2448, 44, true); key(im);
  const HB = { left: 130, width: 1187 };
  const cut = async (top, height, name) => sharp(im.data, { raw: { width: im.w, height: im.h, channels: 4 } })
    .extract({ ...HB, top, height }).resize({ width: 1000 }).webp({ quality: 80, alphaQuality: 90, effort: 6 }).toFile(OUT + name + ".webp");
  await cut(1500, 1076, "haldi-base");   // banana, lamp, kalash, bases and floor
  await cut(1150, 250, "pillar-shaft");  // plain carved shafts, tiled between the arch and the base
  // Haldi couple on their own: drop the bowl/kalash (the base has them) and the grey tile floor.
  im = await raw("haldi-couple"); patch(im, 1257, WM[1], WM[0], WM[1], WM[2], true); key(im);
  {
    // Flood the floor from the bottom edge: a pixel is floor if its colour lies near the line from
    // shadow brown to tile beige (grout sits on it too). Stops at feet, saree and churidar.
    const d = im.data, x0 = 446, x1 = Math.round(im.w * .735), y0 = 2328; // just above the floor line
    const A = [95, 70, 45], B = [212, 192, 166], AB = B.map((v, k) => v - A[k]), L = AB.reduce((t, v) => t + v * v, 0);
    const floor = (i) => {
      const t = Math.max(0, Math.min(1, AB.reduce((u, v, k) => u + (d[i + k] - A[k]) * v, 0) / L));
      return Math.hypot(...[0, 1, 2].map((k) => d[i + k] - (A[k] + t * AB[k]))) < 24;
    };
    const seen = new Uint8Array(im.w * im.h), st = [];
    for (let x = x0; x <= x1; x++) st.push([x, im.h - 1]);
    while (st.length) {
      const [x, y] = st.pop(), k = y * im.w + x;
      if (x < x0 || x > x1 || y < y0 || y >= im.h || seen[k]) continue;
      // churidar legs are the same colour as lit tiles: inside them only shadowed floor (dark) goes
      if (y < 2495 && ((x > 512 && x < 601) || (x > 627 && x < 703)) && d[k * 4] + d[k * 4 + 1] + d[k * 4 + 2] > 500) continue;
      seen[k] = 1; const i = k * 4;
      if (d[i + 3] && !floor(i)) continue;
      d[i + 3] = 0; st.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]);
    }
    for (let y = 0; y < im.h; y++) for (let x = 0; x < im.w; x++) if (x < x0 || x > x1) d[px(im, x, y) + 3] = 0;
    // drop loose bits left on the floor (bowl rim, petals): keep pieces joined to the body above y0
    const lab = new Int32Array(im.w * im.h);
    for (let y = y0; y < im.h; y++) for (let x = x0; x <= x1; x++) {
      const k0 = y * im.w + x; if (lab[k0] || !d[k0 * 4 + 3]) continue;
      const comp = [], q = [k0]; lab[k0] = 1; let body = false;
      while (q.length) {
        const k = q.pop(); comp.push(k); const cx = k % im.w, cy = (k / im.w) | 0; if (cy === y0) body = true;
        for (const [nx, ny] of [[cx + 1, cy], [cx - 1, cy], [cx, cy + 1], [cx, cy - 1]]) {
          if (nx < x0 || nx > x1 || ny < y0 || ny >= im.h) continue;
          const n = ny * im.w + nx; if (!lab[n] && d[n * 4 + 3]) { lab[n] = 1; q.push(n); }
        }
      }
      if (!body && comp.length < 6000) for (const k of comp) d[k * 4 + 3] = 0;
    }
  }
  await save(im, "haldi-pair", 600);
  console.log("done");
})();
