# Converts the phone-pose drawing (assets-source/transition-to-falling-3.png, untouched) to public/illustrations/falling-transition.webp.
# Run before body-fill.py, which lays the body colour under it.
from PIL import Image
Image.open('assets-source/transition-to-falling-3.png').convert('RGBA').save('public/illustrations/falling-transition.webp', quality=92, method=6)

# The tumbling pose sits on a blue watercolour wash; fade it out (alpha by blueness) so only pencil lines remain, then body-fill.py fills the figure.
import numpy as np
a = np.array(Image.open('assets-source/falling-into-shell.png').convert('RGBA')).astype(float)
blue = np.clip((a[..., 2] - a[..., 0] - 6) / 22, 0, 1)
a[..., 3] *= 1 - blue
Image.fromarray(a.astype(np.uint8)).save('public/illustrations/falling-down.webp', quality=92, method=6)
