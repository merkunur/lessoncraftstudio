#!/usr/bin/env python
"""Writes the text of a TAGGED PDF in the order of its structure tree, for the registry builders (Dutch C1, 2026-12-21).
SLO's inhoudskaarten draw most of their words as glyphs no text extractor can decode (no usable character map); the
words stand in the ActualText of the structure elements, and the plain ones in the marked content those elements point to.

    python scripts/curricula/pdf-tree.py <file.pdf> <out.json>

out.json: { "items": [ [depth, "tag", "text"], ... ] }: every element of the tree in reading order; a paragraph-like
element (P, H*, LBody, Lbl) carries its whole text, the others "".
Needs PyMuPDF and pdfplumber.
"""
import json
import re
import sys
from collections import defaultdict

import pdfplumber
import pymupdf

LEAF = {'/P', '/H1', '/H2', '/H3', '/H4', '/LBody', '/Lbl', '/Caption'}


def main():
    src, out = sys.argv[1], sys.argv[2]
    doc = pymupdf.open(src)
    page_of = {doc[i].xref: i for i in range(len(doc))}
    marked = defaultdict(str)
    with pdfplumber.open(src) as pdf:
        for i, page in enumerate(pdf.pages):
            before = None
            for ch in page.chars:
                if ch.get('mcid') is None:
                    continue
                k = (i, ch['mcid'])
                # a new printed line: a space, unless one is there or the line ended in a hyphen
                if before is not None and ch['top'] - before['top'] > 0.6 * ch['size'] and ch['x0'] < before['x0'] and before['text'] not in ' -/':
                    marked[k] += ' '
                marked[k] += ch['text']
                before = ch

    def key(x, k):
        return doc.xref_get_key(x, k)

    def kids(x):
        """the children in order: ('e', xref) for an element, ('m', mcid) for marked content"""
        t, v = key(x, 'K')
        if t == 'null':
            return []
        if t == 'int':
            return [('m', int(v))]
        if t == 'xref':
            y = int(v.split()[0])
            body = doc.xref_object(y, compressed=True)
            if not body.startswith('['):
                return [('e', y)]
            v = body
        res = []
        v = re.sub(r'<<.*?>>', lambda m: ' M%s ' % re.search(r'/MCID (\d+)', m.group(0)).group(1) if '/MCID' in m.group(0) else ' ', v)
        for m in re.finditer(r'M(\d+)|(\d+) 0 R|(\d+)', v):
            if m.group(1) is not None:
                res.append(('m', int(m.group(1))))
            elif m.group(2) is not None:
                res.append(('e', int(m.group(2))))
            else:
                res.append(('m', int(m.group(3))))
        return res

    def page(x, inherited):
        t, v = key(x, 'Pg')
        return page_of.get(int(v.split()[0]), inherited) if t == 'xref' else inherited

    def text(x, pg):
        t, v = key(x, 'ActualText')
        if t != 'null':
            return v
        pg = page(x, pg)
        return ''.join(text(v, pg) if k == 'e' else marked[(pg, v)] for k, v in kids(x))

    items = []

    def walk(x, depth, pg):
        t, tag = key(x, 'S')
        tag = tag if t != 'null' else ''
        pg = page(x, pg)
        ks = kids(x)
        # a list body may hold a nested list: its own text is one item, the nested list follows as elements
        nested = [v for k, v in ks if k == 'e' and key(v, 'S')[1] in ('/L', '/P', '/Table')]
        if tag in LEAF and not nested:
            items.append([depth, tag[1:], text(x, pg)])
            return
        own = ''.join(text(v, pg) if k == 'e' else marked[(pg, v)] for k, v in ks if not (k == 'e' and v in nested)) if tag in LEAF else ''
        items.append([depth, tag[1:], own])
        for k, v in ks:
            if k == 'e' and (tag not in LEAF or v in nested):
                walk(v, depth + 1, pg)

    walk(int(key(doc.pdf_catalog(), 'StructTreeRoot')[1].split()[0]), 0, 0)
    with open(out, 'w', encoding='utf-8') as f:
        json.dump({'items': items}, f, ensure_ascii=False)


main()
