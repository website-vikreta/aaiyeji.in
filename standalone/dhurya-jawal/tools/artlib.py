"""Shared by make-art.py and make-rooms.py"""
import cv2, numpy as np
from PIL import Image
A, O = 'client/art/', 'site/img/'
W, H = 1449, 2576                                  # all scene coordinates are in this size
def scene(name):
    im = cv2.imread(A + name + '.png', cv2.IMREAD_COLOR)
    m = np.zeros(im.shape[:2], np.uint8); cv2.circle(m, (1335, 2462) if im.shape[0] > im.shape[1] else (2462, 1335), 34, 255, -1)   # generator's corner mark
    im = cv2.inpaint(im, m, 9, cv2.INPAINT_TELEA)
    im = cv2.fastNlMeansDenoisingColored(im, None, 4, 9, 5, 15)
    for c, d in ((16, 14), (11, 7)): im = cv2.bilateralFilter(im, -1, c, d)          # joins the flat colour patches, keeps the outlines
    f = im.astype(np.float32); f += (f - cv2.GaussianBlur(f, (0, 0), 1.6)) * .55     # crisp again
    return (f + np.random.default_rng(2).normal(0, 1.6, f.shape[:2])[..., None]).clip(0, 255).astype(np.uint8)                    # the sources have 256 colours: smooth the dots
def save(im, name, width, q=84):
    im = cv2.resize(im, (width, round(im.shape[0] * width / im.shape[1])), interpolation=cv2.INTER_AREA)
    Image.fromarray(cv2.cvtColor(im, cv2.COLOR_BGRA2RGBA if im.shape[2] == 4 else cv2.COLOR_BGR2RGB)).save(O + name + '.webp', quality=q, method=6)

