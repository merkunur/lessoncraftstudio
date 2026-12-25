/**
 * letter-strokes.js — CENTERLINE stroke paths for LETTER + WORD tracing.
 *
 * The letter counterpart of digit-strokes.js, and the "deliberate later
 * commission" letter-sets.js names in its own header. It exists because the
 * previous letter tracing stroked a FILLED font outline (Baloo 2 / Nunito at
 * weight 700, fill:none + dashed stroke), which necessarily paints TWO dashed
 * contours per stem — the hollow double-line the operator rejected. A font
 * outline also cannot yield a start point or a stroke direction, so no arrows
 * were possible. See probe-tracing/trace-glyph.js:8-12, which argued exactly
 * this before the outline route shipped anyway.
 *
 * SOURCE OF TRUTH — NOT re-authored here. The 52 letterforms A-Z + a-z come
 * from `mini tools/alphabet-trace-core.js`, a type-panel-ruled, build-gated
 * (scripts/verify-alphabet-trace-core.js) centreline table already shipped for
 * the interactive "Penny's Alphabet Trace" activity. Consuming it directly is
 * the §10.4 read-from-SoT rule: one letterform for the whole platform, and the
 * printable pages inherit its rulings for free (counter-clockwise round forms,
 * stem-first b/p vs bowl-first d/q reversal safety, single-storey school `a`
 * and `g` — forms no display font gives us).
 *
 * This module adds only what that table does not carry:
 *   - conversion of its point arrays to SVG path `d` (Catmull-Rom spline);
 *   - a DERIVED start angle per stroke (digit-strokes.js authored these by
 *     hand; the point data already encodes direction, so deriving removes a
 *     whole class of hand-typed error);
 *   - advance widths, so words can be laid out letter by letter;
 *   - the accent layer (6 marks, composed onto a base letter) and the two
 *     genuinely new letterforms the Nordic capitals need (AE, O-slash).
 *
 * Coordinate box: 100 x 100, y down, shared with the source table.
 *   accent band (caps)  2..12      ascender  14      cap top   16
 *   accent band (lower) 27..37     x-height  44      baseline  84
 *   Q tail              92         descender 96
 * Every capital's ink touches 16 and 84 exactly; every x-height lowercase
 * touches 44 and 84 exactly (measured across all 52, not assumed).
 *
 * Unknown glyph => THROW. A tracing page that silently drops or substitutes a
 * letter is worse than one that refuses to build.
 */
'use strict';
const platform = require('../../lib/platform/index.js');   // runs mini tools/alphabet-trace-core.js (Node: as before; browser: pre-bundled)

/** Shared vertical metrics (glyph units, y down). */
const METRICS = {
  // Accent bands. A capital has only 16 units of headroom above the cap line,
  // so the band uses nearly all of it — a ring drawn much smaller than this
  // reads as a stray speck floating over the A rather than as part of Angstrom A.
  capMarkTop: 1, capMarkH: 13,
  loMarkTop: 25, loMarkH: 12,
  ascender: 14,
  capTop: 16,
  // The dotted rule on a CAPITALS page. Not the x-height (44): the source
  // table puts E/F/H crossbars at the OPTICAL centre 48, and a full-width bar
  // sitting 4 units off its own guide line is the first thing the eye catches.
  // B's waist (49), K's junction and R's bowl (50) sit within 2 units of it;
  // no single rule satisfies all of them, and 48 is the closest to most.
  capMid: 48,
  xTop: 44,
  base: 84,
  desc: 96,
};
const BOX = { w: 100, h: 100 };

/** Advance-width model: ink width, floored, plus a side bearing each side. */
const SIDEBEARING = 7;
const MIN_INK = 8;

/* ------------------------------------------------------------------ *
 * Load the shared letterform table (same mechanism its own gate uses).
 * ------------------------------------------------------------------ */
function loadCore() {
  const win = {};
  platform.miniCore('alphabet-trace-core.js', win);
  if (!win.AlphabetTraceCore || !win.AlphabetTraceCore.GLYPHS) {
    throw new Error('letter-strokes: alphabet-trace-core.js did not attach AlphabetTraceCore.GLYPHS');
  }
  return win.AlphabetTraceCore;
}
const CORE = loadCore();
const arc = CORE.arc;
const line = CORE.line;

/* ------------------------------------------------------------------ *
 * Geometry helpers
 * ------------------------------------------------------------------ */

/** Catmull-Rom -> cubic Bezier; the curve PASSES THROUGH every authored point.
 *  Ported from mini tools/penny-alphabet-trace-activity.js so the printable and
 *  the interactive activity draw the same letterform. */
function splinePath(pts) {
  if (!pts || !pts.length) return '';
  if (pts.length < 3) return 'M ' + pts.map(function (p) { return p.x + ' ' + p.y; }).join(' L ');
  let d = 'M ' + pts[0].x + ' ' + pts[0].y;
  for (let k = 0; k < pts.length - 1; k++) {
    const p0 = pts[k - 1] || pts[k], p1 = pts[k], p2 = pts[k + 1], p3 = pts[k + 2] || p2;
    const c1x = p1.x + (p2.x - p0.x) / 6, c1y = p1.y + (p2.y - p0.y) / 6;
    const c2x = p2.x - (p3.x - p1.x) / 6, c2y = p2.y - (p3.y - p1.y) / 6;
    d += ' C ' + c1x.toFixed(2) + ' ' + c1y.toFixed(2) + ' ' +
         c2x.toFixed(2) + ' ' + c2y.toFixed(2) + ' ' + p2.x + ' ' + p2.y;
  }
  return d;
}

/** Start-direction of a stroke in degrees (SVG screen coords), for the arrowhead. */
function angleOf(pts) {
  const a = pts[0], b = pts[1] || pts[0];
  const dx = b.x - a.x, dy = b.y - a.y;
  if (dx === 0 && dy === 0) return 0;
  return Math.round(Math.atan2(dy, dx) * 180 / Math.PI * 10) / 10;
}

function bboxOf(pts) {
  let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
  for (const p of pts) {
    if (p.x < x0) x0 = p.x;
    if (p.x > x1) x1 = p.x;
    if (p.y < y0) y0 = p.y;
    if (p.y > y1) y1 = p.y;
  }
  return { x0, x1, y0, y1 };
}

function inkBBox(strokes) {
  const all = [];
  for (const s of strokes) for (const p of s) all.push(p);
  return bboxOf(all);
}

/** The i/j tittle: a 2-point tick above the x-line. An accent REPLACES it. */
function isTittle(pts) {
  if (pts.length > 2) return false;
  const b = bboxOf(pts);
  return b.y1 <= METRICS.xTop && (b.x1 - b.x0) <= 2 && (b.y1 - b.y0) <= 5;
}

/* ------------------------------------------------------------------ *
 * The accent layer. Each mark is authored as ordered points in a band
 * [ty, ty+markH], centred on the base letter's own ink centre.
 * ------------------------------------------------------------------ */
function tildePts(cx, ty, by) {
  const w = 9, amp = (by - ty) / 2, mid = (ty + by) / 2, pts = [];
  for (let i = 0; i <= 10; i++) {
    const t = i / 10;
    pts.push({
      x: Math.round((cx - w + 2 * w * t) * 10) / 10,
      y: Math.round((mid - amp * Math.sin(2 * Math.PI * t)) * 10) / 10,
    });
  }
  return pts;
}

function markStrokes(kind, cx, ty, mh) {
  const by = ty + mh;
  const mid = ty + mh / 2;
  const r = mh / 2;
  switch (kind) {
    case 'acute': return [line(cx - 6, by, cx + 6, ty, 3)];
    case 'grave': return [line(cx - 6, ty, cx + 6, by, 3)];
    case 'circumflex': return [line(cx - 8, by, cx, ty, 2).concat(line(cx, ty, cx + 8, by, 2).slice(1))];
    case 'tilde': return [tildePts(cx, ty, by)];
    // two short ticks, not two filled dots: a tick is what a child's pencil can
    // follow. Kept to 5 units so an umlaut reads as two dots, not two dashes.
    case 'diaeresis': return [line(cx - 7, mid - 2.5, cx - 7, mid + 2.5, 1), line(cx + 7, mid - 2.5, cx + 7, mid + 2.5, 1)];
    // counter-clockwise from the top, matching every round form in the table
    case 'ring': return [arc(cx, mid, r, r, 270, -90, 12)];
    default: throw new Error('letter-strokes: unknown accent mark "' + kind + '"');
  }
}

/** ch -> [base letter, mark]. Precomposed keys only. */
const COMPOSED = {
  'Ä': ['A', 'diaeresis'], 'Ö': ['O', 'diaeresis'], 'Ü': ['U', 'diaeresis'],
  'Å': ['A', 'ring'], 'Á': ['A', 'acute'], 'À': ['A', 'grave'], 'Â': ['A', 'circumflex'],
  'É': ['E', 'acute'], 'È': ['E', 'grave'], 'Ê': ['E', 'circumflex'], 'Ë': ['E', 'diaeresis'],
  'Í': ['I', 'acute'], 'Ó': ['O', 'acute'], 'Ô': ['O', 'circumflex'], 'Õ': ['O', 'tilde'],
  'Ú': ['U', 'acute'], 'Ù': ['U', 'grave'], 'Ñ': ['N', 'tilde'],
  'á': ['a', 'acute'], 'à': ['a', 'grave'], 'â': ['a', 'circumflex'], 'ã': ['a', 'tilde'],
  'ä': ['a', 'diaeresis'], 'å': ['a', 'ring'],
  'é': ['e', 'acute'], 'è': ['e', 'grave'], 'ê': ['e', 'circumflex'], 'ë': ['e', 'diaeresis'],
  'í': ['i', 'acute'], 'ì': ['i', 'grave'], 'î': ['i', 'circumflex'], 'ï': ['i', 'diaeresis'],
  'ñ': ['n', 'tilde'],
  'ó': ['o', 'acute'], 'ò': ['o', 'grave'], 'ô': ['o', 'circumflex'], 'õ': ['o', 'tilde'],
  'ö': ['o', 'diaeresis'],
  'ú': ['u', 'acute'], 'ù': ['u', 'grave'], 'û': ['u', 'circumflex'], 'ü': ['u', 'diaeresis'],
  'ý': ['y', 'acute'], 'ÿ': ['y', 'diaeresis'],
};

/** Affine-map a stroke's points. Lets a ligature be built out of the source
 *  table's own verified letterforms rather than a fresh hand-typed point list —
 *  the same reasoning that makes O-slash the O plus one line. */
/** An explicit point list, for a contour no arc/line combination describes. */
function pl() {
  const a = [];
  for (let i = 0; i < arguments.length; i += 2) a.push({ x: arguments[i], y: arguments[i + 1] });
  return a;
}

function xform(pts, o) {
  const sx = o.sx == null ? 1 : o.sx, sy = o.sy == null ? 1 : o.sy;
  const dx = o.dx || 0, dy = o.dy || 0;
  return pts.map(function (p) {
    return { x: Math.round((p.x * sx + dx) * 10) / 10, y: Math.round((p.y * sy + dy) * 10) / 10 };
  });
}

/* ------------------------------------------------------------------ *
 * The letterforms the source table does not carry. Danish + Norwegian
 * teach both as letters in their own right (letter-sets.js specials).
 * ------------------------------------------------------------------ */
const NEW_GLYPHS = {
  // AE ligature: the A's right leg IS the E's stem, so one vertical serves
  // both. Stroke order follows the table's own A (apex first) then E (stem,
  // then bars top to bottom).
  'Æ': [
    line(44, 16, 18, 84, 5),
    line(44, 16, 44, 84, 6),
    line(44, 16, 82, 16, 3),
    // ONE middle bar crossing the whole ligature. The A's crossbar and the E's
    // middle arm are the same horizontal stroke in Æ — drawing them at two
    // different heights (58 and 48) made the letter read as an A jammed into an
    // E. x starts at 32, which is where the left diagonal actually is at y=48.
    line(32, 48, 74, 48, 4),
    line(44, 84, 82, 84, 3),
  ],
  // OE ligature (fr, ŒUF in the capitals the French picture-word lanes print): the table's O narrowed into the left part,
  // its right side IS the E's stem, so only the E's three arms follow, top to bottom (the hand's order for E).
  'Œ': CORE.GLYPHS['O'].map(function (pts) { return xform(pts, { sx: 0.8, dx: -4 }); })
    .concat([line(54, 16, 84, 16, 3), line(55, 48, 78, 48, 3), line(54, 84, 84, 84, 3)]),
  // O-slash: the table's O, then one diagonal, baseline corner to cap corner.
  'Ø': CORE.GLYPHS['O'].concat([line(26, 84, 74, 16, 4)]),
  'ø': CORE.GLYPHS['o'].concat([line(26, 86, 74, 42, 4)]),

  // nt20-B (2026-09): the four non-letter glyphs vocab nouns carry, so the
  // word lanes stop refusing "koala's", "chauve-souris", "maçã", "pájaro
  // carpintero". A SPACE has no strokes — it is an advance only (see
  // glyphFor). The hyphen sits on the x-height midline; the apostrophe is one
  // short tick in the lowercase accent band; the cedilla is a mark stroke
  // (no guides) hanging from the c's lower terminal.
  ' ': [],
  '-': [line(36, 64, 64, 64, 3)],
  "'": [line(51, 26, 48, 37, 3)],
  '’': [line(51, 26, 48, 37, 3)],
  'ç': CORE.GLYPHS['c'].concat([Object.assign(pl(54, 84, 56, 88, 50, 92, 46, 90), { isMark: true })]),
  'Ç': CORE.GLYPHS['C'].concat([Object.assign(pl(56, 84, 58, 88, 52, 92, 48, 90), { isMark: true })]),

  // ae ligature (da/no). Built from the table's OWN `a` and `e`, mapped into
  // the two halves of the box, so both bowls keep the letterforms the type
  // panel ruled — an `a` on the left, not an `o` (that would be the different
  // letter oe). The a's right stem IS the junction the e attaches to, which is
  // why it lands exactly where the e begins.
  'æ': [
    xform(CORE.GLYPHS['a'][0], { sx: 0.947, dx: -14.4 }),   // bowl  -> x 14..50
    xform(CORE.GLYPHS['a'][1], { sx: 0.947, dx: -14.4 }),   // stem  -> x 50
    xform(CORE.GLYPHS['e'][0], { dx: 18 }),                  // e     -> x 50..86
  ],

  // Eszett (de). A lowercase-ONLY letter — no capital form exists, which is
  // exactly why the capitals page could never carry it.
  //
  // The topology is what separates it from a B, and the first attempt here got
  // it wrong: two arcs each closing back onto the stem rendered a legible B.
  // In a real eszett the contour meets the stem ONLY AT THE TOP; it arches
  // over, comes down the right, pinches to a WAIST out in the middle of the
  // letter (not against the stem), bulges out again, and ends in a FREE tail
  // short of the stem. One continuous stroke, as the hand draws it.
  'ß': [
    line(30, 14, 30, 84, 7),
    pl(30, 16, 38, 14, 45, 18, 47, 26, 45, 34, 40, 40,
       47, 44, 54, 52, 57, 63, 54, 75, 48, 82, 42, 84),
  ],

  // Sight Words Level Set (2026-09-30): sentence punctuation, so a whole
  // sentence can be traced. A dot is a short vertical tick (the diaeresis
  // convention above). ? and ! span cap height; the Spanish opening marks are
  // the same forms turned over, reaching into the descender.
  '.': [line(50, 79, 50, 84, 1)],
  ',': [line(52, 79, 48, 91, 2)],
  '!': [line(50, 16, 50, 64, 4), line(50, 79, 50, 84, 1)],
  '?': [pl(34, 28, 40, 19, 50, 16, 60, 19, 66, 28, 62, 38, 54, 45, 50, 52, 50, 64), line(50, 79, 50, 84, 1)],
  '¡': [line(50, 36, 50, 41, 1), line(50, 56, 50, 96, 4)],
  '¿': [line(50, 36, 50, 41, 1), pl(50, 52, 50, 62, 46, 68, 38, 74, 34, 82, 40, 90, 50, 94, 60, 91, 66, 84)],
};

/* ------------------------------------------------------------------ *
 * Resolution
 * ------------------------------------------------------------------ */
const _cache = new Map();

/**
 * Finnish letters (fi-defects, 2026-12-24): the national model in force since 1 August 2016 (Opetushallitus, drawn by Jarno
 * Lukkarila; the whole alphabet is shown in Yle 7-959939): l ends in a hook that tells it from the digit 1, q and z / Z carry
 * a crossbar, y is a u with the tail of the g, I is one stroke and J has no bar on top. Every other letter as in the table.
 * The language is that of the page being built (lib/colour-art.js); outside a page the table's own letters answer.
 * The tail of g, j, p, q and y goes 20 units below the line (12 in the table): on a small writing line the tail of y ran
 * into its bowl (fi-lit-1's measure, for every Finnish page since 2026-12-25).
 */
const FI_DEEP = 1.7, FI_TAILS = 'gjpqy';
const deep = (strokes) => strokes.map((pts) => pts.map((p) => ({ ...p, y: p.y > METRICS.base ? Math.round((METRICS.base + (p.y - METRICS.base) * FI_DEEP) * 100) / 100 : p.y })));
/** the lowest unit a lane must hold for this text: the table's descender line, or the deeper Finnish tail */
const lowestOf = (text) => (form() === 'fi' && [...String(text)].some((c) => FI_TAILS.includes(c)) ? METRICS.base + (METRICS.desc - METRICS.base) * FI_DEEP : METRICS.desc);
const FI_GLYPHS = {
  g: deep(CORE.GLYPHS.g),
  j: deep(CORE.GLYPHS.j),
  p: deep(CORE.GLYPHS.p),
  l: [pl(46, 14, 46, 24, 46, 34, 46, 44, 46, 54, 46, 64, 46, 74, 46.6, 77.6, 48.4, 81, 52, 83.4, 56, 84, 59.6, 83, 63, 81)],
  q: deep(CORE.GLYPHS.q.concat([line(60, 90, 77, 90, 2)])),
  y: deep([CORE.GLYPHS.u[0], CORE.GLYPHS.g[1].map((p) => ({ x: p.x + 2, y: p.y }))]),
  z: CORE.GLYPHS.z.concat([line(40, 64, 60, 64, 2)]),
  Z: CORE.GLYPHS.Z.concat([line(39, 50, 61, 50, 2)]),
  I: [CORE.GLYPHS.I[1]],
  J: [CORE.GLYPHS.J[1]],
};
/** 'fi' while a Finnish page is built, else '' */
const form = () => (String((require('../../lib/colour-art.js').ctxNow() || {}).loc || '') === 'fi' ? 'fi' : '');

function rawStrokes(ch) {
  if (FI_GLYPHS[ch] && form() === 'fi') return FI_GLYPHS[ch];
  if (NEW_GLYPHS[ch]) return NEW_GLYPHS[ch];
  if (CORE.GLYPHS[ch]) return CORE.GLYPHS[ch];
  const comp = COMPOSED[ch];
  if (!comp) {
    throw new Error('letter-strokes: no stroke data for "' + ch + '" (U+' +
      ch.codePointAt(0).toString(16).toUpperCase().padStart(4, '0') + ')');
  }
  const baseCh = comp[0], mark = comp[1];
  const baseRaw = CORE.GLYPHS[baseCh];
  if (!baseRaw) throw new Error('letter-strokes: composed base "' + baseCh + '" missing for "' + ch + '"');
  // an accent REPLACES the i/j tittle — never sits on top of it
  const base = baseRaw.filter(function (s) { return !isTittle(s); });
  const isLower = baseCh !== baseCh.toUpperCase();
  const bb = inkBBox(base);
  const cx = Math.round((bb.x0 + bb.x1) / 2 * 10) / 10;
  const marks = markStrokes(mark, cx,
    isLower ? METRICS.loMarkTop : METRICS.capMarkTop,
    isLower ? METRICS.loMarkH : METRICS.capMarkH);
  // tag the mark strokes: they are drawn dashed like any other stroke, but a
  // start dot is wider than an umlaut tick and its arrow would land on the
  // letter body, so the renderer suppresses guides on them
  marks.forEach(function (m) { m.isMark = true; });
  return base.concat(marks);
}

/**
 * One glyph, ready to render.
 * @returns {{ ch, strokes: Array<{d, angle}>, ink: {x0,x1,y0,y1}, adv: number }}
 */
function glyphFor(ch) {
  const key = FI_GLYPHS[ch] ? ch + form() : ch;
  if (_cache.has(key)) return _cache.get(key);
  const raw = rawStrokes(ch);
  // a stroke-less glyph (space) is a pure advance: 34 units, no ink
  const ink = raw.length ? inkBBox(raw) : { x0: 0, x1: 20, y0: METRICS.base, y1: METRICS.base };
  const g = {
    ch,
    strokes: raw.map(function (pts) {
      return { d: splinePath(pts), angle: angleOf(pts), mark: !!pts.isMark };
    }),
    ink,
    adv: Math.max(ink.x1 - ink.x0, MIN_INK) + 2 * SIDEBEARING,
    // the ink below the baseline: a descender that hooks LEFT of the letter's body (j) is laid out by its body (textGlyphs)
    hook: hookOf(raw),
  };
  _cache.set(key, g);
  return g;
}

/**
 * A glyph's ink on and above the baseline (its BODY) and below it (its descender), or null when the descender does
 * not reach left of the body by more than HOOK_MIN units (y, ø lean 1-2 units: not a hook).
 */
const HOOK_MIN = 4;
function hookOf(raw) {
  const pts = [];
  for (const s of raw) for (const p of s) pts.push(p);
  const above = pts.filter((p) => p.y <= METRICS.base + 1), below = pts.filter((p) => p.y > METRICS.base + 1);
  if (!above.length || !below.length) return null;
  const body = bboxOf(above), low = bboxOf(below);
  return body.x0 - low.x0 >= HOOK_MIN ? { bodyX0: body.x0, lowX0: low.x0, lowX1: low.x1 } : null;
}

/**
 * Lay a string out left to right. Each glyph is placed by its INK-LEFT edge,
 * not by its box (f, t overhang). A letter whose descender hooks LEFT of its
 * body (j: the hook starts 26 units left of the stem) is placed by its BODY
 * after the first letter: the hook tucks under the previous letter, as in
 * handwriting. Placed by its whole ink, the body stood a hook's width away
 * from the letter before it ("vi jf", "nel jä" — read 2026-11-02). The hook
 * never comes closer than a sidebearing to the previous letter's own
 * descender.
 * @returns {{ items: Array<{ch, strokes, x, ink, adv}>, width: number }}
 *   `x` is the translate to apply to that glyph's own coordinates.
 */
function textGlyphs(text) {
  const items = [];
  let pen = 0, prevLowRight = -Infinity;
  for (const ch of String(text)) {
    const g = glyphFor(ch);
    const tuck = !!(g.hook && items.length);
    const x = tuck ? Math.max(pen + SIDEBEARING - g.hook.bodyX0, prevLowRight + SIDEBEARING - g.hook.lowX0) : pen + SIDEBEARING - g.ink.x0;
    items.push({
      ch,
      strokes: g.strokes,
      x: Math.round(x * 100) / 100,
      ink: g.ink,
      adv: g.adv,
    });
    // the next letter starts a sidebearing after this one's ink (a tucked letter's advance counts from where it was placed)
    if (tuck) pen = x + g.ink.x0 + g.adv - SIDEBEARING; else pen += g.adv;
    const low = g.hook || lowOf(g);
    prevLowRight = low ? x + low.lowX1 : -Infinity;
  }
  return { items, width: pen };
}

/** the right edge of a glyph's ink below the baseline (any descender), for the next letter's hook */
const _low = new Map();
function lowOf(g) {
  const key = FI_GLYPHS[g.ch] ? g.ch + form() : g.ch;
  if (_low.has(key)) return _low.get(key);
  const pts = [];
  for (const s of rawStrokes(g.ch)) for (const p of s) if (p.y > METRICS.base + 1) pts.push(p);
  const r = pts.length ? { lowX1: bboxOf(pts).x1 } : null;
  _low.set(key, r);
  return r;
}

module.exports = {
  METRICS, BOX, SIDEBEARING, MIN_INK,
  COMPOSED, NEW_GLYPHS, FI_GLYPHS, form, lowestOf,
  glyphFor, textGlyphs, splinePath, angleOf, inkBBox, bboxOf, isTittle,
  CORE_GLYPHS: CORE.GLYPHS,
};
