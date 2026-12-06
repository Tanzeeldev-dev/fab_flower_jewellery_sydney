"""Build a sharp black-background WhatsApp/site logo from the brand mark."""

from __future__ import annotations

import math
from pathlib import Path

from PIL import Image

SRC = Path(
    r"C:\Users\Laptop Land\.grok\agent-host-daemon\projects\D-Out-reach-clients-fabflowerjewellerysydney\assets\image-72f4f1be-0ca3-4af7-9359-e3fbc9a9a810.png"
)
OUT = Path(r"D:\Out reach clients\fabflowerjewellerysydney\public")
DOWNLOADS = Path(r"C:\Users\Laptop Land\Downloads")


def dist(a, b):
    return math.sqrt(sum((x - y) ** 2 for x, y in zip(a, b)))


def to_black_logo(img: Image.Image) -> Image.Image:
    """Keep florals/gold; swap white ground for black; lighten dark text."""
    rgba = img.convert("RGBA")
    pixels = rgba.load()
    w, h = rgba.size
    out = Image.new("RGBA", (w, h))
    out_px = out.load()

    for y in range(h):
        for x in range(w):
            r, g, b, a = pixels[x, y]
            if a < 8:
                out_px[x, y] = (0, 0, 0, 0)
                continue

            lum = 0.2126 * r + 0.7152 * g + 0.0722 * b
            d_white = dist((r, g, b), (255, 255, 255))
            chroma = max(r, g, b) - min(r, g, b)

            # Near-white / paper background → black
            if d_white < 40 or (lum > 235 and chroma < 18):
                out_px[x, y] = (0, 0, 0, 255)
                continue

            # Soft off-white fringe → black (kills halo)
            if lum > 210 and chroma < 22 and d_white < 70:
                out_px[x, y] = (0, 0, 0, 255)
                continue

            # Dark lettering (plum / sage / grey) → ivory/white for contrast
            if lum < 120 and chroma < 90:
                # Preserve deep sage F a little greener when green-dominant
                if g > r + 8 and g > b + 8 and lum > 40:
                    out_px[x, y] = (210, 230, 205, 255)
                else:
                    t = max(0.0, min(1.0, (90 - lum) / 90))
                    # blend toward white
                    nr = int(r + (255 - r) * (0.72 + 0.28 * t))
                    ng = int(g + (255 - g) * (0.72 + 0.28 * t))
                    nb = int(b + (255 - b) * (0.72 + 0.28 * t))
                    out_px[x, y] = (nr, ng, nb, 255)
                continue

            out_px[x, y] = (r, g, b, a)

    return out


def content_bbox(img: Image.Image, ink_threshold: float = 18.0):
    px = img.load()
    w, h = img.size
    min_x, min_y, max_x, max_y = w, h, -1, -1
    for y in range(h):
        for x in range(w):
            r, g, b, a = px[x, y]
            if a < 8:
                continue
            # treat near-black as empty for crop (background)
            if r < 12 and g < 12 and b < 12:
                continue
            if dist((r, g, b), (0, 0, 0)) < ink_threshold:
                continue
            if x < min_x:
                min_x = x
            if y < min_y:
                min_y = y
            if x > max_x:
                max_x = x
            if y > max_y:
                max_y = y
    if max_x < 0:
        raise SystemExit("no logo content found")
    return min_x, min_y, max_x, max_y


def square_crop(img: Image.Image, pad_ratio: float = 0.04) -> Image.Image:
    min_x, min_y, max_x, max_y = content_bbox(img)
    cw, ch = max_x - min_x + 1, max_y - min_y + 1
    pad = max(6, int(max(cw, ch) * pad_ratio))
    min_x = max(0, min_x - pad)
    min_y = max(0, min_y - pad)
    max_x = min(img.width - 1, max_x + pad)
    max_y = min(img.height - 1, max_y + pad)
    cropped = img.crop((min_x, min_y, max_x + 1, max_y + 1))
    cw, ch = cropped.size
    side = max(cw, ch)
    canvas = Image.new("RGBA", (side, side), (0, 0, 0, 255))
    canvas.paste(cropped, ((side - cw) // 2, (side - ch) // 2), cropped)
    return canvas


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    base = Image.open(SRC)
    black = to_black_logo(base)
    mark = square_crop(black, pad_ratio=0.035)

    final = mark.resize((1024, 1024), Image.Resampling.LANCZOS).convert("RGB")
    web = mark.resize((512, 512), Image.Resampling.LANCZOS).convert("RGB")
    header = mark.resize((256, 256), Image.Resampling.LANCZOS).convert("RGB")

    targets = [
        OUT / "logo.png",
        OUT / "logo-whatsapp.png",
        DOWNLOADS / "FabFlowerJewellery-WhatsApp-Logo.png",
    ]
    for path in targets:
        final.save(path, format="PNG", optimize=True)
    web.save(OUT / "logo-512.png", format="PNG", optimize=True)
    header.save(OUT / "logo-mark.png", format="PNG", optimize=True)

    print("bbox", content_bbox(black))
    print("mark", mark.size)
    print("saved")
    for path in targets:
        print(" ", path)
    print(" ", OUT / "logo-512.png")
    print(" ", OUT / "logo-mark.png")


if __name__ == "__main__":
    main()
