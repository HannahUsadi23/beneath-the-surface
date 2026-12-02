"""Builds public/illustrations/fall-*-solid.webp: the falling feed cards are pencil drawings on a see-through
background, so on the dark water the page shows through them. This lays an opaque cream paper layer (matching the
paper of the original feed cards) under each drawing. The original drawings are not modified.
Run after scripts/optimize-images.mjs: python3 scripts/card-paper.py"""
import numpy as np
from PIL import Image
from scipy import ndimage as ndi

PAPER = np.array([250, 240, 214], float)
rng = np.random.default_rng(5)
for name in ['fall-adhd', 'fall-ptsd', 'fall-find-out', 'fall-autism', 'fall-bipolar']:
    im = Image.open(f'public/illustrations/{name}.webp').convert('RGBA')
    W, H = im.size
    a = np.array(im)[..., 3] > 20
    m = ndi.binary_closing(a, np.ones((3, 3)), iterations=6)
    m = ndi.binary_fill_holes(m)
    m = ndi.binary_opening(m, np.ones((3, 3)), iterations=2)
    alpha = np.clip((ndi.gaussian_filter(m.astype(float), 1.2) - 0.4) * 3, 0, 1)
    n = rng.standard_normal((H // 40 + 2, W // 40 + 2)).astype(np.float32)
    tone = np.array(Image.fromarray(n).resize((W, H), Image.BICUBIC))
    rgb = np.clip(PAPER[None, None, :] * (1 + tone[..., None] * 0.015), 0, 255)
    fill = Image.fromarray(np.dstack([rgb, alpha * 255]).astype(np.uint8))
    fill.alpha_composite(im)
    fill.save(f'public/illustrations/{name}-solid.webp', quality=88, method=6)
    print(name, 'covered', round(float(m.mean()), 3))
