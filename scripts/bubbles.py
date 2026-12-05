# Crops the bubble drawings to their content. White versions are for the water scenes;
# slate-tinted versions (same alpha) are for the cream coda, where white would vanish. Sources are untouched.
from PIL import Image
for key in ('a', 'b'):
    im = Image.open(f'assets-source/bubbles-{key}.png').convert('RGBA')
    a = im.getchannel('A')
    l, t, r, b = a.point(lambda v: 255 if v > 8 else 0).getbbox()
    pad = 6
    im = im.crop((max(0, l - pad), max(0, t - pad), min(im.width, r + pad), min(im.height, b + pad)))
    im.save(f'public/illustrations/bubble-{key}.webp', quality=88, method=6)
    ink = Image.new('RGBA', im.size, (84, 120, 140, 0))
    ink.putalpha(im.getchannel('A').point(lambda v: int(v * 0.9)))
    ink.save(f'public/illustrations/bubble-{key}-ink.webp', quality=88, method=6)
