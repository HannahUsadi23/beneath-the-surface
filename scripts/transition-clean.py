# The phone pose is drawn over a pale-blue wash that looks like a halo on dark water before the ripple arrives.
# This fades that wash out (alpha only, by blueness) and writes public/illustrations/falling-transition.webp; the source PNG is untouched.
# Run before body-fill.py.
import numpy as np
from PIL import Image
im = np.array(Image.open('assets-source/transition-to-falling-2.png').convert('RGBA')).astype(float)
r, b = im[..., 0], im[..., 2]
blue = np.clip((b - r - 2) / 14, 0, 1)
im[..., 3] *= 1 - blue
Image.fromarray(im.astype(np.uint8)).save('public/illustrations/falling-transition.webp', quality=92, method=6)
