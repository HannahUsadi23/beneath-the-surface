# Converts the phone-pose drawing (assets-source/transition-to-falling-3.png, untouched) to public/illustrations/falling-transition.webp.
# Run before body-fill.py, which lays the body colour under it.
from PIL import Image
import numpy as np
# Warm pencil/hair pixels are pulled toward the dark maroon of the tumbling pose so the two read as one figure.
f = np.array(Image.open('assets-source/transition-to-falling-3.png').convert('RGBA')).astype(float)
lum = f[..., :3].mean(axis=2)
warm = np.clip((f[..., 0] - f[..., 2]) / 40, 0, 1)[..., None]
maroon = np.stack([lum * 0.75 + 8, lum * 0.2 + 2, lum * 0.24 + 4], -1)
f[..., :3] = np.clip(f[..., :3] * (1 - 0.8 * warm) + maroon * 0.8 * warm, 0, 255)
# The phone and its glow are light from the screen, so that area keeps its original colour.
orig = np.array(Image.open('assets-source/transition-to-falling-3.png').convert('RGBA')).astype(float)
f[110:195, 378:438] = orig[110:195, 378:438]
Image.fromarray(f.astype(np.uint8)).save('public/illustrations/falling-transition.webp', quality=92, method=6)

# The tumbling pose sits on a blue watercolour wash; fade it out (alpha by blueness) so only pencil lines remain, then body-fill.py fills the figure.
import numpy as np
a = np.array(Image.open('assets-source/falling-into-shell.png').convert('RGBA')).astype(float)
blue = np.clip((a[..., 2] - a[..., 0] - 6) / 22, 0, 1)
a[..., 3] *= 1 - blue
Image.fromarray(a.astype(np.uint8)).save('public/illustrations/falling-down.webp', quality=92, method=6)
