"""Rebuild the brochure page assets from the source PDF.

Copies the PDF to public/media/brochure/brochure.pdf and renders each page to
page-N.jpg at 1100px wide. The /brochure/ page reads that folder at build time,
so it never needs to know the PDF's name or page count.

Usage: python scripts/brochure-pages.py "<source pdf>" [output dir] [output name]
Requires: pip install pymupdf
"""
import os
import pathlib
import shutil
import sys

import pymupdf

WIDTH = 1100

if len(sys.argv) < 2:
    raise SystemExit('Usage: python scripts/brochure-pages.py "<source pdf>" [output dir] [output name]')

source = pathlib.Path(sys.argv[1]).resolve()
if not source.exists():
    raise SystemExit(f"PDF not found: {source}")

repo = pathlib.Path(__file__).resolve().parent.parent
out = pathlib.Path(sys.argv[2]).resolve() if len(sys.argv) > 2 else repo / "public" / "media" / "brochure"
name = sys.argv[3] if len(sys.argv) > 3 else "brochure.pdf"
out.mkdir(parents=True, exist_ok=True)

# Previews live in a folder named after the PDF. Assets are cached immutable for
# a year, so a new brochure needs new URLs or the CDN keeps serving the old pages.
stem = pathlib.Path(name).stem
pages_dir = out / stem
pages_dir.mkdir(parents=True, exist_ok=True)
for old in pages_dir.iterdir():
    if old.is_file():
        old.unlink()

shutil.copy2(source, out / name)

doc = pymupdf.open(source)
pages = 0
for index, page in enumerate(doc, start=1):
    zoom = WIDTH / page.rect.width
    pix = page.get_pixmap(matrix=pymupdf.Matrix(zoom, zoom), alpha=False)
    pix.save(pages_dir / f"page-{index}.jpg", jpg_quality=82)
    pages = index
doc.close()

size_mb = (out / name).stat().st_size / (1024 * 1024)
print(f"{out / name}")
print(f"  {name}  {size_mb:.1f} MB")
print(f"  {pages} page previews at {WIDTH}px in {pages_dir.name}/")
