"""
Phase 1: Puneri Wedding Asset Processor
- Processes CUTOUT assets: preserves/extracts RGBA alpha, defringes semi-transparent edges
  via nearest-opaque interior color decontamination, crops to tight bbox + 8px padding,
  resizes to <= 1600px (or 2000px for wide strips), exports WebP with alpha (q=85, method=6),
  and writes 24px blurred placeholders to /public/images/blur/.
- Processes SCENE assets: resizes to <= 1600px wide, exports opaque WebP (q=82), and writes
  24px blurred placeholders.
- Verifies alpha channel & 4-corner alpha==0 for every cutout and prints a summary table.
"""

import os
from collections import deque
import numpy as np
from PIL import Image, ImageFilter

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RAW_DIR = os.path.join(BASE_DIR, "puneri_wedding_invitation_assets_webp")
OUT_DIR = os.path.join(BASE_DIR, "public", "images")
BLUR_DIR = os.path.join(OUT_DIR, "blur")

os.makedirs(OUT_DIR, exist_ok=True)
os.makedirs(BLUR_DIR, exist_ok=True)

CUTOUT_MAP = {
    "hanging-florals": ("02_hanging_floral_baskets.webp", 2000),
    "elephant": ("03_decorated_wedding_elephant.webp", 1600),
    "bailgada": ("08_bailgada_wedding_procession.webp", 1600),
    "couple": ("05_maharashtrian_wedding_couple.webp", 1600),
    "haldi-women": ("06_haldi_ceremony_women.webp", 1600),
    "mandap": ("07_ornate_mandap_isolated.webp", 1600),
    "puneri-door": ("15_puneri_wada_doorway.webp", 1600),
    "seal-envelope": ("09_ganesha_wedding_envelope.webp", 1600),
    "marigold-garland": ("10_floral_toran_variant_1.webp", 2000),
    "floral-corner": ("12_floral_corner_ornament.webp", 1600),
}

SCENE_MAP = {
    "hero-scene": "01_peshwa_wada_gateway_scene.webp",
    "venue-wada": "14_peshwa_wada_courtyard_scene.webp",
    "night-sky-closing": "13_twilight_wada_lantern_scene.webp",
}


def fallback_corner_floodfill(im: Image.Image) -> Image.Image:
    """Fallback corner flood-fill if an image has opaque corners."""
    rgba = im.convert("RGBA")
    w, h = rgba.size
    px = rgba.load()
    corners = [px[0, 0][:3], px[w - 1, 0][:3], px[0, h - 1][:3], px[w - 1, h - 1][:3]]
    tol = 24
    mask = Image.new("L", (w, h), 255)
    mpx = mask.load()
    visited = [[False] * w for _ in range(h)]
    q = deque([(0, 0), (w - 1, 0), (0, h - 1), (w - 1, h - 1)])

    def matches_bg(r, g, b):
        for cr, cg, cb in corners:
            if abs(r - cr) <= tol and abs(g - cg) <= tol and abs(b - cb) <= tol:
                return True
        return False

    while q:
        x, y = q.popleft()
        if x < 0 or x >= w or y < 0 or y >= h or visited[y][x]:
            continue
        visited[y][x] = True
        r, g, b, _ = px[x, y]
        if matches_bg(r, g, b):
            mpx[x, y] = 0
            q.extend([(x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)])

    eroded = mask.filter(ImageFilter.MinFilter(3))
    feathered = eroded.filter(ImageFilter.GaussianBlur(radius=0.9))
    rgba.putalpha(feathered)
    return rgba


def defringe_rgba(im: Image.Image) -> Image.Image:
    """Decontaminate semi-transparent edge RGB pixels using dilated opaque interior colors."""
    arr = np.array(im.convert("RGBA"), dtype=np.uint8)
    alpha = arr[:, :, 3]
    # Zero out near-zero alpha noise
    alpha[alpha < 8] = 0
    arr[:, :, 3] = alpha

    # Propagate interior RGB outward 2px into semi-transparent edge pixels
    rgb_img = Image.fromarray(arr[:, :, :3], mode="RGB")
    dilated = rgb_img.filter(ImageFilter.MedianFilter(3))
    d_arr = np.array(dilated, dtype=np.uint8)

    edge_mask = (alpha > 0) & (alpha < 210)
    # Replace pure white/black fringe on semi-transparent edges with neighborhood color
    arr[:, :, :3][edge_mask] = d_arr[edge_mask]
    return Image.fromarray(arr, mode="RGBA")


def save_blur_placeholder(im: Image.Image, name: str, has_alpha: bool):
    ratio = 24.0 / max(im.size)
    bw = max(4, int(round(im.width * ratio)))
    bh = max(4, int(round(im.height * ratio)))
    small = im.resize((bw, bh), Image.Resampling.LANCZOS).filter(ImageFilter.GaussianBlur(2))
    out_path = os.path.join(BLUR_DIR, f"{name}.webp")
    if has_alpha:
        small.save(out_path, "WEBP", quality=60)
    else:
        small.convert("RGB").save(out_path, "WEBP", quality=60)


def main():
    rows = []

    for name, (src_file, max_side) in CUTOUT_MAP.items():
        src_path = os.path.join(RAW_DIR, src_file)
        if not os.path.exists(src_path):
            rows.append((name, "MISSING", "-", "NO", "MISSING"))
            continue

        orig = Image.open(src_path).convert("RGBA")
        orig_size = f"{orig.width}x{orig.height}"

        # Check corners; run fallback if any corner is opaque
        corners = [
            orig.getpixel((0, 0))[3],
            orig.getpixel((orig.width - 1, 0))[3],
            orig.getpixel((0, orig.height - 1))[3],
            orig.getpixel((orig.width - 1, orig.height - 1))[3],
        ]
        if any(a > 10 for a in corners):
            orig = fallback_corner_floodfill(orig)

        clean = defringe_rgba(orig)

        # Tight crop + 8px transparent padding
        bbox = clean.getbbox()
        if bbox:
            clean = clean.crop(bbox)
        padded = Image.new("RGBA", (clean.width + 16, clean.height + 16), (0, 0, 0, 0))
        padded.paste(clean, (8, 8))

        # Resize longest side <= max_side
        if max(padded.size) > max_side:
            scale = max_side / max(padded.size)
            padded = padded.resize(
                (int(padded.width * scale), int(padded.height * scale)),
                Image.Resampling.LANCZOS,
            )

        out_path = os.path.join(OUT_DIR, f"{name}.webp")
        padded.save(out_path, "WEBP", quality=85, method=6)
        save_blur_placeholder(padded, name, has_alpha=True)

        # Verify saved file
        ver = Image.open(out_path)
        has_alpha = ver.mode == "RGBA"
        c_ok = all(
            ver.getpixel(pt)[3] == 0
            for pt in [(0, 0), (ver.width - 1, 0), (0, ver.height - 1), (ver.width - 1, ver.height - 1)]
        )
        rows.append((name, orig_size, f"{ver.width}x{ver.height}", "YES" if has_alpha else "NO", "PASS" if c_ok else "FAIL"))

    for name, src_file in SCENE_MAP.items():
        src_path = os.path.join(RAW_DIR, src_file)
        if not os.path.exists(src_path):
            rows.append((name, "MISSING", "-", "N/A", "MISSING"))
            continue
        orig = Image.open(src_path).convert("RGB")
        orig_size = f"{orig.width}x{orig.height}"
        if orig.width > 1600:
            scale = 1600 / orig.width
            orig = orig.resize((1600, int(orig.height * scale)), Image.Resampling.LANCZOS)
        out_path = os.path.join(OUT_DIR, f"{name}.webp")
        orig.save(out_path, "WEBP", quality=82, method=6)
        save_blur_placeholder(orig, name, has_alpha=False)
        rows.append((name, orig_size, f"{orig.width}x{orig.height}", "OPAQUE", "N/A"))

    print(f"{'ASSET':20s} | {'ORIGINAL':11s} | {'OUTPUT':11s} | {'ALPHA':6s} | {'CORNERS'}")
    print("-" * 68)
    for r in rows:
        print(f"{r[0]:20s} | {r[1]:11s} | {r[2]:11s} | {r[3]:6s} | {r[4]}")


if __name__ == "__main__":
    main()
