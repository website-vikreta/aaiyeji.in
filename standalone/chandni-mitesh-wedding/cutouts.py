"""Toran cut from the hero picture and the lotus row lifted from the envelope picture, reused on other screens."""
from pathlib import Path
import numpy as np
from PIL import Image

HERE = Path(__file__).parent
SRC, OUT = HERE / "art-src", HERE / "public/images"

a = np.asarray(Image.open(SRC / "4-hero-couple.png").convert("RGB")).astype(float)[:242]
sat = (a.max(2) - a.min(2)) / np.maximum(a.max(2), 1)
alpha = np.maximum(np.clip((sat - 0.3) / 0.2, 0, 1), np.clip((110 - a.mean(2)) / 40, 0, 1))
Image.fromarray(np.dstack([a, alpha * 255]).astype("uint8"), "RGBA").save(OUT / "toran.webp", quality=84, method=6)

half = Image.open(SRC / "1-envelope-body.png").convert("RGB").crop((112, 380, 576, 757))
row = Image.new("RGB", (928, 377))
row.paste(half, (0, 0))
row.paste(half.transpose(Image.FLIP_LEFT_RIGHT), (464, 0))
a = np.asarray(row).astype(float) / np.array([238, 230, 212])  # paper becomes white, so it can be multiplied on ivory
Image.fromarray((np.clip((a - 0.06) / 0.88, 0, 1) * 255).astype("uint8")).save(OUT / "lotus.webp", quality=84, method=6)
