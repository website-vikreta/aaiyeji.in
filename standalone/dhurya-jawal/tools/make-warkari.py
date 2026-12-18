"""Dhurya with his dholki, cut out of the real photo on this Mac (no upload): background removed, green lamp light taken out, nothing else changed.
First: swift tools/cutout.swift client/photos/13-warkari-dholki.png <cut.png>   Then: python tools/make-warkari.py <cut.png>"""
import sys, numpy as np, cv2
from PIL import Image
im = cv2.imread('client/photos/13-warkari-dholki.png'); H, W = im.shape[:2]; person = np.array(Image.open(sys.argv[1]).convert('RGBA'))[..., 3]
drum = np.zeros((H, W), np.uint8); cv2.fillPoly(drum, [np.array([(205, 1345), (232, 1318), (470, 1215), (520, 1180), (600, 1165), (655, 1205), (719, 1330), (719, 1480), (600, 1545), (500, 1599), (285, 1599), (255, 1520)])], 1)
g = np.full((H, W), cv2.GC_BGD, np.uint8); g[cv2.dilate(drum, np.ones((31, 31))) > 0] = cv2.GC_PR_BGD; g[drum > 0] = cv2.GC_PR_FGD; g[cv2.erode(drum, np.ones((45, 45))) > 0] = cv2.GC_FGD; g[person > 200] = cv2.GC_BGD
cv2.grabCut(im, g, None, np.zeros((1, 65)), np.zeros((1, 65)), 8, cv2.GC_INIT_WITH_MASK); d = ((g == 1) | (g == 3)).astype(np.uint8); d = cv2.morphologyEx(d, cv2.MORPH_CLOSE, np.ones((15, 15))); d = cv2.morphologyEx(d, cv2.MORPH_OPEN, np.ones((9, 9)))
n, lab, st, _ = cv2.connectedComponentsWithStats(d); d = (lab == 1 + st[1:, 4].argmax()) * 255.
a = np.maximum(cv2.GaussianBlur(d, (0, 0), 1.2), person); lab_ = cv2.cvtColor(im, cv2.COLOR_BGR2LAB).astype(np.float32); lab_[..., 1] = np.where(lab_[..., 1] < 126, 126 + (lab_[..., 1] - 126) * .35, lab_[..., 1])
band = cv2.imread('client/photos/13-warkari-dholki.png'); rgb = cv2.cvtColor(lab_.clip(0, 255).astype(np.uint8), cv2.COLOR_LAB2BGR); keep = np.zeros((H, W), bool); keep[925:1005, 585:665] = True; rgb[keep] = band[keep]   # the green border of his dhoti is real
sheet = np.clip((1180 - np.arange(1135, 1215)[:, None] - .10 * np.abs(np.arange(130, 300)[None] - 260)) / 22, 0, 1); a[1135:1215, 130:300] = a[1135:1215, 130:300] * np.maximum(sheet, np.clip((np.arange(130, 300)[None] - 262) / 30, 0, 1))   # a strip of the bed sheet
n, lab, st, _ = cv2.connectedComponentsWithStats((a > 20).astype(np.uint8)); a[~np.isin(lab, [i for i in range(1, n) if st[i, 4] > 20000])] = 0
o = np.dstack([cv2.addWeighted(rgb, 1.35, cv2.GaussianBlur(rgb, (0, 0), 1.6), -.35, 4)[..., ::-1], a.astype(np.uint8)])[375:1500, 130:]; Image.fromarray(o).save('site/img/warkari.webp', quality=92, method=6); print(o.shape)
