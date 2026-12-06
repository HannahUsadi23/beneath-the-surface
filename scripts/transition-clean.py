# Converts the phone-pose drawing (assets-source/transition-to-falling-3.png, untouched) to public/illustrations/falling-transition.webp.
# Run before body-fill.py, which lays the body colour under it.
from PIL import Image
Image.open('assets-source/transition-to-falling-3.png').convert('RGBA').save('public/illustrations/falling-transition.webp', quality=92, method=6)
