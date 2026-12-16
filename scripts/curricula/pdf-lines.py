#!/usr/bin/env python
"""Writes the printed LINES of a PDF with their place on the page and their font, for the registry builders that must
tell a heading from body text by its typeface (Daily Teaching System, Part 2; German C1, 2026-12-16). pdf-words.py
gives words with a bold flag; some plans set their headings in a regular face of another family, which only the
font's name tells apart.

    python scripts/curricula/pdf-lines.py <file.pdf> <out.json>

out.json: { "pages": [ { "n": 1, "width": 595.3, "height": 841.9,
                         "lines": [ [x0, y0, x1, y1, "text", "font", size, bold(0|1)], ... ] }, ... ] }
A line is as PyMuPDF reads it (one line of one text block); its font and size are those of its longest span.
Needs PyMuPDF (pip install pymupdf).
"""
import json
import sys

import pymupdf


def main():
    src, out = sys.argv[1], sys.argv[2]
    doc = pymupdf.open(src)
    pages = []
    for i, page in enumerate(doc):
        lines = []
        for block in page.get_text("dict")["blocks"]:
            for line in block.get("lines", []):
                spans = [s for s in line.get("spans", []) if s.get("text", "").strip()]
                if not spans:
                    continue
                text = "".join(s["text"] for s in line["spans"]).strip()
                main_span = max(spans, key=lambda s: len(s["text"].strip()))
                font = main_span.get("font", "")
                bold = 1 if ("bold" in font.lower() or "semibold" in font.lower() or (main_span.get("flags", 0) & 16)) else 0
                x0, y0, x1, y1 = line["bbox"]
                lines.append([round(x0, 1), round(y0, 1), round(x1, 1), round(y1, 1), text, font, round(main_span.get("size", 0), 1), bold])
        pages.append({"n": i + 1, "width": round(page.rect.width, 1), "height": round(page.rect.height, 1), "lines": lines})
    with open(out, "w", encoding="utf-8") as f:
        json.dump({"pages": pages}, f, ensure_ascii=False)


if __name__ == "__main__":
    main()
