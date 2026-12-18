"""Painted section edges (edge-1..3.svg, used as masks) and a tiling watercolour cloud (wash.webp).  Usage: python tools/make-edges.py"""
import numpy as np, cv2
from PIL import Image
r = np.random.default_rng(4)
def noise(h, w, cells):   # smooth and tiling
    gy, gx = max(2, round(cells * h / w)), cells; g = r.random((gy, gx)).astype(np.float32); g = np.tile(g, (3, 3)); return cv2.resize(g, (w * 3, h * 3), interpolation=cv2.INTER_CUBIC)[h:2 * h, w:2 * w]
for k in (1, 2, 3):   # torn paper as a vector, so it is sharp on every screen
    x = np.linspace(0, 1600, 150); t = x / 1600 * 2 * np.pi; y = 72 + .9 * sum(a * np.sin(n * t + r.random() * 6.3) for n, a in ((1, 20), (2, 17), (3, 12), (5, 8), (9, 4))) + r.uniform(-4.5, 4.5, 150)
    x[1:-1] += r.uniform(-4, 4, 148); y[-1] = y[0]; pts = ' '.join(f'{i:.0f},{j:.1f}' for i, j in zip(x, np.clip(y, 4, 146)))
    open(f'site/img/edge-{k}.svg', 'w').write(f'<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="160" viewBox="0 0 1600 160" preserveAspectRatio="none"><polygon points="{pts} 1600,160 0,160"/></svg>')
S = 900; n = noise(S, S, 4) * .5 + noise(S, S, 9) * .3 + noise(S, S, 22) * .2; n = (n - n.min()) / np.ptp(n); bands = np.abs(((n * 5) % 1) - .5) * 2; al = np.clip(n * .62 + (bands > .93) * .10 + (r.random((S, S)) - .5) * .05, 0, 1)
Image.fromarray(np.dstack([np.full((S, S, 3), 255, np.uint8), (al * 150).astype(np.uint8)])).save('site/img/wash.webp', quality=60, alpha_quality=70, method=6)
