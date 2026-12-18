"""Cuts kanha.png and light-6-items.png. Figures stay solid inside (white flowers, eyes, the calf). Usage: python tools/make-figures.py"""
import numpy as np, cv2
from PIL import Image
def load(n): return cv2.fastNlMeansDenoisingColored(cv2.imread(f'client/art/{n}.png'), None, 3, 5, 5, 13)[..., ::-1].copy()
def solid(a, hole=0):
    """only paper that touches the border is removed; with hole, also enclosed pure white bigger than that"""
    white = (a.min(2) > 243).astype(np.uint8); n, lab, st, _ = cv2.connectedComponentsWithStats(white, connectivity=4); rim = set(lab[0]) | set(lab[-1]) | set(lab[:, 0]) | set(lab[:, -1]); rim.discard(0)
    out = [i for i in range(1, n) if i in rim or (hole and st[i, 4] > hole and a[lab == i].min(1).mean() > 251.5)]; m = (~np.isin(lab, out)).astype(np.uint8)
    n, lab, st, _ = cv2.connectedComponentsWithStats(m); m = (lab == 1 + st[1:, 4].argmax()).astype(np.uint8)
    al = cv2.GaussianBlur(m * 255., (0, 0), .9); inner = cv2.erode(m, np.ones((5, 5))); soft = np.clip((250 - a.min(2).astype(np.float32)) / 45, 0, 1) * 255; al = np.where(inner > 0, 255, np.minimum(al, soft)); k = np.maximum(al / 255, .05)[..., None]
    c = np.where(inner[..., None] > 0, a, (a - 255 * (1 - k)) / k).clip(0, 255); y, x = np.where(m); return np.dstack([c, al])[y.min():y.max() + 1, x.min():x.max() + 1].astype(np.uint8)
def save(a, n, w): m = Image.fromarray(a); m = m.resize((w, round(m.height * w / m.width)), Image.LANCZOS) if m.width > w else m; m.save(f'site/img/{n}.webp', quality=86, alpha_quality=90, method=6); print(n, m.size)
save(solid(load('kanha'), 600), 'kanha', 1000)
s = load('light-6-items'); H, W = s.shape[:2]; X = (0, .334, .674, 1), (0, .341, .672, 1)
for i, n in enumerate(('kalash', 'modak', 'samai', 'peacock', 'calf', 'cradle')): r, c = divmod(i, 3); save(solid(s[r * H // 2:(r + 1) * H // 2, int(X[r][c] * W):int(X[r][c + 1] * W)], 500 if n in ('cradle', 'peacock') else 0), n, 700)
# the title board, its two butterflies as separate pieces, and the courtyard behind the warkari photo
t = load('title-kid'); H, W = t.shape[:2]; fly = t[:int(H * .31), :int(W * .215)].copy(); save(solid(fly), 'butterfly', 260)
b = t.copy(); b[int(H * .2):int(H * .29), int(W * .14):int(W * .203)] = 255; b[int(H * .185):int(H * .265), int(W * .79):int(W * .85)] = 255; save(solid(b), 'board', 1500)
Image.fromarray(load('warkari-scene')).resize((1200, round(1200 * 2156 / 1724)), Image.LANCZOS).save('site/img/courtyard.webp', quality=84, method=6)
# golden arch of the cards; morning meadow, its sky melting into the colour of the section
save(solid(load('arch-gold')), 'arch', 1000)
m = Image.fromarray(load('meadow')).convert('RGB').resize((1800, 1350), Image.LANCZOS); al = np.clip(np.arange(1350) / 330, 0, 1); al = al * al * (3 - 2 * al)
Image.fromarray(np.dstack([np.asarray(m), np.repeat((al * 255).astype(np.uint8)[:, None], 1800, 1)])).save('site/img/meadow.webp', quality=80, alpha_quality=80, method=6)
# the same arch without flowers and peacocks: clean pieces of its own golden lines are carried on to the floor
g = load('arch-gold'); o = solid(g); k = 1000 / o.shape[1]; run = lambda lo, hi, n: lo + np.abs((np.arange(n) % (2 * (hi - lo))) - (hi - lo))
c = g.copy(); c[1210:2060] = g[run(860, 1200, 850)]; row = g[:, run(720, 940, 1337)]   # sides, then the floor
c[2000:2020, 197:1463] = row[2000:2020, 36:1302]; c[2013:2060, 161:1499] = np.where(np.ones((47, 1338, 1), bool), g[2013:2060][:, run(720, 940, 1338)], 0); c[2013:2031, 161:182] = g[run(860, 1200, 18)][:, 161:182]; c[2013:2031, 1478:1499] = g[run(860, 1200, 18)][:, 1478:1499]; c[2056:] = 255; c[2000:2060, :159] = 255; c[2000:2060, 1501:] = 255
e = Image.fromarray(solid(c)); e = e.resize((round(e.width * k), round(e.height * k)), Image.LANCZOS); z = Image.new('RGBA', (1000, round(o.shape[0] * k))); z.paste(e, ((1000 - e.width) // 2, 0)); z.save('site/img/arch-plain.webp', quality=86, alpha_quality=90, method=6)
for n in ('lamp', 'bell-big', 'bell-small'):   # a piece of each chain, to hang it from any height
    m = Image.open(f'site/img/{n}.webp').convert('RGBA'); m.crop((0, 60, m.width, 360)).save(f'site/img/{n}-chain.webp', quality=86, alpha_quality=90, method=6)
