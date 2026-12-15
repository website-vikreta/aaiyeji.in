import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const src = path.resolve(root, "..", "royal-navy", "assets");
const out = path.resolve(root, "public", "assets");

await mkdir(out, { recursive: true });

const images = [
  ["bg-palace-arch.png", "bg-palace-arch.webp", 1170],
  ["art-haldi.png", "art-haldi.webp", 1000],
  ["art-mandap.png", "art-mandap.webp", 1000],
  ["mandala.png", "mandala.webp", 900],
  ["lantern.webp", "lantern.webp", 320],
  ["petal-1.png", "petal-1.webp", 160],
  ["petal-2.png", "petal-2.webp", 160],
  ["petal-3.png", "petal-3.webp", 160],
  ["petal-4.png", "petal-4.webp", 160],
];

for (const [file, target, width] of images) {
  const source = path.join(src, file);
  const meta = await sharp(source).metadata();
  const pipeline = sharp(source).resize({ width: Math.min(width, meta.width ?? width), withoutEnlargement: true });
  if (["petal-1.png", "petal-2.png", "petal-3.png", "petal-4.png", "mandala.png", "lantern.webp"].includes(file)) {
    await pipeline.webp({ quality: 86, alphaQuality: 92 }).toFile(path.join(out, target));
  } else {
    await pipeline.webp({ quality: 80, effort: 6 }).toFile(path.join(out, target));
  }
  const result = await sharp(path.join(out, target)).metadata();
  console.log(target, `${result.width}x${result.height}`);
}

console.log("done");
