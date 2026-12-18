"""Quiet repeating pattern behind the album (site/img/tile.webp).
Uses client/art/tile-kid.png (small motifs on pure white, none touching the edge) when it is there, otherwise the paintings already in the site.
Usage: python tools/make-tile.py"""
import os, cv2, numpy as np
from PIL import Image
S, SOFT, src = 900, .42, 'client/art/tile-kid.png'
if os.path.exists(src):
    im = Image.open(src).convert('RGB'); k = im.width / 2048; im = im.crop([round(v * k) for v in (114, 114, 1906, 1906)])   # less empty rim, so the repeat has even gaps
    a = np.asarray(im.resize((S, S), Image.LANCZOS)).astype(np.float32); al = np.clip((250 - a.min(2)) / 40, 0, 1)
    ink = cv2.morphologyEx((al > .25).astype(np.uint8), cv2.MORPH_CLOSE, np.ones((3, 3), np.uint8)); shapes, tree = cv2.findContours(ink, cv2.RETR_CCOMP, cv2.CHAIN_APPROX_NONE)
    fill = np.zeros((S, S), np.uint8)   # white butter and jasmine stay white, gaps between feather barbs stay open
    for c, h in zip(shapes, tree[0]):
        if h[3] >= 0 and cv2.contourArea(c) > 30: cv2.drawContours(fill, [c], -1, 255, -1)
    white = (a.min(2) > 225) & (fill > 0); al[white] = np.maximum(al[white], .8)
    rgb = np.clip((a - 255 * (1 - al[..., None])) / np.maximum(al[..., None], .05), 0, 255); t = Image.fromarray(np.dstack([rgb, al * 255]).astype(np.uint8))
else:
    t = Image.new('RGBA', (S, S))
    for name, w, turn, x, y in (('feather', 330, 35, 215, 190), ('posy', 170, -8, 660, 150), ('butterfly', 100, 12, 440, 400), ('feather2', 320, -40, 690, 620), ('posy', 140, 10, 200, 640), ('butterfly', 90, -25, 430, 800)):
        m = Image.open(f'site/img/{name}.webp').convert('RGBA'); m = m.resize((w, round(m.height * w / m.width)), Image.LANCZOS).rotate(turn, Image.BICUBIC, expand=True); t.alpha_composite(m, (x - m.width // 2, y - m.height // 2))
t.putalpha(t.getchannel('A').point(lambda v: int(v * SOFT))); t.save('site/img/tile.webp', quality=82, method=6)
