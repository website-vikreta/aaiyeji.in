"""Cradle, garden, plate, animals, pot and flowers from client/art/*.png. Needs pillow, numpy, opencv-python-headless.  Usage: python tools/make-art.py"""
from artlib import *

# 1. the cradle is lifted off its background so that it can swing
im = scene('1-cradle'); m = np.zeros((H, W), np.uint8)
cv2.fillPoly(m, [np.array([(225,1400),(250,1385),(285,1400),(335,1368),(338,1236),(430,1225),(435,1120),(520,1102),(578,1150),(560,1240),(625,1285),(668,1366),(1088,1368),(1088,1312),(1135,1312),(1165,1400),(1197,1388),(1228,1410),(1228,1940),(1172,1940),(1165,1886),(285,1886),(272,1942),(228,1935)])], 255)
for a, b in [((296,520),(260,1400)), ((306,600),(332,1330)), ((1153,520),(1192,1400)), ((1146,600),(1122,1330))]: cv2.line(m, a, b, 255, 30)
hole = cv2.dilate(m, np.ones((15, 15)))
small = cv2.inpaint(cv2.resize(im, (W//3, H//3), interpolation=cv2.INTER_AREA), cv2.resize(hole, (W//3, H//3), interpolation=cv2.INTER_NEAREST), 6, cv2.INPAINT_TELEA)
soft = cv2.GaussianBlur(hole, (0, 0), 4)[..., None] / 255
save((im * (1 - soft) + cv2.resize(small, (W, H), interpolation=cv2.INTER_CUBIC) * soft).astype(np.uint8), 'night', W)
save(np.dstack([im, cv2.GaussianBlur(m, (0, 0), 2.5)]), 'cradle', W, 90)


# cut-outs: pure magenta goes, and its tint goes from the edges
for src, name, width in [('5-plaque', 'plate', 1400), ('6-peacock', 'peacock', 1200), ('7-calf', 'calf', 900)]:
    im = cv2.imread(A + src + '.png', cv2.IMREAD_COLOR).astype(np.float32); b, g, r = cv2.split(im)
    spill = np.minimum(r, b) - g
    a = np.clip(1 - (spill - 40) / 170, 0, 1)
    keep = cv2.morphologyEx((spill < 150).astype(np.uint8), cv2.MORPH_OPEN, np.ones((3, 3)))
    n, lab, st, _ = cv2.connectedComponentsWithStats(cv2.dilate(keep, np.ones((9, 9)))); a *= lab == 1 + st[1:, 4].argmax()   # drops the corner mark
    if src == '5-plaque': core = cv2.erode((a > .5).astype(np.uint8), np.ones((15, 15))); core = cv2.morphologyEx(core, cv2.MORPH_CLOSE, np.ones((41, 41))); a = np.maximum(a, core * (spill < 120))
    fix = np.clip(spill, 0, None) * (a < .999); r -= fix; b -= fix
    al = np.clip(a, .02, 1); 
    ys, xs = np.where(a > .1); box = slice(ys.min(), ys.max() + 1), slice(xs.min(), xs.max() + 1)
    out = np.dstack([b, g, r, a * 255]).clip(0, 255).astype(np.uint8)[box]; save(out, name, width, 86); print(name, out.shape)

# the whole butter pot, rebuilt from its free left half
k = scene('2-makhan'); half = k[1400:2110, 90:436]; pot = np.hstack([half, half[:, ::-1]]); pm = np.zeros(pot.shape[:2], np.uint8)
sm = np.zeros(pot.shape[:2], np.uint8); cv2.ellipse(sm, (346, 70), (62, 62), 0, 0, 360, 255, -1); pot = cv2.inpaint(pot, sm, 5, cv2.INPAINT_TELEA)
L = [(346,62),(250,56),(170,62),(112,92),(105,130),(135,170),(125,210),(60,270),(22,370),(26,460),(60,540),(125,605),(205,655),(346,668)]
cv2.fillPoly(pm, [np.array(L + [(691 - x, y) for x, y in L[::-1]])], 255); save(np.dstack([pot, cv2.GaussianBlur(pm, (0, 0), 2)]), 'pot', 520)

# a bunch of flowers from the garden arch
c = scene('4-arch')[1960:2350, 30:500]; hsv = cv2.cvtColor(c, cv2.COLOR_BGR2HSV); hh, ss, vv = cv2.split(hsv)
g = np.full(c.shape[:2], cv2.GC_PR_BGD, np.uint8); g[(ss > 150) & (vv > 120) & (hh < 26) & (vv > 200)] = cv2.GC_FGD; g[(hh > 150) & (ss > 45) & (vv > 170)] = cv2.GC_FGD; g[(hh > 32) & (hh < 75) & (ss > 70)] = cv2.GC_FGD
g[:8] = g[-4:] = cv2.GC_BGD; cv2.grabCut(c, g, None, np.zeros((1, 65)), np.zeros((1, 65)), 4, cv2.GC_INIT_WITH_MASK)
fm = cv2.morphologyEx(((g == 1) | (g == 3)).astype(np.uint8), cv2.MORPH_CLOSE, np.ones((7, 7))); fm = cv2.morphologyEx(fm, cv2.MORPH_OPEN, np.ones((5, 5)))
n, lab, st, _ = cv2.connectedComponentsWithStats(fm); fm = (lab == 1 + st[1:, 4].argmax()).astype(np.uint8) * 255
save(np.dstack([c, cv2.GaussianBlur(fm, (0, 0), 1.3)]), 'bunch', 480)
