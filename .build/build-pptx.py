"""Build a single-slide .pptx from slide-90.png at 16:9."""
from pptx import Presentation
from pptx.util import Emu
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
IMG = ROOT / "slides" / "slide-90.png"
OUT = ROOT / "slide-90.pptx"

prs = Presentation()
prs.slide_width = Emu(12192000)   # 13.333"
prs.slide_height = Emu(6858000)   # 7.5"

blank = prs.slide_layouts[6]
slide = prs.slides.add_slide(blank)
slide.shapes.add_picture(str(IMG), 0, 0, prs.slide_width, prs.slide_height)

prs.save(OUT)
print(f"wrote {OUT} ({OUT.stat().st_size} bytes)")
