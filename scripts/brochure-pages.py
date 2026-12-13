"""Rebuild the brochure page assets from the source PDF.

Copies the PDF to public/media/brochure/brochure.pdf and renders each page to
page-N.jpg at 1100px wide. The /brochure/ page reads that folder at build time,
so it never needs to know the PDF's name or page count.

Usage: python scripts/brochure-pages.py "<source pdf>" [output dir]
Requires: pip install pymupdf
"""
import os
import pathlib
import shutil
import sys

import pymupdf

WIDTH = 1100

if len(sys.argv) < 2:
    raise SystemExit('Usage: python scripts/brochure-pages.py "<source pdf>" [output dir]')

source = pathlib.Path(sys.argv[1]).resolve()
if not source.exists():
    raise SystemExit(f"PDF not found: {source}")

repo = pathlib.Path(__file__).resolve().parent.parent
out = pathlib.Path(sys.argv[2]).resolve() if len(sys.argv) > 2 else repo / "public" / "media" / "brochure"
out.mkdir(parents=True, exist_ok=True)

for old in out.iterdir():
    if old.is_file():
        old.unlink()

shutil.copy2(source, out / "brochure.pdf")

doc = pymupdf.open(source)
pages = 0
for index, page in enumerate(doc, start=1):
    zoom = WIDTH / page.rect.width
    pix = page.get_pixmap(matrix=pymupdf.Matrix(zoom, zoom), alpha=False)
    pix.save(out / f"page-{index}.jpg", jpg_quality=82)
    pages = index
doc.close()

size_mb = (out / "brochure.pdf").stat().st_size / (1024 * 1024)
print(f"{out}")
print(f"  brochure.pdf  {size_mb:.1f} MB")
print(f"  {pages} page previews at {WIDTH}px")
