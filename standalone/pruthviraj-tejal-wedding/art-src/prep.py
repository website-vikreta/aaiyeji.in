# art-src/*.png -> public/img/*.webp
# 1. hides Gemini's sparkle mark (bottom-right, ~120px in) with the mirrored patch from the left side
#    (every image here is left-right symmetric)
# 2. keys out the #00FF00 green screen (soft edge + despill) for the cutout layers
# 3. FILL cutouts that came with a margin get cropped to the art and scaled to cover the canvas
# Run: python3 art-src/prep.py [name ...]
import sys
from pathlib import Path
from PIL import Image, ImageOps, ImageFilter

SRC = Path(__file__).parent
OUT = SRC.parent / 'public' / 'img'
KEY = {'mirror', 'carriage', 'card-frame', 'fn-mehendi', 'fn-haldi', 'fn-shaadi', 'gate-outer', 'inv-frame', 'blind', 'blind-roll', 'ganesh', 'gate-inner', 'card-arch', 'crest-sm'}
# cutouts generated with margin around them: crop to the art and scale it to fill the canvas (cover)
FILL = set()
# cutouts cropped to the art (no green margin left around them)
TRIM = {'blind', 'blind-roll', 'ganesh', 'fn-mehendi', 'fn-haldi', 'fn-shaadi'}
# the carriage is not left-right symmetric, so the mirrored-patch trick would paint the horse onto the wheel
NO_MARK = {'carriage', 'doors', 'page-bg'}   # doors: the mark sits on the jamb, which gate-outer covers; the patch would darken the door corner


def paper_fill(im, seed):
    # carriage: fill the enclosed green window with the card's ivory paper, so text sits on real paper
    from collections import deque
    a = im.getchannel('A'); w, h = im.size; ap = a.load()
    hole = Image.new('L', im.size, 0); hp = hole.load()
    q = deque([seed]); hp[seed] = 255
    while q:
        x, y = q.popleft()
        for nx, ny in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
            if 0 <= nx < w and 0 <= ny < h and not hp[nx, ny] and ap[nx, ny] < 200:
                hp[nx, ny] = 255; q.append((nx, ny))
    paper = Image.open(SRC / 'inv-card.png').convert('RGB').crop((260, 300, 572, 948)).resize(im.size)
    hole = hole.filter(ImageFilter.MaxFilter(3))
    under = Image.composite(paper.convert('RGBA'), Image.new('RGBA', im.size), hole)
    return Image.alpha_composite(under, im)


def frame_parts(im):
    # card-frame for border-image: the straight runs between the corners must be plain so they can stretch.
    # Each run is rebuilt from ONE line of its moulding (even band); the centre carvings and the crest/lotus drop
    # are saved as separate pieces (frame-crest, frame-drop) laid back on top, edges feathered into the band.
    src = im
    im = im.copy()
    im.paste(Image.new('RGBA', (402, 170), (0, 0, 0, 0)), (215, 0))
    im.paste(Image.new('RGBA', (402, 170), (0, 0, 0, 0)), (215, 1105))
    def blend_in(box, run, horiz, ramp=36):
        # paste run over box, fading in over `ramp` px at both ends so the corner carving melts into the plain band
        base = im.crop(box); n = run.width if horiz else run.height
        g = [min(1, i / ramp, (n - 1 - i) / ramp) for i in range(n)]
        m = Image.new('L', (n, 1) if horiz else (1, n)); m.putdata([int(255 * v) for v in g])
        im.paste(Image.composite(run, base, m.resize(run.size)), box[:2])
    for y0, y1 in ((170, 262), (1011, 1105)):                       # top and bottom runs: x 250..582 from column 300
        blend_in((250, y0, 582, y1), src.crop((300, y0, 301, y1)).resize((332, y1 - y0)), True)
    for x0, x1 in ((84, 173), (659, 748)):                          # side runs: y 330..975 from row 800
        blend_in((x0, 330, x1, 975), src.crop((x0, 800, x1, 801)).resize((x1 - x0, 645)), False)

    def piece(outer, carve, carve_at, size):
        out = Image.new('RGBA', size, (0, 0, 0, 0))
        out.paste(src.crop(outer), (0, 0) if outer[1] < 170 else (0, size[1] - (outer[3] - outer[1])))
        c = src.crop(carve)
        m = Image.linear_gradient('L').rotate(90, expand=True).resize((14, c.height))   # soft left/right edges
        fade = Image.new('L', c.size, 255)
        fade.paste(m, (0, 0)); fade.paste(m.transpose(Image.FLIP_LEFT_RIGHT), (c.width - 14, 0))
        c.putalpha(Image.composite(c.getchannel('A'), Image.new('L', c.size, 0), fade))
        out.alpha_composite(c, carve_at)
        return out
    piece((230, 60, 602, 170), (322, 170, 512, 245), (92, 110), (372, 185)).save(OUT / 'frame-crest.webp', quality=88, method=6)
    piece((230, 1105, 602, 1190), (322, 1035, 512, 1105), (92, 0), (372, 155)).save(OUT / 'frame-drop.webp', quality=88, method=6)
    return im.crop((84, 170, 748, 1105))


def lengthen_blind(im, period=186, extra=600, y0=12, blend=28):
    # the blind must be taller than Gemini drew it: stack copies of its top strip (two staggered lotus rows,
    # measured period 186 px) above it, each joint cross-faded so no hard seam shows
    w, h = im.size
    strip = im.crop((0, y0, w, y0 + period + blend))
    n = -(-extra // period)
    out = Image.new('RGBA', (w, h - y0 + n * period))
    out.paste(im.crop((0, y0, w, h)), (0, n * period))
    for i in range(n - 1, -1, -1):
        y = i * period
        mask = Image.linear_gradient('L').resize((w, blend)).transpose(Image.FLIP_TOP_BOTTOM)  # 255 at top -> 0 at bottom
        full = Image.new('L', (w, period + blend), 255); full.paste(mask, (0, period))
        below = out.crop((0, y, w, y + period + blend))
        out.paste(Image.composite(strip, below, full), (0, y))
    return out


def unmark(im):
    w, h = im.size
    patch = ImageOps.mirror(im.crop((70, h - 175, 175, h - 65)))
    im.paste(patch, (w - 175, h - 175))


def key(im):
    im = im.convert('RGBA')
    px = im.load()
    for y in range(im.height):
        for x in range(im.width):
            r, g, b, _ = px[x, y]
            k = g - max(r, b)            # how "green screen" this pixel is
            if k > 20:
                a = max(0, min(255, int(255 * (1 - (k - 20) / 70))))
                px[x, y] = (r, max(r, b), b, a)   # despill: pull green down to the other channels
    return im


for p in sorted(SRC.glob('*.png')):
    n = p.stem
    if sys.argv[1:] and n not in sys.argv[1:]:
        continue
    im = Image.open(p).convert('RGB')
    if n == 'blind':
        im = im.crop((44, 0, 788, im.height))     # cut off the bit of wall on each side of the silk
    if n not in NO_MARK:
        unmark(im)
    if n == 'page-bg':
        # sparkle sits on the pink wash; cover it with the wash just above it (the mirrored patch would bring leaves)
        im.paste(im.crop((606, 1130, 668, 1190)), (606, 1194))
    if n in KEY:
        im = key(im)
    if n == 'doors':
        # doors.png is the whole closed gate; keep only the doors, cut by the green opening of gate-outer.png
        # (same photo with the doors erased), grown a few px so no gap shows under the frame's edge
        g = Image.open(SRC / 'gate-outer.png').convert('RGB')
        unmark(g)
        hole = key(g).getchannel('A').point(lambda a: 255 if a < 250 else 0).filter(ImageFilter.MaxFilter(7))
        im = im.convert('RGBA')
        im.putalpha(hole)
    if n == 'carriage':
        im = paper_fill(im, (495, 500))
    if n == 'card-frame':
        im = frame_parts(im)
    if n in TRIM:
        im = im.crop(im.getchannel('A').point(lambda a: 255 if a > 40 else 0).getbbox())
    if n == 'blind':
        im = lengthen_blind(im)
    if n in FILL:
        w, h = im.size
        art = im.crop(im.getchannel('A').point(lambda a: 255 if a > 128 else 0).getbbox())
        k = max(w / art.width, h / art.height)
        art = art.resize((round(art.width * k), round(art.height * k)), Image.LANCZOS)
        l, t = (art.width - w) // 2, 0          # keep the crown on the top edge
        im = art.crop((l, t, l + w, t + h))
    im.save(OUT / f'{n}.webp', quality=88, method=6)
    print(n, im.size)
