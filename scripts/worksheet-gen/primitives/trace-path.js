/**
 * trace-path — the tracing-family engine (pre-writing strokes, digit tracing,
 * letter/word outline tracing, school handwriting lines).
 *
 * Conventions (design-panel locked):
 *  - The MODEL rendering is solid teal; TRACE renderings are dashed grid-gray.
 *  - Dashed stroke width never below 2.5px; dash pattern ~7 5 so a 5-year-old's
 *    pencil has something to follow.
 *  - Every trace path carries a coral START DOT and a small arrowhead showing
 *    the stroke direction (the universal start-here convention).
 *  - School-lines trio: solid baseline, dotted midline, solid topline.
 *
 * All emitters return SVG strings (or {svg,...}) and consume only _tokens
 * colors, so the QA palette lint holds.
 */
'use strict';
const tokens = require('./_tokens.js');
const { el, svgRoot, line } = require('./_svg.js');
const letterStrokes = require('../data/tracing/letter-strokes.js');

const DASH = '7 5';
const MIN_TRACE_W = 2.5;

/* ------------------------------------------------------------------ *
 * Pre-writing stroke path generators.
 * Each returns an SVG path `d` spanning x:[0,w] around a vertical center
 * cy, plus the start-direction angle (deg) for the arrowhead.
 * ------------------------------------------------------------------ */

function straight({ w, cy }) {
  return { d: `M 0 ${cy} L ${w} ${cy}`, startAngle: 0 };
}

function zigzag({ w, cy, amp, n }) {
  const seg = w / n;
  let d = `M 0 ${cy + amp}`;
  for (let i = 1; i <= n; i++) {
    const y = i % 2 === 1 ? cy - amp : cy + amp;
    d += ` L ${(i * seg).toFixed(1)} ${y}`;
  }
  const startAngle = -Math.atan2(2 * amp, seg) * 180 / Math.PI;
  return { d, startAngle };
}

function wave({ w, cy, amp, n }) {
  const seg = w / n;
  let d = `M 0 ${cy}`;
  for (let i = 0; i < n; i++) {
    const x0 = i * seg;
    const dir = i % 2 === 0 ? -1 : 1; // first hump rises
    d += ` Q ${(x0 + seg / 2).toFixed(1)} ${(cy + dir * amp * 2).toFixed(1)} ${(x0 + seg).toFixed(1)} ${cy}`;
  }
  return { d, startAngle: -45 };
}

/** Repeated semicircle arcs sitting ON the center line (rainbow bumps). */
function bumps({ w, cy, amp, n, down }) {
  const seg = w / n;
  const sweep = down ? 0 : 1;
  let d = `M 0 ${cy}`;
  for (let i = 0; i < n; i++) {
    d += ` A ${(seg / 2).toFixed(1)} ${amp.toFixed(1)} 0 0 ${sweep} ${((i + 1) * seg).toFixed(1)} ${cy}`;
  }
  return { d, startAngle: down ? 60 : -60 };
}

/** Cursive e-loops marching across the lane. */
function loops({ w, cy, amp, n }) {
  const seg = w / (n + 0.5);
  let d = `M 0 ${cy + amp * 0.55}`;
  for (let i = 0; i < n; i++) {
    const x0 = i * seg;
    // rise forward, curl back over the top, exit forward under the line
    d += ` C ${(x0 + seg * 0.85).toFixed(1)} ${(cy - amp).toFixed(1)}` +
         ` ${(x0 - seg * 0.35).toFixed(1)} ${(cy - amp).toFixed(1)}` +
         ` ${(x0 + seg * 0.5).toFixed(1)} ${(cy + amp * 0.55).toFixed(1)}`;
  }
  d += ` L ${w} ${cy + amp * 0.55}`;
  return { d, startAngle: -55 };
}

/** Square-wave crenellation (castle walls). */
function castle({ w, cy, amp, n }) {
  const seg = w / (2 * n);
  let d = `M 0 ${cy + amp}`;
  for (let i = 0; i < n; i++) {
    const x0 = 2 * i * seg;
    d += ` L ${x0.toFixed(1)} ${cy - amp} L ${(x0 + seg).toFixed(1)} ${cy - amp}` +
         ` L ${(x0 + seg).toFixed(1)} ${cy + amp} L ${(x0 + 2 * seg).toFixed(1)} ${cy + amp}`;
  }
  return { d, startAngle: -90 };
}

/** Tall grass blades: up-down spikes with rounded tops (mountains). */
function mountains({ w, cy, amp, n }) {
  const seg = w / n;
  let d = `M 0 ${cy + amp}`;
  for (let i = 0; i < n; i++) {
    const x0 = i * seg;
    d += ` Q ${(x0 + seg / 2).toFixed(1)} ${(cy - amp * 1.6).toFixed(1)} ${(x0 + seg).toFixed(1)} ${cy + amp}`;
  }
  return { d, startAngle: -70 };
}

/** Inward-winding spirals (Schwungübungen Spiralen). Semicircle arcs of
 * shrinking radius chained on the center line; pencil lifts between spirals
 * (subpath M jumps) are intentional — each spiral is its own little journey. */
function spiral({ w, cy, amp, n }) {
  const k = Math.max(2, Math.round((n || 4) / 2)); // spirals across the lane
  const cellW = w / k;
  const r0 = Math.min(amp * 1.15, cellW * 0.42);
  const q = 0.55; // radius shrink per half-turn
  let d = '';
  for (let i = 0; i < k; i++) {
    const cx = (i + 0.5) * cellW;
    const r = [r0, r0 * q, r0 * q * q, r0 * q * q * q];
    // alternating semicircles sharing endpoints on the center line, winding in:
    // (cx-r0)→(cx+r0) over the top, →(cx-r1) under, →(cx+r2) over, →(cx-r3) under
    const px = [cx - r[0], cx + r[0], cx - r[1], cx + r[2], cx - r[3]];
    d += `${d ? ' ' : ''}M ${px[0].toFixed(1)} ${cy}`;
    for (let a = 0; a < 4; a++) {
      const radius = Math.abs(px[a + 1] - px[a]) / 2;
      d += ` A ${radius.toFixed(1)} ${radius.toFixed(1)} 0 0 1 ${px[a + 1].toFixed(1)} ${cy}`;
    }
  }
  return { d, startAngle: -90 };
}

/** Lying eights (liegende Acht / infinity loops) marching across the lane. */
function eight({ w, cy, amp, n }) {
  const k = Math.max(2, Math.round((n || 4) / 2));
  const cellW = w / k;
  const rx = cellW * 0.46;
  let d = '';
  for (let i = 0; i < k; i++) {
    const cx = (i + 0.5) * cellW;
    d += `${d ? ' ' : ''}M ${cx.toFixed(1)} ${cy}` +
      ` C ${(cx + rx).toFixed(1)} ${(cy - amp * 1.5).toFixed(1)} ${(cx + rx).toFixed(1)} ${(cy + amp * 1.5).toFixed(1)} ${cx.toFixed(1)} ${cy}` +
      ` C ${(cx - rx).toFixed(1)} ${(cy - amp * 1.5).toFixed(1)} ${(cx - rx).toFixed(1)} ${(cy + amp * 1.5).toFixed(1)} ${cx.toFixed(1)} ${cy}`;
  }
  return { d, startAngle: -50 };
}

/* Level Set 2026-09-29 (K-385 / K-386): rows of SHORT SEPARATE strokes and small closed shapes — the
 * pre-writing marks the horizontal library lacks (| + / \ X, circle, square, triangle, diamond), in
 * developmental order. One subpath per mark (a pencil lift between marks); every mark starts at its TOP
 * and the start arrow points the way the first mark is drawn. `n` sets the marks per repetition. */
function marks(w, n) {
  const k = n >= 4 ? 3 : 2;
  const cellW = w / k;
  return { k, cellW, cx: (i) => (i + 0.5) * cellW };
}
function rain({ w, cy, amp, n }) {
  const { k, cx } = marks(w, n);
  let d = '';
  for (let i = 0; i < k; i++) d += `${d ? ' ' : ''}M ${cx(i).toFixed(1)} ${cy - amp} L ${cx(i).toFixed(1)} ${cy + amp}`;
  return { d, startAngle: 90 };
}
function plus({ w, cy, amp, n }) {
  const { k, cellW, cx } = marks(w, n);
  const s = Math.min(amp, cellW * 0.36);
  let d = '';
  for (let i = 0; i < k; i++) {
    const x = cx(i);
    d += `${d ? ' ' : ''}M ${x.toFixed(1)} ${cy - amp} L ${x.toFixed(1)} ${cy + amp} M ${(x - s).toFixed(1)} ${cy} L ${(x + s).toFixed(1)} ${cy}`;
  }
  // the SECOND stroke's start (the across line, from the left) — marked too, so the child knows where it begins
  return { d, startAngle: 90, second: { x: cx(0) - s, y: cy, angle: 0 } };
}
function slash({ w, cy, amp, n }) {   // "/" drawn from the top down: top-right to bottom-left
  const { k, cellW, cx } = marks(w, n);
  const s = Math.min(amp * 0.7, cellW * 0.3);
  let d = '';
  for (let i = 0; i < k; i++) d += `${d ? ' ' : ''}M ${(cx(i) + s).toFixed(1)} ${cy - amp} L ${(cx(i) - s).toFixed(1)} ${cy + amp}`;
  return { d, startAngle: Math.atan2(2 * amp, -2 * s) * 180 / Math.PI };
}
function backslash({ w, cy, amp, n }) {   // "\" drawn from the top down: top-left to bottom-right
  const { k, cellW, cx } = marks(w, n);
  const s = Math.min(amp * 0.7, cellW * 0.3);
  let d = '';
  for (let i = 0; i < k; i++) d += `${d ? ' ' : ''}M ${(cx(i) - s).toFixed(1)} ${cy - amp} L ${(cx(i) + s).toFixed(1)} ${cy + amp}`;
  return { d, startAngle: Math.atan2(2 * amp, 2 * s) * 180 / Math.PI };
}
function cross({ w, cy, amp, n }) {   // "X": the "\" first, then the "/", both from the top
  const { k, cellW, cx } = marks(w, n);
  const s = Math.min(amp * 0.8, cellW * 0.34);
  let d = '';
  for (let i = 0; i < k; i++) {
    const x = cx(i);
    d += `${d ? ' ' : ''}M ${(x - s).toFixed(1)} ${cy - amp} L ${(x + s).toFixed(1)} ${cy + amp} M ${(x + s).toFixed(1)} ${cy - amp} L ${(x - s).toFixed(1)} ${cy + amp}`;
  }
  return { d, startAngle: Math.atan2(2 * amp, 2 * s) * 180 / Math.PI, second: { x: cx(0) + s, y: cy - amp, angle: Math.atan2(2 * amp, -2 * s) * 180 / Math.PI } };
}
function circles({ w, cy, amp, n }) {   // start at the top and go round to the left (anticlockwise), as schools teach
  const { k, cellW, cx } = marks(w, n);
  const r = Math.min(amp, cellW * 0.4);
  let d = '';
  for (let i = 0; i < k; i++) {
    const x = cx(i).toFixed(1);
    d += `${d ? ' ' : ''}M ${x} ${(cy - r).toFixed(1)} A ${r.toFixed(1)} ${r.toFixed(1)} 0 1 0 ${x} ${(cy + r).toFixed(1)} A ${r.toFixed(1)} ${r.toFixed(1)} 0 1 0 ${x} ${(cy - r).toFixed(1)}`;
  }
  return { d, startAngle: 180 };
}
function squares({ w, cy, amp, n }) {   // top-left corner, down, across, up, back
  const { k, cellW, cx } = marks(w, n);
  const s = Math.min(amp, cellW * 0.38);
  let d = '';
  for (let i = 0; i < k; i++) {
    const x0 = (cx(i) - s).toFixed(1), x1 = (cx(i) + s).toFixed(1), y0 = (cy - s).toFixed(1), y1 = (cy + s).toFixed(1);
    d += `${d ? ' ' : ''}M ${x0} ${y0} L ${x0} ${y1} L ${x1} ${y1} L ${x1} ${y0} Z`;
  }
  return { d, startAngle: 90 };
}
function triangles({ w, cy, amp, n }) {   // the top point, down to the left, across, back up
  const { k, cellW, cx } = marks(w, n);
  const s = Math.min(amp * 1.1, cellW * 0.42);
  let d = '';
  for (let i = 0; i < k; i++) {
    const x = cx(i);
    d += `${d ? ' ' : ''}M ${x.toFixed(1)} ${cy - amp} L ${(x - s).toFixed(1)} ${cy + amp} L ${(x + s).toFixed(1)} ${cy + amp} Z`;
  }
  return { d, startAngle: Math.atan2(2 * amp, -s) * 180 / Math.PI };
}
function diamonds({ w, cy, amp, n }) {   // the top point, down to the left, to the bottom, up to the right, back
  const { k, cellW, cx } = marks(w, n);
  const s = Math.min(amp * 0.75, cellW * 0.34);
  let d = '';
  for (let i = 0; i < k; i++) {
    const x = cx(i);
    d += `${d ? ' ' : ''}M ${x.toFixed(1)} ${cy - amp} L ${(x - s).toFixed(1)} ${cy} L ${x.toFixed(1)} ${cy + amp} L ${(x + s).toFixed(1)} ${cy} Z`;
  }
  return { d, startAngle: Math.atan2(amp, -s) * 180 / Math.PI };
}

/** The stroke library keyed by difficulty progression. */
const STROKES = {
  line: straight,
  zigzag,
  wave,
  bumps,
  cups: (o) => bumps({ ...o, down: true }),
  mountains,
  castle,
  loops,
  spiral,
  eight,
  // Level Set 2026-09-29 (new pages only)
  rain, plus, slash, backslash, cross, circles, squares, triangles, diamonds,
};

/* ------------------------------------------------------------------ *
 * Rendering
 * ------------------------------------------------------------------ */

function arrowHead({ x, y, angleDeg, size = 9, color }) {
  const a = angleDeg * Math.PI / 180;
  const p = (dx, dy) => {
    // rotate (dx,dy) by angle, translate to (x,y)
    const rx = dx * Math.cos(a) - dy * Math.sin(a);
    const ry = dx * Math.sin(a) + dy * Math.cos(a);
    return `${(x + rx).toFixed(1)},${(y + ry).toFixed(1)}`;
  };
  return el('polygon', {
    points: `${p(size, 0)} ${p(-size * 0.4, size * 0.55)} ${p(-size * 0.4, -size * 0.55)}`,
    fill: color || tokens.color.coral,
  });
}

/**
 * Render one path as either the solid model or a dashed trace target.
 * opts: { d, mode:'model'|'trace', strokeW, startX, startY, startAngle, dot, arrow }
 */
function renderPath({ d, mode, strokeW, startX, startY, startAngle, dot = true, arrow = true, guideScale = 1, dashScale = 1 }) {
  const isModel = mode === 'model';
  const parts = [el('path', {
    d,
    fill: 'none',
    stroke: isModel ? tokens.color.teal : tokens.color.grid,
    'stroke-width': Math.max(strokeW || 3, (isModel ? 3 : MIN_TRACE_W) * dashScale),
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    'stroke-dasharray': isModel ? undefined : `${7 * dashScale} ${5 * dashScale}`,
  })];
  if (!isModel && dot && startX != null) {
    parts.push(el('circle', { cx: startX, cy: startY, r: 5 * guideScale, fill: tokens.color.coral }));
    if (arrow && startAngle != null) {
      const a = startAngle * Math.PI / 180;
      parts.push(arrowHead({
        x: startX + Math.cos(a) * 14 * guideScale, y: startY + Math.sin(a) * 14 * guideScale,
        angleDeg: startAngle, size: 9 * guideScale,
      }));
    }
  }
  return parts.join('');
}

/**
 * A full pre-writing lane: one solid model repetition + dashed repetitions.
 * { stroke: key of STROKES, w, h, reps, amp, n } → { svg, width, height }
 */
function strokeLane({ stroke, w, h, reps = 4, amp, n, modes }) {
  if (modes) return fadedStrokeLane({ stroke, w, h, amp, n, modes });
  const gen = STROKES[stroke];
  if (!gen) throw new Error(`trace-path: unknown stroke ${stroke}`);
  const cy = h / 2;
  const segW = w / reps;
  const innerW = segW - 14;
  const a = amp || Math.min(h * 0.28, 26);
  // loops need room for the curl — more than 3 per ~130px segment squashes
  // the arcs into illegible spikes (seen at the K-246 render review)
  const nEff = stroke === 'loops' ? Math.min(3, n || 4) : (n || 4);
  const parts = [];
  for (let i = 0; i < reps; i++) {
    const { d, startAngle } = gen({ w: innerW, cy, amp: a, n: nEff });
    const mode = i === 0 ? 'model' : 'trace';
    // find path start point: all generators start at x=0 with a known y —
    // parse it from the d string's "M x y".
    const m = d.match(/^M\s*([\d.-]+)\s+([\d.-]+)/);
    const sx = parseFloat(m[1]), sy = parseFloat(m[2]);
    parts.push(el('g', { transform: `translate(${(i * segW + 7).toFixed(1)} 0)` },
      renderPath({ d, mode, startX: sx, startY: sy, startAngle, dot: i === 1, arrow: i === 1 })));
  }
  return {
    svg: svgRoot({ width: w, height: h, label: `tracing stroke: ${stroke}` }, parts.join(''),
      { 'data-lcs-prim': 'trace-stroke', 'data-lcs-stroke': stroke, 'data-lcs-reps': reps }),
    width: w, height: h,
  };
}

/**
 * Level Set 2026-09-29 — the FADING lane (the level audit's recipe: "levels = fading the trace").
 * `modes` = one entry per repetition: 'model' (solid teal), 'trace' (dashed, with its OWN start dot +
 * arrow) or 'dot' (ONLY the start dot + arrow — the child draws the stroke alone). Only new pages pass
 * `modes`; the published lane above is untouched. Every repetition stamps data-lcs-rep-mode.
 */
function fadedStrokeLane({ stroke, w, h, amp, n, modes }) {
  const gen = STROKES[stroke];
  if (!gen) throw new Error(`trace-path: unknown stroke ${stroke}`);
  const reps = modes.length;
  const cy = h / 2;
  const segW = w / reps;
  const innerW = segW - 14;
  const a = amp || Math.min(h * 0.28, 26);
  // loops need ~60px each: 3 on a short repetition (as the published lane), more on a long single path (K-387)
  const nEff = stroke === 'loops' ? Math.min(Math.max(3, Math.floor(innerW / 60)), n || 4) : (n || 4);
  const parts = [];
  modes.forEach((mode, i) => {
    if (!['model', 'trace', 'dot'].includes(mode)) throw new Error(`trace-path: unknown rep mode ${mode}`);
    const { d, startAngle } = gen({ w: innerW, cy, amp: a, n: nEff });
    const m = d.match(/^M\s*([\d.-]+)\s+([\d.-]+)/);
    const sx = parseFloat(m[1]), sy = parseFloat(m[2]);
    let inner;
    if (mode === 'dot') {
      // renderPath draws the dot + arrow only for a trace; take them from it and drop the path
      inner = renderPath({ d, mode: 'trace', startX: sx, startY: sy, startAngle, dot: true, arrow: true }).replace(/^<path[^>]*\/>|^<path[^>]*><\/path>/, '');
    } else {
      inner = renderPath({ d, mode, startX: sx, startY: sy, startAngle, dot: mode === 'trace', arrow: mode === 'trace' });
    }
    const g2 = gen({ w: innerW, cy, amp: a, n: nEff }).second;
    if (g2 && mode !== 'model') {
      const an = g2.angle * Math.PI / 180;
      inner += el('circle', { cx: g2.x, cy: g2.y, r: 3.5, fill: tokens.color.coral, 'data-lcs-second-start': '1' }) +
        arrowHead({ x: g2.x + Math.cos(an) * 11, y: g2.y + Math.sin(an) * 11, angleDeg: g2.angle, size: 7 });
    }
    parts.push(el('g', { transform: `translate(${(i * segW + 7).toFixed(1)} 0)`, 'data-lcs-rep-mode': mode }, inner));
  });
  return {
    svg: svgRoot({ width: w, height: h, label: `tracing stroke: ${stroke}` }, parts.join(''),
      { 'data-lcs-prim': 'trace-stroke', 'data-lcs-stroke': stroke, 'data-lcs-reps': reps, 'data-lcs-modes': modes.join(',') }),
    width: w, height: h,
  };
}

/* ------------------------------------------------------------------ *
 * School lines (solid baseline, dotted midline, solid topline).
 * Drawn INSIDE a glyph area of height h: topline at yTop, midline halfway,
 * baseline at yBase. Descender space below baseline is the caller's concern.
 * ------------------------------------------------------------------ */
function schoolLines({ w, yTop, yBase, strokeColor, yMid: yMidIn }) {
  const c = strokeColor || tokens.color.grid;
  // The dotted midline is the X-HEIGHT line, which is only the arithmetic
  // midpoint by coincidence. Digits and pre-writing strokes have no x-height
  // and keep the midpoint; letter/word lanes pass the real one, or every
  // lowercase word floats off its own guide (letter-strokes.js METRICS.xTop).
  const yMid = yMidIn != null ? yMidIn : (yTop + yBase) / 2;
  return [
    line({ x1: 0, y1: yTop, x2: w, y2: yTop, strokeColor: c, strokeWidth: 1.5 }),
    line({ x1: 0, y1: yMid, x2: w, y2: yMid, strokeColor: c, strokeWidth: 1, dash: '3 5' }),
    line({ x1: 0, y1: yBase, x2: w, y2: yBase, strokeColor: c, strokeWidth: 1.5 }),
  ].join('');
}

/**
 * Hollow/dashed glyph tracing via stroked text (capitals + digits + words).
 * The glyph is rendered as SVG text with fill:none + dashed stroke — the
 * classic hollow-letter tracing look. First repetition can be a solid model.
 * { text, w, h, glyphH, reps, lines:true } → { svg }
 * Glyphs sit on school lines: cap height = yBase - yTop = glyphH.
 */
function glyphLane({ text, w, h, glyphH, reps = 3, lines: withLines = true, model = true, font, emptyLast = false }) {
  const yBase = h * 0.82;
  const yTop = yBase - glyphH;
  const parts = [];
  if (withLines) parts.push(schoolLines({ w, yTop, yBase }));
  const fam = font || tokens.font.display;
  const fs = Math.round(glyphH * 1.38); // Baloo cap-height ≈ 0.72em
  const segW = w / reps;
  for (let i = 0; i < reps; i++) {
    // emptyLast: the final slot stays BLANK on the school lines — the honest
    // "now write it yourself" spot the instruction promises (pt-panel finding)
    if (emptyLast && i === reps - 1) continue;
    const isModel = model && i === 0;
    parts.push(el('text', {
      x: (i + 0.5) * segW,
      y: yBase,
      'font-family': fam,
      'font-size': fs,
      'font-weight': 700,
      'text-anchor': 'middle',
      fill: isModel ? tokens.color.teal : 'none',
      stroke: isModel ? 'none' : tokens.color.grid,
      'stroke-width': isModel ? undefined : 1.6,
      'stroke-dasharray': isModel ? undefined : '5 4',
      'data-lcs-glyph': text,
    }, escText(text)));
  }
  return {
    svg: svgRoot({ width: w, height: h, label: `trace: ${text}` }, parts.join(''),
      { 'data-lcs-prim': 'trace-glyph', 'data-lcs-text': text,
        'data-lcs-reps': emptyLast ? reps - 1 : reps, // DRAWN glyph count
        ...(emptyLast ? { 'data-lcs-empty-slot': '1' } : {}) }),
    width: w, height: h,
  };
}

/**
 * Stroke-glyph lane: renders a hand-authored centerline glyph (digit) from a
 * stroke array (see data/tracing/digit-strokes.js) — one solid teal model,
 * then dashed repetitions. The FIRST dashed repetition carries the coral
 * start dot + arrowhead per stroke (and small order badges when >1 stroke).
 * { strokes, box:{w,h}, w, h, glyphH, reps } → { svg }
 */
function strokeGlyphLane({ strokes, box, w, h, glyphH, reps = 4, label: lbl, emptyLast = false }) {
  const scale = glyphH / box.h;
  const gW = box.w * scale;
  // compact lanes (10-digit ladder) keep only the start dot — full arrows +
  // stroke-order badges at this size overlap the glyph and read as clutter
  const fullGuides = glyphH >= 80;
  const yBase = h * 0.86;
  const yTop = yBase - glyphH;
  const parts = [schoolLines({ w, yTop, yBase })];
  const segW = w / reps;
  const badgeJobs = [];
  for (let i = 0; i < reps; i++) {
    // emptyLast: the final slot stays BLANK on the school lines — the honest
    // "now write it yourself" spot (glyphLane convention, nt20-VAR K-251)
    if (emptyLast && i === reps - 1) continue;
    const isModel = i === 0;
    const showGuides = i === 1; // start dot (+ arrows when large) on the first trace rep
    const gx = (i + 0.5) * segW - gW / 2;
    const inv = 1 / scale; // compensate the group scale so display sizes hold
    const inner = strokes.map((s, si) => {
      const m = s.d.match(/^M\s*([\d.-]+)\s+([\d.-]+)/);
      const sx = parseFloat(m[1]), sy = parseFloat(m[2]);
      let g = renderPath({
        d: s.d, mode: isModel ? 'model' : 'trace', strokeW: 3.4 * inv,
        startX: sx, startY: sy, startAngle: s.angle,
        // arrows at EVERY size (the instruction promises them — critic
        // finding); compact lanes shrink them; only order BADGES stay
        // large-lane-only (they were the clutter)
        dot: showGuides, arrow: showGuides, guideScale: inv * (fullGuides ? 1 : 0.72), dashScale: inv,
      });
      // 2026-10-13: badges were drawn at a FIXED offset (16 left, 11 up) of the start dot — 4, 5 and 9 start
      // both strokes at (nearly) the same point, so badge 2 sat on top of badge 1 and the child never saw
      // which stroke comes first. They are now placed in display space by placeBadge (the letter placer).
      if (showGuides && fullGuides && strokes.length > 1) badgeJobs.push({ gx, s, si });
      return g;
    }).join('');
    parts.push(el('g', { transform: `translate(${gx.toFixed(1)} ${yTop.toFixed(1)}) scale(${scale.toFixed(4)})` }, inner));
  }
  if (badgeJobs.length) parts.push(digitBadges(badgeJobs.map(({ gx, s, si }) => ({ x0: gx, y0: yTop, scale, strokes, s, n: si + 1, dotR: 5, arrowD: 14, arrowSz: 9 })), { w, h }));
  return {
    svg: svgRoot({ width: w, height: h, label: lbl || 'trace glyph' }, parts.join(''),
      { 'data-lcs-prim': 'trace-digit', 'data-lcs-reps': emptyLast ? reps - 1 : reps,
        'data-lcs-strokes': strokes.length,
        ...(emptyLast ? { 'data-lcs-empty-slot': '1' } : {}) }),
    width: w, height: h,
  };
}

/**
 * Stroke-order badges for ONE digit glyph, placed in display space by placeBadge (2026-10-13; the fixed
 * offset buried badge 1 under badge 2 on 4, 5 and 9). jobs: { x0, y0, scale, strokes (the glyph), s (this
 * stroke), n, dotR, arrowD, arrowSz } — x0/y0 = the glyph group's translate. Returns svg markup.
 */
function digitBadges(jobs, box, extra = {}) {
  if (!jobs.length) return '';
  const { x0, y0, scale, strokes } = jobs[0];
  const at = (gx, gy) => ({ x: x0 + gx * scale, y: y0 + gy * scale });
  // extra.ink / extra.obstacles: the OTHER glyph of a 10-20 slot (14: the 4's badge must clear the 1 beside it)
  const ink = [...strokes.flatMap((st) => samplePath(st.d, at)), ...(extra.ink || [])];
  const xs = ink.map((q) => q.x), ys = ink.map((q) => q.y);
  const centre = { x: (Math.min(...xs) + Math.max(...xs)) / 2, y: (Math.min(...ys) + Math.max(...ys)) / 2 };
  const obstacles = [...(extra.obstacles || [])];
  const arrows = jobs.map((j) => {
    const m = j.s.d.match(/^M\s*([\d.-]+)\s+([\d.-]+)/);
    const d = at(+m[1], +m[2]);
    const a = j.s.angle * Math.PI / 180;
    const ax = d.x + Math.cos(a) * j.arrowD, ay = d.y + Math.sin(a) * j.arrowD;
    const tri = [[j.arrowSz, 0], [-j.arrowSz * 0.4, j.arrowSz * 0.55], [-j.arrowSz * 0.4, -j.arrowSz * 0.55]]
      .map(([u, v]) => [ax + u * Math.cos(a) - v * Math.sin(a), ay + u * Math.sin(a) + v * Math.cos(a)]);
    obstacles.push({ x: d.x, y: d.y, r: j.dotR, box: { x0: d.x - j.dotR, x1: d.x + j.dotR, y0: d.y - j.dotR, y1: d.y + j.dotR } },
      { x: ax, y: ay, r: j.arrowSz, box: { x0: Math.min(...tri.map((q) => q[0])), x1: Math.max(...tri.map((q) => q[0])), y0: Math.min(...tri.map((q) => q[1])), y1: Math.max(...tri.map((q) => q[1])) } });
    return { x: ax, y: ay };
  });
  const placed = [];
  return jobs.map((j, k) => {
    const others = arrows.filter((_, q) => q !== k);
    const b = placeBadge(arrows[k].x, arrows[k].y, j.s.angle, placed, { box: { w: box.w, h: box.h }, obstacles, ink, centre, own: arrows[k], others });
    placed.push(b);
    return el('circle', { cx: b.x.toFixed(1), cy: b.y.toFixed(1), r: BADGE_R, fill: tokens.color.white, stroke: tokens.color.coral, 'stroke-width': 1.5, 'data-lcs-badge': String(j.n) }) +
      el('text', { x: b.x.toFixed(1), y: b.y.toFixed(1), 'font-family': tokens.font.display, 'font-size': 11, 'font-weight': 700, fill: tokens.color.coral, 'text-anchor': 'middle', 'dominant-baseline': 'central' }, String(j.n));
  }).join('');
}

/**
 * Level Set 2026-10-13 — the FADING number lane (the level audit's recipe for number tracing:
 * "dashed > dot-only > blank on the same lanes"). One lane = one number (1 glyph, or 2 for 10-20).
 * `modes` = one entry per slot: 'model' (solid teal), 'trace' (dashed, its OWN start dot + arrow per stroke),
 * 'dash' (dashed, no guides), 'dot' (ONLY the start dots — the child writes the number alone from there) or 'empty' (blank school lines).
 * 'poster' (makers 2026-11-02, the number formation poster K-518): the solid model WITH its start dots, arrows and stroke-order
 * badges — a wall chart shows how a number is written, there is nothing to trace.
 * Stroke-order badges (badges:true, big lanes) on the first 'trace' slot only. Guides are drawn in display
 * space outside the rep groups; every rep group stamps data-lcs-rep-mode and every guide data-lcs-rep.
 * Published pages never call this (they use strokeGlyphLane / strokeGlyphPairLane).
 */
function digitFadeLane({ glyphs, box, w, h, glyphH, modes, badges = false, label: lbl, number }) {
  const scale = glyphH / box.h;
  // glyphs are spaced by their INK, not their 100-unit boxes: a 1 sits in the middle of its box, so box spacing
  // printed 13 as "1  3" (read 2026-10-13). offs[k] = where glyph k's box starts, relative to the slot's ink start.
  const inkX = glyphs.map((strokes) => {
    const xs = strokes.flatMap((s) => samplePath(s.d, (x) => ({ x }))).map((q) => q.x);
    return [Math.min(...xs), Math.max(...xs)];
  });
  const gap = Math.max(6, glyphH * 0.14);
  const offs = [];
  let cursor = 0;
  inkX.forEach(([a, b], k) => { offs.push(cursor - a * scale); cursor += (b - a) * scale + (k < glyphs.length - 1 ? gap : 0); });
  const totalW = cursor;
  const yBase = h * 0.86;
  const yTop = yBase - glyphH;
  const big = glyphH >= 80;
  // a poster's guides grow with its numeral (a wall chart is read from across the room); every other lane as before
  const P = modes.includes('poster') ? Math.max(1, glyphH / 110) : 1;
  const dotR = (big ? 5 : 4) * P, arrowD = (big ? 16 : 12) * P, arrowSz = (big ? 9 : 6.5) * P;
  const segW = w / modes.length;
  if (totalW > segW - 8) throw new Error(`digitFadeLane: ${number} does not fit ${modes.length} slots (${totalW.toFixed(0)} > ${(segW - 8).toFixed(0)})`);
  const inv = 1 / scale;
  const parts = [schoolLines({ w, yTop, yBase })];
  const guides = [];
  const firstTrace = modes.findIndex((m) => m === 'trace' || m === 'poster');
  modes.forEach((mode, i) => {
    if (!['model', 'trace', 'dash', 'dot', 'empty', 'poster'].includes(mode)) throw new Error(`digitFadeLane: unknown mode ${mode}`);
    if (mode === 'empty') return;
    const x0 = (i + 0.5) * segW - totalW / 2;
    const inner = glyphs.map((strokes, gi) => {
      const gx = x0 + offs[gi];
      if (mode === 'trace' || mode === 'dot' || mode === 'poster') {
        const seen = [];
        strokes.forEach((s) => {
          const m = s.d.match(/^M\s*([\d.-]+)\s+([\d.-]+)/);
          const dx = gx + +m[1] * scale, dy = yTop + +m[2] * scale;
          // starts closer than a dot's width share ONE dot (4: stem start 6 px from the slant start read as a blob)
          const shared = seen.filter((p) => Math.hypot(p.x - dx, p.y - dy) < dotR * 2 + 2);
          if (!shared.length) guides.push(el('circle', { cx: dx.toFixed(1), cy: dy.toFixed(1), r: dotR, fill: tokens.color.coral, 'data-lcs-rep': String(i) }));
          seen.push({ x: dx, y: dy });
          if (mode === 'trace' || mode === 'poster') {
            const a = s.angle * Math.PI / 180, d = arrowD + shared.length * (arrowSz + 4);
            guides.push(arrowHead({ x: dx + Math.cos(a) * d, y: dy + Math.sin(a) * d, angleDeg: s.angle, size: arrowSz }).replace('<polygon', `<polygon data-lcs-rep="${i}"`));
          }
        });
        if ((mode === 'trace' || mode === 'poster') && badges && i === firstTrace && strokes.length > 1) {
          // the other glyph(s) of this slot: their ink, start dots and arrows are obstacles too
          const extra = { ink: [], obstacles: [] };
          glyphs.forEach((o, oi) => {
            if (oi === gi) return;
            const ox = x0 + offs[oi];
            o.forEach((s) => {
              for (const q of samplePath(s.d, (x, y) => ({ x: ox + x * scale, y: yTop + y * scale }))) extra.ink.push(q);
              const m = s.d.match(/^M\s*([\d.-]+)\s+([\d.-]+)/);
              const dx = ox + +m[1] * scale, dy = yTop + +m[2] * scale, a = s.angle * Math.PI / 180;
              const ax = dx + Math.cos(a) * arrowD, ay = dy + Math.sin(a) * arrowD;
              extra.obstacles.push({ x: dx, y: dy, r: dotR, box: { x0: dx - dotR, x1: dx + dotR, y0: dy - dotR, y1: dy + dotR } },
                { x: ax, y: ay, r: arrowSz, box: { x0: ax - arrowSz, x1: ax + arrowSz, y0: ay - arrowSz, y1: ay + arrowSz } });
            });
          });
          guides.push(digitBadges(strokes.map((s, si) => ({ x0: gx, y0: yTop, scale, strokes, s, n: si + 1, dotR, arrowD, arrowSz })), { w, h }, extra));
        }
      }
      if (mode === 'dot') return '';
      const paths = strokes.map((s) => renderPath({ d: s.d, mode: mode === 'model' || mode === 'poster' ? 'model' : 'trace', strokeW: 3.4 * P * inv, dot: false, arrow: false, dashScale: inv })).join('');
      return el('g', { transform: `translate(${gx.toFixed(1)} ${yTop.toFixed(1)}) scale(${scale.toFixed(4)})` }, paths);
    }).join('');
    parts.push(el('g', { 'data-lcs-rep-mode': mode, 'data-lcs-rep': String(i) }, inner));
  });
  parts.push(guides.join(''));
  const empties = modes.filter((m) => m === 'empty').length;
  return {
    svg: svgRoot({ width: w, height: h, label: lbl || `trace number ${number}` }, parts.join(''),
      { 'data-lcs-prim': 'trace-number', 'data-lcs-number': String(number), 'data-lcs-modes': modes.join(','),
        'data-lcs-strokes': glyphs.reduce((n, g) => n + g.length, 0), 'data-lcs-glyphs': glyphs.length,
        ...(empties ? { 'data-lcs-empty-slot': String(empties) } : {}) }),
    width: w, height: h,
  };
}

/**
 * Two-glyph stroke lane for multi-digit numbers (10-20): each repetition
 * renders TWO hand-authored stroke glyphs side by side (tens then ones) on
 * shared school lines. Same model/trace/guide conventions as strokeGlyphLane;
 * guides (start dot + arrow) appear on both digits of the first trace rep at
 * the compact scale (no order badges — pair lanes are always compact).
 * { tens, ones, box, w, h, glyphH, reps, label } → { svg }
 */
function strokeGlyphPairLane({ tens, ones, box, w, h, glyphH, reps = 4, label: lbl }) {
  const scale = glyphH / box.h;
  const gW = box.w * scale;
  const gap = Math.max(6, glyphH * 0.12);
  const pairW = gW * 2 + gap;
  const yBase = h * 0.86;
  const yTop = yBase - glyphH;
  const parts = [schoolLines({ w, yTop, yBase })];
  const segW = w / reps;
  const inv = 1 / scale;
  const drawGlyph = (strokes, isModel, showGuides) => strokes.map((s) => {
    const m = s.d.match(/^M\s*([\d.-]+)\s+([\d.-]+)/);
    return renderPath({
      d: s.d, mode: isModel ? 'model' : 'trace', strokeW: 3.4 * inv,
      startX: parseFloat(m[1]), startY: parseFloat(m[2]), startAngle: s.angle,
      dot: showGuides, arrow: showGuides, guideScale: inv * 0.72, dashScale: inv,
    });
  }).join('');
  for (let i = 0; i < reps; i++) {
    const isModel = i === 0;
    const showGuides = i === 1;
    const x0 = (i + 0.5) * segW - pairW / 2;
    parts.push(el('g', { transform: `translate(${x0.toFixed(1)} ${yTop.toFixed(1)}) scale(${scale.toFixed(4)})` },
      drawGlyph(tens, isModel, showGuides)));
    parts.push(el('g', { transform: `translate(${(x0 + gW + gap).toFixed(1)} ${yTop.toFixed(1)}) scale(${scale.toFixed(4)})` },
      drawGlyph(ones, isModel, showGuides)));
  }
  return {
    svg: svgRoot({ width: w, height: h, label: lbl || 'trace number' }, parts.join(''),
      { 'data-lcs-prim': 'trace-digit-pair', 'data-lcs-reps': reps,
        'data-lcs-strokes': tens.length + ones.length }),
    width: w, height: h,
  };
}

/* ------------------------------------------------------------------ *
 * Letter + word tracing on hand-authored CENTRELINE letterforms.
 *
 * These supersede glyphLane (above), which stroked a filled font's OUTLINE and
 * therefore painted two dashed contours per stem. Here a letter is the same
 * kind of object a digit already is: ordered single strokes, so one dashed line
 * per stroke, and a start point + direction that actually exist.
 *
 * Vertical placement is by BASELINE, not by box. strokeGlyphLane's
 * `scale = glyphH / box.h` works only because the digit box is essentially all
 * glyph; the letter box is 0..100 with the cap band at 16..84, so that mapping
 * would float every letter off the school lines. The ink band also runs wider
 * than the cap band in both directions — accents reach y=2 (the d3 "specials"
 * page is entirely accented capitals, so this is the common case) and Q's tail
 * reaches 92 — so the scale is additionally capped to whatever the lane can
 * actually hold, shrinking slightly rather than clipping.
 * ------------------------------------------------------------------ */

const LM = letterStrokes.METRICS;
const LANE_PAD = 6;
const LANE_LOW = 2.5;   // air under a deep tail (half a stroke and a hair)

/**
 * Shared geometry for a centreline text lane.
 * `inkTop`/`inkBottom` are the glyph-unit extremes the lane must hold;
 * `heightUnits` is what the caller's `glyphH` measures (cap height for
 * capitals, ascender-to-baseline for lowercase words).
 */
function textLaneGeometry({ h, glyphH, heightUnits, inkTop, inkBottom, low = 0 }) {
  const span = inkBottom - inkTop;
  const scale = Math.min(glyphH / heightUnits, (h - LANE_PAD) / span);
  const top = (h - span * scale) / 2;          // centre the ink band in the lane
  const yBase = top + (LM.base - inkTop) * scale;
  // a tail deeper than the band (Finnish g j p q y): the lane keeps its lines, and moves up or shrinks only as far as the tail needs
  if (low > inkBottom && yBase + (low - LM.base) * scale > h - LANE_LOW) {
    const s2 = Math.min(scale, (h - 2 * LANE_LOW) / (low - inkTop));
    return { scale: s2, yBase: h - LANE_LOW - (low - LM.base) * s2 };
  }
  return { scale, yBase };
}

const BADGE_R = 8;

/**
 * Find a spot for a stroke-order badge that does not sit on one already placed.
 * Letters make coincident stroke starts the RULE, not the exception — A's two
 * legs, and the stem-then-bowl of B D P R, all begin at the same point — so a
 * fixed offset buries badge 1 under badge 2 and the child is told to start at
 * stroke 2. Search outward from the left of the stroke's own direction.
 */
function placeBadgeLegacy(x, y, angleDeg, placed) {   // kept only for qa/verify-trace-badges.js --poison
  for (const r of [22, 36]) {
    for (let k = 0; k < 12; k++) {
      const a = (angleDeg - 90 + k * 30) * Math.PI / 180;
      const bx = x + Math.cos(a) * r, by = y + Math.sin(a) * r;
      if (!placed.some((p) => Math.hypot(p.x - bx, p.y - by) < BADGE_R * 2 + 3)) return { x: bx, y: by };
    }
  }
  return { x, y: y - 22 };
}
/**
 * 2026-09-28 (operator: "some circles of the numbers are cut off"): the legacy search only avoided earlier
 * BADGES, so a stroke starting on the cap line heading right put its badge straight up, past the lane's top
 * edge (the lane SVG clips), and badge 1 of B/D landed on the dashed top stroke. A badge now has to be
 *   (a) inside the lane box (`box`: {w, h}) with a margin,
 *   (b) clear of every start dot, arrow head and badge (`obstacles`: {x, y, r}),
 *   (c) clear of the traced strokes themselves (`ink`: sampled display points),
 * searching outward from the left of the stroke's direction as before. If no ring spot satisfies all three,
 * the nearest spot satisfying (a)+(b) wins — it may never leave the lane.
 */
const BADGE_GAP = 3;
/* Math.cos / Math.sin differ in the last bit between Node's V8 and the makers' browser (measured 2026-11-02: 4 % of
   angles), so a badge spot exactly on a clearance threshold passed in one engine and failed in the other — K-254's badge 2
   landed 20 px apart (parity gate). Every trig-derived coordinate is rounded to a millionth of a pixel before it is
   compared: the decisions are then the same in every engine */
const q6 = (v) => Math.round(v * 1e6) / 1e6;
function placeBadge(x, y, angleDeg, placed, env) {
  if (!env) return placeBadgeLegacy(x, y, angleDeg, placed);
  const { box, obstacles, ink, centre, own, others = [] } = env;
  const m = BADGE_R + 2;
  const inBox = (bx, by) => bx >= m && bx <= box.w - m && by >= m && by <= box.h - m;
  const R = BADGE_R + 0.75;   // with the 1.5 px ring
  const boxClear = (bx, by) => obstacles.every((o) => !o.box || bx + R + 1 <= o.box.x0 || bx - R - 1 >= o.box.x1 || by + R + 1 <= o.box.y0 || by - R - 1 >= o.box.y1);
  // two badges: their circles BADGE_GAP apart AND their ringed boxes apart — the rendered-page verify measures boxes, and
  // a diagonal pair 19 px apart passes the circle test with the boxes overlapping (2026-11-03: E/É/È/Ê at 104, badges
  // 3 + 4, once the q6 rounding put a candidate exactly on the circle threshold)
  const clearOf = (bx, by) => boxClear(bx, by) && obstacles.every((o) => Math.hypot(o.x - bx, o.y - by) >= o.r + BADGE_R + BADGE_GAP)
    && placed.every((p) => Math.hypot(p.x - bx, p.y - by) >= BADGE_R * 2 + BADGE_GAP && (Math.abs(p.x - bx) >= 2 * R || Math.abs(p.y - by) >= 2 * R));
  const offInk = (bx, by) => ink.every((p) => Math.hypot(p.x - bx, p.y - by) >= BADGE_R + BADGE_GAP + 1.7);
  // a number must read as ITS stroke's: nearer its own arrow than any other stroke's arrow (coincident starts —
  // A's legs, B/D/E/P/R stem + bar — otherwise put "2" beside stroke 1)
  const mine = (bx, by) => !own || others.every((o) => Math.hypot(o.x - bx, o.y - by) > Math.hypot(own.x - bx, own.y - by) + 2);
  let fallbackMine = null;
  let fallback = null;
  // start on the side of the stroke that faces AWAY from the letter's middle, so a number reads as belonging to
  // its own stroke (A: 1 beside the left leg, 2 beside the right) — then fan out alternately from there
  let base = angleDeg - 90;
  if (centre) {
    const side = (deg) => { const a = deg * Math.PI / 180; return q6(Math.cos(a) * (x - centre.x) + Math.sin(a) * (y - centre.y)); };
    if (side(angleDeg + 90) > side(angleDeg - 90)) base = angleDeg + 90;
  }
  const order = [0]; for (let k = 1; k <= 12; k++) order.push(k * 15, -k * 15);
  for (const r of [20, 28, 36, 44]) {
    for (const off of order) {
      const a = (base + off) * Math.PI / 180;
      const bx = q6(x + Math.cos(a) * r), by = q6(y + Math.sin(a) * r);
      if (!inBox(bx, by) || !clearOf(bx, by)) continue;
      if (offInk(bx, by) && mine(bx, by)) return { x: bx, y: by };
      if (offInk(bx, by) && !fallbackMine) fallbackMine = { x: bx, y: by };
      if (!fallback) fallback = { x: bx, y: by };
    }
  }
  if (fallbackMine) return fallbackMine;
  if (fallback) return fallback;
  // nothing clear at all: the in-box point nearest the start (still never outside the lane)
  return { x: Math.min(box.w - m, Math.max(m, x)), y: Math.min(box.h - m, Math.max(m, y - 20)) };
}

/** Display-space points along a stroke path ("M x y C … x y" cubic chains), for badge clearance. */
function samplePath(d, map) {
  const pts = [];
  let px = 0, py = 0;
  const re = /([MLC])([^MLC]*)/g;
  let m;
  while ((m = re.exec(d))) {
    const nums = (m[2].match(/-?[\d.]+/g) || []).map(Number);
    if (m[1] === 'M') { px = nums[0]; py = nums[1]; pts.push(map(px, py)); continue; }
    if (m[1] === 'L') {
      for (let i = 0; i + 1 < nums.length; i += 2) {
        const [x, y] = [nums[i], nums[i + 1]];
        const n = Math.max(4, Math.ceil(Math.hypot(x - px, y - py) / 3));   // ≤ 3 glyph units apart
        for (let k = 1; k <= n; k++) pts.push(map(px + (x - px) * k / n, py + (y - py) * k / n));
        px = x; py = y;
      }
      continue;
    }
    for (let i = 0; i + 5 < nums.length; i += 6) {   // C, possibly with implicit repeats
      const [x1, y1, x2, y2, x3, y3] = nums.slice(i, i + 6);
      for (const t of [0.25, 0.5, 0.75, 1]) {
        const u = 1 - t;
        pts.push(map(u * u * u * px + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t * t * t * x3,
          u * u * u * py + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t * t * t * y3));
      }
      px = x3; py = y3;
    }
  }
  return pts;
}

/**
 * Emit one repetition of `items` (from letterStrokes.textGlyphs) at x0.
 *
 * The GUIDES (start dot, arrowhead, stroke-order badge) are drawn in DISPLAY
 * coordinates, outside the scaled group, for two reasons. An SVG transform
 * does not change a font-size ATTRIBUTE, so a badge authored inside the group
 * carries a 7px attribute at letter scale and trips the 9px font-size floor
 * (letters scale UP where digits scale DOWN — the only reason the digit lane
 * never hit this). And placement has to reason about real distances to keep
 * coincident-start guides apart.
 *
 * @returns {{ rep: string, guides: string }}
 */
function renderTextRep({ items, x0, yBase, scale, isModel, showGuides, badges, box, legacyBadges }) {
  const inv = 1 / scale;
  const ty = yBase - LM.base * scale;
  const dotR = badges ? 5 : 4;
  const arrowSz = badges ? 9 : 6.5;
  const arrowD = badges ? 18 : 12;
  const guideParts = [];
  const dots = [];        // display-space start points already marked
  const placedBadges = [];
  // badges are placed AFTER every dot and arrow of the repetition exists, so a badge can avoid an arrow
  // belonging to a later stroke (the old in-loop placement could only see earlier badges)
  const badgeJobs = [];   // { dx, dy, angle, n }
  const obstacles = [];   // dots + arrow heads, display space
  const ink = [];         // sampled points along every stroke of the repetition, display space
  const inner = items.map((it) => {
    let centre = null;
    if (showGuides && badges && !legacyBadges) {
      const pts = it.strokes.flatMap((s) => samplePath(s.d, (gx, gy) => ({ x: x0 + (it.x + gx) * scale, y: ty + gy * scale })));
      const xs = pts.map((q) => q.x), ys = pts.map((q) => q.y);
      centre = { x: (Math.min(...xs) + Math.max(...xs)) / 2, y: (Math.min(...ys) + Math.max(...ys)) / 2 };
    }
    const glyph = it.strokes.map((s, si) => {
      const m = s.d.match(/^M\s*([\d.-]+)\s+([\d.-]+)/);
      const sx = parseFloat(m[1]), sy = parseFloat(m[2]);
      const g = renderPath({
        d: s.d, mode: isModel ? 'model' : 'trace', strokeW: 3.4 * inv,
        dot: false, arrow: false, dashScale: inv,
      });
      // An accent mark gets no guides: the coral dot is wider than an umlaut
      // tick, and its arrow would be thrown onto the letter body below.
      if (showGuides && badges && !legacyBadges) {
        for (const p of samplePath(s.d, (gx, gy) => ({ x: x0 + (it.x + gx) * scale, y: ty + gy * scale }))) ink.push(p);
      }
      if (showGuides && !s.mark) {
        const dx = x0 + (it.x + sx) * scale;
        const dy = ty + sy * scale;
        // ONE dot per distinct start point — two strokes that genuinely begin
        // together (A's legs) share one dot rather than stacking two
        const shared = dots.filter((p) => Math.hypot(p.x - dx, p.y - dy) < 2);
        if (!shared.length) {
          guideParts.push(el('circle', { cx: dx.toFixed(1), cy: dy.toFixed(1), r: dotR, fill: tokens.color.coral }));
        }
        dots.push({ x: dx, y: dy });
        // arrows fan OUT along their own direction when they share a start,
        // so two directions from one point read as two arrows, not a butterfly
        const a = s.angle * Math.PI / 180;
        const d = arrowD + shared.length * (arrowSz + 4);
        const ax = dx + Math.cos(a) * d, ay = dy + Math.sin(a) * d;
        guideParts.push(arrowHead({ x: ax, y: ay, angleDeg: s.angle, size: arrowSz }));
        // the arrowhead's own three points (arrowHead geometry) → its bounding box
        const tri = [[arrowSz, 0], [-arrowSz * 0.4, arrowSz * 0.55], [-arrowSz * 0.4, -arrowSz * 0.55]]
          .map(([u, v]) => [ax + u * Math.cos(a) - v * Math.sin(a), ay + u * Math.sin(a) + v * Math.cos(a)]);
        const abox = { x0: Math.min(...tri.map((q) => q[0])), x1: Math.max(...tri.map((q) => q[0])), y0: Math.min(...tri.map((q) => q[1])), y1: Math.max(...tri.map((q) => q[1])) };
        obstacles.push({ x: dx, y: dy, r: dotR, box: { x0: dx - dotR, x1: dx + dotR, y0: dy - dotR, y1: dy + dotR } }, { x: ax, y: ay, r: arrowSz, box: abox });
        if (badges) badgeJobs.push({ dx: ax, dy: ay, sx: dx, sy: dy, angle: s.angle, n: si + 1, centre, glyph: it });
      }
      return g;
    }).join('');
    return el('g', { transform: `translate(${it.x.toFixed(2)} 0)` }, glyph);
  }).join('');
  for (const j of badgeJobs) {
    const others = badgeJobs.filter((o) => o !== j && o.glyph === j.glyph).map((o) => ({ x: o.dx, y: o.dy }));
    const b = legacyBadges ? placeBadgeLegacy(j.sx, j.sy, j.angle, placedBadges)
      : placeBadge(j.dx, j.dy, j.angle, placedBadges, { box, obstacles, ink, centre: j.centre, own: { x: j.dx, y: j.dy }, others });
    placedBadges.push(b);
    guideParts.push(el('circle', {
      cx: b.x.toFixed(1), cy: b.y.toFixed(1), r: BADGE_R,
      fill: tokens.color.white, stroke: tokens.color.coral, 'stroke-width': 1.5,
      'data-lcs-badge': String(j.n),
    }));
    guideParts.push(el('text', {
      x: b.x.toFixed(1), y: b.y.toFixed(1),
      'font-family': tokens.font.display, 'font-size': 11,
      'font-weight': 700, fill: tokens.color.coral, 'text-anchor': 'middle',
      'dominant-baseline': 'central',
    }, String(j.n)));
  }
  return {
    rep: el('g', { transform: `translate(${x0.toFixed(1)} ${ty.toFixed(1)}) scale(${scale.toFixed(4)})` }, inner),
    guides: guideParts.join(''),
  };
}

/**
 * A capital-letter tracing lane: one solid teal centreline model, then dashed
 * repetitions. The FIRST dashed repetition carries the coral start dot +
 * arrowhead per stroke, and stroke-order badges on the large lane — the same
 * guide contract number tracing ships, which the instruction now promises.
 * `text` may be a digraph (nl "IJ"); it is laid out by advance width.
 * { text, w, h, glyphH, reps, emptyLast } -> { svg }
 */
function strokeLetterLane({ text, w, h, glyphH, reps = 4, emptyLast = false, emptyCount, lowercase = false, label: lbl, legacyBadges = false, badges: badgesOpt, poster = false }) {
  // emptyCount (Level Set 2026-09-28): the last N slots stay blank; emptyLast keeps meaning exactly one
  const nEmpty = emptyCount != null ? emptyCount : (emptyLast ? 1 : 0);
  let { items, width } = letterStrokes.textGlyphs(text);
  // A single letter is centred on its DESIGNED box, not on its ink. The source
  // table draws every glyph around x=50 with its side bearings already built
  // in, and several letters are deliberately asymmetric inside it — C's arc
  // stops at x=61.5 (a 60-degree opening), Q's tail runs out to x=80. Centring
  // those on ink would shove C left of A B D E F in the very same lane.
  if (items.length === 1) {
    items = [{ ...items[0], x: 0 }];
    width = letterStrokes.BOX.w;
  }
  // A lowercase lane is this lane's guides on the WORD lane's metrics. Capitals
  // occupy one band (capTop..base) and rule the dotted line on the optical
  // crossbar; lowercase spans three (ascender, x-height, descender) and its
  // dotted line IS the x-height — the line the child aims the top of an `a` at.
  // Ink starts at the ascender because lowercase accents (band 25..37) sit
  // BELOW it, so the ascenders are the true top.
  const topUnit = lowercase ? LM.ascender : LM.capTop;
  const midUnit = lowercase ? LM.xTop : LM.capMid;
  const { scale, yBase } = textLaneGeometry({
    h, glyphH, heightUnits: LM.base - topUnit,
    inkTop: lowercase ? LM.ascender : LM.capMarkTop, inkBottom: LM.desc, low: letterStrokes.lowestOf(text),
  });
  const yTop = yBase - (LM.base - topUnit) * scale;
  const yMid = yBase - (LM.base - midUnit) * scale;
  const badges = badgesOpt != null ? badgesOpt : glyphH >= 80;
  const parts = [schoolLines({ w, yTop, yBase, yMid })];
  const guideParts = [];
  const segW = w / reps;
  const gW = width * scale;
  for (let i = 0; i < reps; i++) {
    // emptyLast: the final slot stays BLANK — the "try one on your own" spot
    if (i >= reps - nEmpty) continue;
    const r = renderTextRep({
      items, x0: (i + 0.5) * segW - gW / 2, yBase, scale,
      // poster (makers 2026-11-02, the letter formation poster K-526): every rep is the solid model WITH its guides
      isModel: poster || i === 0, showGuides: poster || i === 1, badges, box: { w, h }, legacyBadges,
    });
    parts.push(r.rep);
    if (r.guides) guideParts.push(r.guides);
  }
  // guides last so dots, arrows and badges sit above the strokes, and outside
  // every rep group so the rep count stays `:scope > g`
  parts.push(guideParts.join(''));
  const strokeCount = items.reduce((n, it) => n + it.strokes.length, 0);
  return {
    svg: svgRoot({ width: w, height: h, label: lbl || `trace letter ${text}` }, parts.join(''),
      { 'data-lcs-prim': 'trace-letter', 'data-lcs-text': text,
        'data-lcs-reps': reps - nEmpty,
        'data-lcs-strokes': strokeCount,
        ...(nEmpty ? { 'data-lcs-empty-slot': String(nEmpty) } : {}) }),
    width: w, height: h,
  };
}

/**
 * A whole-word tracing lane: solid teal centreline model, then dashed
 * repetitions, laid out letter by letter on shared school lines with the
 * dotted midline on the real x-height. NO start dots or arrows — a dot per
 * letter of a six-letter word is six coral spots, and the sight-word
 * instruction promises reading and tracing, not stroke order.
 * { text, w, h, glyphH, reps } -> { svg }
 */
function strokeWordLane({ text, w, h, glyphH, reps = 2, label: lbl, stack = false, modelless = false, emptyLast = false, padLeft = 10, align = 'left' }) {
  const { items, width } = letterStrokes.textGlyphs(text);
  const strokeCount = items.reduce((n, it) => n + it.strokes.length, 0);

  if (stack) {
    // nt20-B stacked lane (K-284 / K-287 / G1-244): every rep gets the FULL
    // lane width on its OWN school-line trio, stacked vertically and
    // left-aligned so letter columns line up as a copying scaffold. A
    // side-by-side lane caps a long fi/de noun at glyphH ≈ 25 px; stacking
    // keeps K tracing size for every wave noun. `h` here is the height of ONE
    // trio; `emptyLast` appends a blank trio; `modelless` draws rep 0 dashed
    // (the solid model lives elsewhere on the row, e.g. K-287's singular).
    const trioGap = 2;
    const trios = reps + (emptyLast ? 1 : 0);
    let { scale, yBase } = textLaneGeometry({
      h, glyphH, heightUnits: LM.base - LM.ascender,
      inkTop: LM.ascender, inkBottom: LM.desc, low: letterStrokes.lowestOf(text),
    });
    const maxW = w - padLeft - 8;
    if (width * scale > maxW) scale = maxW / width;
    const gW = width * scale;
    const yTop = yBase - (LM.base - LM.ascender) * scale;
    const yMid = yBase - (LM.base - LM.xTop) * scale;
    const x0 = align === 'center' ? (w - gW) / 2 : padLeft;
    const parts = [];
    for (let i = 0; i < trios; i++) {
      const dy = i * (h + trioGap);
      const trio = [schoolLines({ w, yTop, yBase, yMid })];
      if (i < reps) {
        trio.push(renderTextRep({
          items, x0, yBase, scale,
          isModel: !modelless && i === 0, showGuides: false, badges: false,
        }).rep);
      }
      // each trio is its own <g> so verify() can count reps as `:scope > g`
      parts.push(el('g', { transform: `translate(0 ${dy})`, ...(i < reps ? {} : { 'data-lcs-empty-trio': '1' }) }, trio.join('')));
    }
    const H = trios * h + (trios - 1) * trioGap;
    return {
      svg: svgRoot({ width: w, height: H, label: lbl || `trace word ${text}` }, parts.join(''),
        { 'data-lcs-prim': 'trace-word', 'data-lcs-text': text,
          'data-lcs-reps': reps, 'data-lcs-strokes': strokeCount,
          'data-lcs-letters': items.length, 'data-lcs-stack': '1',
          ...(modelless ? { 'data-lcs-modelless': '1' } : {}),
          ...(emptyLast ? { 'data-lcs-empty-slot': '1' } : {}) }),
      width: w, height: H,
    };
  }

  const segW = w / reps;
  let { scale, yBase } = textLaneGeometry({
    h, glyphH, heightUnits: LM.base - LM.ascender,
    inkTop: LM.ascender, inkBottom: LM.desc, low: letterStrokes.lowestOf(text),
  });
  // a long word in a narrow slot shrinks to fit rather than running over its
  // neighbour (fi/pt carry the longest sight words)
  const maxW = segW - 16;
  if (width * scale > maxW) scale = maxW / width;
  const yTop = yBase - (LM.base - LM.ascender) * scale;
  const yMid = yBase - (LM.base - LM.xTop) * scale;
  const parts = [schoolLines({ w, yTop, yBase, yMid })];
  const gW = width * scale;
  for (let i = 0; i < reps; i++) {
    parts.push(renderTextRep({
      items, x0: (i + 0.5) * segW - gW / 2, yBase, scale,
      isModel: i === 0, showGuides: false, badges: false,
    }).rep);
  }
  return {
    svg: svgRoot({ width: w, height: h, label: lbl || `trace word ${text}` }, parts.join(''),
      { 'data-lcs-prim': 'trace-word', 'data-lcs-text': text,
        'data-lcs-reps': reps, 'data-lcs-strokes': strokeCount,
        'data-lcs-letters': items.length }),
    width: w, height: h,
  };
}

/**
 * An empty school-lines writing row (the "now write it yourself" lane).
 * `xHeight: true` rules it like a strokeWordLane — dotted line on the real
 * x-height rather than the arithmetic midpoint. K-239 stacks this row directly
 * under a word lane, so without it the child gets two differently-ruled line
 * sets a couple of pixels apart.
 */
function writingRow({ w, h, glyphH, xHeight = false }) {
  let yBase = h * 0.82;
  let yTop = yBase - glyphH;
  let yMid;
  if (xHeight) {
    // Rule the row exactly like strokeWordLane, by the same geometry, so the
    // two stacked line sets agree instead of sitting a few pixels apart.
    // This also restores the TOPLINE, which the flat `yBase - glyphH` loses:
    // K-239 passes writeH 66 with glyphH 64, so yTop lands at -9.9 and the
    // ascender guide is clipped off the top of the row. The child has been
    // asked to write on a two-line rule with no height to aim for.
    const g = textLaneGeometry({
      h, glyphH, heightUnits: LM.base - LM.ascender,
      inkTop: LM.ascender, inkBottom: LM.desc,
    });
    const span = (LM.base - LM.ascender) * g.scale;
    yBase = g.yBase;
    yTop = yBase - span;
    yMid = yBase - (LM.base - LM.xTop) * g.scale;
  }
  return {
    svg: svgRoot({ width: w, height: h, label: 'writing lines' },
      schoolLines({ w, yTop, yBase, yMid }), { 'data-lcs-prim': 'writing-row' }),
    width: w, height: h,
  };
}

function escText(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

module.exports = { placeBadge, samplePath, BADGE_R, STROKES, strokeLane, glyphLane, strokeGlyphLane, strokeGlyphPairLane, digitFadeLane, digitBadges, textLaneGeometry, LM,
  strokeLetterLane, strokeWordLane, writingRow, schoolLines, renderPath, arrowHead };
