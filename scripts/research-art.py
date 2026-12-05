# Derives the microscope and magnifier drawings: removes the tick (and its trail), makes the white paper transparent, crops, writes WebP. Sources in assets-source/ are untouched.
from PIL import Image
import numpy as np
from scipy import ndimage as ndi

def finish(rgba, name):
    lab, n = ndi.label(ndi.binary_dilation(rgba[..., 3] > 8, iterations=7))
    sizes = ndi.sum(np.ones_like(lab), lab, range(1, n + 1))
    for i, sz in enumerate(sizes, 1):
        if sz < 400:
            rgba[lab == i] = 0
    im = Image.fromarray(rgba)
    l, t, r, b = im.getchannel('A').point(lambda v: 255 if v > 8 else 0).getbbox()
    pad = 16
    im.crop((max(0, l - pad), max(0, t - pad), min(im.width, r + pad), min(im.height, b + pad))).save(f'public/illustrations/{name}.webp', quality=90, method=6)

# microscope: already transparent
a = np.array(Image.open('assets-source/microscope.png'))
lab, _ = ndi.label(ndi.binary_dilation(a[..., 3] > 8, iterations=7))
for i in (1, 2, 4):
    a[ndi.binary_dilation(lab == i, iterations=8)] = 0
a[:400, :203] = 0  # dashed tick trail
finish(a, 'microscope')
m = Image.open('public/illustrations/microscope.webp').convert('RGBA')
x = np.array(m); x[88:108, 138:158] = 0  # leftover trail speck
Image.fromarray(x).save('public/illustrations/microscope.webp', quality=90, method=6)

# magnifier: white paper -> alpha
rgb = np.array(Image.open('assets-source/magnifier.jpg').convert('RGB')).astype(float)
dark = rgb.min(axis=2) < 235
lab, _ = ndi.label(ndi.binary_dilation(dark, iterations=7))
for i in (1, 3):
    rgb[ndi.binary_dilation(lab == i, iterations=8)] = 255
alpha = np.clip((255 - rgb.min(axis=2)) / 255 * 1.15, 0, 1)
alpha[alpha < 0.05] = 0
safe = np.maximum(alpha, 1e-3)[..., None]
col = np.clip((rgb - (1 - alpha[..., None]) * 255) / safe, 0, 255)
out = np.dstack([col, alpha * 255]).astype(np.uint8)
finish(out, 'magnifier')
