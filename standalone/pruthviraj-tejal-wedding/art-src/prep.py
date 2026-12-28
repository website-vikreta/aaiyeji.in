# art-src/*.png -> public/img/*.webp
# 1. hides Gemini's sparkle mark (bottom-right, ~120px in) with the mirrored patch from the left side
#    (every image here is left-right symmetric)
# 2. keys out the #00FF00 green screen (soft edge + despill) for the cutout layers
# 3. FILL cutouts that came with a margin get cropped to the art and scaled to cover the canvas
# Run: python3 art-src/prep.py [name ...]
import os, sys
from pathlib import Path
from PIL import Image, ImageOps, ImageFilter, ImageChops, ImageDraw

SRC = Path(__file__).parent
OUT = Path(os.environ.get('OUT', SRC.parent / 'public' / 'img'))
KEY = {'tutari', 'mirror', 'carriage', 'card-frame', 'fn-mehendi', 'fn-haldi', 'gate-outer', 'inv-frame', 'blind', 'blind-roll', 'ganesh', 'gate-inner', 'card-arch', 'crest-sm', 'gate-outer-wide', 'gate-inner-wide', 'arch-crown', 'arch-pillar', 'arch-base', 'venue-arch', 'arch-crown-wide', 'elephant', 'lotus', 'ledge-tile'}
# cutouts generated with margin around them: crop to the art and scale it to fill the canvas (cover)
FILL = set()
# cutouts cropped to the art (no green margin left around them)
TRIM = {'tutari', 'monogram', 'inv-lantern', 'inv-pavilion', 'inv-couple', 'arch-crown', 'arch-pillar', 'arch-crown-wide', 'elephant', 'lotus', 'wed-garland', 'blind', 'blind-roll', 'ganesh', 'fn-mehendi', 'fn-haldi', 'fn-shaadi'}
# the carriage is not left-right symmetric, so the mirrored-patch trick would paint the horse onto the wheel
NO_MARK = {'vivah-card', 'carriage-wed', 'fn-shaadi', 'wed-garland', 'inv-bg', 'inv-lantern', 'inv-pavilion', 'inv-couple', 'tutari', 'thanks', 'monogram', 'garden', 'garden-wide', 'gate-outer', 'carriage', 'doors', 'doors-wide', 'page-bg', 'page-tile', 'jharokha-card', 'gate-outer-wide', 'gate-inner-wide', 'arch-crown', 'arch-pillar', 'arch-base', 'venue-arch', 'thanks-wide', 'arch-crown-wide', 'elephant', 'lotus', 'ledge-tile', 'wed-garland'}   # doors: the mark sits on the jamb, which gate-outer covers; the patch would darken the door corner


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


def desparkle(im, cx, cy, r=28, alpha=.28, dx=0, edge=12, ry=None, pw=2 / 3):
    # Gemini's sparkle is a white 4-point star (astroid) laid over the picture at ~28% opacity: undo that blend
    # exactly, pixel = (seen - a*255) / (1 - a), so the carving under it comes back instead of being painted over
    import numpy as np
    ry = ry or r      # some stars come out taller than wide
    box = (cx - r - 12, cy - ry - 12, cx + r + 13, cy + ry + 13)
    px = np.asarray(im.crop(box)).astype(float)
    y, x = np.mgrid[box[1]:box[3], box[0]:box[2]]
    d = (np.abs(x - cx) / r) ** pw + (np.abs(y - cy) / ry) ** pw     # pw 2/3 = thin astroid, nearer 1 = fatter diamond
    a = alpha * np.clip((1 - d) * edge, 0, 1)[..., None]          # soft 1-2 px edge
    if dx:      # a nearly solid star hides what is under it: paint in the texture from dx px beside it instead
        src = np.asarray(im.crop((box[0] + dx, box[1], box[2] + dx, box[3]))).astype(float)
        ring = (d > 1.15) & (d < 1.6)
        src = src + (px[ring].mean(0) - src[ring].mean(0))       # match the brightness around the star
        m = np.clip((1 - d) * 5 + .3, 0, 1)[..., None]
        out = np.clip(src * m + px * (1 - m), 0, 255)
    else:
        out = np.clip((px - a * 255) / (1 - a), 0, 255)
    im.paste(Image.fromarray(out.astype('uint8')), box[:2])
    return im


def unmark(im):
    w, h = im.size
    patch = ImageOps.mirror(im.crop((70, h - 175, 175, h - 65)))
    im.paste(patch, (w - 175, h - 175))


def key(im):
    im = im.convert('RGBA')
    px = im.load()
    # only around the real screen (pure #00FF00), so green leaves elsewhere (bougainvillea) stay opaque
    r, g, b, _ = im.split()
    m = ImageChops.multiply(ImageChops.multiply(g.point(lambda v: 255 * (v > 200)), r.point(lambda v: 255 * (v < 90))), b.point(lambda v: 255 * (v < 90)))
    x0, y0, x1, y1 = m.getbbox() or (0, 0, im.width, im.height)
    for y in range(max(0, y0 - 4), min(im.height, y1 + 4)):
        for x in range(max(0, x0 - 4), min(im.width, x1 + 4)):
            r, g, b, _ = px[x, y]
            k = g - max(r, b)            # how "green screen" this pixel is
            if k > 20:
                a = max(0, min(255, int(255 * (1 - (k - 20) / 70))))
                px[x, y] = (r, max(r, b), b, a)   # despill: pull green down to the other channels
    return im


# vivah card: five painted layers stacked into one 756x1344 card (same size the CSS expects). Bottom to top: the view
# (sky, fort, palace, floor) clipped to the arch opening, the gold Ganesh at the arch tip, the mandap, the arch on
# its pillars, the two elephants (one painting, mirrored) in front of the pillar bases, the flower bed along the bottom.
# Outside the arch stays transparent so the page's lace tile shows around it.
if not sys.argv[1:] or 'vivah-card' in sys.argv[1:]:
    import numpy as np
    from scipy import ndimage
    W, H = 756, 1344
    load = lambda n: Image.open(SRC / f'vivah-{n}.png').convert('RGB')
    trim = lambda im: im.crop(im.getchannel('A').point(lambda a: 255 if a > 40 else 0).getbbox())
    fit = lambda im, w: im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)

    def clear_star(im, box):                     # Gemini's mark sitting on the green: paint it back to green
        a = np.asarray(im).copy(); x0, y0, x1, y1 = box; c = a[y0:y1, x0:x1].astype(int)
        c[(c[..., 1] > 150) & (c[..., 1] - np.maximum(c[..., 0], c[..., 2]) > 25)] = (0, 255, 0)
        a[y0:y1, x0:x1] = c; return Image.fromarray(a.astype('uint8'))

    def soft_unmark(im, box):                    # Gemini's mark over flowers: a feathered patch from the mirrored side
        x0, y0, x1, y1 = box; w = im.width
        m = Image.new('L', (x1 - x0, y1 - y0)); ImageDraw.Draw(m).ellipse((4, 4, x1 - x0 - 4, y1 - y0 - 4), fill=255)
        im.paste(ImageOps.mirror(im.crop((w - x1, y0, w - x0, y1))), (x0, y0), m.filter(ImageFilter.GaussianBlur(8))); return im

    arch = load('arch'); unmark(arch); arch = fit(trim(key(arch)), round(W * .88))   # symmetric, so the mirrored patch is exact; 88% wide so the lace shows around it
    ax = (W - arch.width) // 2
    ele = fit(trim(key(clear_star(load('elephant'), (860, 860, 950, 950)))), 250)
    man = fit(trim(key(load('mandap'))), 300)
    bed = fit(trim(key(soft_unmark(load('flowerbed'), (1190, 600, 1265, 685)))), W)
    at = H - arch.height - 14                                              # arch top
    solid = np.asarray(arch.getchannel('A')) > 40
    lab, _ = ndimage.label(~solid); hole = lab == lab[solid.shape[0] // 2, arch.width // 2]   # the arch opening
    span = np.zeros_like(hole)                                             # filled row by row, so hanging flowers leave no holes
    for y in range(hole.shape[0]):
        if len(r := np.nonzero(hole[y])[0]): span[y, r.min():r.max() + 1] = True
    span = ndimage.binary_dilation(span, iterations=6)                     # tuck under the stone: no gap at the edges
    xs = np.nonzero(span)[1]
    view = fit(Image.open(SRC / 'vivah-scene.png').convert('RGBA'), xs.max() - xs.min() + 20)
    vx, vy = (W - view.width) // 2, H - 14 - view.height
    back = Image.new('RGBA', (W, H)); back.paste(view.crop((0, 0, view.width, 1)).resize((view.width, vy)), (vx, 0)); back.paste(view, (vx, vy))
    clip = Image.new('L', (W, H)); clip.paste(Image.fromarray((span * 255).astype('uint8')), (ax, at))
    card = Image.new('RGBA', (W, H)); card.paste(back, (0, 0), clip)
    g = fit(Image.open(OUT / 'ganesh.webp').convert('RGBA'), 76); gy = at + round(196 * arch.width / W) + 45
    glow = Image.new('RGBA', (W, H)); ImageDraw.Draw(glow).ellipse((W // 2 - 62, gy - 30, W // 2 + 62, gy + g.height + 30), fill=(241, 213, 138, 150))
    card.alpha_composite(glow.filter(ImageFilter.GaussianBlur(22)))      # a soft gold aura behind Ganeshji
    card.alpha_composite(g, ((W - g.width) // 2, gy))
    card.alpha_composite(man, ((W - man.width) // 2, H - 30 - man.height))
    card.alpha_composite(arch, (ax, at))
    # bougainvillea trailing down the outside of each pillar from its capital (one painting, mirrored for the right)
    vine = fit(trim(key(clear_star(load('vine'), (600, 1190, 670, 1260)))), 130); vy = at + round(500 * arch.width / W)
    card.alpha_composite(vine, (0, vy)); card.alpha_composite(ImageOps.mirror(vine), (W - vine.width, vy))
    feet = H - 62
    ex = max(0, ax - 14); card.alpha_composite(ele, (ex, feet - ele.height)); card.alpha_composite(ImageOps.mirror(ele), (W - ele.width - ex, feet - ele.height))
    card.alpha_composite(bed, (0, H - bed.height + 95))
    # no hard cut at the bottom: the flowers and floor melt into the page's lace tile; the elephants stay whole
    yy = np.mgrid[0:H, 0:W][0].astype(float)
    ss = lambda t: (t := np.clip(t, 0, 1)) * t * (3 - 2 * t)
    fade = ss((H - yy) / 60)
    card.putalpha(Image.fromarray((np.asarray(card.getchannel('A')) * fade).astype('uint8')))
    card.save(OUT / 'vivah-card.webp', quality=82, method=6)

# plain marble behind the arch card's text: the empty marble of the first jharokha card
if not sys.argv[1:] or 'arch-marble' in sys.argv[1:]:
    Image.open(SRC / 'jharokha-card.png').convert('RGB').crop((165, 380, 590, 980)).save(OUT / 'arch-marble.webp', quality=86, method=6)

# invitation background: tinted so its paper is the page's --paper (#f8f2e8), then cut into the four corners
# (flowers top, washes + leaves bottom), each feathered into the plain paper so the section can be any height
if not sys.argv[1:] or 'inv-bg' in sys.argv[1:]:
    bg = Image.open(SRC / 'inv-bg.png').convert('RGB')
    bg = Image.merge('RGB', [c.point(lambda v, k=k: min(255, round(v * k))) for c, k in zip(bg.split(), (248 / 244, 242 / 233, 232 / 210))])
    for name, box, fade in (('tl', (0, 0, 378, 600), 'b'), ('tr', (378, 0, 756, 600), 'b'), ('bl', (0, 860, 378, 1344), 't'), ('br', (378, 860, 756, 1344), 't')):
        c = bg.crop(box).convert('RGBA')
        h = c.height
        ramp = Image.linear_gradient('L').resize((c.width, h))      # 0 at top .. 255 at bottom
        f = 100
        a = ramp.point(lambda v: 255 if v < 255 * (h - f) / h else round(255 * (255 - v) * h / 255 / f)) if fade == 'b' \
            else ramp.point(lambda v: 255 if v > 255 * f / h else round(255 * v * h / 255 / f))
        c.putalpha(a)
        c.save(OUT / f'inv-{name}.webp', quality=80, method=6)

if not sys.argv[1:] or 'shower' in sys.argv[1:]:
    # petal shower: the 5x5 blue-screen sheet of rose petals -> one 6x4 sprite atlas of 80 px cells (the last cell,
    # where Gemini's mark sits, is skipped: 24 petals)
    import numpy as np
    C = 80; atlas = Image.new('RGBA', (6 * C, 4 * C)); k = 0
    for sheet in ('shower-rose',):
        im = Image.open(SRC / f'{sheet}.png').convert('RGB'); w = im.width / 5
        for i in range(24):
            cell = np.asarray(im.crop((round(i % 5 * w), round(i // 5 * w), round((i % 5 + 1) * w), round((i // 5 + 1) * w)))).astype(float)
            r, g, b = cell[..., 0], cell[..., 1], cell[..., 2]
            d = b - np.maximum(r, g)                                  # how blue: background ~250, its soft shadow ~150+
            a = np.clip((170 - d) / 110, 0, 1)
            cell[..., 2] = np.minimum(b, np.maximum(r, g) + 12)       # no blue spill on the edges
            pc = Image.fromarray(np.dstack([cell, a * 255]).astype('uint8'), 'RGBA')
            pc = pc.crop(pc.getchannel('A').point(lambda v: 255 if v > 60 else 0).getbbox())
            pc.thumbnail((C - 4, C - 4), Image.LANCZOS)
            atlas.alpha_composite(pc, (k % 6 * C + (C - pc.width) // 2, k // 6 * C + (C - pc.height) // 2)); k += 1
    atlas.save(OUT / 'shower.webp', quality=82, method=6)

for p in sorted(SRC.glob('*.png')):
    n = p.stem
    if sys.argv[1:] and n not in sys.argv[1:]:
        continue
    if n in ('jharokha-card', 'inv-card', 'arch-base', 'inv-bg') or n.startswith(('shower', 'vivah')):     # sources only, or replaced (arch-base: now ledge-tile + elephant + lotus)
        continue
    im = Image.open(p).convert('RGB')
    if n == 'blind':
        im = im.crop((44, 0, 788, im.height))     # cut off the bit of wall on each side of the silk
    if n not in NO_MARK:
        unmark(im)
    if n == 'page-bg':
        # sparkle sits on the pink wash; cover it with the wash just above it (the mirrored patch would bring leaves)
        im.paste(im.crop((606, 1130, 668, 1190)), (606, 1194))
    if n == 'jharokha-card':
        im = desparkle(im, 636, 1222)
    if n == 'gate-inner-wide':
        im = desparkle(im, 1223, 636, 29, dx=-80)
    if n in ('arch-crown', 'arch-base'):
        im = desparkle(im, 1223, 634, 27, .31)
    if n == 'arch-pillar':
        im = desparkle(im, 636, 1223, 27, .31)
    if n == 'tutari':
        im.paste((17, 243, 11), (860, 860, 950, 950))     # the sparkle sits on empty green: paint it green
    if n == 'thanks':
        im = desparkle(im, 636, 980, 27)
    if n == 'thanks-wide':
        im = desparkle(im, 1373, 519, 27, .3, edge=6)
    if n == 'fn-shaadi':
        im = desparkle(im, 904, 904, 21, .25, edge=5, ry=24, pw=.85)
    if n == 'wed-garland':
        im = desparkle(im, 1607, 455, 24, .3)
    if n == 'carriage-wed':
        im = desparkle(im, 782, 1000, 20, .25, edge=5, ry=22, pw=.85)
    if n in KEY:
        im = key(im)
    if n in ('monogram', 'inv-lantern', 'inv-pavilion', 'inv-couple', 'fn-shaadi', 'wed-garland', 'carriage-wed'):
        # BLUE screen (green leaves and emerald would be eaten by a green key): hide the sparkle in the empty margin,
        # then key with blue and green swapped so the same key() works
        for box in {'monogram': [(850, 850, 960, 960)], 'inv-lantern': [(680, 1095, 745, 1160)],
                    'inv-couple': [(715, 1015, 780, 1065), (740, 1000, 780, 1015)]}.get(n, []):
            im.paste((1, 0, 251), box)
        r, g, b = im.split(); im = key(Image.merge('RGB', (r, b, g)))
        r, g, b, a = im.split(); im = Image.merge('RGBA', (r, b, g, a))
    if n in ('doors', 'doors-wide'):
        # doors.png is the whole closed gate; keep only the doors, cut by the green opening of gate-outer.png
        # (same photo with the doors erased), grown a few px so no gap shows under the frame's edge
        g = Image.open(SRC / (n.replace('doors', 'gate-outer') + '.png')).convert('RGB')
        unmark(g)
        hole = key(g).getchannel('A').point(lambda a: 255 if a < 250 else 0).filter(ImageFilter.MaxFilter(7))
        im = im.convert('RGBA')
        im.putalpha(hole)
    if n == 'carriage':
        im = paper_fill(im, (495, 500))
    if n == 'carriage-wed':
        # the wedding carriage's window gets the same ivory paper as the everyday carriage's window
        a2 = im.getchannel('A').point(lambda v: 255 if v >= 200 else 0)
        ImageDraw.floodfill(a2, (500, 650), 128)
        hole = a2.point(lambda v: 255 if v == 128 else 0).filter(ImageFilter.MaxFilter(3))
        paper = Image.open(OUT / 'carriage.webp').convert('RGB').crop((340, 300, 650, 800)).resize(im.size)
        im = Image.alpha_composite(Image.composite(paper.convert('RGBA'), Image.new('RGBA', im.size), hole), im)
    if n == 'card-frame':
        im = frame_parts(im)
    if n in TRIM:
        im = im.crop(im.getchannel('A').point(lambda a: 255 if a > 40 else 0).getbbox())
    if n == 'blind':
        im = lengthen_blind(im)
    if n == 'arch-base':
        # keep the elephants + ledge (rows 150..696) and lengthen the ledge 92 px each side with its own end, mirrored,
        # so it runs under the pillars while the elephants stay between them
        im = im.crop((0, 150, im.width, 696)); e = 110; ledge = 412         # ledge top surface starts at row 415
        out = Image.new('RGBA', (im.width + 2 * e, im.height))
        out.paste(ImageOps.mirror(im.crop((0, ledge, e, im.height))), (0, ledge))
        out.paste(ImageOps.mirror(im.crop((im.width - e, ledge, im.width, im.height))), (im.width + e, ledge))
        out.alpha_composite(im, (e, 0))
        # finished ends: a soft shade then a thin gold edge, so the ledge stops like carved stone, not a cut
        px = out.load(); W = out.width
        for y in range(ledge, out.height):
            for i in range(14):
                k = .55 + .45 * i / 14
                for x in (i, W - 1 - i):
                    r, g, b, a = px[x, y]
                    px[x, y] = (201, 162, 74, a) if i < 3 else (int(r * k), int(g * k), int(b * k), a)
        im = out
    if n == 'ledge-tile':
        # the scroll frieze has no clean repeat, so the tile is the ledge plus its mirror: seamless by construction.
        # cut at x 1190, before Gemini's star (x 1200..1248), so the star never makes it in
        im = im.crop((0, 379, 1190, 753))
        out = Image.new('RGBA', (im.width * 2, im.height)); out.paste(im, (0, 0)); out.paste(ImageOps.mirror(im), (im.width, 0))
        im = out
    if n == 'venue-arch':
        # fill everything see-through that the outside cannot reach (the inside of the arch, the gaps in the hanging
        # ornament) with the card's plain marble: flood the outside from the border, the rest is inside
        from collections import deque
        ap = im.getchannel('A').load(); w, h = im.size
        out = Image.new('L', im.size, 0); op = out.load()
        q = deque([(x, y) for x in range(w) for y in (0, h - 1)] + [(x, y) for y in range(h) for x in (0, w - 1)])
        for x, y in q: op[x, y] = 255
        while q:
            x, y = q.popleft()
            for nx, ny in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
                if 0 <= nx < w and 0 <= ny < h and not op[nx, ny] and ap[nx, ny] < 200:
                    op[nx, ny] = 255; q.append((nx, ny))
        hole = Image.eval(out, lambda v: 255 - v)
        # the hanging paisley's fine gold lines were blended with the green: pull them back to gold
        px = im.load()
        for y in range(200, 445):
            for x in range(390, 500):
                r, g, b, a = px[x, y]
                if a and a < 255:
                    px[x, y] = (201, 162, 74, a)
                elif a and g >= r:                         # green-tinted gold only; the marble (r > g) stays
                    px[x, y] = (r, int(r * .82), b, a)
        box = (220, 215, 675, 1075)                     # the arch opening
        marble = Image.open(SRC / 'jharokha-card.png').convert('RGBA').crop((165, 380, 590, 980)).resize((box[2] - box[0], box[3] - box[1]))
        under = Image.new('RGBA', im.size); under.paste(marble, box[:2])
        im = Image.alpha_composite(Image.composite(under, Image.new('RGBA', im.size), hole.filter(ImageFilter.MaxFilter(3))), im)
    if n in FILL:
        w, h = im.size
        art = im.crop(im.getchannel('A').point(lambda a: 255 if a > 128 else 0).getbbox())
        k = max(w / art.width, h / art.height)
        art = art.resize((round(art.width * k), round(art.height * k)), Image.LANCZOS)
        l, t = (art.width - w) // 2, 0          # keep the crown on the top edge
        im = art.crop((l, t, l + w, t + h))
    if n == 'page-tile':
        im = im.resize((720, 720), Image.LANCZOS)     # shown at 360 px (style.css): 2x is plenty
    # 78: no visible difference on a phone, about a third lighter than 88
    if n == 'ganesh':
        im = im.crop((0, 0, im.width, round(im.height * 565 / 690)))   # no lotus under him (pujan card, invitation)
    if n == 'monogram':
        im = im.resize((round(im.width * 400 / im.height), 400), Image.LANCZOS)   # shown at most 130 px tall
    im.save(OUT / f'{n}.webp', quality=int(os.environ.get('Q', 78)), method=6)
    print(n, im.size)
