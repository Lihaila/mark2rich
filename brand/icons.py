# Draw the mark2rich raster icons from the same geometry as brand/logo.svg (64-unit grid),
# at 2048 px with Pillow and scaled down. Writes brand/out/ (icon-180, icon-512, og.png) and,
# with --site DIR, the lihaila.com product icons (mark2rich-icon.png 256, -sm.webp 128).
import sys, os
from PIL import Image, ImageDraw, ImageFilter, ImageFont
S = 2048
HERE = os.path.dirname(os.path.abspath(__file__))
C1, C2, C3 = (217, 128, 96), (193, 95, 60), (158, 71, 41)

def lerp(a, b, t): return tuple(round(x + (y - x) * t) for x, y in zip(a, b))

def gradient(w, h):
    g = Image.new("RGB", (w, h)); px = g.load()
    for y in range(h):
        for x in range(w):
            t = (x + y) / (w + h)
            px[x, y] = lerp(C1, C2, t / .55) if t < .55 else lerp(C2, C3, (t - .55) / .45)
    return g

def mark(size, full_bleed):
    # full_bleed: square app icon (stores mask the corners); else the rounded tile of logo.svg
    k = size / 64
    im = gradient(size // 8, size // 8).resize((size, size), Image.BICUBIC).convert("RGBA")
    hl = Image.new("L", (size, size), 0)
    ImageDraw.Draw(hl).ellipse((-size * .4, -size * .7, size * 1.0, size * .5), fill=34)
    hl = hl.filter(ImageFilter.GaussianBlur(size * .12))
    im = Image.composite(Image.new("RGBA", (size, size), (255, 255, 255, 255)), im, hl)
    fg = Image.new("RGBA", (size, size), (0, 0, 0, 0)); d = ImageDraw.Draw(fg)
    W, W9 = (255, 255, 255, 255), (255, 255, 255, 230)
    d.rounded_rectangle((14*k, 14*k, 44*k, 22*k), 4*k, fill=W)
    d.ellipse((14*k, 29*k, 22*k, 37*k), fill=W); d.rounded_rectangle((26*k, 29.5*k, 50*k, 36.5*k), 3.5*k, fill=W9)
    d.ellipse((14*k, 43*k, 22*k, 51*k), fill=W); d.rounded_rectangle((26*k, 43.5*k, 42*k, 50.5*k), 3.5*k, fill=W9)
    sh = Image.new("RGBA", (size, size), (70, 25, 10, 0)); sh.putalpha(fg.split()[3].point(lambda v: v * 60 // 255))
    sh = sh.filter(ImageFilter.GaussianBlur(size * .02))
    im.alpha_composite(sh, (0, int(size * .012))); im.alpha_composite(fg)
    if not full_bleed:
        m = Image.new("L", (size, size), 0); ImageDraw.Draw(m).rounded_rectangle((0, 0, size - 1, size - 1), 15 * k, fill=255)
        im.putalpha(m)
    return im

big = mark(S, True)
out = os.path.join(HERE, "out"); os.makedirs(out, exist_ok=True)
big.resize((180, 180), Image.LANCZOS).convert("RGB").save(os.path.join(out, "icon-180.png"))
big.resize((512, 512), Image.LANCZOS).convert("RGB").save(os.path.join(out, "icon-512.png"))

# Open Graph card 1200x630: light background, tile, name, tagline.
og = Image.new("RGB", (1200, 630), (250, 249, 245))
glow = Image.new("RGB", (1200, 630), (244, 228, 220)); gm = Image.new("L", (1200, 630), 0)
ImageDraw.Draw(gm).ellipse((-300, -380, 700, 380), fill=255); og = Image.composite(glow, og, gm.filter(ImageFilter.GaussianBlur(120)))
glow2 = Image.new("RGB", (1200, 630), (240, 238, 230)); gm2 = Image.new("L", (1200, 630), 0)
ImageDraw.Draw(gm2).ellipse((700, -380, 1600, 300), fill=255); og = Image.composite(glow2, og, gm2.filter(ImageFilter.GaussianBlur(120)))
tile = mark(S, False).resize((200, 200), Image.LANCZOS)
og.paste(tile, (110, 215), tile)
def font(size, bold=True):
    for p in ["/System/Library/Fonts/HelveticaNeue.ttc", "/System/Library/Fonts/Helvetica.ttc"]:
        try: return ImageFont.truetype(p, size, index=1 if bold else 0)
        except Exception: pass
    return ImageFont.load_default()
d = ImageDraw.Draw(og)
d.text((360, 222), "mark", font=font(96), fill=(20, 20, 19))
x = 360 + d.textlength("mark", font=font(96))
d.text((x, 222), "2", font=font(96), fill=(193, 95, 60))
d.text((x + d.textlength("2", font=font(96)), 222), "rich", font=font(96), fill=(20, 20, 19))
d.text((364, 345), "Markdown to clean rich text, and back.", font=font(40, False), fill=(94, 93, 89))
d.text((364, 398), "Paste it anywhere without breaking the format.", font=font(32, False), fill=(135, 134, 127))
og.save(os.path.join(out, "og.png"), optimize=True)

if "--site" in sys.argv:
    dst = sys.argv[sys.argv.index("--site") + 1]
    big.resize((256, 256), Image.LANCZOS).convert("RGB").save(os.path.join(dst, "mark2rich-icon.png"), optimize=True)
    big.resize((128, 128), Image.LANCZOS).convert("RGB").save(os.path.join(dst, "mark2rich-icon-sm.webp"), quality=90)
print("icons written")
