"""Cuts the light-*.png watercolours (prompts: IMAGE-PROMPTS.md) into the moving pieces of the website.  Usage: python tools/make-stage.py"""
import numpy as np, cv2
from PIL import Image
A, O = 'client/art/light-', 'site/img/'
def load(n): return cv2.fastNlMeansDenoisingColored(cv2.imread(A + n + '.png'), None, 3, 5, 5, 13)[..., ::-1].astype(np.float32)   # the chat copies have only 256 colours: takes the speckle out
def save(a, n, w, q=88): m = Image.fromarray(a.clip(0, 255).astype(np.uint8)); m = m.resize((w, round(m.height * w / m.width)), Image.LANCZOS) if m.width > w else m; m.save(f'{O}{n}.webp', quality=q, alpha_quality=90, method=6); print(n, m.size)
def cut(a):
    """white paper becomes transparent; small white places inside a flower stay painted"""
    al = np.clip((246 - a.min(2)) / 42, 0, 1); n, lab, st, _ = cv2.connectedComponentsWithStats((al < .25).astype(np.uint8), connectivity=4)
    hole = np.isin(lab, [i for i in range(1, n) if st[i, 4] < 700]) & (al < .25); al = np.maximum(al, cv2.GaussianBlur(hole.astype(np.float32), (0, 0), .8) * hole)
    n, lab, st, _ = cv2.connectedComponentsWithStats((al > .06).astype(np.uint8)); al = np.where(np.isin(lab, [i for i in range(1, n) if st[i, 4] > 30]), al, 0)[..., None]
    return np.dstack([((a - 255 * (1 - al)) / np.maximum(al, .03)).clip(0, 255), al * 255])
def trim(a): y, x = np.where(a[..., 3] > 14); return a[y.min():y.max() + 1, x.min():x.max() + 1]
def part(c, test):
    """the connected pieces whose centre passes the test"""
    n, lab, st, mid = cv2.connectedComponentsWithStats((c[..., 3] > 14).astype(np.uint8)); o = c.copy(); o[~np.isin(lab, [i for i in range(1, n) if test(*mid[i])]), 3] = 0; return o
def hang(a, rows, times):
    """makes a chain longer: repeats its own links upwards"""
    al = a[:rows, :, 3]; best = min(range(30, rows // 2 + 20), key=lambda p: np.abs(al[8:rows - p] - al[8 + p:rows]).mean() + p * .002); link = a[10:10 + best]; return np.vstack([link] * times + [a[10:]])

save(trim(cut(load('1-feather-b'))), 'feather', 1400, 76); save(trim(cut(load('1-feather'))), 'feather2', 1400, 76)
p = cv2.imread(A + '2-paper.png'); m = np.zeros(p.shape[:2], np.uint8); cv2.circle(m, (1335, 2462), 34, 255, -1); p = cv2.inpaint(p, m, 9, cv2.INPAINT_TELEA); p = cv2.bilateralFilter(p, 7, 14, 5); save(p[..., ::-1], 'paper-light', 1449, 90)
t = cut(load('3-top-flowers-b'))
l = part(t, lambda x, y: x < 870); c = part(t, lambda x, y: 870 <= x <= 1705); r = part(t, lambda x, y: x > 1705)
for a, n in ((l, 'top-l'), (c, 'top-c'), (r, 'top-r')): a = trim(a); save(a, n, 1000, 80)
k = load('4-lotus'); w = cut(k)
f = np.clip((1180 - np.arange(1180)) / 90, 0, 1)[None, :]; a = w[280:, :1180].copy(); a[..., 3] *= f; save(a, 'lotus-l', 1180, 82); a = w[280:, 1440:].copy(); a[..., 3] *= np.clip(np.arange(a.shape[1]) / 90, 0, 1)[None]; save(a, 'lotus-r', 1180, 82)
q = k[1185:1430, 1115:1450].clip(0, 255); hsv = cv2.cvtColor(q.astype(np.uint8), cv2.COLOR_RGB2HSV); g = (hsv[..., 0] > 38) & (hsv[..., 0] < 135) & (hsv[..., 1] > 12); g[:150, :260] = False; g[165:, 85:250] = False; s = cut(q); s[cv2.dilate(g.astype(np.uint8), np.ones((3, 3))) > 0, 3] = 0
n, lab, st, _ = cv2.connectedComponentsWithStats((s[..., 3] > 60).astype(np.uint8)); big = cv2.dilate((lab == 1 + st[1:, 4].argmax()).astype(np.uint8), np.ones((3, 3))); s[..., 3] *= big; y, x = np.where(s[..., 3] > 14); y, x = slice(y.min(), y.max() + 1), slice(x.min(), x.max() + 1)
m = (s[y, x, 3] > 60).astype(np.uint8)   # solid flower, without its stem and the leaf scraps beside it
for pts in ([(0, 510), (150, 510), (165, 560), (116, 604), (235, 658), (265, 690), (0, 690)], [(848, 530), (900, 566), (990, 566), (990, 530)], [(466, 541), (530, 541), (530, 690), (466, 690)]): cv2.fillPoly(m, [(np.array(pts) / 3.154).round().astype(np.int32)], 0)
con, _ = cv2.findContours(m, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE); m = cv2.drawContours(np.zeros_like(m), [max(con, key=cv2.contourArea)], -1, 255, -1); m = cv2.GaussianBlur(cv2.erode(m, np.ones((3, 3))), (0, 0), .8); save(np.dstack([q[y, x], m]), 'posy', 335, 92)
s = cut(load('5-bells-leaves-b')); H, W = s.shape[:2]
for i, n in enumerate(('bell-big', 'bell-small', 'lamp', 'fern', 'creeper', 'rosebud')):
    a = trim(s[i // 3 * H // 2:(i // 3 + 1) * H // 2, i % 3 * W // 3:(i % 3 + 1) * W // 3]); rows = (250, 400, 540)[i] if i < 3 else 0
    if n == 'lamp': save(trim(a[560:]), 'diya', 340)
    save(hang(a, rows, (6, 5, 12)[i]) if i < 3 else a, n, 420 if i < 3 else 560)
