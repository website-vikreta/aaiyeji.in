// Builds the WhatsApp / social share cards: public/img/og.webp (English) and og-hi.webp (Hindi).
// Usage: node tools/og.mjs      (needs playwright + Chrome; set PW_FROM=/path/to/package.json if it is installed elsewhere)
// Couple art: drop a transparent cut-out at public/img/og-couple.webp and re-run; until then the Ganesh emblem sits in the arch.
import { createRequire } from "node:module";
import { existsSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { pathToFileURL, fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
import { content } from "../src/content.js";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const { chromium } = createRequire(process.env.PW_FROM || import.meta.url)("playwright");
const img = (n) => pathToFileURL(resolve(root, "public/img", n)).href;
const hasCouple = existsSync(resolve(root, "public/img/og-couple.webp"));

const card = (lang) => {
  const c = content[lang], hi = lang === "hi";
  const names = `<span style="text-align:right">${c.groom}</span><i>&amp;</i><span style="text-align:left">${c.bride}</span>`;
  return `<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Montserrat:wght@500&family=Noto+Sans+Devanagari:wght@500&family=Great+Vibes&family=Tiro+Devanagari+Hindi:ital@0;1&family=Yatra+One&family=Cormorant+Garamond:wght@600&display=swap">
<style>
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;position:relative;overflow:hidden;background:#F8F1DD;color:#4B3A2B;text-align:center;font-family:Montserrat,"Noto Sans Devanagari",sans-serif}
.bg{position:absolute;inset:0;background:radial-gradient(90% 120% at 25% 40%,#FBF6E6,#F4E8CC)}
.frame{position:absolute;inset:16px;border:1.5px solid rgba(166,124,46,.55)}
.frame::after{content:"";position:absolute;inset:7px;border:1px solid rgba(166,124,46,.28)}
.fo{position:absolute;width:150px;opacity:.9}.fo.tl{left:16px;top:16px}
.txt{position:absolute;left:40px;top:0;width:590px;height:630px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px}
.k{font-size:${hi ? 30 : 23}px;letter-spacing:${hi ? ".1em" : ".42em"};color:#A67C2E;text-transform:uppercase}
.n{font:400 ${hi ? 78 : 72}px/1.05 ${hi ? '"Yatra One"' : '"Great Vibes"'},serif;color:#7B2A33;white-space:nowrap}
.n{display:grid;grid-template-columns:1fr auto 1fr;column-gap:.3em;align-items:baseline;width:100%}.n i{font-style:normal;color:#A67C2E;${hi ? "font:600 .8em 'Cormorant Garamond',serif;" : ""}}
.r{display:flex;align-items:center;gap:18px;width:400px}.r b{flex:1;height:1.5px;background:linear-gradient(90deg,transparent,#A67C2E)}.r b:last-child{transform:scaleX(-1)}.r img{width:46px}
.d{font-size:${hi ? 30 : 23}px;letter-spacing:${hi ? ".04em" : ".22em"};text-transform:uppercase;font-weight:500}
.v{font-size:${hi ? 24 : 15.5}px;letter-spacing:${hi ? ".03em" : ".14em"};text-transform:uppercase;color:#7a6650}
.arch{position:absolute;right:46px;bottom:0;height:590px}
.emb{position:absolute;right:${46 + 215}px;bottom:150px;width:200px;transform:translateX(50%)}
.cp{position:absolute;right:46px;bottom:14px;height:470px;width:${Math.round(590 * 0.883)}px;object-fit:contain;object-position:bottom}
</style>
<div class="bg"></div><div class="frame"></div>
<img class="fo tl" src="${img("foliage.webp")}">
<img class="arch" src="${img("arch.webp")}">
${hasCouple ? `<img class="cp" src="${img("og-couple.webp")}">` : `<img class="emb" src="${img("emblem.webp")}">`}
<div class="txt">
  <div class="k">${hi ? "शुभ विवाह" : "The Wedding of"}</div>
  <div class="n">${names}</div>
  <div class="r"><b></b><img src="${img("morpankh.webp")}"><b></b></div>
  <div class="d">${c.date.replace(/^[^,]+,\s*/, "")}</div>
  <div class="v">${c.venueShort}</div>
</div>`;
};

const b = await chromium.launch({ executablePath: process.env.CHROME || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" });
for (const [lang, file] of [["en", "og.webp"], ["hi", "og-hi.webp"]]) {
  const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
  const f = resolve(tmpdir(), `og-${lang}.html`); writeFileSync(f, card(lang));
  await p.goto(pathToFileURL(f).href, { waitUntil: "networkidle" });
  await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(400);
  await p.screenshot({ path: resolve(root, "public/img", file), type: "jpeg", quality: 90 });
  console.log("wrote public/img/" + file, hasCouple ? "(with couple)" : "(emblem placeholder)");
  await p.close();
}
await b.close();
