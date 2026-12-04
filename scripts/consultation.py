# Crops the new consultation drawing to its content and writes a WebP. The source PNG is untouched.
from PIL import Image
im = Image.open('assets-source/consultation.png').convert('RGBA')
bbox = im.getchannel('A').point(lambda v: 255 if v > 8 else 0).getbbox()
pad = 24
l, t, r, b = bbox
im.crop((max(0, l - pad), max(0, t - pad), min(im.width, r + pad), min(im.height, b + pad))).save('public/illustrations/consultation.webp', quality=90, method=6)
