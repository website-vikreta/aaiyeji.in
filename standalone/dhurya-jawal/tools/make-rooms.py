"""The painted scenes (hero, room, evening; tall for phones, wide for laptops) and Dhurya's cut-out photo seated in them.
Cut-outs: swift tools/cutout.swift client/photos/X.png client/cutouts/X.png.  Usage: python tools/make-rooms.py"""
from artlib import *
rng = np.random.default_rng(1)
blur = lambda a, s: cv2.GaussianBlur(a, (0, 0), s)
def poly(*ps):
    m = np.zeros((H, W), np.uint8)
    for p in ps: cv2.fillPoly(m, [np.array(p)], 255)
    return m
def heal(im, hole, box, soft=7):
    """Fills the hole inside box=(x0,y0,x1,y1) smoothly from the clean pixels of that same box."""
    x0, y0, x1, y1 = box; part = im[y0:y1, x0:x1].astype(np.float32); h = hole[y0:y1, x0:x1] > 0
    s = 4; sz = ((x1 - x0) // s, (y1 - y0) // s); hs = cv2.cvtColor(part.clip(0, 255).astype(np.uint8), cv2.COLOR_BGR2HSV); hu, sa, va = cv2.split(hs)
    bright = cv2.dilate((((sa > 165) & (va > 130)) | ((sa > 70) & (hu > 32) & (hu < 150)) | (va > 225)).astype(np.uint8), np.ones((13, 13))) > 0   # flowers, feathers and flames lend no colour
    ok = cv2.resize((~h & ~bright).astype(np.float32), sz, interpolation=cv2.INTER_AREA); ok[ok < .99] = 0
    src = cv2.resize(part, sz, interpolation=cv2.INTER_AREA); out = np.zeros_like(src); got = np.zeros(sz[::-1], np.float32)
    for sg in (3, 6, 12, 24, 48, 96, 192):                       # near colours first, far ones only where nothing is near
        w = blur(ok, sg); c = blur(src * ok[..., None], sg) / np.maximum(w, 1e-6)[..., None]; a = np.clip(w / .12, 0, 1) * (1 - got); out += c * a[..., None]; got += a
    out = blur(out / np.maximum(got, 1e-6)[..., None], 5); out = cv2.resize(out, (x1 - x0, y1 - y0), interpolation=cv2.INTER_CUBIC)
    grain = blur(rng.normal(0, 1, part.shape[:2]).astype(np.float32), 1.2) * 6 + blur(rng.normal(0, 1, part.shape[:2]).astype(np.float32), 14) * 55
    a = np.clip(blur(h.astype(np.float32), soft) * 2, 0, 1)[..., None]; im[y0:y1, x0:x1] = (part * (1 - a) + (out + grain[..., None]) * a).clip(0, 255)
def over(im, rgba, x, y):
    h, w = rgba.shape[:2]; a = rgba[..., 3:].astype(np.float32) / 255; b = im[y:y + h, x:x + w]
    if im.shape[2] == 4:
        ba = b[..., 3:] / 255; na = a + ba * (1 - a); b[..., :3] = (rgba[..., :3] * a + b[..., :3] * ba * (1 - a)) / np.maximum(na, 1e-6); b[..., 3:] = na * 255
    else: im[y:y + h, x:x + w] = b * (1 - a) + rgba[..., :3] * a
def shade(im, cx, cy, rx, ry, k):
    m = np.zeros((H, W), np.float32); cv2.ellipse(m, (cx, cy), (rx, ry), 0, 0, 360, 1, -1); m = blur(m, ry * .7)[..., None] * k
    if im.shape[2] == 4: t = np.zeros((H, W, 4), np.float32); t[..., :3] = (10, 22, 40); t[..., 3:] = m * 255; over(im, t, 0, 0)
    else: im[:] = im * (1 - m) + np.array([10, 22, 40]) * m
def fit(a, w): return cv2.resize(a, (w, round(a.shape[0] * w / a.shape[1])), interpolation=cv2.INTER_AREA if w < a.shape[1] else cv2.INTER_CUBIC)
def child(name, height):
    m = np.array(Image.open(f'client/cutouts/{name}.png').convert('RGBA').crop(Image.open(f'client/cutouts/{name}.png').getbbox()))[..., [2, 1, 0, 3]].astype(np.float32)
    a = cv2.copyMakeBorder(m[..., 3], 4, 4, 4, 4, cv2.BORDER_CONSTANT); a = blur(cv2.erode(a, np.ones((3, 3))), .8)[4:-4, 4:-4]
    core = cv2.erode((a > 250).astype(np.float32), np.ones((5, 5))); near = blur(m[..., :3] * core[..., None], 3) / np.maximum(blur(core, 3), 1e-4)[..., None]   # edge pixels take the colour just inside, not the old wall's
    e = ((1 - core) * np.clip(blur(core, 3) * 12, 0, 1))[..., None] * .8; m[..., :3] = m[..., :3] * (1 - e) + np.minimum(near, m[..., :3] + 12) * e; m[..., 3] = a
    m[..., :3] *= (.91, .97, 1.01)                               # the room's lamp light, evenly over the whole photo
    m = cv2.resize(m.clip(0, 255), (round(m.shape[1] * height / m.shape[0]), height), interpolation=cv2.INTER_LANCZOS4)
    m[..., :3] += (m[..., :3] - blur(m[..., :3], 2)) * .5; return m.clip(0, 255)
art = lambda n: np.array(Image.open(O + n + '.webp').convert('RGBA'))[..., [2, 1, 0, 3]].astype(np.float32)

for name in ('hero', 'room', 'evening'):
    for v in ('tall', 'wide'): im = scene(f'{name}-{v}'); save(im, f'{name}-{v}', im.shape[1], 88)

def seated(out, size, photo, height, hand, cx, feet=None, flowers=()):
    """photo: cut-out, height in px, hand = (share of the height that rests on the seat, y of the seat)"""
    global W, H
    W, H = size; L = np.zeros((H, W, 4), np.float32); d = child(photo, height); y = round(hand[1] - hand[0] * height); x = round(cx - d.shape[1] / 2)
    shade(L, cx, round(hand[1]), round(d.shape[1] * .62), max(6, height // 60), .5)
    if feet: shade(L, cx, y + height - 4, round(d.shape[1] * .34), max(5, height // 70), .55)
    over(L, d, x, y)
    for fx, base, w, flip in flowers: b = fit(art('bunch'), w); b = b[:, ::-1] if flip else b; over(L, b, fx, base - b.shape[0])
    save(L.clip(0, 255).astype(np.uint8), out, W, 92)
T, B = (1449, 2576), (2576, 1449)
seated('room-tall-dhurya', T, '06-kurta-full', 1040, (.585, 1615), 725, True)
seated('room-wide-dhurya', B, '06-kurta-full', 620, (.585, 955), 1288, True)
seated('evening-tall-dhurya', T, '13-warkari-dholki', 900, (1, 1850), 735, None, [(880, 1890, 330, False), (395, 1890, 250, True)])
seated('evening-wide-dhurya', B, '13-warkari-dholki', 520, (1, 1045), 1293, None, [(1378, 1068, 190, False), (1098, 1068, 145, True)])
W, H = T

# the night room with the cradle taken away, for the sides of the opening on wide screens
n = scene('1-cradle').astype(np.float32)
gone = cv2.dilate(poly([(215,1380),(330,1350),(325,1220),(425,1210),(425,1090),(590,1090),(575,1230),(680,1350),(1080,1350),(1080,1300),(1240,1370),(1240,1950),(215,1950)]), np.ones((21, 21)))
for a, b in [((296,520),(260,1400)), ((306,600),(332,1330)), ((1153,520),(1192,1400)), ((1146,600),(1122,1330))]: cv2.line(gone, a, b, 255, 44)
heal(n, gone, (170, 480, 375, 1710)); heal(n, gone, (1075, 480, 1280, 1710)); heal(n, gone, (375, 1168, 1075, 1710)); heal(n, gone, (0, 1710, W, 2100)); n *= 1 - .5 * np.exp(-((np.arange(W) - W / 2) / 420) ** 2)[None, :, None] * np.clip((np.arange(H) - 700) / 700, .25, 1)[:, None, None]; save(n[:, ::-1].clip(0, 255).astype(np.uint8), 'night-side', W, 84)
