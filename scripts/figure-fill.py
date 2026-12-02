"""Builds public/illustrations/girl-bed-fill.webp: a soft, watercolour-textured body colour that sits BEHIND the
original girl-bed.webp drawing (which is unfilled pencil on transparency) so the figure holds together on the dark
night background. The original drawing is never modified. Run: python3 scripts/figure-fill.py"""
import numpy as np
from PIL import Image
from scipy import ndimage as ndi

SRC = 'public/illustrations/girl-bed.webp'
OUT = 'public/illustrations/girl-bed-fill.webp'
FACE = (1385, 640)  # where the phone light falls on the face, in the 1700x1286 image

im = Image.open(SRC).convert('RGBA')
W, H = im.size
a = np.array(im)[..., 3].astype(float)

# silhouette: join the pencil outline, fill its interior, drop stray scribbles
sil = a > 110
sil = ndi.binary_closing(sil, structure=np.ones((3, 3)), iterations=14)
sil = ndi.binary_fill_holes(sil)
sil = ndi.binary_opening(sil, structure=np.ones((3, 3)), iterations=8)
sil = ndi.binary_erosion(sil, structure=np.ones((3, 3)), iterations=16)
lab, n = ndi.label(sil)
if n:
    sizes = ndi.sum(sil, lab, range(1, n + 1))
    sil = np.isin(lab, [i + 1 for i, s in enumerate(sizes) if s > 0.05 * sizes.max()])

rng = np.random.default_rng(11)

def noise(scale, amp):
    n = rng.standard_normal((H // scale + 2, W // scale + 2))
    n = np.array(Image.fromarray(n.astype(np.float32)).resize((W, H), Image.BICUBIC))
    return n * amp

# irregular, slightly bleeding watercolour edge
edge = ndi.gaussian_filter(sil.astype(float), 16) + noise(60, 0.05)
alpha = np.clip((edge - 0.3) * 1.8, 0, 1)
alpha *= 0.94 + noise(60, 0.04)

# colour: cool slate body, warmed by the phone light near the face and hand
yy, xx = np.mgrid[0:H, 0:W]
d = np.hypot(xx - FACE[0], (yy - FACE[1]) * 1.15)
warm = 0.8 * np.clip(1 - d / 620, 0, 1) ** 1.25
cool = np.array([96, 104, 128], float)
lit = np.array([214, 168, 104], float)
tone = noise(70, 0.5) + noise(18, 0.25)
base = cool[None, None, :] * (1 + tone[..., None] * 0.10)
rgb = base * (1 - warm[..., None]) + lit[None, None, :] * warm[..., None]
rgb = np.clip(rgb, 0, 255)

out = np.dstack([rgb, np.clip(alpha, 0, 1) * 255]).astype(np.uint8)
Image.fromarray(out).save(OUT, quality=88, method=6)
print('wrote', OUT, out.shape)
