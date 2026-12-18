// Turns the Marathi words into correctly joined outlines (HarfBuzz does the जोडाक्षरे), then bundles film.js.
import { build } from 'esbuild';
import { readFileSync } from 'node:fs';
import * as hb from 'harfbuzzjs';
const face = new hb.Face(new hb.Blob(new Uint8Array(readFileSync('fonts/Yatra.ttf')).buffer)), font = new hb.Font(face);
const words = {};
for (const text of ['धुर्य', 'जावळाचा', 'सोहळा', '१२']) {
  const b = new hb.Buffer(); b.addText(text); b.guessSegmentProperties(); hb.shape(font, b);
  const pos = b.getGlyphPositions(); let x = 0; const glyphs = [];
  b.getGlyphInfos().forEach((g, i) => {
    if (g.codepoint === 0) throw new Error(`missing glyph in ${text}`);
    const d = font.glyphToPath(g.codepoint); if (d) glyphs.push({ d, x: x + pos[i].xOffset, y: pos[i].yOffset }); x += pos[i].xAdvance;
  });
  words[text] = { glyphs, w: x, upem: face.upem };
}
await build({ entryPoints: ['film.js'], bundle: true, format: 'iife', outfile: 'film.bundle.js', define: { WORDS: JSON.stringify(words) } });
