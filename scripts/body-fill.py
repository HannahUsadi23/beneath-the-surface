"""Soft body colour for the two pencil figures that are drawn on transparency (the falling person and the person
who finds the shell), so they read as solid figures against the water. The colour is laid UNDER the untouched
drawing and the result is written as a new file: public/illustrations/<name>-filled.webp.
Run: python3 scripts/body-fill.py"""
import numpy as np
from PIL import Image
from scipy import ndimage as ndi

JOBS = {
    # name: (outline alpha threshold, closing passes, base colour, fill opacity, how much of the drawing's own colour to blend in)
    'falling-phone': (60, 16, (64, 108, 134), 0.80, 0.25),
    'light-figure': (120, 12, (40, 62, 92), 0.78, 0.40),
    'falling-transition': (60, 16, (64, 108, 134), 0.80, 0.25),
    'falling-down': (60, 14, (64, 108, 134), 0.80, 0.25),
}
rng = np.random.default_rng(3)
for name, (th, it, base, op, own) in JOBS.items():
    im = Image.open(f'public/illustrations/{name}.webp').convert('RGBA')
    W, H = im.size
    arr = np.array(im).astype(float)
    sil = arr[..., 3] > th
    if name in ('falling-phone', 'falling-transition', 'falling-down'):
        # the drawing sits on a painted blue wash; outline the figure from its dark pencil lines only
        sil = (arr[..., 3] > 100) & (arr[..., :3].mean(axis=2) < 90)
    sil = ndi.binary_closing(sil, np.ones((3, 3)), iterations=it)
    sil = ndi.binary_fill_holes(sil)
    sil = ndi.binary_opening(sil, np.ones((3, 3)), iterations=6)
    lab, n = ndi.label(sil)
    if n:
        sizes = ndi.sum(sil, lab, range(1, n + 1))
        sil = np.isin(lab, [i + 1 for i, s in enumerate(sizes) if s > 0.15 * sizes.max()])
    sil = ndi.binary_erosion(sil, np.ones((3, 3)), iterations=3)
    if name == 'falling-transition':
        # heavy closing bridges gaps between limbs into boxy patches; keep the fill within reach of drawn pixels only
        sil &= ndi.binary_dilation(arr[..., 3] > 60, np.ones((3, 3)), iterations=4)
    edge = ndi.gaussian_filter(sil.astype(float), 6)
    alpha = np.clip((edge - 0.35) * 2.2, 0, 1) * op
    # the drawing's own colours (face light, skin) blurred wide, so the fill agrees with what is painted nearby
    w = (arr[..., 3] / 255.0) * (arr[..., 3] > 40)
    num = np.stack([ndi.gaussian_filter(arr[..., c] * w, 25) for c in range(3)], -1)
    den = ndi.gaussian_filter(w, 25)[..., None] + 1e-6
    local = num / den
    base_rgb = np.array(base, float)[None, None, :]
    rgb = base_rgb * (1 - own) + local * own
    tone = rng.standard_normal((H // 50 + 2, W // 50 + 2)).astype(np.float32)
    tone = np.array(Image.fromarray(tone).resize((W, H), Image.BICUBIC))
    rgb = np.clip(rgb * (1 + tone[..., None] * 0.06), 0, 255)
    fill = Image.fromarray(np.dstack([rgb, alpha * 255]).astype(np.uint8))
    fill.alpha_composite(im)
    fill.save(f'public/illustrations/{name}-filled.webp', quality=90, method=6)
    print(name, 'silhouette', round(float(sil.mean()), 3))
