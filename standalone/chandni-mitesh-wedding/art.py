"""art-src/*.png -> public/images/*.webp. Cuts the blue (#0000FF) out of 1-3 and trims them.
Run: python3 art.py   (needs Pillow and numpy). Pictures that are missing keep their current webp."""
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageOps

HERE = Path(__file__).parent
# name: (width, height, cut out?, max KB)
ART = {
    "1-envelope-body": (1000, 714, True, 200),
    "2-envelope-flap": (1000, 501, True, 200),
    "3-ganesh-seal": (400, 400, True, 80),
    "4-hero-couple": (756, 1424, False, 150),
    "5-mehndi": (900, 1125, False, 200),
    "6-garba-night": (900, 1125, False, 200),
    "7-wedding-mandap": (900, 1125, False, 200),
    "8-opener-scene": (756, 1344, False, 150),
    "10-ganesh": (440, 597, True, 90),
}

# Corner star on the generated picture: (centre x, y) covered by the area at an offset (dx, dy).
# "mirror" takes the same spot from the left half of a symmetrical picture.
STAR = {
    "1-envelope-body": (1035, 740, "mirror"),
    "2-envelope-flap": (1224, 636, (-90, 0)),
    "3-ganesh-seal": (904, 904, (70, 0)),
    "4-hero-couple": (635, 1222, (-76, 2)),
    "5-mehndi": (775, 998, (-35, 50)),
    "6-garba-night": (774, 997, (-58, 40)),
    "7-wedding-mandap": (774, 998, (42, 60)),
    "8-opener-scene": (638, 1226, (0, 58)),
    "9-invite-paper": (635, 1222, "mirror"),
    "10-ganesh": (903, 903, (0, -80)),
}


def cover_star(im, name):
    x, y, move = STAR[name]
    r = 30
    box = (x - r, y - r, x + r, y + r)
    if move == "mirror":
        patch = ImageOps.mirror(im).crop(box)
    else:
        patch = im.crop((box[0] + move[0], box[1] + move[1], box[2] + move[0], box[3] + move[1]))
    mask = Image.new("L", (2 * r, 2 * r), 0)
    ImageDraw.Draw(mask).ellipse((3, 3, 2 * r - 4, 2 * r - 4), fill=255)
    im.paste(patch, box[:2], mask.filter(ImageFilter.GaussianBlur(2)))
    return im


def lower_mandap(im, extra=80):
    """More open sky above the mandap: stretch the plain rows between the toran and the roof."""
    top, sky, rest = im.crop((0, 0, 756, 250)), im.crop((0, 250, 756, 470)), im.crop((0, 470, 756, 1344))
    out = Image.new("RGB", (756, 1344 + extra))
    out.paste(top, (0, 0))
    out.paste(sky.resize((756, 220 + extra), Image.BICUBIC), (0, 250))
    out.paste(rest, (0, 470 + extra))
    return out


def cut_blue(im):
    a = np.asarray(im.convert("RGB")).astype(float)
    top = a[..., :2].max(axis=2)
    blue = a[..., 2] - top
    alpha = np.clip((150 - blue) / 100, 0, 1)
    a[..., 2] = np.minimum(a[..., 2], top)  # no blue fringe
    out = Image.fromarray(np.dstack([a, alpha * 255]).astype("uint8"), "RGBA")
    return out.crop(out.getchannel("A").point(lambda v: 255 * (v > 128)).getbbox())


def cover(im, w, h):
    s = max(w / im.width, h / im.height)
    im = im.convert("RGB").resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
    x, y = (im.width - w) // 2, (im.height - h) // 2
    return im.crop((x, y, x + w, y + h))


for name, (w, h, cut, max_kb) in ART.items():
    src = HERE / "art-src" / f"{name}.png"
    if not src.exists():
        print("waiting ", name)
        continue
    im = cover_star(Image.open(src).convert("RGB"), name)
    if name == "4-hero-couple":
        im = lower_mandap(im)
    im = cut_blue(im).resize((w, h), Image.LANCZOS) if cut else cover(im, w, h)
    dst = HERE / "public/images" / f"{name}.webp"
    for q in range(86, 30, -6):
        im.save(dst, quality=q, method=6)
        if dst.stat().st_size <= max_kb * 1024:
            break
    print("done    ", name, f"{dst.stat().st_size // 1024} KB, quality {q}")

# The painted paper is used in two pieces, so the text between them can be any length.
src = HERE / "art-src/9-invite-paper.png"
if src.exists():
    im = cover_star(Image.open(src).convert("RGB"), "9-invite-paper")
    a = np.asarray(im).astype(float) / np.array([250, 242, 229]) * 263  # paper to white, so only the painting shows on the page colour
    im = Image.fromarray(np.clip(a, 0, 255).astype("uint8"))
    for part, top, bottom in (("top", 176, 512), ("bottom", 860, 1344)):
        im.crop((0, top, 756, bottom)).save(HERE / f"public/images/9-paper-{part}.webp", quality=84, method=6)
