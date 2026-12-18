"""Art for the light design: peacock feather (drawn here barb by barb), watercolour paper, marigold toran, flower bunch, Dhurya's cut-out.
Usage: python tools/make-light.py [name ...]   names: feather paper toran bunch dhurya kurta"""
import sys, numpy as np, cv2
from PIL import Image
rng = np.random.default_rng(7); want = sys.argv[1:]; OUT = 'site/img/'
blur = lambda a, s: cv2.GaussianBlur(a, (0, 0), s)
def hexa(s): return np.array([int(s[i:i + 2], 16) for i in (1, 3, 5)], np.float32)
def save(a, name, w=None, q=90):
    m = Image.fromarray(a.clip(0, 255).astype(np.uint8)); m = m.resize((w, round(m.height * w / m.width)), Image.LANCZOS) if w and w != m.width else m
    m.save(f'{OUT}{name}.webp', quality=q, method=6, alpha_quality=92); print(name, m.size)

def feather():
    S = 2; W, H = 900 * S, 2000 * S; im = np.zeros((H, W, 4), np.float32)
    mid = lambda s: np.array([W * (.47 + .16 * np.sin(s * 2.3 - .75)), H * (.985 - .80 * s)])          # the quill, base to tip
    eye = mid(.955); ex, ey = 158 * S, 205 * S
    rings = [(0, '#0b1a5e'), (.30, '#14248a'), (.36, '#1277c4'), (.50, '#19b3c0'), (.57, '#1c8f83'), (.62, '#a8641f'), (.80, '#c98a2c'), (.86, '#8aa52e'), (.97, '#3f8f3c'), (1.12, '#b59a3a'), (1.22, '#2f7f4a'), (1.6, '#1f7a5c')]
    rs = np.array([r for r, _ in rings]); cs = np.stack([hexa(c) for _, c in rings])
    def colour(p, s, u, j):
        d = (p - eye) / (ex, ey); r = np.hypot(d[0] * (1 + .12 * d[1]), d[1] * .98 - .04)
        if r < .62 and d[1] > 0: r += max(0, .20 - abs(d[0]) * .55) * min(1, d[1] * 3)                 # the heart notch, towards the quill
        c = np.array([np.interp(r, rs, cs[:, k]) for k in range(3)]); far = np.clip((r - 1.25) / .8, 0, 1)
        g = np.clip((s - .25) / .4, 0, 1); body = hexa('#17806f') * (1 - u) + (hexa('#3f9aa0') * (1 - g) + hexa('#5c9a34') * g) * u
        return (c * (1 - far) + body * far) * (.80 + .36 * j)
    strands = []
    for side in (-1, 1):
        for k in range(1500):
            s = .06 + .94 * (k / 1500) ** .8; j = rng.random()
            if s < .62 and np.sin(s * 150 + side) + rng.normal(0, .35) < -.25 + s * .6 - .55: continue    # loose, parted barbs low on the quill
            strands.append((s, side, j))
    for k in range(260): strands.append((1, (-1, 1)[k % 2], rng.random()))
    rng.shuffle(strands); strands.sort(key=lambda q: q[0] < .8)
    fan = 0
    for s, side, j in strands:
        a, b = mid(s), mid(max(0, s - .01)); t = (a - b) / np.linalg.norm(a - b); base = np.arctan2(t[1], t[0])
        if s == 1: turn = rng.random() * .75; L = (150 + 48 * np.cos(turn * 2) + 22 * rng.random()) * S
        else:
            turn = .62 + .55 * (1 - s) ** .6 + rng.normal(0, .05)
            L = np.interp(s, [.06, .2, .45, .65, .8, .92, 1], [60, 165, 250, 262, 252, 205, 150]) * S * (.86 + .22 * j)
        ang = base + side * turn; p = a.copy(); n = 26; step = L / n; curl = np.interp(s, [0, .4, .62, .85, 1], [.045, .022, -.008, -.026, -.012]) * side * (.7 + .6 * j)
        for i in range(n):
            q = p + step * np.array([np.cos(ang), np.sin(ang)]); u = i / n; c = colour(p, s, u, j)
            al = (.92 if s > .6 else .80) * (1 - max(0, u - .72) / .28 * .75); th = max(1, round((2.6 if s > .6 else 2.2) * S * (1 - .6 * u) * .8))
            cv2.line(im, tuple((p * 16).astype(int)), tuple((q * 16).astype(int)), (*map(float, c), float(al * 255)), th, cv2.LINE_AA, 4); p = q; ang += curl + rng.normal(0, .012)
    for i in range(400):                                                                                  # the quill
        a, b = mid(i / 400 * .93), mid((i + 1) / 400 * .93); w = max(1, round((9 - 7.5 * i / 400) * S)); c = hexa('#efe2b8') * (1 - i / 400) + hexa('#b8913f') * (i / 400)
        cv2.line(im, tuple((a * 16).astype(int)), tuple((b * 16).astype(int)), (*map(float, c), 255.0), w, cv2.LINE_AA, 4)
    # soft sheen
    g = blur(rng.normal(0, 1, (H // 8, W // 8)).astype(np.float32), 9); g = cv2.resize(g / g.std(), (W, H)) * 7; im[..., :3] += g[..., None] * (1, 1.3, .9)
    a = im[..., 3:] / 255; pm = np.dstack([im[..., :3] * a, a]); pm = cv2.resize(pm, (W // S, H // S), interpolation=cv2.INTER_AREA); a = pm[..., 3:]
    out = np.dstack([pm[..., :3] / np.maximum(a, 1e-4), a * 255]); y, x = np.where(a[..., 0] > .02); out = out[y.min():y.max() + 1, x.min():x.max() + 1]; save(out, 'feather', 760, 90)

def paper():
    W, H = 1080, 2400; base = np.ones((H, W, 3), np.float32) * hexa('#fffaf0')
    def noise(s): n = blur(rng.normal(0, 1, (H // 4, W // 4)).astype(np.float32), s / 4); return cv2.resize(n / n.std(), (W, H), interpolation=cv2.INTER_CUBIC)
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    for cx, cy, r, c, k in [(0, 260, 430, '#9fd6d2', .50), (1080, 520, 420, '#f7b7c4', .46), (980, 60, 380, '#ffd58a', .55), (60, 1000, 380, '#ffd9a0', .46), (1080, 1330, 430, '#a9dcd6', .46), (0, 1720, 430, '#f6bccb', .46), (1060, 2080, 460, '#ffd48c', .55), (260, 2380, 460, '#a5d8d4', .50)]:
        d = np.hypot(xx - cx, yy - cy) / r + noise(60) * .13 + noise(18) * .035
        m = np.clip((1.05 - d) / .75, 0, 1) ** 1.15; rim = np.exp(-((d - 1.0) / .022) ** 2) * .22 * np.clip(noise(90) * .6 + .4, 0, 1)
        m = (m * (.8 + .16 * noise(30)) + rim).clip(0, 1) * k; base = base * (1 - m[..., None]) + base * (hexa(c) / 255) * m[..., None]
    for _ in range(150):
        x, y = rng.integers(0, W), rng.integers(0, H)
        if 230 < x < 850: continue
        o = base.copy()[max(0, y - 9):y + 9, max(0, x - 9):x + 9]; c = hexa(['#e8b64a', '#4aa9a0', '#e48aa4'][rng.integers(3)]); r = int(rng.integers(2, 6)); cv2.circle(base, (int(x), int(y)), r, (c * .55 + 255 * .45).tolist(), -1, cv2.LINE_AA)
    save(base + noise(4)[..., None] * 1.1, 'paper-light', 1080, 88)

def toran():
    src = cv2.imread('client/art/hero-tall.png')[270:665]; h, s, v = cv2.split(cv2.cvtColor(src, cv2.COLOR_BGR2HSV)); H, W = h.shape; yy = np.arange(H)[:, None]
    flower = (h > 6) & (h < 30) & (s > 185) & (v > 150); leaf = (h >= 30) & (h < 85) & (s > 75) & (v > 50)
    core = cv2.morphologyEx((flower | leaf).astype(np.uint8), cv2.MORPH_OPEN, np.ones((3, 3)))
    n, lab, st, _ = cv2.connectedComponentsWithStats(cv2.morphologyEx(core, cv2.MORPH_CLOSE, np.ones((9, 9)))); keep = np.isin(lab, [i for i in range(1, n) if st[i, 4] > 900])
    m = np.full((H, W), cv2.GC_PR_BGD, np.uint8); m[keep] = cv2.GC_PR_FGD; m[cv2.erode((core & keep).astype(np.uint8), np.ones((3, 3))) > 0] = cv2.GC_FGD; m[cv2.dilate(keep.astype(np.uint8), np.ones((13, 13))) == 0] = cv2.GC_BGD
    cv2.grabCut(src, m, None, np.zeros((1, 65)), np.zeros((1, 65)), 4, cv2.GC_INIT_WITH_MASK); a = np.isin(m, (1, 3)).astype(np.uint8)
    n, lab, st, _ = cv2.connectedComponentsWithStats(a); a = np.isin(lab, [i for i in range(1, n) if st[i, 4] > 900]).astype(np.float32); soft = np.clip(blur(a, 1.3) * 1.7 - .75, 0, 1)
    inside = cv2.erode(a.astype(np.uint8), np.ones((5, 5))).astype(np.float32); col = blur(src.astype(np.float32) * inside[..., None], 3) / np.maximum(blur(inside, 3), 1e-3)[..., None]; k = inside[..., None]; rgb = src * k + col * (1 - k)
    save(np.dstack([rgb[..., ::-1], soft * 255]), 'toran', 1449, 90)

def bunch():
    m = np.array(Image.open('site-v7-hero/img/bunch.webp').convert('RGBA')); m[..., 3] = m[..., 3] * np.clip((m.shape[1] - 6 - np.arange(m.shape[1])) / 46, 0, 1)[None]; m = Image.fromarray(m); m.save(OUT + 'bunch.webp', quality=92)
    Image.open('site-v1-doors/img/bell.webp').save(OUT + 'bell.webp', quality=92)

def dhurya():
    m = Image.open('client/cutouts/13-warkari-dholki.png').convert('RGBA'); a = np.array(m.crop(m.getbbox())).astype(np.float32); H, W = a.shape[:2]
    al = a[..., 3] / 255; inn = (cv2.erode(al, np.ones((7, 7))) > .98).astype(np.float32); c = blur(a[..., :3] * inn[..., None], 5) / np.maximum(blur(inn, 5), 1e-3)[..., None]; edge = np.clip((1 - inn), 0, 1)[..., None]; edge = blur(edge[..., 0], 1.5)[..., None]
    a[..., :3] = a[..., :3] * (1 - edge * .8) + c * edge * .8                                             # no green wall light on the outline
    a[..., 3] = np.clip(blur(al, 1.2) * 1.5 - .42, 0, 1) * 255; a[..., 3] *= np.clip((W - np.arange(W)) / 26, 0, 1)[None]
    a[..., :3] = np.clip((a[..., :3] - 8) * 1.06, 0, 255); save(a, 'dhurya-warkari', W, 92)

def kurta():
    r = Image.open('site-v8-wada/img/room-tall.webp').convert('RGBA'); d = Image.open('site-v8-wada/img/room-tall-dhurya.webp').convert('RGBA').resize(r.size); r.alpha_composite(d); save(np.array(r.convert('RGB').crop((215, 590, 1235, 1865))).astype(np.float32), 'kurta', 900, 90)

for f in (feather, paper, toran, bunch, dhurya, kurta):
    if not want or f.__name__ in want: f()
