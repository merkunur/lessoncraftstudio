#!/usr/bin/env python3
"""
patch-va-font.py — builds the LCS VA school font from the Google Fonts build of Playwrite DE VA (2026-11-30).

    python tools/patch-va-font.py [--src tools/font-src/playwrite-de-va.google.woff2] [--out assets/fonts/cursive/lcs-schulschrift-va.woff2]

Build tools (PC only): pip install fonttools brotli skia-pathops. The source file is the unmodified Google Fonts build;
the output is what every page and maker loads as 'de-va'. Run qa/verify-va-font.js after every build.

Why: Playwrite DE VA does not draw the Vereinfachte Ausgangsschrift as German schools teach it.
  (a) Its t has NO Querstrich in any context or feature (calt/liga off, ss01-03, salt, swsh, dlig), so «mit» reads
      "mil" and «nett» "nell". The VA t is crossed (ISB Bayern, Materialien zur VA: teachers name «eine sehr große
      Ähnlichkeit zwischen A und t», the Kartei has an «A oder t?» card).
  (b) Its word-initial and isolated b, f, h, k, l, s, t begin with a lead-in from the baseline — the movement of the
      Lateinische Ausgangsschrift. ISB: «Bei der Vereinfachten Ausgangsschrift beginnen und enden alle Kleinbuchstaben
      am oberen Mittelband.»

What it changes (nothing else; the script refuses to write if any other glyph or metric differs, or if GSUB / GDEF differ
from the source in anything but the joining rules and mark anchors of C, K, A, R):
  t   the VA t: ONE down stroke from the top, one round turn to the right at the foot, the Querstrich on the line.
      It rises only half way into the Oberband (its height tells it from l, h, k, d).
      - every t form (t.lop_de, .ini, .med, .fin) gets a horizontal bar centred on the upper Mittelband line
        (y = x-height), the font's own stroke weight (measured on the t stem), round ends, crossing the down stroke;
      - the word-initial and the isolated t lose the up stroke from the baseline (they are the medial/final down stroke):
        the letter starts at its top;
      - the stem stops at y = T_CUT; below it every join FROM t (cnct.*_t.lop_de_*, 10 glyphs) and the final t replace
        Playwrite's curl round a small eye by one cubic turn (down the stem, round to the right, into the exit), its
        width running from the stem's to the exit's;
      - every join INTO t (cnct.*_<from>_t.lop_de, 11 glyphs) is cut where it crosses the upper Mittelband line
        (perpendicular, round end) and continued along the line to the stem: it no longer climbs beside the stem to
        the t's top (an open loop that read as an l, review G2-640 «mil», «nell»); on the line it lies under the left
        half of the Querstrich.
  b l the separate lead-in contour (baseline -> top of the loop) is cut where it crosses the upper Mittelband line, the
      cut perpendicular to the stroke and closed with a round end: the letter begins on the line and goes up into the
      loop (b.lop, b.lop.ini, l.lop, l.lop.ini).
  f   f.ful_de, f.ful_de.ini draw the lead-in inside their main contour: they are rebuilt as the medial/final f plus the
      cut l lead-in (the two letters share the loop top, measured below).
  C K A R  join the next small letter, as the VA writes them: new glyphs C.cur.ini (C with its foot hook cut at the
      lowest point of the stroke), K.cur.ini, A.cur.ini and R.cur.ini (K, A, R), each with the advance that puts the start of the
      font's own "C"-class joins (the joins E uses) on its end; GSUB gives them every rule E.cur / E.cur.ini has, and
      GPOS (mark-to-base) the mark anchors of their base capital, so the dots of a joined Ä sit over its apex.
  h k s  the separate lead-in contour is dropped: what is left already starts at the upper Mittelband (h, k: the up
      stroke into the loop starts at y=510; s: the body starts at the line where the lead-in ended, y=499).
  name the family is renamed (LCS Schulschrift VA): a modified font must not carry the original's name. The Playwrite
      OFL declares no Reserved Font Name; the copyright notice is kept and the change is recorded in name ID 10.
Advance widths are unchanged; a patched glyph's left side bearing follows its new xMin (TrueType keeps lsb = xMin).
"""
import argparse, io, math, os, sys
from fontTools.ttLib import TTFont
from fontTools.pens.recordingPen import RecordingPen
from fontTools.pens.basePen import BasePen
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.pens.cu2quPen import Cu2QuPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.reverseContourPen import ReverseContourPen
import pathops

HERE = os.path.dirname(os.path.abspath(__file__))
WG = os.path.dirname(HERE)
ap = argparse.ArgumentParser()
ap.add_argument('--src', default=os.path.join(HERE, 'font-src', 'playwrite-de-va.google.woff2'))
ap.add_argument('--out', default=os.path.join(WG, 'assets', 'fonts', 'cursive', 'lcs-schulschrift-va.woff2'))
args = ap.parse_args()

src = TTFont(args.src)
font = TTFont(args.src, recalcTimestamp=False)   # reproducible bytes: the build does not stamp the time
glyf = font['glyf']; hmtx = font['hmtx']; gset = src.getGlyphSet()
XH = font['OS/2'].sxHeight          # 500: the upper Mittelband line
assert XH == 500, XH

# ------------------------------------------------------------------ outline helpers
def contours_of(name):
    """the glyph's contours as recorded pen operations, one list per contour"""
    rp = RecordingPen(); gset[name].draw(rp)
    out, cur = [], []
    for op, a in rp.value:
        cur.append((op, a))
        if op in ('closePath', 'endPath'):
            out.append(cur); cur = []
    assert not cur
    return out

def replay(ops, pen, dx=0, dy=0):
    p = TransformPen(pen, (1, 0, 0, 1, dx, dy)) if (dx or dy) else pen
    for op, a in ops: getattr(p, op)(*a)

class FlatPen(BasePen):
    """flattens one contour into a polygon"""
    def __init__(self):
        super().__init__(None); self.pts = []
    def _moveTo(self, p): self.pts.append(p)
    def _lineTo(self, p): self.pts.append(p)
    def _qCurveToOne(self, p1, p2):
        p0 = self._getCurrentPoint()
        for i in range(1, 25):
            t = i / 24
            self.pts.append(((1-t)**2*p0[0] + 2*(1-t)*t*p1[0] + t*t*p2[0], (1-t)**2*p0[1] + 2*(1-t)*t*p1[1] + t*t*p2[1]))
    def _curveToOne(self, p1, p2, p3):
        p0 = self._getCurrentPoint()
        for i in range(1, 25):
            t = i / 24; u = 1 - t
            self.pts.append((u**3*p0[0] + 3*u*u*t*p1[0] + 3*u*t*t*p2[0] + t**3*p3[0], u**3*p0[1] + 3*u*u*t*p1[1] + 3*u*t*t*p2[1] + t**3*p3[1]))

def polygon(ops, dx=0):
    fp = FlatPen(); replay(ops, fp, dx); return fp.pts

def crossings(poly, y):
    """x where the closed polygon crosses the horizontal line y, sorted"""
    xs = []
    for i in range(len(poly)):
        (x0, y0), (x1, y1) = poly[i], poly[(i + 1) % len(poly)]
        if (y0 - y) * (y1 - y) < 0 or (y0 == y and y1 != y):
            xs.append(x0 + (y - y0) * (x1 - x0) / (y1 - y0))
    return sorted(xs)

def signed_area(poly):
    return sum(poly[i][0] * poly[(i + 1) % len(poly)][1] - poly[(i + 1) % len(poly)][0] * poly[i][1] for i in range(len(poly))) / 2

def to_pathops(contour_list, dx=0):
    p = pathops.Path(); pen = p.getPen()
    for c in contour_list: replay(c, pen, dx)
    return p

def disk(cx, cy, r):
    """a circle as 8 quadratic arcs"""
    p = pathops.Path(); pen = p.getPen(); k = r / math.cos(math.pi / 8)
    pen.moveTo((cx + r, cy))
    for i in range(8):
        a0 = i * math.pi / 4; a1 = (i + 1) * math.pi / 4; am = (a0 + a1) / 2
        pen.qCurveTo((cx + k * math.cos(am), cy + k * math.sin(am)), (cx + r * math.cos(a1), cy + r * math.sin(a1)))
    pen.closePath(); return p

def poly_path(pts):
    p = pathops.Path(); pen = p.getPen(); pen.moveTo(pts[0])
    for q in pts[1:]: pen.lineTo(q)
    pen.closePath(); return p

def union(*paths):
    return pathops.op(paths[0], paths[1], pathops.PathOp.UNION) if len(paths) == 2 else union(union(paths[0], paths[1]), *paths[2:])

def write_glyph(name, path):
    """replace a glyph by a pathops path (quadratic, clockwise like TrueType), lsb = new xMin, advance kept"""
    rp = RecordingPen(); path.draw(rp)
    tp = TTGlyphPen(None); pen = Cu2QuPen(tp, max_err=1.0, reverse_direction=False)
    # TrueType outer contours run clockwise: pathops gives counter-clockwise outer contours
    replay(rp.value, ReverseContourPen(pen))
    g = tp.glyph(); g.recalcBounds(glyf)
    glyf[name] = g
    adv, _ = hmtx[name]; hmtx[name] = (adv, g.xMin)

# ------------------------------------------------------------------ measurements
def stem_at(ops_list, y, pick):
    """the stroke crossing y: pick='left'/'right'/'only' among the crossing pairs of the given contours"""
    spans = []
    for ops in ops_list:
        xs = crossings(polygon(ops), y)
        spans += [(xs[i], xs[i + 1]) for i in range(0, len(xs) - 1, 2)]
    spans.sort()
    assert spans, 'no stroke at y=%s' % y
    return spans[0] if pick == 'left' else spans[-1] if pick == 'right' else spans[0]

# the VA stroke weight: the t down stroke (t.lop_de.med, one contour) cut at the line, measured perpendicular to it
tmed = contours_of('t.lop_de.med'); assert len(tmed) == 1
a0, a1 = stem_at(tmed, XH, 'only'); b0, b1 = stem_at(tmed, XH + 100, 'only')
slope = ((b0 + b1) / 2 - (a0 + a1) / 2) / 100          # dx per unit of y along the stem
W = (a1 - a0) / math.sqrt(1 + slope * slope)            # perpendicular stroke weight
R = W / 2
print('VA stroke weight %.1f units (stem at the line %.0f..%.0f, slant %.3f)' % (W, a0, a1, slope))

# the Querstrich (reference: the de-la t bar is 80 units thick and 356 units long incl. its round ends, at the line;
# the VA bar takes the VA stroke weight, the same length, centred on the line)
BAR_LEFT, BAR_RIGHT = 160, 160   # from the stem centre to each end of the bar (incl. its round end): 320 units, near the de-la bar (356)
def bar_for(ops_list, dx=0, pick='right'):
    spans = []
    for ops in ops_list:
        xs = crossings(polygon(ops, dx), XH)
        spans += [(xs[i], xs[i + 1]) for i in range(0, len(xs) - 1, 2)]
    spans.sort()
    s0, s1 = spans[-1] if pick == 'right' else spans[0]
    cx = (s0 + s1) / 2
    x0, x1 = cx - BAR_LEFT + R, cx + BAR_RIGHT - R
    return union(poly_path([(x0, XH - R), (x1, XH - R), (x1, XH + R), (x0, XH + R)]), disk(x0, XH, R), disk(x1, XH, R)), cx

def cut_leadin(ops):
    """a lead-in contour (baseline -> top) cut where its stroke crosses the upper Mittelband line, perpendicular to the
    stroke, closed with a round end: the stroke now begins on the line"""
    xs = crossings(polygon(ops), XH); assert len(xs) == 2, ('lead-in crosses the line %d times' % len(xs), xs)
    ys = crossings(polygon(ops), XH + 20); assert len(ys) == 2
    px, py = (xs[0] + xs[1]) / 2, XH
    qx, qy = (ys[0] + ys[1]) / 2, XH + 20
    dx, dy = qx - px, qy - py; n = math.hypot(dx, dy); dx, dy = dx / n, dy / n      # stroke direction, upward
    w = (xs[1] - xs[0]) * abs(dy)                                                    # its perpendicular width
    # keep the half-plane on the upper side of the cut line through (px, py), perpendicular to the stroke
    ox, oy = -dy, dx; L = 5000
    keep = poly_path([(px + ox * L, py + oy * L), (px + ox * L + dx * L, py + oy * L + dy * L),
                      (px - ox * L + dx * L, py - oy * L + dy * L), (px - ox * L, py - oy * L)])
    piece = pathops.op(to_pathops([ops]), keep, pathops.PathOp.INTERSECTION)
    return union(piece, disk(px, py, w / 2)), (px, py, w)

changed = {}
def rebuild(name, parts):
    write_glyph(name, union(*parts) if len(parts) > 1 else parts[0]); changed[name] = True

# ------------------------------------------------------------------ t: one down stroke, a round turn, the Querstrich
# Playwrite's t is the "lop" t: the join into it climbs beside the down stroke to its top (an open loop), and at the
# foot the down stroke runs on to the baseline while the exit curls left round a small eye before it turns right. In the
# VA the stroke up the t and the stroke down cover each other, and the foot is one round turn to the right (review
# G2-640: «a down stroke from the start point, with no loop …, then the curve to the right, then the Querstrich»).
#   the stem   t.lop_de.med / .fin: cut perpendicular at y = T_CUT, round end (what is below it is the turn's)
#   the foot   every join FROM t (cnct.*_t.lop_de_*) and the final t: the curl replaced by one cubic stroke from the stem
#              at T_CUT, down along the stem and round to the right, into the exit stroke where it leaves the stem
#   the join   every join INTO t (cnct.*_<from>_t.lop_de): cut where it crosses the upper Mittelband line and continued
#              along the line to the stem, so above the line the t is one stroke
#   the bar    every t form gets the Querstrich on the line
med, fin, ini, iso = (contours_of(n) for n in ('t.lop_de.med', 't.lop_de.fin', 't.lop_de.ini', 't.lop_de'))
def bounds(cs):
    pts = [p for c in cs for p in polygon(c)]
    return min(p[0] for p in pts), min(p[1] for p in pts), max(p[0] for p in pts), max(p[1] for p in pts)
def bounds_of_name(n): return bounds(contours_of(n))
d_ini = bounds(ini)[2] - bounds(med)[2]   # the .ini top lies d_ini to the right of the .med top
d_iso = bounds(iso)[2] - bounds(fin)[2]   # the isolated exit end lies d_iso to the right of the .fin exit end
assert abs(bounds(ini)[3] - bounds(med)[3]) < 2 and abs(bounds(iso)[3] - bounds(fin)[3]) < 2
print('t: .ini = .med moved %+.0f, isolated = .fin moved %+.0f' % (d_ini, d_iso))
_, stem_med = bar_for(med, 0, 'right'); _, stem_fin = bar_for(fin, 0, 'right')
assert abs(stem_med - stem_fin) < 1, ('the medial and the final t stand differently', stem_med, stem_fin)
ADV_MED = hmtx['t.lop_de.med'][0]
assert abs((hmtx['t.lop_de.ini'][0] - d_ini) - ADV_MED) < 2, 'a join after .ini and after .med must start at the same stem'

def stem_centre(y):
    s0, s1 = stem_at(med, y, 'only'); return (s0 + s1) / 2
T_CUT = 230                                   # where the straight stem ends and the turn begins
# the VA t rises about halfway into the Oberband (its height is how a child tells t from l, h, k, d): the stem's round
# top end at T_TOP (ink), half way between the upper Mittelband line (500) and the ascender (994)
T_TOP = round((XH + bounds_of_name('l.lop.med')[3]) / 2)
P0 = (stem_centre(T_CUT), T_CUT)
down = (stem_centre(T_CUT - 100) - P0[0], -100.0); n = math.hypot(*down); down = (down[0] / n, down[1] / n)
X_EXIT = stem_centre(0) + 5.5 * R             # where the turn hands over to the exit stroke (right of the stem foot)
FOOT = R - 17                                 # the turn's centre line touches this height (ink to y = -17, as the i)

def shift(path, dx):
    return path.transform(1, 0, 0, 1, dx, 0) if dx else path

def stem_part(cs):
    """the stem contour (the one reaching the top) between T_CUT and T_TOP, both ends cut perpendicular and round"""
    top = [c for c in cs if bounds([c])[3] > 900]; assert len(top) == 1
    ox, oy = -down[1], down[0]; L = 5000
    keep = poly_path([(P0[0] + ox * L, P0[1] + oy * L), (P0[0] + ox * L - down[0] * L, P0[1] + oy * L - down[1] * L),
                      (P0[0] - ox * L - down[0] * L, P0[1] - oy * L - down[1] * L), (P0[0] - ox * L, P0[1] - oy * L)])
    Q = (stem_centre(T_TOP - R), T_TOP - R)      # the centre of the round top end
    below = poly_path([(Q[0] + ox * L, Q[1] + oy * L), (Q[0] + ox * L + down[0] * L, Q[1] + oy * L + down[1] * L),
                       (Q[0] - ox * L + down[0] * L, Q[1] - oy * L + down[1] * L), (Q[0] - ox * L, Q[1] - oy * L)])
    stem = pathops.op(pathops.op(to_pathops(top), keep, pathops.PathOp.INTERSECTION), below, pathops.PathOp.INTERSECTION)
    return union(stem, disk(P0[0], P0[1], R), disk(Q[0], Q[1], R)), [c for c in cs if c is not top[0]]

def turn_into(ops, dx, ymax=None):
    """the exit stroke `ops` (drawn dx from the stem's frame) from X_EXIT on, joined to the stem by one round turn"""
    pts = polygon(ops)
    def vcross(x):
        out = []
        for i in range(len(pts)):
            (x0, y0), (x1, y1) = pts[i], pts[(i + 1) % len(pts)]
            if (x0 - x) * (x1 - x) < 0: out.append(y0 + (x - x0) * (y1 - y0) / (x1 - x0))
        return sorted(out)
    xe = X_EXIT + dx
    # below the line only (a final t's own contour would cross x = xe in its stem far above it)
    a, b = [y for y in vcross(xe) if y < XH], [y for y in vcross(xe + 24) if y < XH]
    assert len(a) == 2 and len(b) == 2, ("the exit stroke is not one stroke at the hand-over", xe, a, b)
    E = (xe, (a[0] + a[1]) / 2); F = (xe + 24, (b[0] + b[1]) / 2)
    dE = (F[0] - E[0], F[1] - E[1]); n = math.hypot(*dE); dE = (dE[0] / n, dE[1] / n)
    S = (P0[0] + dx, P0[1])
    # the turn: S -> B (the foot: the lowest point, a little right of the stem line, the stroke horizontal there) -> E.
    # S leaves straight down the stem, E arrives along the exit; one round U, never a spur to the left.
    B = (stem_centre(0) + 0.6 * R + dx, FOOT)
    h1 = 0.55 * (S[1] - B[1]); h2 = 1.0 * R
    dBE = math.hypot(E[0] - B[0], E[1] - B[1]); h3 = 0.25 * dBE; h4 = 0.5 * dBE
    # the sweep: disks along the centre line, their radius running from the stem's to the exit's half width, and the
    # quads between them
    wE = (a[1] - a[0]) * abs(dE[0])
    segs = [(S, (S[0] + down[0] * h1, S[1] + down[1] * h1), (B[0] - h2, B[1]), B),
            (B, (B[0] + h3, B[1]), (E[0] - dE[0] * h4, E[1] - dE[1] * h4), E)]
    ctr = []
    for k, (p0, p1, p2, p3) in enumerate(segs):
        for i in range(0 if k == 0 else 1, 41):
            t = i / 40; u = 1 - t
            ctr.append((u**3*p0[0] + 3*u*u*t*p1[0] + 3*u*t*t*p2[0] + t**3*p3[0], u**3*p0[1] + 3*u*u*t*p1[1] + 3*u*t*t*p2[1] + t**3*p3[1]))
    tot = sum(math.hypot(ctr[i+1][0] - ctr[i][0], ctr[i+1][1] - ctr[i][1]) for i in range(len(ctr) - 1)); run = 0.0
    # the down stroke and the foot keep the stem's weight; the up stroke thins to the exit's, as Playwrite's up strokes do
    nB = 41; up = sum(math.hypot(ctr[i+1][0] - ctr[i][0], ctr[i+1][1] - ctr[i][1]) for i in range(nB - 1, len(ctr) - 1))
    rad = [R] * nB
    for i in range(nB, len(ctr)):
        run += math.hypot(ctr[i][0] - ctr[i-1][0], ctr[i][1] - ctr[i-1][1]); rad.append(R + (wE / 2 - R) * run / up)
    shapes = [disk(ctr[0][0], ctr[0][1], rad[0])]
    for i in range(1, len(ctr)):
        (x0, y0), (x1, y1) = ctr[i-1], ctr[i]; tx, ty = x1 - x0, y1 - y0; nn = math.hypot(tx, ty) or 1; nx, ny = -ty / nn, tx / nn
        shapes.append(poly_path([(x0 + nx * rad[i-1], y0 + ny * rad[i-1]), (x1 + nx * rad[i], y1 + ny * rad[i]), (x1 - nx * rad[i], y1 - ny * rad[i]), (x0 - nx * rad[i-1], y0 - ny * rad[i-1])]))
        shapes.append(disk(x1, y1, rad[i]))
    stroke = shapes[0]
    for sh in shapes[1:]: stroke = pathops.op(stroke, sh, pathops.PathOp.UNION)
    # the exit from E on: in front of E (perpendicular to the stroke there) and right of the hand-over, so nothing of
    # the old curl survives even where the exit rises steeply
    ox, oy = -dE[1], dE[0]; L = 5000
    keep = poly_path([(E[0] + ox * L, E[1] + oy * L), (E[0] + ox * L + dE[0] * L, E[1] + oy * L + dE[1] * L),
                      (E[0] - ox * L + dE[0] * L, E[1] - oy * L + dE[1] * L), (E[0] - ox * L, E[1] - oy * L)])
    right = poly_path([(xe - R, -L), (xe + L, -L), (xe + L, L), (xe - R, L)])
    exit_part = pathops.op(pathops.op(to_pathops([ops]), keep, pathops.PathOp.INTERSECTION), right, pathops.PathOp.INTERSECTION)
    if ymax is not None:   # the final t's own contour also holds its stem: only the exit below the line is wanted
        exit_part = pathops.op(exit_part, poly_path([(-L, -L), (L, -L), (L, ymax), (-L, ymax)]), pathops.PathOp.INTERSECTION)
    return union(exit_part, stroke), E

# the stems, the final t's foot, the bars
# the final t is ONE contour (stem, curl and exit; its second contour is the hole of the curl's eye) on the same stem as
# the medial t: it becomes the medial stem plus the turn into its own exit
stem_m, _ = stem_part(med)
for y in (300, 500, 800): assert abs(sum(stem_at(fin, y, 'left')) / 2 - stem_centre(y)) < 1, ('final and medial stems differ at', y)
main_f = [c for c in fin if bounds([c])[3] > 900]; assert len(main_f) == 1 and len(fin) == 2
foot_f, E_f = turn_into(main_f[0], 0, ymax=XH)
stem_f = stem_m
for name, body, ref, dx in (('t.lop_de.med', stem_m, med, 0), ('t.lop_de.ini', stem_m, med, d_ini),
                            ('t.lop_de.fin', union(stem_f, foot_f), fin, 0), ('t.lop_de', union(stem_f, foot_f), fin, d_iso)):
    bar, cx = bar_for(ref, dx, 'right')
    rebuild(name, [shift(body, dx), bar])
    print('  %-14s stem from y=%d to its top at y=%d (l: %d), bar centred on x=%.0f, %d..%d' % (name, T_CUT, T_TOP, bounds_of_name('l.lop.med')[3], cx, cx - BAR_LEFT, cx + BAR_RIGHT))
print('  the final t: the curl replaced by one turn from (%.0f, %d) into the exit at (%.0f, %.0f)' % (P0[0], T_CUT, E_f[0], E_f[1]))

def cut_join(ops):
    """a join stroke rising through the line, cut there perpendicular to the stroke, the LOWER part kept, round end"""
    # the stroke that rises to the t is the right-most crossing (an r exit waves through the line once before it)
    xs = crossings(polygon(ops), XH); assert len(xs) in (2, 4), ('join crosses the line %d times' % len(xs), xs)
    ys = crossings(polygon(ops), XH + 20); assert len(ys) in (2, 4)
    xs, ys = xs[-2:], ys[-2:]
    px, py = (xs[0] + xs[1]) / 2, XH
    qx, qy = (ys[0] + ys[1]) / 2, XH + 20
    dx, dy = qx - px, qy - py; n = math.hypot(dx, dy); dx, dy = dx / n, dy / n      # stroke direction, upward
    w = (xs[1] - xs[0]) * abs(dy)
    ox, oy = -dy, dx; L = 5000
    keep = poly_path([(px + ox * L, py + oy * L), (px + ox * L - dx * L, py + oy * L - dy * L),
                      (px - ox * L - dx * L, py - oy * L - dy * L), (px - ox * L, py - oy * L)])
    piece = pathops.op(to_pathops([ops]), keep, pathops.PathOp.INTERSECTION)
    beyond_ = pathops.op(to_pathops([ops]), keep, pathops.PathOp.DIFFERENCE)
    along_x0, along_x1 = min(px, stem_med), max(px, stem_med)
    along = union(poly_path([(along_x0, XH - R), (along_x1, XH - R), (along_x1, XH + R), (along_x0, XH + R)]),
                  disk(along_x0, XH, R), disk(along_x1, XH, R))
    return union(piece, disk(px, py, w / 2), along), px, union(disk(px, py, w / 2), along), beyond_

into_t = [g for g in font.getGlyphOrder() if g.startswith('cnct.') and g.endswith('_t.lop_de')]
from_t = [g for g in font.getGlyphOrder() if g.startswith('cnct.') and '_t.lop_de_' in g]
assert len(into_t) == 11 and len(from_t) == 10, (into_t, from_t)
for name in sorted(set(into_t) | set(from_t)):
    cs = contours_of(name)
    assert len(cs) == 1, (name, len(cs))
    ops = cs[0]; notes = []
    path = None
    if name in from_t:
        # the join leaves the previous t: that t's stem stands ADV_MED to the left of this glyph's origin
        path, E = turn_into(ops, -ADV_MED); notes.append('foot turn into the exit at (%.0f, %.0f)' % E)
    if name in into_t:
        cut, px, cap, beyond = cut_join(ops)
        if path is None:
            path = cut
        else:
            # both ends: the foot-fixed stroke minus the original ink beyond the line cut (the rising part to the old t
            # top), plus the round end on the line and the run along it to the stem
            path = union(pathops.op(path, beyond, pathops.PathOp.DIFFERENCE), cap)
        notes.append('cut on the line at x=%.0f, along it to the stem (x=%.0f)%s' % (px, stem_med, '' if px >= stem_med - BAR_LEFT else ', left of the bar'))
    rebuild(name, [path])
    print('  %-28s %s' % (name, '; '.join(notes)))

# ------------------------------------------------------------------ b, l: the lead-in begins on the upper Mittelband line
for name in ('l.lop', 'l.lop.ini', 'b.lop', 'b.lop.ini'):
    cs = contours_of(name); lead = [c for c in cs if bounds([c])[0] < -100]
    assert len(lead) == 1, (name, 'lead-in contours', len(lead))
    cut, (px, py, w) = cut_leadin(lead[0])
    rest = [c for c in cs if c is not lead[0]]
    rebuild(name, [to_pathops(rest), cut])
    print('  %-14s lead-in now starts at (%.0f, %.0f), stroke %.0f' % (name, px, py, w))

# ------------------------------------------------------------------ f: the medial/final f plus the cut l lead-in
lcut = cut_leadin([c for c in contours_of('l.lop.ini') if bounds([c])[0] < -100][0])[0]
assert bounds(contours_of('l.lop.med'))[2] == bounds([contours_of('f.ful_de.med')[0]])[2] and \
    bounds(contours_of('l.lop.med'))[3] == bounds([contours_of('f.ful_de.med')[0]])[3], 'f and l do not share the loop top'
for name, base in (('f.ful_de.ini', 'f.ful_de.med'), ('f.ful_de', 'f.ful_de.fin')):
    rebuild(name, [to_pathops(contours_of(base)), lcut])
    print('  %-14s = %s + the cut l lead-in' % (name, base))

# ------------------------------------------------------------------ h, k, s: the lead-in contour dropped
for name in ('h.lop', 'h.lop.ini', 'k.lop', 'k.lop.ini', 's.mlp', 's.mlp.ini'):
    cs = contours_of(name); lead = [c for c in cs if bounds([c])[0] < -100]
    assert len(lead) == 1 and bounds(lead)[3] < XH + 1, (name, 'lead-in contours', len(lead))
    rebuild(name, [to_pathops([c for c in cs if c is not lead[0]])])
    print('  %-14s lead-in dropped (it ended at y=%.0f)' % (name, bounds(lead)[3]))

# ------------------------------------------------------------------ C, K, A and R join (VA): C.cur.ini, K.cur.ini, A.cur.ini, R.cur.ini
# In the Vereinfachte Ausgangsschrift C and K join the next letter (C ends in a hook at the foot, K's leg ends on the
# baseline turning right; review G2-641: «C … Clara: absetzen» beside «E … Elias: verbinden»). Playwrite gives only
# E G L U Y (and Q, J, M) a joining form. C and K get one, built like E's: the capital ends on the baseline where the
# font's own "C"-class joins (cnct.*_C_*, the joins E uses) begin, and GSUB treats them exactly as E:
#   lookup 21 sub 0  (capital followed by a small letter -> lookup 22): input coverage += C, K
#   lookup 22        C -> C.cur.ini, K -> K.cur.ini
#   lookup 21 sub 1/2, lookup 25 sub 1 (the small letter after a joining capital is not word-initial): backtrack += both
#   lookups 0-10     C.cur.ini -> [C.cur.ini, cnct.*_C_<class>] as E.cur.ini, K likewise
#   lookup 29 sub 65-75 (which join, by the class of the next letter): input coverage += both
# A joins too: the VA A ends on the baseline with its right leg (the reviewed «Äste» showed «verbinden» only because the
# s's old lead-in touched the A's foot).
# Geometry: C.cur.ini is C with its foot hook cut off at the lowest point of the stroke (where it runs horizontally,
# as the join begins), round end; K.cur.ini and A.cur.ini are K and A. Each gets the advance that puts the start of the join exactly on that
# end (the join is drawn from -397 left of the next letter's origin).
def vcross_poly(poly, x):
    out = []
    for i in range(len(poly)):
        (x0, y0), (x1, y1) = poly[i], poly[(i + 1) % len(poly)]
        if (x0 - x) * (x1 - x) < 0: out.append(y0 + (x - x0) * (y1 - y0) / (x1 - x0))
    return sorted(out)
jp = polygon(contours_of('cnct.mod_C_n')[0])
jx0 = min(p[0] for p in jp)
_ys = vcross_poly(jp, jx0 + 30)[:2]
J_START = (jx0 + (_ys[1] - _ys[0]) / 2, (_ys[0] + _ys[1]) / 2)          # the centre of the join's round start
for n in [g for g in font.getGlyphOrder() if g.startswith('cnct.') and '_C_' in g]:
    assert to_pathops(contours_of(n)).contains(J_START), (n, 'a C-class join does not start where cnct.mod_C_n starts')
print('  the C-class joins start at (%.0f, %.0f) left of the next letter' % J_START)

# C: cut at the lowest point of its stroke
Cc = contours_of('C'); assert len(Cc) == 1
cp = polygon(Cc[0]); lowest = min(cp, key=lambda p: p[1]); xb = lowest[0]
_yb = vcross_poly(cp, xb + 0.5)[:2]; yb = (_yb[0] + _yb[1]) / 2; wb = _yb[1] - _yb[0]
foot = poly_path([(xb, -1000), (3000, -1000), (3000, 500), (xb, 500)])
C_body = union(pathops.op(to_pathops(Cc), foot, pathops.PathOp.DIFFERENCE), disk(xb, yb, wb / 2))
ADV_C = round(xb - J_START[0])
print('  C.cur.ini: C cut at its lowest point (%.0f, %.0f), the join starts at (%.0f, %.0f); advance %d (C: %d)' % (xb, yb, ADV_C + J_START[0], J_START[1], ADV_C, hmtx['C'][0]))
assert abs(yb - J_START[1]) < 20, ('C foot and join start at different heights', yb, J_START)
# K and A: the leg's round end on the baseline (the right-most low end of the letter); the glyph stays, the advance moves
def leg_end(base):
    cs = contours_of(base); pts = [(p, k) for k, c in enumerate(cs) for p in polygon(c)]
    mid = (min(p[0] for p, _ in pts) + max(p[0] for p, _ in pts)) / 2
    # the end is round: its centre stands one half stroke above its lowest point
    (xl, yl), k = min(((p, k) for p, k in pts if p[0] > mid), key=lambda q: q[0][1])
    return cs, xl, yl + R
LEG = {}
for base in ('K', 'A', 'R'):
    cs, xl, yl = leg_end(base)
    adv = round(xl - J_START[0])
    print('  %s.cur.ini: the leg ends at (%.0f, %.0f), the join starts at (%.0f, %.0f); advance %d (%s: %d)' % (base, xl, yl, adv + J_START[0], J_START[1], adv, base, hmtx[base][0]))
    assert abs(yl - J_START[1]) < 20, (base, 'leg end and join start at different heights', yl, J_START)
    LEG[base] = (adv, to_pathops(cs))

NEW_CAPS = {'C.cur.ini': ('C', ADV_C, C_body), 'K.cur.ini': ('K',) + LEG['K'], 'A.cur.ini': ('A',) + LEG['A'], 'R.cur.ini': ('R',) + LEG['R']}
JOIN_BASES = [v[0] for v in NEW_CAPS.values()]
font.setGlyphOrder(font.getGlyphOrder() + list(NEW_CAPS))
for name, (base, adv, body) in NEW_CAPS.items():
    hmtx[name] = (adv, 0)
    write_glyph(name, body); changed[name] = True
    font['GDEF'].table.GlyphClassDef.classDefs[name] = 1
LK = font['GSUB'].table.LookupList.Lookup
def sub(li, si): return LK[li].SubTable[si]
assert sub(21, 0).InputCoverage[0].glyphs[:1] == ['E.cur'] and not set(JOIN_BASES) & set(sub(21, 0).InputCoverage[0].glyphs)
sub(21, 0).InputCoverage[0].glyphs += JOIN_BASES
assert LK[22].SubTable[0].mapping.get('E.cur') == 'E.cur.ini'
LK[22].SubTable[0].mapping.update({v[0]: k for k, v in NEW_CAPS.items()})
for li, si in ((21, 1), (21, 2), (25, 1)):
    bt = sub(li, si).BacktrackCoverage[0].glyphs; assert 'E.cur.ini' in bt; bt += list(NEW_CAPS)
for li in range(11):
    m = LK[li].SubTable[0].mapping; assert list(m)[:1] and 'E.cur.ini' in m, li
    for name in NEW_CAPS: m[name] = [name, m['E.cur.ini'][1]]
for si in range(65, 76):
    ic = sub(29, si).InputCoverage[0].glyphs; assert ic == ['E.cur.ini'], (si, ic); ic += list(NEW_CAPS)
print('  GSUB: %s join as E does (lookups 0-10, 21, 22, 25, 29)' % ', '.join(JOIN_BASES))
# the marks: Ä is A + dieresiscomb.case, placed by GPOS lookup 8 (mark-to-base) on the base's anchor. A new glyph without
# a base record leaves the dots where the pen stands — after the join (review: «Äste» with its dots over the s). Each
# joining capital gets its base capital's record (same outline: same anchors); the join's own class (6, the class of the
# cnct.* marks) gets the anchor that puts the join where the advance already puts it (E.cur.ini: anchor = advance - 45).
import copy as _copy
G8 = font['GPOS'].table.LookupList.Lookup[8]; M8 = G8.SubTable[0].ExtSubTable if G8.LookupType == 9 else G8.SubTable[0]
assert M8.LookupType == 4 and M8.ClassCount == 7
_ma = M8.MarkArray.MarkRecord; _mc = M8.MarkCoverage.glyphs
JOIN_CLASS = _ma[_mc.index('cnct.mod_C_n')].Class; _jx = _ma[_mc.index('cnct.mod_C_n')].MarkAnchor.XCoordinate
_bc = M8.BaseCoverage.glyphs; _br = M8.BaseArray.BaseRecord
_e = _br[_bc.index('E.cur.ini')].BaseAnchor[JOIN_CLASS]
assert _e is not None and _e.XCoordinate - _jx == hmtx['E.cur.ini'][0], 'E.cur.ini: its join anchor is not at its advance'
for name, (base, adv, _body) in NEW_CAPS.items():
    assert font.getGlyphID(name) > font.getGlyphID(_bc[-1]), 'a new base must sort last'
    rec = _copy.deepcopy(_br[_bc.index(base)])
    a = _copy.deepcopy(_e); a.XCoordinate = adv + _jx; a.YCoordinate = 0
    rec.BaseAnchor[JOIN_CLASS] = a
    _bc.append(name); _br.append(rec)
M8.BaseArray.BaseCount = len(_br)
print('  GPOS: %s carry their base capital\'s mark anchors (lookup 8); the join anchor at the advance' % ', '.join(NEW_CAPS))

# ------------------------------------------------------------------ the name
FAMILY, PS = 'LCS Schulschrift VA', 'LCSSchulschriftVA-Regular'
for rec in font['name'].names:
    if rec.nameID == 1: rec.string = FAMILY
    elif rec.nameID == 3: rec.string = '1.003;LCS;' + PS
    elif rec.nameID == 4: rec.string = FAMILY + ' Regular'
    elif rec.nameID == 6: rec.string = PS
    elif rec.nameID in (16, 21): rec.string = FAMILY
font['name'].setName('Modified by LessonCraftStudio (2026) from Playwrite DE VA 1.003: the t is one down stroke half an Oberband tall with a round foot and its Querstrich, joins meet it on the upper Mittelband line, word-initial b, f, h, k, l, s, t begin at that line, and C, K, A and R join the next letter, as the Vereinfachte Ausgangsschrift is taught. SIL Open Font License 1.1.', 10, 3, 1, 0x409)
if 'post' in font: pass

# ------------------------------------------------------------------ nothing else changed
import copy
other = [g for g in font.getGlyphOrder() if g not in changed]
for g in other:
    a, b = src['glyf'][g], font['glyf'][g]
    assert a.compile(src['glyf']) == b.compile(font['glyf']), 'glyph %s changed' % g
    assert src['hmtx'][g] == font['hmtx'][g], 'metrics of %s changed' % g
for g in changed:
    if g not in NEW_CAPS: assert src['hmtx'][g][0] == font['hmtx'][g][0], 'advance of %s changed' % g
g8 = copy.deepcopy(font['GPOS'].table); L8 = g8.LookupList.Lookup[8]; T8 = L8.SubTable[0].ExtSubTable if L8.LookupType == 9 else L8.SubTable[0]
keepi = [i for i, g in enumerate(T8.BaseCoverage.glyphs) if g not in NEW_CAPS]
T8.BaseCoverage.glyphs = [T8.BaseCoverage.glyphs[i] for i in keepi]; T8.BaseArray.BaseRecord = [T8.BaseArray.BaseRecord[i] for i in keepi]; T8.BaseArray.BaseCount = len(keepi)
t8 = src['GPOS'].__class__('GPOS'); t8.table = g8
assert t8.compile(src) == src['GPOS'].compile(src), 'GPOS changed beyond the mark records of the joining capitals'
for tag in ('OS/2', 'cmap'):
    assert src[tag].compile(src) == font[tag].compile(font), 'table %s changed' % tag
# GSUB and GDEF: identical once the C/K/A/R additions are taken out again (compiled against the source glyph order)
g2 = copy.deepcopy(font['GSUB'].table); L2 = g2.LookupList.Lookup
L2[21].SubTable[0].InputCoverage[0].glyphs = [x for x in L2[21].SubTable[0].InputCoverage[0].glyphs if x not in JOIN_BASES]
for x in JOIN_BASES: del L2[22].SubTable[0].mapping[x]
for li, si in ((21, 1), (21, 2), (25, 1)):
    L2[li].SubTable[si].BacktrackCoverage[0].glyphs = [x for x in L2[li].SubTable[si].BacktrackCoverage[0].glyphs if x not in NEW_CAPS]
for li in range(11):
    for x in NEW_CAPS: del L2[li].SubTable[0].mapping[x]
for si in range(65, 76):
    L2[29].SubTable[si].InputCoverage[0].glyphs = [x for x in L2[29].SubTable[si].InputCoverage[0].glyphs if x not in NEW_CAPS]
t2 = src['GSUB'].__class__('GSUB'); t2.table = g2
assert t2.compile(src) == src['GSUB'].compile(src), 'GSUB changed beyond the C/K/A/R joins'
d2 = copy.deepcopy(font['GDEF'].table)
for x in NEW_CAPS: del d2.GlyphClassDef.classDefs[x]
t3 = src['GDEF'].__class__('GDEF'); t3.table = d2
assert t3.compile(src) == src['GDEF'].compile(src), 'GDEF changed beyond the new glyphs'
for k in ('ascent', 'descent', 'lineGap', 'caretSlopeRise', 'caretSlopeRun', 'caretOffset'):
    assert getattr(src['hhea'], k) == getattr(font['hhea'], k), 'hhea %s changed' % k
assert src['post'].italicAngle == font['post'].italicAngle and src['post'].underlinePosition == font['post'].underlinePosition
print('changed glyphs (%d): %s' % (len(changed), ' '.join(changed)))
print('every other glyph (%d) and its advance, the OS/2 and cmap tables are byte-identical; GSUB, GDEF and GPOS differ only by the joining capitals C, K, A, R' % len(other))
font.flavor = 'woff2'
font.save(args.out)
print('wrote', args.out)
