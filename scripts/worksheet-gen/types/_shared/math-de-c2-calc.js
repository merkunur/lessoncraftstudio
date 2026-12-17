/**
 * math-de-c2-calc.js — the engines of Batch DE-MATH-C2: folding a net of six squares onto a cube (which face lands
 * where, which faces are opposite), the free hexominoes (the 11 cube nets and the 24 that are not), tipping a die,
 * the views of objects on a table and of a cube building, walking a route on a grid, with and without turns.
 * Pure and deterministic; the gate (qa/verify-de-math-c2.js) recomputes every one of these with its own code.
 */
'use strict';

/* ---------------------------------------------------------------- nets */
/** roll a cube onto every cell of the net; returns the face ('U','D','N','S','E','W') lying on each cell, or null when
 *  two cells get the same face (the net does not fold to a cube) */
function foldNet(cells) {
  if (cells.length !== 6) return null;
  const key = (r, c) => r + ',' + c, set = new Set(cells.map(([r, c]) => key(r, c)));
  const roll = (s, d) => {
    if (d === 'E') return { D: s.E, E: s.U, U: s.W, W: s.D, N: s.N, S: s.S };
    if (d === 'W') return { D: s.W, W: s.U, U: s.E, E: s.D, N: s.N, S: s.S };
    if (d === 'N') return { D: s.N, N: s.U, U: s.S, S: s.D, E: s.E, W: s.W };
    return { D: s.S, S: s.U, U: s.N, N: s.D, E: s.E, W: s.W };
  };
  const face = {}, st = {};
  const [r0, c0] = cells[0];
  st[key(r0, c0)] = { U: 'U', D: 'D', N: 'N', S: 'S', E: 'E', W: 'W' };
  const queue = [[r0, c0]];
  while (queue.length) {
    const [r, c] = queue.shift(), s = st[key(r, c)];
    face[key(r, c)] = s.D;
    for (const [dr, dc, d] of [[0, 1, 'E'], [0, -1, 'W'], [-1, 0, 'N'], [1, 0, 'S']]) {
      const k = key(r + dr, c + dc);
      if (set.has(k) && !st[k]) { st[k] = roll(s, d); queue.push([r + dr, c + dc]); }
    }
  }
  const faces = Object.values(face);
  if (faces.length !== 6 || new Set(faces).size !== 6) return null;
  return face;
}
const OPP = { U: 'D', D: 'U', N: 'S', S: 'N', E: 'W', W: 'E' };
/** the cell opposite a cell of a foldable net */
function oppositeCell(cells, cell) {
  const f = foldNet(cells); if (!f) return null;
  const want = OPP[f[cell.join(',')]];
  return cells.find(([r, c]) => f[r + ',' + c] === want) || null;
}
/** a polyomino normalised to its top-left corner, sorted */
const norm = (cs) => { const mr = Math.min(...cs.map((c) => c[0])), mc = Math.min(...cs.map((c) => c[1])); return cs.map(([r, c]) => [r - mr, c - mc]).sort((a, b) => a[0] - b[0] || a[1] - b[1]); };
const sig = (cs) => norm(cs).map((c) => c.join(',')).join(';');
const rot = (cs) => cs.map(([r, c]) => [c, -r]);
const refl = (cs) => cs.map(([r, c]) => [r, -c]);
/** the eight images of a polyomino (rotations and reflections) */
const images = (cs) => { const out = []; let a = cs; for (let i = 0; i < 4; i++) { out.push(norm(a), norm(refl(a))); a = rot(a); } return out; };
const freeSig = (cs) => images(cs).map(sig).sort()[0];
let HEX = null;
/** the 35 free hexominoes, each { cells, net: bool } (cached) */
function hexominoes() {
  if (HEX) return HEX;
  let level = [[[0, 0]]];
  for (let n = 1; n < 6; n++) {
    const seen = new Set(), next = [];
    for (const p of level) for (const [r, c] of p) for (const [dr, dc] of [[0, 1], [1, 0], [0, -1], [-1, 0]]) {
      const q = [r + dr, c + dc]; if (p.some((x) => x[0] === q[0] && x[1] === q[1])) continue;
      const np = norm(p.concat([q])), s = freeSig(np); if (seen.has(s)) continue; seen.add(s); next.push(np);
    }
    level = next;
  }
  HEX = level.map((cells) => ({ cells, net: !!foldNet(cells) }));
  return HEX;
}
/** two nets are deckungsgleich when one is a rotation or a mirror image of the other */
const congruent = (a, b) => freeSig(a) === freeSig(b);

/* ---------------------------------------------------------------- the die */
/** a die (opposite faces add to 7) as { top, front, right }; tip: 'r' over the right edge, 'l', 'v' (forward, towards
 *  you), 'h' (backward) */
function tip(d, t) {
  const { top, front, right } = d;
  if (t === 'r') return { top: 7 - right, front, right: top };
  if (t === 'l') return { top: right, front, right: 7 - top };
  if (t === 'v') return { top: 7 - front, front: top, right };
  if (t === 'h') return { top: front, front: 7 - top, right };
  throw new Error('tip ' + t);
}
const tipAll = (d, ts) => ts.reduce(tip, d);

/* ---------------------------------------------------------------- views */
/** objects { kind, x, y } on a 3x3 table (x left→right seen from the south, y 0 = north); what each side sees, left to right */
function tableViews(objs) {
  const by = (f) => objs.slice().sort(f).map((o) => o.kind);
  return { S: by((a, b) => a.x - b.x), N: by((a, b) => b.x - a.x), W: by((a, b) => a.y - b.y), E: by((a, b) => b.y - a.y) };
}
/** a building H[r][c] (r 0 = back): the heights seen from the front (left→right = c), from the right side (left→right =
 *  front→back) and the footprint from above */
function buildingViews(H) {
  const rows = H.length, cols = H[0].length;
  const front = Array.from({ length: cols }, (_, c) => Math.max(...H.map((r) => r[c])));
  const right = Array.from({ length: rows }, (_, i) => Math.max(...H[rows - 1 - i]));
  const top = H.map((r) => r.map((h) => (h ? 1 : 0)));
  return { front, right, top };
}
/** every cube of the building can be seen from the front right (the heights never fall towards the back or the left) */
function allVisible(H) {
  const rows = H.length, cols = H[0].length;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    if (r + 1 < rows && H[r + 1][c] > H[r][c]) return false;
    if (c + 1 < cols && H[r][c + 1] > H[r][c]) return false;
  }
  return true;
}
const cubeCount = (H) => H.flat().reduce((a, b) => a + b, 0);

/* ---------------------------------------------------------------- routes */
const STEP = { r: [1, 0], l: [-1, 0], o: [0, -1], u: [0, 1] };
/** walk absolute moves ([dir, n], dir r|l|o|u) from [c, r]; returns every cell passed (start included) */
function walk(start, moves) {
  const cells = [start.slice()]; let [c, r] = start;
  for (const [d, n] of moves) for (let i = 0; i < n; i++) { c += STEP[d][0]; r += STEP[d][1]; cells.push([c, r]); }
  return cells;
}
const HEAD = ['N', 'O', 'S', 'W'];
const HSTEP = { N: [0, -1], O: [1, 0], S: [0, 1], W: [-1, 0] };
/** walk with a heading: steps ['g', n] (geradeaus n), ['l'] (links abbiegen), ['r'] (rechts abbiegen) */
function walkTurns(start, heading, steps) {
  let [c, r] = start, h = heading; const cells = [[c, r]];
  for (const s of steps) {
    if (s[0] === 'l') h = HEAD[(HEAD.indexOf(h) + 3) % 4];
    else if (s[0] === 'r') h = HEAD[(HEAD.indexOf(h) + 1) % 4];
    else for (let i = 0; i < s[1]; i++) { c += HSTEP[h][0]; r += HSTEP[h][1]; cells.push([c, r]); }
  }
  return { cells, end: [c, r], heading: h };
}
/** the cell to the left / right / in front / behind a child at [c, r] facing h */
function relCell([c, r], h, side) {
  const i = HEAD.indexOf(h), d = { vorn: i, rechts: (i + 1) % 4, hinten: (i + 2) % 4, links: (i + 3) % 4 }[side];
  const [dc, dr] = HSTEP[HEAD[d]];
  return [c + dc, r + dr];
}

module.exports = { foldNet, oppositeCell, OPP, hexominoes, congruent, freeSig, norm, images, tip, tipAll, tableViews, buildingViews, allVisible, cubeCount, walk, walkTurns, relCell, HEAD };
