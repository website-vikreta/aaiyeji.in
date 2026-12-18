"""Last step after the other make-*.py tools: no picture larger than a sharp phone or laptop can show.  Usage: python tools/slim.py"""
from pathlib import Path
from PIL import Image
W = {'feather': 860, 'feather2': 860, 'kanha': 800, 'top-l': 640, 'top-r': 640, 'top-c': 480, 'lotus-l': 720, 'lotus-r': 720, 'fern': 420, 'creeper': 420, 'rosebud': 380, 'board': 1200, 'lamp': 150, 'bell-big': 170, 'bell-small': 140, 'lamp-chain': 150, 'bell-big-chain': 170, 'bell-small-chain': 140, 'paper-light': 1200}
for n, w in W.items():
    p = Path(f'site/img/{n}.webp'); m = Image.open(p); old = p.stat().st_size
    if m.width > w: m.resize((w, round(m.height * w / m.width)), Image.LANCZOS).save(p, quality=76, alpha_quality=75, method=6); print(n, m.width, '->', w, old // 1024, '->', p.stat().st_size // 1024, 'KB')
