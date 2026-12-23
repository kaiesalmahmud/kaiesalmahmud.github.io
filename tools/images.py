#!/usr/bin/env python3
"""Turn the photos in _images/ into the sizes the site serves.

Put a photo in _images/ (for example _images/radiometer-field.jpg), then run

    python tools/images.py

It writes WebP copies to assets/images/, removes location and camera data from
the original, and records the sizes in _data/images.json. "v" there changes with
the photo, so browsers load a replaced photo instead of a saved old copy. Pages then refer to
the photo by its name: {% include img.html name="radiometer-field" alt="..." %}

Needs Pillow:  pip install pillow      (iPhone .heic photos also: pip install pillow-heif)
"""
import hashlib
import json
from pathlib import Path

from PIL import Image, ImageOps

try:
    import pillow_heif
    pillow_heif.register_heif_opener()
except ImportError:
    pass

ROOT = Path(__file__).resolve().parent.parent
SRC, OUT, DATA = ROOT / "_images", ROOT / "assets/images", ROOT / "_data/images.json"
WIDTHS = [480, 960, 1280, 1600]
MAX_SIDE = 2400


def clean_original(path):
    """Shrink very large photos and drop their metadata. Returns the image."""
    img = ImageOps.exif_transpose(Image.open(path))
    img = img.convert("RGB")
    needs_save = bool(Image.open(path).getexif()) or max(img.size) > MAX_SIDE or path.suffix.lower() not in {".jpg", ".png"}
    if needs_save:
        img.thumbnail((MAX_SIDE, MAX_SIDE), Image.LANCZOS)
        target = path if path.suffix.lower() == ".png" else path.with_suffix(".jpg")
        img.save(target, **({} if target.suffix == ".png" else {"quality": 90}))
        if target != path:
            path.unlink()
    return img


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    sizes, keep = {}, set()
    for path in sorted(p for p in SRC.iterdir() if p.is_file() and not p.name.startswith(".")):
        img, name = clean_original(path), path.stem
        widths = [w for w in WIDTHS if w < img.width * 0.95] + ([img.width] if img.width <= WIDTHS[-1] else [])
        for w in widths:
            out = OUT / f"{name}-{w}.webp"
            keep.add(out.name)
            if not out.exists() or out.stat().st_mtime < path.stat().st_mtime:
                img.resize((w, round(img.height * w / img.width)), Image.LANCZOS).save(
                    out, quality=90 if path.suffix.lower() == ".png" else (76 if w <= 960 else 62), method=6)
        sizes[name] = {"w": img.width, "h": img.height, "widths": widths,
                       "v": hashlib.sha256(path.read_bytes()).hexdigest()[:8]}
    for old in OUT.glob("*.webp"):
        if old.name not in keep:
            old.unlink()
    DATA.write_text(json.dumps(sizes, indent=1) + "\n", encoding="utf-8")
    print(f"{len(sizes)} photos, {len(keep)} files in assets/images/")


if __name__ == "__main__":
    main()
