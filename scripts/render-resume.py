#!/usr/bin/env python3
"""Render the resume PDF to the WebP image shown on /experience.

Run after replacing public/resume/Sarango_Jossue_Resume.pdf:

    npm run resume:image

Needs Python 3 with `pymupdf` and `pillow` (pip install pymupdf pillow).
"""
import io
import pathlib

import pymupdf
from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parent.parent
PDF = ROOT / "public/resume/Sarango_Jossue_Resume.pdf"
OUT = ROOT / "public/resume/resume.webp"
TARGET_WIDTH = 1530  # about 3x the width it is shown at, so it stays sharp on retina screens


def main() -> None:
    doc = pymupdf.open(PDF)
    page = doc[0]
    zoom = TARGET_WIDTH / page.rect.width
    pixmap = page.get_pixmap(matrix=pymupdf.Matrix(zoom, zoom), alpha=False)
    image = Image.open(io.BytesIO(pixmap.tobytes("png"))).convert("RGB")
    image.save(OUT, "WEBP", quality=88, method=6)
    print(f"{OUT.relative_to(ROOT)}: {image.width}x{image.height}, {OUT.stat().st_size // 1024} KB")
    if len(doc) > 1:
        print(f"note: the PDF has {len(doc)} pages; only the first is rendered")


if __name__ == "__main__":
    main()
