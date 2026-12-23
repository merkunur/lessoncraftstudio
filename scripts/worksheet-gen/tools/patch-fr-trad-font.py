#!/usr/bin/env python3
"""
patch-fr-trad-font.py: builds the French school font from the Google Fonts build of Playwrite FR Trad (2026-12-23).

    python tools/patch-fr-trad-font.py [--src tools/font-src/playwrite-fr-trad.google.woff2] [--out assets/fonts/cursive/playwrite-fr-trad.woff2]

Build tools (PC only): pip install fonttools brotli. The source is the unmodified Google Fonts build; the output is what
every French cursive page loads as 'fr-trad'.

Why: Playwrite FR Trad draws the d as tall as the l (1423 of 1427 units, x-height 500). On Seyes paper French teachers
teach three heights: a c e m on the first interligne, the straight stems of d and t up to the second, the loops of
b f h k l up to the third (DGESCO, Modeles d'ecriture scolaire, June 2013, p. 12, "la hauteur des boucles monte au
troisieme interligne tandis que les lettres montantes droites s'arretent au deuxieme"; Eduscol maternelle, La forme des
lettres: the stems of t and d are shorter than the loops). A d as tall as an l is what the child is told not to write.

What it changes, and nothing else (the script refuses to write if any other glyph, metric or layout table differs):
  d, d.mod.ini, d.mod.med   the points of the stem's top (y > 1300) come down by 423 units: the round top is at y = 1000,
                            the second interligne. The points move straight down, so the pen width, the bowl, the foot
                            and the joins stay as they are. d.mod and d.mod.fin are references to d and follow.
  dcaron, dcroat            references to d plus an accent (no French word uses them): the accent comes down with the stem.
  t (730) stays: the ministry's model sets the t at half the height of the loops, and so does this font.
Playwrite FR Moderne is NOT changed: it has no loops, all its stems (b d f h k l) end at 1115, just above the second
interligne; its d is right, and no page uses it.
"""
import argparse, copy, os
from fontTools.ttLib import TTFont
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
ap = argparse.ArgumentParser()
ap.add_argument('--src', default=os.path.join(HERE, 'font-src', 'playwrite-fr-trad.google.woff2'))
ap.add_argument('--out', default=os.path.join(ROOT, 'assets', 'fonts', 'cursive', 'playwrite-fr-trad.woff2'))
args = ap.parse_args()
TOP = 1000                       # the second interligne (x-height 500 = the first)
OWN = ('d', 'd.mod.ini', 'd.mod.med')          # drawn outlines
REFS = ('d.mod', 'd.mod.fin')                  # references to d, nothing to edit
MARKS = ('dcaron', 'dcroat')                   # reference to d + an accent
font = TTFont(args.src); src = TTFont(args.src)
glyf, sglyf = font['glyf'], src['glyf']
assert font['OS/2'].sxHeight == 500, 'the x-height is not 500'
down = {}
for n in OWN:
    g = glyf[n]; assert not g.isComposite(), n
    top = max(y for _, y in g.coordinates); down[n] = top - TOP
    hit = [i for i, (_, y) in enumerate(g.coordinates) if y > 1300]
    assert len(hit) == 7 and 400 <= down[n] <= 450, '%s: the stem top is not the one expected (%d points, %d)' % (n, len(hit), top)
    before = [tuple(p) for p in g.coordinates]
    for i in hit: g.coordinates[i] = (before[i][0], before[i][1] - down[n])
    g.recalcBounds(glyf)
    assert g.yMax == TOP and (g.xMin, g.xMax, g.yMin) == (sglyf[n].xMin, sglyf[n].xMax, sglyf[n].yMin), n
    print('  %-10s top %d -> %d' % (n, top, g.yMax))
assert len(set(down.values())) == 1
DY = down['d']
for n in REFS: assert [c.glyphName for c in glyf[n].components] == ['d'], n; glyf[n].recalcBounds(glyf)
for n in MARKS:
    c = glyf[n].components; assert c[0].glyphName == 'd' and len(c) == 2, n
    c[1].y -= DY; glyf[n].recalcBounds(glyf)
FAMILY, PS = 'LCS Ecriture FR', 'LCSEcritureFR-Regular'
for rec in font['name'].names:
    if rec.nameID == 1: rec.string = FAMILY
    elif rec.nameID == 3: rec.string = '1.003;LCS;' + PS
    elif rec.nameID == 4: rec.string = FAMILY + ' Regular'
    elif rec.nameID == 6: rec.string = PS
    elif rec.nameID in (16, 21): rec.string = FAMILY
font['name'].setName('Modified by LessonCraftStudio (2026) from Playwrite FR Trad: the stem of the d ends on the second interligne of the Seyes ruling. SIL Open Font License 1.1.', 10, 3, 1, 0x409)
changed = set(OWN + MARKS)
assert font.getGlyphOrder() == src.getGlyphOrder()
for n in font.getGlyphOrder():
    assert src['hmtx'][n] == font['hmtx'][n], 'metrics of %s changed' % n
    if n not in changed and n not in REFS: assert sglyf[n].compile(sglyf) == glyf[n].compile(glyf), 'glyph %s changed' % n
for tag in ('GSUB', 'GPOS', 'GDEF', 'OS/2', 'cmap', 'hhea'):
    if tag in src: assert src[tag].compile(src) == font[tag].compile(font), 'table %s changed' % tag
print('changed: %s; %s follow. %d other glyphs, all advances and layout tables unchanged' % (', '.join(sorted(changed)), ', '.join(REFS), len(font.getGlyphOrder()) - len(changed) - len(REFS)))
font.flavor = 'woff2'; font.save(args.out); print('wrote', args.out)
