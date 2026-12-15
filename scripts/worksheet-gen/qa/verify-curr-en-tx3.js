/**
 * verify-curr-en-tx3.js — the gate of the English Texas batch TX3 (math and science TEKS, K-820 … K-829, G1-860 … G1-877,
 * G2-840 … G2-860, G3-905 … G3-926; factory types/_shared/curr-en-tx3.js, drawings curr-en-tx3-art.js, banks
 * data/curr-en/tx3-*.js; 2026-12-15).
 *
 *   node qa/verify-curr-en-tx3.js              registry, bank, 400 seeds a level, tells, level rise, render + layout sweep, poisons
 *   node qa/verify-curr-en-tx3.js --quick      40 seeds, a sweep of 8
 *   node qa/verify-curr-en-tx3.js --poison     the poisons alone, each against its clean control
 *   --only=K-820,G3-905   --no-render   --no-poison   --seeds=N   --sweep=N
 *
 * What it holds that the factory does not: its OWN answer to every computed question. Each computed row carries
 * data-tx-calc (its numbers and its form); the gate works the key out again from those numbers with its own rules (place
 * value, the facts of solids and flat shapes, shapes put together and cut apart, unit lengths, unit fractions, the
 * savings and credit forms, a graph sentence read word by word) and reads the drawing the question is made from (the
 * dots of a ten-frame, the letters of a number line, the units of a measuring row, the strips of a fraction, the rocks,
 * the bar models), and the printed table (a ramp test, a weather table) against the numbers. Where a wrong option is one a
 * child could defend (a second option that also answers, a square beside a box), the page fails. The clearest science
 * sorts (states of matter, kinds of energy, slow and fast changes, getting through winter) and the solids of the
 * Kindergarten objects stand here as the gate's own facts. Everything else is wired against the bank.
 */
'use strict';
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');
const WG = path.join(__dirname, '..');
const cheerio = require(require.resolve('cheerio', { paths: [WG] }));
const { makeRng, instanceSeed } = require(path.join(WG, 'lib', 'rng.js'));
const { loadType } = require(path.join(WG, 'lib', 'load-types.js'));
const { resolveStrings, withLevelInstruction } = require(path.join(WG, 'i18n', 'strings.js'));
const resolve = require(path.join(WG, 'image-cache', 'resolve.js'));
const F = require(path.join(WG, 'types', '_shared', 'curr-en-tx3.js'));

const args = process.argv.slice(2);
const opt = (k, d) => { const a = args.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const QUICK = args.includes('--quick');
const POISON_ONLY = args.includes('--poison');
const SEEDS = Number(opt('seeds', QUICK || POISON_ONLY ? 40 : 400));
const SWEEP = Number(opt('sweep', QUICK ? 8 : SEEDS));
const NO_RENDER = args.includes('--no-render');
const NO_POISON = args.includes('--no-poison');
const ONLY = (opt('only', '') || '').split(',').filter(Boolean);

const range = (p, a, b) => Array.from({ length: b - a + 1 }, (_, i) => `${p}-${a + i}`);
const ALL_IDS = [...range('K', 820, 829), ...range('G1', 860, 877), ...range('G2', 840, 860), ...range('G3', 905, 926)];
const IDS = ALL_IDS.filter((id) => !ONLY.length || ONLY.includes(id));
const TAXONOMY = JSON.parse(fs.readFileSync(path.join(WG, '..', '..', 'frontend', 'config', 'topics-taxonomy.json'), 'utf8'));

let pass = 0; const fails = [];
const ok = (c, m) => { if (c) pass++; else fails.push(m); };
const norm = (s) => String(s).replace(/[­⁠]/g, '').replace(/\s+/g, ' ').trim();
const fmt = (n) => Number(n).toLocaleString('en-US');
const num = (s) => Number(String(s).replace(/[$,]/g, ''));
const BRITISH_TICK = /\b[Tt]ick (the|a|one|each|every|it|them|your|all|yes|no)\b(?! (bite|you|on|off|in|from|stuck))|\bticked\b|\btick box/;

/* ================================================================ 1. the gate's own facts */
const SOLID = {
  cube: { faces: 6, edges: 12, vertices: 8, curved: false, flat: 6, shapes: ['square'] },
  rectangular_prism: { faces: 6, edges: 12, vertices: 8, curved: false, flat: 6, shapes: ['rectangle'] },
  triangular_prism: { faces: 5, edges: 9, vertices: 6, curved: false, flat: 5, shapes: ['triangle', 'rectangle'] },
  pyramid: { faces: 5, edges: 8, vertices: 5, curved: false, flat: 5, shapes: ['square', 'triangle'] },
  cylinder: { curved: true, flat: 2, shapes: ['circle'] },
  cone: { curved: true, flat: 1, shapes: ['circle'] },
  sphere: { curved: true, flat: 0, shapes: [] },
};
const SOLID_WORD = { cube: 'cube', rectangular_prism: 'rectangular prism', triangular_prism: 'triangular prism', cylinder: 'cylinder', cone: 'cone', sphere: 'sphere' };
// the Kindergarten objects to stamp: what solid each one is
const PIC_SOLID = { 'At the Supermarket/can': 'cylinder', 'kitchen tools/jar': 'cylinder', 'music/drum': 'cylinder', 'post office/package': 'rectangular_prism', 'classroom/book': 'rectangular_prism' };
const WORD_SOLID = { 'the can': 'cylinder', 'the jar': 'cylinder', 'the drum': 'cylinder', 'the package': 'rectangular_prism', 'the book': 'rectangular_prism', 'the cube': 'cube', 'the cone': 'cone', 'the box': 'rectangular_prism', 'the cylinder': 'cylinder' };
// a face shape a child could defend beside another (a square is a rectangle; a box can have square faces)
const FACE_DEFENSIBLE = (shapes, o) => (shapes.includes('rectangle') && o === 'square') || (shapes.includes('square') && o === 'rectangle');
const SIDES = { triangle: 3, square: 4, rectangle: 4, rhombus: 4, trapezoid: 4, pentagon: 5, hexagon: 6, octagon: 8, circle: 0 };
const COMPOSE = {
  'two-squares': ['rectangle', '2 squares'], 'six-triangles': ['hexagon', '6 triangles'], 'two-trapezoids': ['hexagon', '2 trapezoids'],
  'three-rhombuses': ['hexagon', '3 rhombuses'], 'two-triangles-square': ['square', '2 triangles'], 'rect-diagonal': ['rectangle', '2 triangles'],
  'rect-half': ['rectangle', '2 rectangles'], 'rect-square-out': ['rectangle', '1 square and 1 rectangle'], 'square-half': ['square', '2 rectangles'],
  'square-four': ['square', '4 squares'], 'rect-four-triangles': ['rectangle', '4 triangles'], 'hexagon-half': ['hexagon', '2 trapezoids'],
};
const UNIT_LEN = { cube: 1, clip: 2, stick: 4, inch: 1, cm: 1, rod: 10, foot: 12 };
const UNIT_PLURAL = { cube: 'cubes', clip: 'paper clips', stick: 'craft sticks', inch: 'inches', cm: 'centimeters', rod: '10-centimeter rods', foot: 'feet' };
// how long each thing really is (inches, centimeters): a standard-unit length must fit the thing
const REAL = { inch: { pencil: [5, 8], crayon: [3, 4], straw: [7, 9], ribbon: [3, 72], rope: [3, 72] }, cm: { pencil: [12, 19], crayon: [8, 10], straw: [18, 24], ribbon: [3, 90], rope: [3, 90] },
  // in connecting cubes (about 2 cm each): a crayon 16 cubes long is not a crayon (review TX3)
  cube: { pencil: [4, 10], crayon: [3, 6], straw: [5, 12], ribbon: [3, 99], rope: [3, 99] } };
// the weather symbols (library pictures) of each precipitation word (review TX3)
const WSYM_GATE = { none: 'weather/sun', rain: 'weather/rainy', 'rain showers': 'weather/rainy', thunderstorms: 'weather/lightning' };
const PART_NAME = { 2: 'one half', 3: 'one third', 4: 'one fourth', 6: 'one sixth', 8: 'one eighth' };
const PLACE = { one: 1, ten: 10, hundred: 100, thousand: 1000, 'ten thousand': 10000, 'hundred thousand': 100000 };
const placeVal = (w) => PLACE[w.replace(/s$/, '')];
const STRAT = { ten: 'make a ten', double: 'use a double', on: 'count on', back: 'count back' };
const fracVal = (s) => { const m = /^(\d+)\/(\d+)$/.exec(s.trim()); return m ? Number(m[1]) / Number(m[2]) : NaN; };
const sumVal = (s) => s.split('+').map((x) => fracVal(x)).reduce((a, b) => a + b, 0);
const expanded = (n) => String(n).split('').map((d, i, a) => Number(d) * 10 ** (a.length - 1 - i)).filter((v) => v > 0).map(fmt).join(' + ');
// the clearest science sorts: the gate's own column for every card
const OWN_SORT = {
  'G3-919 sort': {
    solid: ['a wooden block', 'an ice cube', 'a rock', 'a pencil', 'a coin'],
    liquid: ['milk in a glass', 'orange juice', 'rainwater in a puddle', 'cooking oil', 'vinegar'],
    gas: ['the air in a balloon', 'water vapor in the air', 'the gas in soda bubbles', 'the air we breathe', 'helium in a party balloon'],
  },
  'G3-920 sort': {
    light: ['a flashlight beam in a dark tent', 'a lamp glowing by the bed at night', 'a beam that guides ships at night', 'a firefly glowing in the dark'],
    sound: ['a dog’s loud bark', 'a ringing school bell', 'a song from a radio', 'a whistle blowing at a game'],
    thermal: ['a warm cup of cocoa', 'a heater in a cold room', 'a hot pan on the stove', 'the warmth of a campfire on your hands'],
    mechanical: ['a rolling soccer ball', 'a moving bicycle', 'a swinging swing', 'a spinning top'],
  },
  'G3-922 sort': {
    'slow change': ['A river carves a canyon deeper.', 'Tree roots crack a big rock.', 'Dead leaves break down into soil.', 'Ice in cracks breaks rock apart.', 'Rain wears a mountain down.', 'Wind blows sand against a rock and wears it down.'],
    'fast change': ['A volcano erupts and covers the land with lava.', 'An earthquake cracks the ground.', 'A landslide carries rocks down a hill.', 'Mud slides down a hillside after a heavy storm.', 'Ash from a volcano buries a forest.', 'A hillside falls onto a road.'],
  },
  'G3-924 sort': {
    migration: ['Monarch butterflies fly to Mexico in the fall.', 'Canada geese fly south when it gets cold.', 'Gray whales swim to warm water in winter.', 'Hummingbirds fly to Central America for the winter.'],
    hibernation: ['A bat hangs in a cave and sleeps through the winter.', 'A groundhog sleeps in its burrow all winter.', 'A bear sleeps in its den for most of the winter.', 'A chipmunk sleeps in its burrow through the cold months.'],
    dormancy: ['A maple tree drops its leaves and stops growing in winter.', 'Tulip bulbs rest under the ground until spring.', 'A pecan tree loses its leaves and rests in winter.', 'Seeds wait in dry soil until rain comes.'],
  },
};
const ownSort = (id, pool, text) => { const M = OWN_SORT[`${id} ${pool}`]; if (!M) return null; for (const [col, list] of Object.entries(M)) if (list.includes(text)) return col; return undefined; };
/** a sentence about a graph, read word by word: true, false, or undefined (a form the gate does not read) */
function graphTruth(s, G) {
  const c = (w) => { const i = G.cats.findIndex((x) => x.toLowerCase() === w.toLowerCase()); return i < 0 ? undefined : G.counts[i]; };
  const max = Math.max(...G.counts), min = Math.min(...G.counts);
  let m;
  if ((m = /^(\d+) more \S+ chose (.+?) than (.+?)\.$/.exec(s))) return c(m[2]) !== undefined && c(m[3]) !== undefined ? Number(m[1]) === c(m[2]) - c(m[3]) : undefined;
  if ((m = /^More \S+ chose (.+?) than (.+?)\.$/.exec(s))) return c(m[1]) !== undefined && c(m[2]) !== undefined ? c(m[1]) > c(m[2]) : undefined;
  if ((m = /^(.+?) got the most votes\.$/.exec(s))) return c(m[1]) !== undefined ? c(m[1]) === max : undefined;
  if ((m = /^(.+?) got the fewest votes\.$/.exec(s))) return c(m[1]) !== undefined ? c(m[1]) === min : undefined;
  if ((m = /^(.+?) and (.+?) got (\d+) votes in all\.$/.exec(s))) return c(m[1]) !== undefined && c(m[2]) !== undefined ? Number(m[3]) === c(m[1]) + c(m[2]) : undefined;
  return undefined;
}
const WP = { add: (a, b) => a + b, sub: (a, b) => a - b, sub2: (a, b, c) => a - b - c, addsub: (a, b, c) => a + b - c, add3: (a, b, c) => a + b + c, cmp2: (a, b, c) => a + b - c };
const WP_USES_C = new Set(['sub2', 'addsub', 'add3', 'cmp2']);
const UNKNOWN = {
  'join-result': (x, y) => [`${x} + ${y} = □`, x + y], 'join-change': (x, y) => [`${x} + □ = ${y}`, y - x], 'join-start': (x, y) => [`□ + ${x} = ${y}`, y - x],
  'sep-result': (x, y) => [`${x} − ${y} = □`, x - y], 'sep-change': (x, y) => [`${x} − □ = ${y}`, x - y], 'sep-start': (x, y) => [`□ − ${x} = ${y}`, x + y],
};
const SOLIDS_WHICH = {
  'Which solid has 5 faces, 9 edges and 6 vertices?': (s) => SOLID[s].faces === 5 && SOLID[s].edges === 9 && SOLID[s].vertices === 6,
  'Which solid has 6 faces that are all squares?': (s) => SOLID[s].faces === 6 && SOLID[s].shapes.join() === 'square',
  'Which solid has two triangle faces?': (s) => SOLID[s].shapes.includes('triangle') && s.endsWith('prism'),
  'Which solid has one flat face and one curved surface?': (s) => SOLID[s].curved && SOLID[s].flat === 1,
  'Which solid has two flat faces and one curved surface?': (s) => SOLID[s].curved && SOLID[s].flat === 2,
  'Which solid has a curved surface and no flat face?': (s) => SOLID[s].curved && SOLID[s].flat === 0,
  'Which solid has 6 faces, and not all of them are squares?': (s) => SOLID[s].faces === 6 && SOLID[s].shapes.join() !== 'square',
};

/* ================================================================ 2. the bank against the gate */
function bankFaults(bankOf) {
  const f = [];
  for (const id of ALL_IDS) {
    let B; try { B = bankOf(id); } catch (e) { f.push(`${id}: no bank`); continue; }
    if (!B.lines || !/^(SCI\.)?(K|[1-3])\.\d+\.[A-Z]/.test(B.lines)) f.push(`${id}: no TEKS lines`);
    if (!B.teach || B.teach.length < 80) f.push(`${id}: no teaching note`);
    if (!['math', 'science'].includes(B.subject || 'science')) f.push(`${id}: a subject that is neither math nor science`);
    if (B.sensitive && (!B.note || B.note.length < 60)) f.push(`${id}: a sensitive page without its note for the teacher`);
    for (const [k, P] of Object.entries(B)) {
      if (!P || typeof P !== 'object' || Array.isArray(P) || k === 'plan') continue;
      if (k.startsWith('choose')) for (const x of P.items) {
        if (x.wrong.includes(x.right)) f.push(`${id} ${k}: the right answer among the wrong ("${x.right}")`);
        if (new Set(x.wrong).size !== x.wrong.length) f.push(`${id} ${k}: a wrong answer twice ("${x.s}")`);
      }
      if (k.startsWith('pick')) for (const x of P.items) if (x.wrong.includes(x.right)) f.push(`${id} ${k}: the right picture among the wrong ("${x.q}")`);
      if (k.startsWith('match')) for (const x of P.items) if (x.also.includes(x.b)) f.push(`${id} ${k}: "${x.a}" lists its own answer as also`);
      if (k.startsWith('sort') && OWN_SORT[`${id} ${k}`]) for (const c of P.cards) {
        const own = ownSort(id, k, c.t);
        if (own === undefined) f.push(`${id} ${k}: the gate holds no column for “${c.t}”`);
        else if (own !== P.cols[c.c]) f.push(`${id} ${k}: “${c.t}” is ${own} for the gate, the bank says ${P.cols[c.c]}`);
      }
      if (P.objects) for (const o of P.objects) {
        const own = o.pic ? PIC_SOLID[o.pic] : WORD_SOLID[o.w];
        if (!own) f.push(`${id} ${k}: the gate holds no solid for “${o.w}”`);
        else if (own !== o.solid) f.push(`${id} ${k}: “${o.w}” is a ${own} for the gate, the bank says ${o.solid}`);
      }
    }
  }
  return f;
}

/* ================================================================ 3. one page */
function buildPage(t, lv, seed) {
  const b = t.build({ theme: null, difficulty: lv, locale: 'en', unit: null }, { rng: makeRng(instanceSeed({ typeId: t.id, theme: null, difficulty: lv, seedEpoch: 1, variant: seed })), variant: seed, seedVariant: seed });
  return { html: b.bodyHtml, meta: b.meta, extra: b.extraPages || [] };
}
const PIC_OK = new Map();
function picExists(p) {
  if (!PIC_OK.has(p)) { const [th, ...n] = p.split('/'); let okp = false; try { okp = !!resolve.fileUri(th, n.join('/')); } catch (e) { okp = false; } PIC_OK.set(p, okp); }
  return PIC_OK.get(p);
}
const isBw = (p) => / bw$/.test(p.split('/')[0]) || / bw /.test(p.split('/')[0]);
const calcOf = ($, e) => JSON.parse($(e).attr('data-tx-calc'));
const optsOf = ($, it) => $(it).find('[data-c3-opt]').map((j, o) => $(o).attr('data-c3-opt')).get();

/** the data a page's questions are read from: each read twice, from its numbers and from what is printed or drawn */
function pageData($, f, P) {
  const D = {};
  const one = (fname) => { const e = $(`[data-tx-calc*='"f":"${fname}"']`); if (e.length > 1) f.push(`${P}: two ${fname} cards on one page`); return e.length ? e.first() : null; };
  let e;
  if ((e = one('pgraph'))) {
    D.pgraph = calcOf($, e).counts;
    const seen = {}; e.find('[data-tx-scatter] [data-c3-pic]').each((i, x) => { const p = $(x).attr('data-c3-pic'); seen[p] = (seen[p] || 0) + 1; });
    for (const [p, n] of Object.entries(D.pgraph)) if (seen[p] !== n) f.push(`${P}: the picture graph scatters ${seen[p] || 0} of ${p} for ${n}`);
    if (Object.keys(seen).some((p) => !(p in D.pgraph))) f.push(`${P}: a picture to count that is not in the graph`);
  }
  if ((e = one('parts-strips'))) {
    const c = calcOf($, e);
    D.parts = c;
    c.letters.forEach((L, i) => { const s = e.find(`svg[data-tx-letter="${L}"]`); if (Number(s.attr('data-tx-parts')) !== c.dens[i] || Number(s.attr('data-tx-shaded')) !== 1) f.push(`${P}: strip ${L} is drawn in ${s.attr('data-tx-parts')} parts for ${c.dens[i]}`); });
  }
  if ((e = one('graph-data')) && !$('[data-tx-picto]').length) {
    D.graph = calcOf($, e);
    const txt = e.text().replace(/\s/g, '');
    D.graph.cats.forEach((c, i) => { if (!txt.includes(c.replace(/\s/g, '') + D.graph.counts[i])) f.push(`${P}: the graph does not print ${c} ${D.graph.counts[i]}`); });
  } else if ($('[data-tx-picto]').length) {
    const c0 = e ? calcOf($, e) : null;
    D.graph = { cats: [], counts: [] };
    $('[data-tx-picto]').each((i, x) => {
      const n = Number($(x).attr('data-tx-picto')); const cat = norm($(x).prev().text());
      if ($(x).find('img').length * 2 !== n) f.push(`${P}: the picture graph of ${cat} draws ${$(x).find('img').length} pictures for ${n}`);
      D.graph.cats.push(cat); D.graph.counts.push(n);
    });
    if (c0 && JSON.stringify([c0.cats, c0.counts]) !== JSON.stringify([D.graph.cats, D.graph.counts])) f.push(`${P}: the graph does not print its numbers`);
  }
  if ((e = one('ramp-data'))) {
    const c = calcOf($, e); D.ramp = c;
    if (!c.dists.every((d, i) => i === 0 || d > c.dists[i - 1])) f.push(`${P}: the ramp distances do not grow with the height`);
    const printed = {}; e.find('tr').slice(1).each((i, r) => { const td = $(r).find('td').map((j, x) => norm($(x).text())).get(); printed[parseInt(td[0], 10)] = parseInt(td[1], 10); });
    c.heights.forEach((h, i) => { if (printed[h] !== c.dists[i]) f.push(`${P}: the ramp table prints ${printed[h]} cm for ${h} books, the numbers say ${c.dists[i]}`); });
  }
  if ((e = one('weather-data'))) {
    const c = calcOf($, e); D.weather = c;
    const rows = e.find('tr').slice(1).map((i, r) => [$(r).find('td').map((j, x) => norm($(x).text())).get()]).get();
    c.cities.forEach((city, i) => { const r = rows.find((x) => x[0] === city); if (!r || r[1] !== `${c.temps[i]}°F` || r[2] !== c.winds[i] || r[3] !== c.precips[i]) f.push(`${P}: the weather table row of ${city} is not its numbers`); });
    if (new Set(c.temps).size !== c.temps.length) f.push(`${P}: two cities with the same temperature`);
    if (c.precips.filter((x) => x !== 'none').length !== 1) f.push(`${P}: not one wet city in the weather table`);
  }
  if ((e = $('[data-tx-nline]')).length) {
    D.nline = {}; e.find('[data-tx-letter]').each((i, x) => { D.nline[$(x).attr('data-tx-letter')] = Number($(x).attr('data-tx-at')); });
    const [a, b] = String(e.find('svg').attr('data-tx-ends')).split(',').map(Number);
    if (Object.values(D.nline).some((v) => !(v > a && v < b))) f.push(`${P}: a number-line letter outside its ends`);
  }
  return D;
}

/** the gate's own answer to one item of a computed row; null = the item has no key to compute (none here) */
function calcAnswer($, it, row, c, D, B, f, P) {
  const iid = $(it).attr('data-c3-item');
  const o = optsOf($, it);
  const text = norm(row.find('[data-tx-line], .t2-word, .c3-wrap, .l2-head').map((j, x) => $(x).text()).get().join(' '));
  const need = (cond, m) => { if (!cond) f.push(`${P} ${iid}: ${m}`); };
  const only = (pred, what) => { const s = o.filter(pred); if (s.length !== 1) { f.push(`${P} ${iid}: ${s.length} options ${what}`); return undefined; } return s[0]; };
  const tail = (re) => (re.exec(iid) || [])[1];
  switch (c.f) {
    case 'cmp': need(c.ask === 'say' ? row.find('[data-tx-num]').map((j, x) => $(x).attr('data-tx-num')).get().join() === `${c.a},${c.b}` : o.includes(String(c.a)) && o.includes(String(c.b)), 'the cards are not its two numbers');
      return c.ask === 'say' ? (c.a > c.b ? 'greater than' : c.a < c.b ? 'less than' : 'equal to') : String(c.ask === 'less' ? Math.min(c.a, c.b) : Math.max(c.a, c.b));
    case 'story10': {
      need(c.op === '+' ? c.a + c.b <= 10 : c.a - c.b >= 0, 'a story outside 10');
      need(new RegExp(`\\b${c.a}\\b`).test(text) && new RegExp(`\\b${c.b}\\b`).test(text), `the story does not say ${c.a} and ${c.b}`);
      const t = tail(/([rsab])$/); return { r: String(c.op === '+' ? c.a + c.b : c.a - c.b), s: c.op === '+' ? '+' : '−', a: String(c.a), b: String(c.b) }[t];
    }
    case 'faces': case 'faces-rev': {
      if (c.f === 'faces') {
        const pic = row.find('img[data-c3-pic]').filter((j, x) => !$(x).closest('[data-c3-item]').length).attr('data-c3-pic');
        const svg = row.find('[data-tx-solidpic], svg[data-tx-solid]').filter((j, x) => !$(x).closest('[data-c3-item]').length).first();
        const m = /^Dip (.+?) in paint/.exec(text);
        const own = pic ? PIC_SOLID[pic.replace(/^(one|many):/, '')] : m ? WORD_SOLID[m[1]] : svg.attr('data-tx-solid') || svg.attr('data-tx-solidpic');
        need(own === c.solid, `the thing shown is a ${own} for the gate, the row says ${c.solid}`);
        const S = SOLID[own] || { shapes: [] };
        for (const x of o) if (!S.shapes.includes(x) && FACE_DEFENSIBLE(S.shapes, x)) f.push(`${P} ${iid}: “${x}” stands beside a ${own}, which a child could defend`);
        return only((x) => S.shapes.includes(x), `are a face of a ${own}`);
      }
      return only((x) => (SOLID[PIC_SOLID[x]] || { shapes: [] }).shapes.includes(c.shape), `have a ${c.shape} face`);
    }
    case 'pgraph-ask': { const P2 = D.pgraph || {}; const v = c.ask === 'most' ? Math.max(...Object.values(P2)) : Math.min(...Object.values(P2)); return only((x) => P2[x] === v, `have the ${c.ask}`); }
    case 'pgraph-more': return D.pgraph ? String(D.pgraph[c.a] - D.pgraph[c.b]) : undefined;
    case 'rocks': {
      const rock = (x) => { const r = $(it).find(`[data-c3-opt="${x}"] svg[data-tx-rock]`).attr('data-tx-rock'); if (!r) return null; const [size, shape, color, texture] = r.split(','); return { size, shape, color, texture }; };
      // two clues: each other rock fits one clue, and the two fit different clues (the child needs both) — review TX3
      const ks = Object.keys(c.want);
      if (ks.length === 2) { const fitsOf = o.map(rock).filter((r) => r && !ks.every((k) => r[k] === c.want[k])).map((r) => ks.filter((k) => r[k] === c.want[k]).join()); need(fitsOf.every((x) => ks.includes(x)) && (fitsOf.length < 2 || new Set(fitsOf).size === 2), 'a wrong rock that does not fit exactly one clue, or both wrong rocks fit the same clue'); }
      return only((x) => { const r = rock(x); return r && Object.entries(c.want).every(([k, v]) => r[k] === v); }, `are ${Object.values(c.want).join(' and ')}`);
    }
    case 'strat': {
      need(text.includes(`${c.a} ${c.op} ${c.b} =`), 'the fact printed is not its numbers');
      if (c.model !== 'own') {
        const s = row.find('[data-tx-model] svg').first();
        if (c.model === 'ten') need(s.attr('data-tx-split') === `${c.a},${c.b}` && Number(s.attr('data-tx-dots')) === c.a + c.b, 'the ten-frame does not show the fact');
        if (c.model === 'ten') need(Math.abs(c.a - c.b) >= 2, 'a make-a-ten fact that is also a double or a near double');
        if (c.model === 'on' || c.model === 'back') need(s.find(`[data-tx-arrow="${c.model === 'back' ? 'left' : 'right'}"]`).length === c.b && s.find('[data-tx-arrow]').length === c.b, 'a hop without its arrowhead, or one pointing the other way');
        if (c.model === 'double') need(s.attr('data-tx-rows') === `${c.a},${c.b}` && Math.abs(c.a - c.b) <= 1, 'the dots are not a double or a near double of the fact');
        if (c.model === 'on' || c.model === 'back') need(s.attr('data-tx-hops') === `${c.a},${c.model === 'back' ? -c.b : c.b}`, 'the hops do not show the fact');
      }
      const t = tail(/([rs])$/); return t === 'r' ? String(c.op === '+' ? c.a + c.b : c.a - c.b) : t === 's' ? STRAT[c.model] : undefined;
    }
    case 'storyfit': {
      const nums = (s) => (s.match(/\d[\d,]*/g) || []).map(num).sort((p, q) => p - q).join();
      const want = [c.a, c.b].sort((p, q) => p - q).join();
      const stories = Object.values(B).filter((v) => v && v.stories).flatMap((v) => v.stories);
      const kindOf = (s) => { for (const t of stories) for (const k of ['add', 'sub']) { const re = new RegExp('^' + t[k].replace(/[.*+?^$()|[\]\\]/g, '\\$&').replace(/\\?\{[NPp]\\?\}/g, '.+?').replace(/\\?\{[ab]\\?\}/g, '[\\d,]+') + '$'); if (re.test(s)) return k === 'add' ? '+' : '−'; } return null; };
      need(text.includes(`${fmt(c.a)} ${c.op} ${fmt(c.b)} = □`), 'the sentence printed is not its numbers');
      return only((x) => nums(x) === want && kindOf(x) === c.op, `tell the story of ${c.a} ${c.op} ${c.b}`);
    }
    case 'storyown': return String(c.mid ? c.b : c.op === '+' ? c.a + c.b : c.a - c.b);
    case 'msr': {
      const art = row.find('svg[data-tx-len]');
      need(Number(art.attr('data-tx-len')) === c.len, 'the thing is drawn another length');
      const thing = art.attr('data-tx-thing');
      const sys = c.units.some((u) => u === 'inch' || u === 'foot') ? 'inch' : c.units.some((u) => u === 'cm' || u === 'rod') ? 'cm' : 'cube';
      need(REAL[sys][thing] && REAL[sys][thing][0] <= c.len && c.len <= REAL[sys][thing][1], `a ${thing} ${c.len} ${sys === 'inch' ? 'inches' : sys === 'cm' ? 'centimeters' : 'cubes'} long is not a real ${thing}`);
      const big = Math.max(...c.units.map((u) => UNIT_LEN[u]));
      c.units.forEach((u) => {
        const r = art.find(`[data-tx-row="${u}"]`); const drawn = r.find('[data-tx-unit]').length;
        need(Number(r.attr('data-tx-count')) === c.len / UNIT_LEN[u] && (drawn === c.len / UNIT_LEN[u] || (c.start && drawn === big / UNIT_LEN[u])), `the ${u} row draws ${drawn} units for a length of ${c.len}`);
      });
      const u = tail(/-(\w+)$/);
      if (u) return String(c.len / UNIT_LEN[u]);
      if (/w$/.test(iid)) { const more = /take more of/.test(norm(row.text())); const sorted = c.units.slice().sort((p, q) => UNIT_LEN[p] - UNIT_LEN[q]); return UNIT_PLURAL[more ? sorted[0] : sorted[sorted.length - 1]]; }
      return undefined;
    }
    case 'msr-why': { const W = Object.values(B).filter((v) => v && v.why).flatMap((v) => v.why).find((w) => norm(w.s) === norm(c.s)); return W ? W.right : undefined; }
    case 'shapes-clue': for (const x of o) need(SIDES[x] !== undefined, `the gate holds no sides for ${x}`); return only((x) => SIDES[x] === c.n, `have ${c.n} sides`);
    case 'shapes-whole': case 'shapes-cut': {
      need(row.find('svg[data-tx-compose]').attr('data-tx-compose') === c.c, 'the picture is another composition');
      return COMPOSE[c.c] ? COMPOSE[c.c][c.f === 'shapes-whole' ? 0 : 1] : undefined;
    }
    case 'quick': {
      const pic = row.find('[data-tx-dicepair]').attr('data-tx-dicepair') || row.find('svg[data-tx-dots]').first().attr('data-tx-dots');
      if (c.kind === 'twodice') need(pic === `${c.a},${c.b}` && c.a + c.b === c.n, 'the two number cubes are not its numbers');
      else need(Number(pic) === c.n, `the picture shows ${pic} for ${c.n}`);
      const t = tail(/([nmw])$/);
      if (t === 'n') return String(c.n);
      if (t === 'm') return String((c.kind === 'double' ? 20 : 10) - c.n);
      if (t === 'w') { for (const x of o) if (x !== `${c.a} and ${c.b}` && x.split(' and ').reduce((s, v) => s + Number(v), 0) === c.n) f.push(`${P} ${iid}: “${x}” also makes ${c.n}, a child could defend it`); return `${c.a} and ${c.b}`; }
      return undefined;
    }
    case 'countstrip': { const k = Number(tail(/-(\d+)$/)); return k ? String(c.s + c.d * (k - 1)) : undefined; }
    case 'glt': need(text.includes(fmt(c.N)), 'the number is not printed'); return only((x) => (c.ask === 'greater' ? num(x) > c.N : num(x) < c.N), `are ${c.ask} than ${c.N}`);
    case 'glt-own': return c.ask === 'greater' ? '<' : '>';
    case 'nline': return D.nline ? only((x) => D.nline[x] === c.v, `mark ${c.v}`) : undefined;
    case 'nline-val': return D.nline && D.nline[c.L] !== undefined ? fmt(D.nline[c.L]) : undefined;
    case 'parts-ask': { if (!D.parts) return undefined; const d = c.ask === 'largest' ? Math.min(...D.parts.dens) : Math.max(...D.parts.dens); return D.parts.letters[D.parts.dens.indexOf(d)]; }
    case 'parts-order': { if (!D.parts) return undefined; const j = Number(tail(/-(\d+)$/)); return D.parts.letters.slice().sort((p, q) => D.parts.dens[D.parts.letters.indexOf(p)] - D.parts.dens[D.parts.letters.indexOf(q)])[j - 1]; }
    case 'parts-rule': need(text.includes(`The ${c.more ? 'more' : 'fewer'} equal parts`), 'the rule printed is the other way'); return c.more ? 'smaller' : 'larger';
    case 'parts-words': need(text.includes(`into ${c.d1} equal parts`) && text.includes(`into ${c.d2} equal parts`), 'the story is not its numbers'); return PART_NAME[c.ask === 'larger' ? Math.min(c.d1, c.d2) : Math.max(c.d1, c.d2)];
    case 'wp': {
      need(text.includes(fmt(c.a)) && text.includes(fmt(c.b)) && (!WP_USES_C.has(c.form) || text.includes(fmt(c.c))), 'the story does not print its numbers');
      const v = WP[c.form] ? WP[c.form](c.a, c.b, c.c) : undefined; need(v > 0 && v <= 999, `an answer ${v} outside 1-999`); return v === undefined ? undefined : fmt(v);
    }
    case 'unknown': {
      const join = c.form.startsWith('join');
      need(join ? c.c === c.a + c.b : c.c === c.a - c.b, 'the story numbers do not add up');
      const [x, y] = c.form.endsWith('result') ? [c.a, c.b] : c.form.endsWith('change') ? [c.a, c.c] : [c.b, c.c];
      need(c.x === x && c.y === y, 'the two numbers given are not the story\'s');
      const bar = row.find('svg[data-tx-bar]').attr('data-tx-bar');
      if (bar) { const want = join ? [c.c, c.a, c.b] : [c.a, c.b, c.c]; const ask = { result: join ? 0 : 2, change: join ? 2 : 1, start: join ? 1 : 0 }[c.form.split('-')[1]]; need(bar === want.map((v, i) => (i === ask ? '?' : String(v))).join('|'), `the bar model ${bar} is not the story`); }
      const [eq, val] = UNKNOWN[c.form](x, y);
      const t = tail(/([er])$/); return t === 'e' ? eq : t === 'r' ? String(val) : undefined;
    }
    case 'graph-concl': { if (!D.graph) return undefined; for (const x of o) if (graphTruth(x, D.graph) === undefined) f.push(`${P} ${iid}: the gate cannot read “${x}”`); return only((x) => graphTruth(x, D.graph) === true, 'are true for the graph'); }
    case 'graph-more': { if (!D.graph) return undefined; const a = D.graph.counts[D.graph.cats.indexOf(c.A)], b = D.graph.counts[D.graph.cats.indexOf(c.B)]; need(a >= b, 'asks how many more of the smaller count'); return String(a - b); }
    case 'graph-predict': { if (!D.graph) return undefined; const s = D.graph.counts.slice().sort((p, q) => q - p); need(s[0] - s[1] >= 4, `a prediction from a lead of ${s[0] - s[1]}`); return D.graph.cats[D.graph.counts.indexOf(s[0])]; }
    case 'savings-table': { need(text.includes(`saves $${c.per} every week`), 'the saving per week is not printed'); const w = Number(tail(/w(\d+)$/)); return w ? `$${c.per * w}` : undefined; }
    case 'savings-act': {
      const t = tail(/([kb])$/);
      if (t === 'k') { need(c.dep ? /^Put in \$/.test(text) : /^Take out \$/.test(text), `the sentence “${text.slice(0, 30)}” is not a ${c.dep ? 'deposit' : 'withdrawal'}`); need(text.includes(`$${c.amt} `), 'the amount is not printed'); return c.dep ? 'deposit' : 'withdrawal'; }
      return t === 'b' ? `$${c.bal}` : undefined;
    }
    case 'savings-goal': { need(c.G % c.per === 0 && text.includes(`costs $${c.G}`), 'the goal is not printed or not a whole number of weeks'); return `week ${c.G / c.per}`; }
    case 'pv-expand': { need(text.includes(`Which is ${fmt(c.n)} in expanded form?`), 'the number is not printed'); for (const x of o) if (x !== expanded(c.n) && x.split(' + ').reduce((s, v) => s + num(v), 0) === c.n) f.push(`${P} ${iid}: “${x}” is also ${fmt(c.n)}`); return expanded(c.n); }
    case 'pv-standard': return fmt(c.parts.split(' + ').reduce((s, v) => s + num(v), 0));
    case 'pv-relate': {
      let m;
      if ((m = /^10 (.+?) = 1 ____$/.exec(c.s))) { const v = placeVal(m[1]) * 10; return Object.keys(PLACE).find((k) => PLACE[k] === v); }
      if ((m = /^1 (.+?) = ____ (.+)$/.exec(c.s))) return fmt(placeVal(m[1]) / placeVal(m[2]));
      return undefined;
    }
    case 'pv-compare': need(text.includes(fmt(c.x)) && text.includes(fmt(c.y)), 'the numbers are not printed'); return c.x > c.y ? '>' : c.x < c.y ? '<' : '=';
    case 'pv-order': { need(text.includes(c.shown.map(fmt).join(', ')), 'the numbers are not printed'); const j = Number(tail(/-(\d+)$/)); return fmt(c.shown.slice().sort((p, q) => p - q)[j - 1]); }
    case 'plan': {
      const has = (...ns) => need(ns.every((n) => text.includes(`$${n}`) || text.includes(` ${n} `)), `the problem does not print ${ns.join(', ')}`);
      if (c.form === 'weeks') { has(c.per, c.G); return `${c.G / c.per} weeks`; }
      if (c.form === 'total') { has(c.per, c.wk); return `$${c.per * c.wk}`; }
      if (c.form === 'first') { has(c.pa, c.pb, c.G); const wa = Math.ceil(c.G / c.pa), wb = Math.ceil(c.G / c.pb); need(wa !== wb, 'both reach the goal the same week'); return wa < wb ? c.A : c.B; }
      if (c.form === 'payback') { has(c.b0, c.int); return `$${c.b0 + c.int}`; }
      if (c.form === 'interest') { has(c.b0, c.pay); return `$${c.pay - c.b0}`; }
      if (c.form === 'left') { has(c.inc, c.sp, c.gv); return `$${c.inc - c.sp - c.gv}`; }
      return undefined;
    }
    case 'mult': {
      const t10 = Math.floor(c.n / 10) * 10, o1 = c.n % 10;
      const area = row.find('svg[data-tx-area]').attr('data-tx-area'); if (area) need(area === `${c.m},${t10},${o1}`, `the area model ${area} is not ${c.n} × ${c.m}`);
      const t = tail(/([abt])$/); return { a: String(t10 * c.m), b: String(o1 * c.m), t: String(c.n * c.m) }[t];
    }
    case 'times': {
      need(text.includes(`has ${c.n} `) && text.includes(`${c.k} times as many`), 'the story is not its numbers');
      const bar = row.find('svg[data-tx-times]').attr('data-tx-times'); if (bar) need(bar === `${c.k},${c.n}`, `the bar model ${bar} is not ${c.k} times ${c.n}`);
      const t = tail(/([ewv])$/); return { e: `${c.k} × ${c.n}`, w: `${c.k} times as many as ${c.n}`, v: String(c.k * c.n) }[t];
    }
    case 'solids-name': { need(row.find('svg[data-tx-solid]').first().attr('data-tx-solid') === c.s, 'the drawing is another solid'); const t = tail(/([nc])$/); if (t === 'n') { for (const x of o) need(!(c.s === 'cube' && x === 'rectangular prism'), '“rectangular prism” beside a cube, a child could defend it'); return SOLID_WORD[c.s]; } return t === 'c' ? (SOLID[c.s].curved ? 'yes' : 'no') : undefined; }
    case 'solids-count': { const q = tail(/-(faces|edges|vertices)$/); return q && SOLID[c.s][q] !== undefined ? String(SOLID[c.s][q]) : undefined; }
    case 'solids-flat': return String(SOLID[c.s].flat);
    case 'solids-which': { const test = SOLIDS_WHICH[c.q]; need(test, `the gate cannot read “${c.q}”`); return test ? only((x) => SOLID[x] && test(x), `answer “${c.q}”`) : undefined; }
    case 'ufrac-dec': case 'ufrac-comp': case 'ufrac-write': {
      const strip = row.find('svg[data-tx-parts]').first(); if (strip.length) need(Number(strip.attr('data-tx-parts')) === c.b && Number(strip.attr('data-tx-shaded')) === c.a, 'the strip is not the fraction');
      const v = c.a / c.b;
      if (c.f === 'ufrac-write') return `${c.a}/${c.b}`;
      if (c.f === 'ufrac-dec') { need(text.includes(`${c.a}/${c.b} =`), 'the fraction is not printed'); return only((x) => x.split(' + ').every((y) => /^1\//.test(y)) && Math.abs(sumVal(x) - v) < 1e-9, `are a sum of unit fractions equal to ${c.a}/${c.b}`); }
      need(text.includes(Array(c.a).fill(`1/${c.b}`).join(' + ') + ' ='), 'the sum is not printed');
      return only((x) => Math.abs(fracVal(x) - v) < 1e-9, `equal ${c.a}/${c.b}`);
    }
    case 'ramp': { if (!D.ramp) return undefined; const i = c.ask === 'least' ? D.ramp.dists.indexOf(Math.min(...D.ramp.dists)) : D.ramp.dists.indexOf(Math.max(...D.ramp.dists)); const h = D.ramp.heights[i]; return `${h} ${h === 1 ? 'book' : 'books'}`; }
    case 'ramp-diff': { if (!D.ramp) return undefined; need(text.includes(`from ${c.j} books than from ${c.i} book`), 'the question names other heights'); const d = (h) => D.ramp.dists[D.ramp.heights.indexOf(h)]; return `${d(c.j) - d(c.i)} cm`; }
    case 'ramp-predict': { if (!D.ramp) return undefined; need(c.max === Math.max(...D.ramp.dists) && c.min === Math.min(...D.ramp.dists), 'the prediction is not read from the table'); need(text.includes(`${D.ramp.heights.length + 1} books high`), 'the new ramp is not one book higher'); return `more than ${c.max} cm`; }
    case 'weather': {
      const W = D.weather; if (!W) return undefined;
      if (c.ask === 'warmest' || c.ask === 'coldest') return W.cities[W.temps.indexOf((c.ask === 'warmest' ? Math.max : Math.min)(...W.temps))];
      if (c.ask === 'wet') return W.cities[W.precips.findIndex((x) => x !== 'none')];
      if (c.ask === 'sym') { const w = row.find('[data-tx-sym]').attr('data-tx-sym'); need(w && w !== 'none' && W.precips.filter((x) => x === w).length === 1, 'the symbol does not name one city'); return W.cities[W.precips.indexOf(w)]; }
      if (c.ask === 'wind') { const m = /wind come from the (\w+)\?/.exec(text); const d = m && m[1]; const at = W.winds.map((x, i) => (x === d ? i : -1)).filter((i) => i >= 0); need(at.length === 1, `${at.length} cities with wind from the ${d}`); return at.length === 1 ? W.cities[at[0]] : undefined; }
      return undefined;
    }
    case 'weather-diff': { const W = D.weather; if (!W) return undefined; const a = W.temps[W.cities.indexOf(c.A)], b = W.temps[W.cities.indexOf(c.B)]; need(a > b, 'asks how much warmer the colder city was'); return `${a - b} degrees`; }
    default: return undefined;
  }
}

function pageFaults(id, lv, built, items, bankOf) {
  const f = [];
  const P = `${id} L${lv}`;
  const B = bankOf(id);
  const $ = cheerio.load(built.html, null, false);
  const root = $('[data-dk^="c3-tx3-"]');
  if (root.length !== 1) return [`${P}: no page root`];
  if (Number(root.attr('data-c3-level')) !== lv) f.push(`${P}: the root says level ${root.attr('data-c3-level')}`);
  const pics = $('[data-c3-pic]').map((i, e) => $(e).attr('data-c3-pic')).get().map((p) => p.replace(/^(many:|one:)/, ''));
  for (const p of new Set(pics)) if (!picExists(p)) f.push(`${P}: the picture ${p} is not in the library`);
  if (new Set(pics.map(isBw)).size > 1) f.push(`${P}: colour and black-and-white pictures mixed`);
  if (/undefined|NaN|\[object/.test($.root().text())) f.push(`${P}: a missing value printed on the page`);
  const D = pageData($, f, P);
  let keyed = 0;
  $('[data-c3-item]').each((i, it) => {
    const iid = $(it).attr('data-c3-item');
    const key = $(it).attr('data-c3-key');
    const optEls = $(it).find('[data-c3-opt]').toArray();
    const opts = optEls.map((o) => $(o).attr('data-c3-opt'));
    const rights = optEls.map((o) => ($(o).attr('data-c3-right') === '1' ? 1 : 0));
    if ($(it).closest('[data-t2-record]').length) { f.push(`${P} ${iid}: an item inside a record part`); return; }
    if (key === undefined || key === '') { f.push(`${P} ${iid}: no key`); return; }
    keyed++;
    if (new Set(opts).size !== opts.length) f.push(`${P} ${iid}: an option twice`);
    if (opts.length) {
      if (opts.length < 2) f.push(`${P} ${iid}: one option only`);
      const r = rights.reduce((a, b) => a + b, 0);
      if (r !== 1) f.push(`${P} ${iid}: not one right option (${r})`);
      else if (opts[rights.indexOf(1)] !== key) f.push(`${P} ${iid}: the key "${key}" is not the right option "${opts[rights.indexOf(1)]}"`);
    }
    const part = $(it).closest('[data-tx-part]');
    const [kind, pool] = String(part.attr('data-tx-part') || ':').split(':');
    const row = $(it).closest('.l2-card');
    const text = norm(row.find('[data-tx-line]').first().text());
    const rowPic = row.find('img[data-c3-pic]').filter((j, im) => !$(im).closest('[data-c3-item]').length).first().attr('data-c3-pic') || null;
    const Pp = B[pool];
    let bank, own;
    const calcRow = $(it).closest('[data-tx-calc]');
    if (calcRow.length) own = calcAnswer($, it, calcRow, calcOf($, calcRow), D, B, f, `${P}`);
    else if (kind === 'sort' && Pp) {
      const c = Pp.cards.find((x) => (x.t ? norm(x.t) === text : x.pic === rowPic));
      if (!c) f.push(`${P} ${iid}: the card "${text}" is not in the bank`);
      else {
        bank = opts.length === 2 && opts[0] === 'good' ? (c.c === 0 ? 'good' : 'not') : Pp.cols[c.c];
        const o2 = ownSort(id, pool, c.t);
        own = o2 === null ? null : o2;
        if (o2 === undefined) f.push(`${P} ${iid}: the gate holds no column for "${text}"`);
      }
      if (own === undefined) own = null;
    } else if (kind === 'choose' && Pp) {
      const x = Pp.items.find((y) => norm(y.s) === text && opts.includes(y.right) && opts.every((o) => o === y.right || y.wrong.includes(o))) || Pp.items.find((y) => norm(y.s) === text);
      if (!x) f.push(`${P} ${iid}: the problem "${text}" is not in the bank`);
      else { bank = x.right; for (const o of opts) if (o !== x.right && !x.wrong.includes(o)) f.push(`${P} ${iid}: the option "${o}" is not the bank's`); }
      own = null;
    } else if (kind === 'pick' && Pp) {
      const x = Pp.items.find((y) => norm(y.q) === text && opts.includes(y.right));
      if (!x) f.push(`${P} ${iid}: the picture question "${text}" is not in the bank`);
      else bank = x.right;
      own = null;
    } else if (kind === 'match' && Pp) {
      const x = Pp.items.find((y) => norm(y.a) === text);
      if (!x) f.push(`${P} ${iid}: the match "${text}" is not in the bank`);
      else {
        bank = x.b;
        for (const o of opts) if (o !== x.b && x.also.includes(o)) f.push(`${P} ${iid}: "${o}" stands beside "${text}", which it could also answer`);
        for (const o of opts) if (o !== x.b && Pp.items.some((y) => norm(y.a) === text && y.b === o)) f.push(`${P} ${iid}: a second right answer "${o}"`);
      }
      own = null;
    } else if (kind === 'order' && Pp) {
      const onPage = part.find('[data-tx-line]').map((j, e) => norm($(e).text())).get();
      const L = Pp.lists.find((l) => l.steps.length === onPage.length && l.steps.every((s) => onPage.includes(norm(s))));
      if (!L) f.push(`${P} ${iid}: the step "${text}" is not in the bank`);
      else bank = String(L.steps.findIndex((s) => norm(s) === text) + 1);
      own = null;
    } else if (kind === 'pgraph' && Pp) {
      const p = $(it).parent().find('[data-c3-pic]').filter((j, x) => !$(x).closest('[data-c3-item]').length).first().attr('data-c3-pic');
      own = D.pgraph && p in D.pgraph ? String(D.pgraph[p]) : undefined;
      if (own !== undefined && $(it).find('.c3-box').length < Math.max(...Object.values(D.pgraph))) f.push(`${P} ${iid}: fewer boxes than the tallest count`);
    } else if (kind === 'ramp' && Pp) {
      const sets = (Pp.sets || []).map((s) => s.means).filter(Boolean);
      const M = sets.find((m) => norm(m.q) === text && opts.includes(m.right));
      if (!M) f.push(`${P} ${iid}: the question "${text}" is not in the bank`); else bank = M.right;
      own = null;
    } else f.push(`${P} ${iid}: an item outside a known part (${kind})`);
    if (bank !== undefined && bank !== key) f.push(`${P} ${iid}: the key "${key}" is not the bank's answer "${bank}"`);
    if (own === undefined) f.push(`${P} ${iid}: the gate holds no answer for "${text || rowPic || iid}"`);
    else if (own !== null && String(own) !== key) f.push(`${P} ${iid}: the key "${key}" is not the gate's answer "${own}"`);
    if (items && opts.length) items.push({ opts, right: rights.indexOf(1), fixed: !!$(it).attr('data-tx-fixed') || kind === 'sort' });
  });
  $('[data-t2-record] [data-c3-right], [data-t2-record][data-c3-right]').each(() => { f.push(`${P}: a record part carries a right answer`); });
  const asked = $('[data-tx-part^="pick"] [data-c3-item], [data-tx-part^="choose"] [data-c3-item], [data-tx-part^="match"] [data-c3-item]').map((i, it) => norm($(it).closest('.l2-card').find('[data-tx-line]').first().text())).get();
  if (new Set(asked).size !== asked.length) f.push(`${P}: a question twice on the page`);
  // the right answers of a choose or pick part are spread (review TX3): none twice while another of the pool never comes
  $('[data-tx-part^="choose:"], [data-tx-part^="pick:"]').each((i, p) => {
    const pool = $(p).attr('data-tx-part').split(':')[1], Pp = B[pool];
    if (!Pp || !Pp.items) return;
    const keys = $(p).find('[data-c3-item]').map((j, it) => $(it).attr('data-c3-key')).get();
    const rights = [...new Set(Pp.items.map((x) => String(x.right)))], n = keys.length, d = Math.min(rights.length, n);
    const cnt = {}; keys.forEach((k) => { cnt[k] = (cnt[k] || 0) + 1; });
    const over = Object.keys(cnt).filter((k) => cnt[k] > Math.ceil(n / d)), never = rights.length <= n ? rights.filter((r) => (cnt[r] || 0) < Math.floor(n / d)) : [];
    if (over.length || never.length) f.push(`${P}: the ${pool} answers are not spread (“${over.concat(never).join('”, “').slice(0, 60)}”)`);
  });
  // a weather table draws the symbol of each precipitation word; a symbol question shows the wet city's symbol
  $('[data-tx-sym]').each((i, e) => { const w = $(e).attr('data-tx-sym'), pic = $(e).find('[data-c3-pic]').attr('data-c3-pic'); if (WSYM_GATE[w] !== pic) f.push(`${P}: the symbol for “${w}” is ${pic}`); });
  const calcRows = $('[data-tx-calc]').filter((i, e) => !/"f":"(pgraph|parts-strips|graph-data|ramp-data|weather-data|savings-start)"/.test($(e).attr('data-tx-calc'))).map((i, e) => $(e).attr('data-tx-calc') + '|' + norm($(e).text())).get();
  if (new Set(calcRows).size !== calcRows.length) f.push(`${P}: a computed question twice on the page`);
  $('[data-tx-part]').filter((i, p) => !$(p).is('[data-t2-record], [data-t2-text]') && !/^learn/.test($(p).attr('data-tx-part'))).each((i, p) => {
    const boxes = $(p).find('.c3-opt').length, chips = $(p).find('.c3-chip').length;
    const h = $(p).prevAll().filter((j, e) => $(e).find('.l2-head').length || $(e).is('.l2-head')).first();
    const heads = [norm(h.find('.l2-head').text() || h.text())].concat($(p).find('.l2-head').map((j, e) => norm($(e).text())).get()).join(' | ');
    if (boxes && chips) f.push(`${P}: a ${$(p).attr('data-tx-part').split(':')[0]} part mixes check boxes and chips`);
    if (boxes && /\bCircle\b/.test(heads)) f.push(`${P}: “Circle” over check boxes (${heads.slice(0, 60)})`);
    if (chips && !boxes && /\bCheck\b/.test(heads)) f.push(`${P}: “Check” over word chips (${heads.slice(0, 60)})`);
    // the part's own heading names what the child does: Circle over chips or pictures, Check over check boxes
    const own = norm(h.find('.l2-head').text() || h.text()), picks = $(p).find('.t2-pick').length;
    if ((chips || picks) && !boxes && !/\bcircle\b/i.test(own)) f.push(`${P}: a part of chips whose heading does not say circle (${own.slice(0, 60)})`);
    if (boxes && !chips && !picks && !/\bcheck\b/i.test(own)) f.push(`${P}: a part of check boxes whose heading does not say check (${own.slice(0, 60)})`);
  });
  // the numbered part headings run 1, 2, 3 down the page
  const partNos = $('.l2-head').filter((i, e) => !$(e).parents('[data-tx-part]').length && $(e).prev().is('.c3-num')).map((i, e) => +norm($(e).prev().text())).get();
  if (partNos.some((n, i) => n !== i + 1)) f.push(`${P}: the part headings are numbered ${partNos.join(', ')}`);
  const open = $('[data-t2-record]').length;
  if (!keyed) f.push(`${P}: no keyed item`);
  const Xp = cheerio.load(built.extra.map((p) => p.bodyHtml).join(''), null, false);
  if (!Xp('[data-c3-teacherpage]').length) f.push(`${P}: no teacher page`);
  else {
    if (keyed && !Xp('[data-c3-teacherlabel]').filter((i, e) => /^Key/.test(norm(Xp(e).text()))).length) f.push(`${P}: the teacher page has no key`);
    if (!/(K|[1-3])\.\d+\.[A-Z]\b/.test(Xp.root().text())) f.push(`${P}: the teacher page names no TEKS line`);
  }
  if (open && !/no wrong answer|Accept:/.test(norm(Xp.root().text()))) f.push(`${P}: the teacher page of an open part does not say what to accept`);
  if (/There is no wrong answer here/i.test(norm(Xp.root().text()))) f.push(`${P}: the teacher page says “there is no wrong answer” over an own part`);
  if (BRITISH_TICK.test($.root().text() + ' ' + Xp.root().text())) f.push(`${P}: British "tick" on the page`);
  if (/\w [.,;:!?]/.test(norm($.root().text()))) f.push(`${P}: a space before a punctuation mark`);
  if (/(^|\s)"|"(\s|$)/.test($.root().text())) f.push(`${P}: straight quotes on the page`);
  return f;
}
const keyVector = (html) => { const $ = cheerio.load(html, null, false); return $('[data-c3-item]').map((i, e) => $(e).attr('data-c3-key') + '@' + $(e).find('[data-c3-opt]').map((j, o) => $(o).attr('data-c3-right') || '0').get().join('')).get().join('|'); };
const LATER_SAME_MAX = 0.35;

/* ================================================================ 4. the tells over many pages */
function tellFaults(id, items, pairs) {
  const f = [];
  const byK = {};
  for (const it of items.filter((x) => !x.fixed)) { const k = it.opts.length; (byK[k] = byK[k] || Array(k).fill(0))[it.right]++; }
  for (const [k, c] of Object.entries(byK)) {
    const n = c.reduce((a, b) => a + b, 0);
    if (n < 60) continue;
    c.forEach((x, i) => { const share = x / n; if (share < 0.5 / k || share > 1.6 / k) f.push(`${id}: the right option sits at place ${i + 1} of ${k} in ${Math.round(share * 100)} % of ${n} items`); });
  }
  for (const two of [false, true]) {
    const its = items.filter((x) => !x.fixed && (two ? x.opts.length === 2 : x.opts.length >= 3) && x.opts.every((o) => o.length > 3 && !/\//.test(o) && !/^[\d$,. ]+(cm|degrees|weeks|books?)?$/.test(o)));
    if (its.length < 60) continue;
    const longest = its.filter((x) => x.opts[x.right].length > Math.max(...x.opts.filter((o, i) => i !== x.right).map((o) => o.length))).length;
    const lim = two ? 0.7 : 0.55;
    if (longest / its.length > lim) f.push(`${id}: the right option is the longest in ${Math.round((100 * longest) / its.length)} % of ${its.length} items (${two ? 'two' : 'three or more'} options)`);
  }
  const fixed = items.filter((x) => x.fixed && x.opts.length <= 3);
  if (fixed.length >= 60) {
    const cnt = {}; for (const x of fixed) { const lab = x.opts[x.right]; cnt[lab] = (cnt[lab] || 0) + 1; }
    for (const [lab, c] of Object.entries(cnt)) if (c / fixed.length > 0.8) f.push(`${id}: "${lab}" is right in ${Math.round((100 * c) / fixed.length)} % of ${fixed.length} fixed rows`);
  }
  for (const [lv, list] of Object.entries(pairs)) {
    if (!list.length) continue;
    const [first, ...rest] = list;
    if (first.same) f.push(`${id} L${lv}: copies 1 and 2 carry the same ${first.keyed ? 'key pattern' : 'page'}`);
    const same = rest.filter((x) => x.same).length;
    if (rest.length && same / rest.length > LATER_SAME_MAX) f.push(`${id} L${lv}: ${same} of ${rest.length} later pairs of copies carry the same ${first.keyed ? 'key pattern' : 'page'}`);
  }
  return f;
}
function riseFaults(id, sig) {
  const f = [];
  const M = ['choose', 'produce', 'words', 'own', 'open', 'kinds', 'reason', 'size', 'wordOpts'];
  for (const lv of [1, 2]) {
    const a = sig[lv], z = sig[lv + 1];
    const newForm = [...(z.forms || [])].some((x) => !(a.forms || new Set()).has(x));
    if (!newForm && !M.some((m) => (z[m] || 0) / z.n > 1.1 * ((a[m] || 0) / a.n) + 0.01)) f.push(`${id}: level ${lv + 1} asks no more than level ${lv} (${M.map((m) => `${m} ${(a[m] / a.n).toFixed(1)}→${(z[m] / z.n).toFixed(1)}`).join(', ')})`);
    if (a.plan === z.plan) f.push(`${id}: levels ${lv} and ${lv + 1} have the same parts`);
  }
  return f;
}
/** the level instruction names what the child does: “check” where every copy has check boxes, never “circle” where no copy has anything to circle */
function verbFaults(id, sig, insOf) {
  const f = [];
  for (const lv of [1, 2, 3]) {
    const ins = insOf(lv), g = sig[lv];
    if (g.boxPages === g.n && g.circlePages === 0 && !/\bcheck\b/i.test(ins)) f.push(`${id} L${lv}: every copy has check boxes, the instruction does not say check (${ins})`);
    if (g.circlePages === 0 && /\bcircle\b/i.test(ins)) f.push(`${id} L${lv}: the instruction says circle, no copy has anything to circle (${ins})`);
  }
  return f;
}

/* ================================================================ run */
(async () => {
  const t0 = Date.now();
  // 1. registry
  const STR = JSON.parse(fs.readFileSync(path.join(WG, 'i18n', 'strings.en.json'), 'utf8'));
  const LVL = JSON.parse(fs.readFileSync(path.join(WG, 'i18n', 'level-instructions.json'), 'utf8'));
  const slugs = new Map(); const titles = new Map();
  for (const dir of ['k', 'g1', 'g2', 'g3', 'pre-k', 'prek', 'p']) {
    const d = path.join(WG, 'types', dir);
    if (!fs.existsSync(d)) continue;
    for (const fn of fs.readdirSync(d).filter((x) => x.endsWith('.js'))) {
      const src = fs.readFileSync(path.join(d, fn), 'utf8');
      const m = /slug:\s*["']([^"']+)["']/.exec(src);
      if (m) { if (!slugs.has(m[1])) slugs.set(m[1], []); slugs.get(m[1]).push(fn); }
      const tm = /en:\s*\{\s*title:\s*"([^"]+)"/.exec(src);
      if (tm) { if (!titles.has(tm[1])) titles.set(tm[1], []); titles.get(tm[1]).push(fn); }
    }
  }
  const types = {};
  const CHECKS = require(path.join(WG, 'types', '_shared', 'en-check-items-tx3.js'));
  const enChecks = fs.readFileSync(path.join(WG, 'types', '_shared', 'en-checks.js'), 'utf8');
  ok(/require\('\.\/en-check-items-tx3\.js'\)/.test(enChecks), 'en-checks.js does not load en-check-items-tx3.js');
  const EXT = TAXONOMY.axes['exercise-type'];
  for (const id of IDS) {
    let t;
    try { t = loadType(id); } catch (e) { ok(false, `${id}: does not load (${e.message})`); continue; }
    types[id] = t;
    const dir = { K: 'k', G1: 'g1', G2: 'g2', G3: 'g3' }[id.split('-')[0]];
    const fn = fs.readdirSync(path.join(WG, 'types', dir)).find((x) => x.startsWith(id + '-'));
    ok(fn, `${id}: no file in types/${dir}`);
    if (fn) ok(new RegExp(`require\\('\\.\\./_shared/en-checks\\.js'\\)\\.hooks\\(module\\.exports, ["']${id}["']\\)\\);\\s*$`).test(fs.readFileSync(path.join(WG, 'types', dir, fn), 'utf8')), `${id}: the file does not end with its check hook`);
    ok(t.id === id, `${id}: the module says ${t.id}`);
    ok(t.exerciseType && Object.prototype.hasOwnProperty.call(EXT, t.exerciseType), `${id}: the exercise type "${t.exerciseType}" is not a key of the taxonomy`);
    ok(JSON.stringify(t.onlyLocales) === '["en"]', `${id}: not English only`);
    ok([1, 2, 3].every((l) => t.difficulty && t.difficulty[l] !== undefined), `${id}: not three levels`);
    ok((slugs.get(t.slug) || []).length === 1, `${id}: the slug ${t.slug} is used by ${(slugs.get(t.slug) || []).join(', ')}`);
    ok(STR[id] && STR[id].title && STR[id].instruction, `${id}: no title or instruction in strings.en.json`);
    ok(STR[id] && STR[id].title && STR[id].title.length <= 70, `${id}: the title is longer than 70 characters`);
    ok(STR[id] && t.i18n && t.i18n.en && STR[id].title === t.i18n.en.title, `${id}: strings.en.json and the type disagree on the title`);
    ok(t.i18n && t.i18n.en && (titles.get(t.i18n.en.title) || []).length === 1, `${id}: the title “${t.i18n && t.i18n.en && t.i18n.en.title}” is used by ${(titles.get(t.i18n && t.i18n.en && t.i18n.en.title) || []).join(', ')}`);
    const L = LVL[id] && (LVL[id].en || LVL[id]);
    const lvTexts = [1, 2, 3].map((l) => { try { return withLevelInstruction(resolveStrings(id, 'en', t), id, l, 'en').instruction; } catch (e) { return ''; } });
    ok(L && [1, 2, 3].every((l) => L[l] && L[l].en) && lvTexts.filter(Boolean).length === 3, `${id}: not three level instructions`);
    ok(new Set(lvTexts).size === 3, `${id}: two levels print the same instruction`);
    ok(!lvTexts.some((x) => BRITISH_TICK.test(x)), `${id}: an instruction says "tick"`);
    let threw = false; try { t.build({ theme: null, difficulty: 1, locale: 'de', unit: null }, { rng: makeRng('1'), variant: 1 }); } catch (e) { threw = true; }
    ok(threw, `${id}: builds a page in another locale`);
    const its = CHECKS[id] || [];
    ok(its.length >= 6, `${id}: ${its.length} check items (6 or more)`);
    for (const x0 of its) { const x = Array.isArray(x0) ? { q: x0[0], right: x0[1], wrong: x0.slice(2) } : x0; ok(x.q && (x.pics ? x.pics.length >= 2 && new Set(x.pics).size === x.pics.length : x.right && x.wrong.length >= 1 && !x.wrong.includes(x.right) && new Set(x.wrong).size === x.wrong.length), `${id}: a check item with its answer twice or among the wrong (${String(x.q).slice(0, 40)})`); }
    ok(typeof t.checkPage === 'function', `${id}: no check hook`);
  }
  console.log(`registry: ${Object.keys(types).length} types`);

  // 2. the bank
  const bf = F.bankFaults();
  ok(!bf.length, `the factory's bank check: ${bf.slice(0, 4).join(' | ')}`);
  const ob = bankFaults(F.typeBank);
  ok(!ob.length, `the bank against the gate's own facts: ${ob.slice(0, 8).join(' | ')} [${ob.length}]`);
  console.log(`bank: ${bf.length + ob.length} faults`);

  // 3 + 4. pages and tells
  let pages = 0;
  const TELL = {};
  for (const id of POISON_ONLY ? IDS.filter((x) => ['G3-918', 'G2-847', 'G3-905'].includes(x)) : Object.keys(types)) {
    const t = types[id]; if (!t) continue;
    const items = []; const pairs = {}; const sig = {};
    for (const lv of [1, 2, 3]) {
      const faults = []; let prev = null; pairs[lv] = [];
      const TB = F.typeBank(id);
      sig[lv] = { choose: 0, produce: 0, words: 0, own: 0, open: 0, kinds: 0, reason: 0, size: 0, wordOpts: 0, forms: new Set(), boxPages: 0, circlePages: 0, n: 0,
        plan: JSON.stringify(TB.plan[lv]) + JSON.stringify(TB.plan[lv].map((x) => x.split(':')[0]).map((k) => (TB[k] && TB[k].lv ? TB[k].lv[lv] : null))) };
      for (let s = 1; s <= SEEDS; s++) {
        let b; try { b = buildPage(t, lv, s); } catch (e) { faults.push(`seed ${s}: ${e.message}`); continue; }
        pages++;
        { const $ = cheerio.load(b.html, null, false); const g = sig[lv]; g.n++;
          $('[data-c3-item]').each((i, e) => { const o = $(e).find('[data-c3-opt]'); if (!o.length) g.produce += 1; else g.choose += o.length; });
          g.reason += $('[data-tx-calc]').length;
          g.wordOpts += $('.c3-opt[data-c3-opt], .c3-chip[data-c3-opt]').length;
          $('[data-tx-calc]').each((i, e) => { const c = JSON.parse($(e).attr('data-tx-calc')); g.forms.add(c.f + (c.ask ? ':' + c.ask : '') + (c.mode ? ':' + c.mode : '') + (c.form ? ':' + c.form : '')); const ns = JSON.stringify(c).match(/\d+/g); if (ns) g.size += Math.max(...ns.map(Number)) / $('[data-tx-calc]').length; });
          g.words += norm($('.t2-read, .t2-word, .t2-title').map((i, e) => $(e).text()).get().join(' ')).split(' ').filter(Boolean).length;
          g.own += $('[data-dk-writerow], .c3-draw, [data-tx-drawprompt]').length; g.open += $('[data-t2-record]').length;
          g.boxPages += $('.c3-opt').length ? 1 : 0; g.circlePages += $('.c3-chip, .t2-pick').length ? 1 : 0;
          g.kinds += new Set($('[data-tx-part]').map((i, e) => $(e).attr('data-tx-part')).get().filter((k) => !/^learn/.test(k))).size; }
        for (const x of pageFaults(id, lv, b, items, F.typeBank)) faults.push(`seed ${s}: ${x}`);
        let words = []; try { words = t.levelSetWords(b.meta) || []; } catch (e) { faults.push(`seed ${s}: levelSetWords throws`); }
        if (!words.length) faults.push(`seed ${s}: no level-set words`);
        const kv = keyVector(b.html);
        if (s % 2 === 0 && prev) pairs[lv].push({ same: b.html === prev.html || (kv === prev.kv && prev.text === norm(b.html.replace(/<[^>]+>/g, ' '))), keyed: !!kv });
        prev = { kv, html: b.html, text: norm(b.html.replace(/<[^>]+>/g, ' ')) };
      }
      ok(!faults.length, `${id} L${lv} pages (${SEEDS} seeds): ${[...new Set(faults.map((x) => x.replace(/^seed \d+: /, '')))].slice(0, 4).join(' | ')} [${faults.length}]`);
    }
    const insOf = (lv) => { try { return withLevelInstruction(resolveStrings(id, 'en', t), id, lv, 'en').instruction; } catch (e) { return ''; } };
    const vf = verbFaults(id, sig, insOf);
    ok(!vf.length, vf.join(' | '));
    const rf = riseFaults(id, sig);
    ok(!rf.length, rf.join(' | '));
    TELL[id] = { items, pairs, sig };
    const tf = tellFaults(id, items, pairs);
    ok(!tf.length, tf.join(' | '));
  }
  console.log(`pages: ${pages} built and checked`);

  // 6a. poisons that need no browser, each against its clean control
  let poisons = 0, killed = 0;
  const judge = (name, faults, re) => { poisons++; const hit = faults.some((x) => re.test(x)); if (hit) killed++; ok(hit, `POISON ${name} survived (${faults.slice(0, 2).join(' | ') || 'no fault'})`); };
  const clean = (name, faults) => ok(!faults.length, `CONTROL ${name} is not clean: ${faults.slice(0, 2).join(' | ')}`);
  if (!NO_POISON) {
    const copy = (id) => JSON.parse(JSON.stringify(F.typeBank(id)));
    const with1 = (id, fn) => { const b = copy(id); fn(b); return (x) => (x === id ? b : F.typeBank(x)); };
    clean('C0 the bank', bankFaults(F.typeBank));
    judge('B1 the right answer among the wrong', bankFaults(with1('G3-918', (b) => { b.choose.items[0].wrong[0] = b.choose.items[0].right; })), /the right answer among the wrong/);
    judge('B2 a match that lists its own answer as also', bankFaults(with1('G3-917', (b) => { b.match.items[0].also.push(b.match.items[0].b); })), /lists its own answer as also/);
    judge('B3 a gas sorted as a liquid', bankFaults(with1('G3-919', (b) => { b.sort.cards.find((c) => /helium/.test(c.t)).c = 1; })), /is gas for the gate, the bank says liquid/);
    judge('B4 a sleeping animal sorted as migration', bankFaults(with1('G3-924', (b) => { b.sort.cards.find((c) => /groundhog/.test(c.t)).c = 0; })), /is hibernation for the gate, the bank says migration/);
    judge('B5 a sort card the gate holds no fact for', bankFaults(with1('G3-922', (b) => { b.sort.cards.push({ t: 'A glacier moves.', c: 0, pic: null }); })), /holds no column for “A glacier moves.”/);
    judge('B6 a can said to be a cube', bankFaults(with1('K-822', (b) => { b.faces.objects[0].solid = 'cube'; })), /is a cylinder for the gate, the bank says cube/);
    judge('B7 no TEKS line', bankFaults(with1('G3-905', (b) => { b.lines = 'place value'; })), /G3-905: no TEKS lines/);
    const RAW = require(path.join(WG, 'data', 'curr-en', 'tx3.js'));
    const rawWith = (id, fn) => { const b = JSON.parse(JSON.stringify(RAW[id])); fn(b); return { [id]: b }; };
    clean('C0b the factory bank rules', F.bankFaults(RAW));
    judge('B8 a write prompt without its key', F.bankFaults(rawWith('G3-919', (b) => { delete b.write.frames[0].accept; })), /has no key of its own/);
    judge('B9 too few problems for a choose part', F.bankFaults(rawWith('G3-918', (b) => { b.choose.items = b.choose.items.slice(0, 3); })), /problems for \d rows/);
    // the page checks
    const page = (id, lv, s = 1) => buildPage(types[id] || loadType(id), lv, s);
    const spoil = (built, fn) => { const $ = cheerio.load(built.html, null, false); fn($); return { ...built, html: $.html() }; };
    const PF = (id, lv, built, bankOf = F.typeBank) => pageFaults(id, lv, built, null, bankOf);
    const swapRight = ($, it) => { const w = it.find('[data-c3-right="0"]').first(); it.find('[data-c3-right="1"]').attr('data-c3-right', '0'); w.attr('data-c3-right', '1'); it.attr('data-c3-key', w.attr('data-c3-opt')); };
    const bump = ($, it) => { const k = it.attr('data-c3-key'); it.attr('data-c3-key', k.replace(/\d+/, (d) => String(Number(d) + 1))); };
    const firstIn = ($, sel) => $(sel).first();
    const cl = page('G3-918', 1); clean('C1 G3-918 L1', PF('G3-918', 1, cl));
    judge('P1 two right options', PF('G3-918', 1, spoil(cl, ($) => { $('[data-tx-part^="choose"] [data-c3-item]').first().find('[data-c3-right="0"]').first().attr('data-c3-right', '1'); })), /not one right option \(2\)/);
    judge('P2 no right option', PF('G3-918', 1, spoil(cl, ($) => { $('[data-c3-item]').first().find('[data-c3-right="1"]').attr('data-c3-right', '0'); })), /not one right option \(0\)/);
    judge('P3 a key that is not the right option', PF('G3-918', 1, spoil(cl, ($) => { $('[data-c3-item]').first().attr('data-c3-key', 'nothing'); })), /is not the right option/);
    judge('P4 a wrong answer marked right, key and all', PF('G3-918', 1, spoil(cl, ($) => swapRight($, $('[data-tx-part^="choose"] [data-c3-item]').first()))), /is not the bank's answer/);
    judge('P5 an item without its key', PF('G3-918', 1, spoil(cl, ($) => { $('[data-c3-item]').first().attr('data-c3-key', ''); })), /no key/);
    judge('P6 an option twice', PF('G3-918', 1, spoil(cl, ($) => { const o = $('[data-tx-part^="choose"] [data-c3-item]').first().find('[data-c3-opt]'); $(o[1]).attr('data-c3-opt', $(o[2]).attr('data-c3-opt')); })), /an option twice/);
    judge('P7 British "tick" on the page', PF('G3-918', 1, spoil(cl, ($) => { $('.t2-read').first().append(' Tick the box.'); })), /British "tick"/);
    judge('P8 straight quotes', PF('G3-918', 1, spoil(cl, ($) => { $('.t2-read').first().append(' "Yes" he said.'); })), /straight quotes/);
    judge('P9 a space before a period', PF('G3-918', 1, spoil(cl, ($) => { $('.t2-read').first().append(' We learn .'); })), /space before a punctuation/);
    judge('P10 a missing value printed', PF('G3-918', 1, spoil(cl, ($) => { $('.t2-read').first().append(' undefined'); })), /missing value/);
    judge('P11 “Circle” over check boxes', PF('G3-918', 1, spoil(cl, ($) => { $('[data-tx-part^="choose"]').prevAll().find('.l2-head').first().text('Read each question. Circle the best answer.'); })), /Circle” over check boxes/);
    const cRamp = page('G3-915', 1); clean('C1b G3-915 L1', PF('G3-915', 1, cRamp));
    judge('P19 a heading over chips that does not say circle', PF('G3-915', 1, spoil(cRamp, ($) => { $('[data-tx-part^="ramp"]').first().prevAll().filter((j, e) => $(e).find('.l2-head').length || $(e).is('.l2-head')).first().find('.l2-head').text('Read the table. Answer the questions.'); })), /heading does not say circle/);
    judge('P20 a heading over check boxes that does not say check', PF('G3-918', 1, spoil(cl, ($) => { $('[data-tx-part^="choose"]').prevAll().find('.l2-head').first().text('Read each question. Answer it.'); })), /heading does not say check/);
    const cMsr = page('G1-862', 2); clean('C1c G1-862 L2', PF('G1-862', 2, cMsr));
    judge('P21 the part headings out of order', PF('G1-862', 2, spoil(cMsr, ($) => { const h = $('.l2-head').filter((i, e) => !$(e).parents('[data-tx-part]').length && $(e).prev().is('.c3-num')); h.first().prev().text('2'); h.eq(1).prev().text('1'); })), /part headings are numbered/);
    judge('P12 a part that mixes check boxes and chips', PF('G3-918', 1, spoil(cl, ($) => { $('[data-tx-part^="choose"] [data-c3-item]').first().find('.c3-opt').first().attr('class', 'c3-chip'); })), /mixes check boxes and chips/);
    judge('P13 the teacher page without its key', PF('G3-918', 1, { ...cl, extra: cl.extra.map((p) => ({ ...p, bodyHtml: p.bodyHtml.replace(/>Key</g, '>Notes<') })) }), /the teacher page has no key/);
    judge('P14 the teacher page without its TEKS line', PF('G3-918', 1, { ...cl, extra: cl.extra.map((p) => ({ ...p, bodyHtml: p.bodyHtml.replace(/\b3\.\d+\.[A-Z]/g, 'TEKS') })) }), /names no TEKS line/);
    const cs = page('G3-919', 3); clean('C2 G3-919 L3 (sort, choose, write)', PF('G3-919', 3, cs));
    judge('P15 a sorting card put in the wrong column (bank and key agree, the gate does not)', PF('G3-919', 3, spoil(cs, ($) => swapRight($, $('[data-tx-part^="sort"] [data-c3-item]').first())), with1('G3-919', (b) => { const $ = cheerio.load(cs.html, null, false); const tx = norm($('[data-tx-part^="sort"] [data-tx-line]').first().text()); const c = b.sort.cards.find((x) => x.t === tx); c.c = (c.c + 1) % 3; })), /is not the gate's answer|is not the bank's answer/);
    judge('P16 a record part with a right answer', PF('G3-919', 3, spoil(cs, ($) => { $('[data-t2-record]').first().append('<span data-c3-opt="x" data-c3-right="1"></span>'); })), /record part carries a right answer/);
    judge('P17 an open part whose teacher page does not say "no wrong answer"', PF('G3-919', 3, { ...cs, extra: cs.extra.map((p) => ({ ...p, bodyHtml: p.bodyHtml.replace(/no wrong answer|Accept:/g, 'one answer') })) }), /does not say what to accept/);
    judge('P18 a picture not in the library', PF('K-822', 1, spoil(page('K-822', 1), ($) => { $('[data-c3-pic]').first().attr('data-c3-pic', 'classroom/unicornbook'); })), /not in the library/);
    // the computed questions: each key moved to a wrong option (key and mark together) or a written answer off by one
    const CALC = [
      ['K-820', 1, 'cmp', 'swap'], ['K-821', 1, 'story', 'bump'], ['K-822', 1, 'faces', 'swap'], ['K-823', 1, 'pgraphq', 'swap'], ['K-829', 1, 'rocks', 'swap'],
      ['G1-860', 1, 'strat', 'bump'], ['G1-861', 1, 'storyfit', 'swap'], ['G1-862', 1, 'msr', 'bump'], ['G1-863', 1, 'shapes', 'swap'], ['G1-865', 1, 'quick', 'bump'],
      ['G1-866', 1, 'countstrip', 'bump'], ['G2-840', 1, 'glt', 'swap'], ['G2-841', 1, 'parts', 'swap'], ['G2-842', 1, 'wp', 'bump'], ['G2-843', 1, 'unknown', 'bump'],
      ['G2-845', 1, 'shapes', 'swap'], ['G2-847', 1, 'graph', 'swap'], ['G2-848', 1, 'savings', 'bump'], ['G3-905', 1, 'pv', 'swap'], ['G3-906', 2, 'plan', 'swap'],
      ['G3-909', 1, 'mult', 'bump'], ['G3-910', 1, 'times', 'swap'], ['G3-911', 2, 'solids', 'bump'], ['G3-912', 1, 'ufrac', 'swap'], ['G3-915', 1, 'ramp', 'swap'], ['G3-926', 1, 'weather', 'swap'],
    ];
    for (const [id, lv, kind, how] of CALC) {
      const c0 = page(id, lv); clean(`CC ${id} L${lv} (${kind})`, PF(id, lv, c0));
      judge(`PC ${id} ${kind}: a computed key ${how === 'swap' ? 'moved to a wrong option' : 'off by one'}`, PF(id, lv, spoil(c0, ($) => {
        const it = $(`[data-tx-part^="${kind}:"] [data-tx-calc] [data-c3-item]`).filter((i, e) => (how === 'swap' ? $(e).find('[data-c3-opt]').length > 1 : !$(e).find('[data-c3-opt]').length && /\d/.test($(e).attr('data-c3-key')))).first();
        if (how === 'swap') swapRight($, it); else bump($, it);
      })), /is not the gate's answer/);
    }
    const ck = page('K-823', 1);
    judge('PD1 a picture to count left out of the scatter', PF('K-823', 1, spoil(ck, ($) => { $('[data-tx-scatter] [data-c3-pic]').first().closest('[data-dk-box]').remove(); })), /the picture graph scatters/);
    const cr = page('G3-915', 1);
    judge('PD2 the ramp table printed with a wrong distance', PF('G3-915', 1, spoil(cRamp, ($) => { const td = $('[data-tx-calc*="ramp-data"] tr').eq(2).find('td').eq(1).find('span'); td.text('999 cm'); })), /the ramp table prints 999 cm/);
    const cw = page('G3-926', 1);
    judge('PD3 the weather table printed with a wrong temperature', PF('G3-926', 1, spoil(cw, ($) => { const td = $('[data-tx-calc*="weather-data"] tr').eq(1).find('td').eq(1).find('span'); td.text('0°F'); })), /weather table row of .* is not its numbers/);
    const cn = page('G2-840', 1);
    judge('PD4 two letters swapped on the number line', PF('G2-840', 1, spoil(cn, ($) => { const m = $('[data-tx-nline] [data-tx-letter]'); const a = $(m[0]).attr('data-tx-letter'), b = $(m[1]).attr('data-tx-letter'); $(m[0]).attr('data-tx-letter', b); $(m[1]).attr('data-tx-letter', a); })), /is not the gate's answer|options mark/);
    judge('PD5 a second option that is also greater', PF('G2-840', 1, spoil(cn, ($) => { const it = $('[data-tx-calc*=\'"f":"glt"\'] [data-c3-item]').first(); const c = JSON.parse(it.closest('[data-tx-calc]').attr('data-tx-calc')); const w = it.find('[data-c3-right="0"]').first(); w.attr('data-c3-opt', String(c.ask === 'greater' ? c.N + 7 : c.N - 7)); })), /2 options are (greater|less) than/);
    let p6 = null;
    for (let sd = 1; sd <= 40 && !p6; sd++) { const b = page('K-822', 1, sd); const $ = cheerio.load(b.html, null, false); const it = $('[data-tx-calc*=\'"rectangular_prism"\'] [data-c3-item]').first(); if (!it.length) continue; const w = it.find('[data-c3-right="0"]').first(); w.attr('data-c3-opt', 'square'); p6 = { ...b, html: $.html() }; }
    ok(p6, 'POISON PD6 found no page to spoil');
    if (p6) judge('PD6 “square” beside the face of a box', PF('K-822', 1, p6), /“square” stands beside a rectangular_prism/);
    const cg = page('G2-847', 1);
    judge('PD7 a second true sentence beside the graph', PF('G2-847', 1, spoil(cg, ($) => { const row = $('[data-tx-calc*="graph-data"]'); const c = JSON.parse(row.attr('data-tx-calc')); const it = $('[data-tx-calc*="graph-concl"] [data-c3-item]').first(); const mx = c.cats[c.counts.indexOf(Math.max(...c.counts))]; it.find('[data-c3-right="0"]').first().attr('data-c3-opt', `${mx.charAt(0).toUpperCase() + mx.slice(1)} got the most votes.`); })), /2 options are true|an option twice/);
    judge('PD8 the graph printed with another count', PF('G2-847', 1, spoil(cg, ($) => { const row = $('[data-tx-calc*="graph-data"]'); const c = JSON.parse(row.attr('data-tx-calc')); c.counts[0] += 1; row.attr('data-tx-calc', JSON.stringify(c)); })), /the graph does not print/);
    const cm = page('G1-862', 1);
    judge('PD9 a measuring row drawn one unit short', PF('G1-862', 1, spoil(cm, ($) => { $('[data-tx-row] [data-tx-unit]').first().remove(); })), /row draws \d+ units/);
    const cq = page('G1-865', 1);
    judge('PD10 a ten-frame drawn with another number of dots', PF('G1-865', 1, spoil(cq, ($) => { const s = $('svg[data-tx-dots]').first(); s.attr('data-tx-dots', String(Number(s.attr('data-tx-dots')) + 1)); })), /the picture shows/);
    // the tells
    const tk = Object.keys(TELL).find((x) => TELL[x].items.filter((i) => !i.fixed).length >= 200);
    const tc = TELL[tk] || { items: [], pairs: {} };
    clean('C13 the tells of a clean type', tellFaults('T', tc.items, tc.pairs));
    judge('T1 the right option always first', tellFaults('T', tc.items.map((x) => ({ ...x, right: 0, fixed: false })), {}), /sits at place 1 of/);
    judge('T2 the right option never first', tellFaults('T', tc.items.map((x) => ({ ...x, right: x.opts.length - 1, fixed: false })), {}), /sits at place 1 of .* in 0 %/);
    judge('T3 the right option always the longest', tellFaults('T', Array.from({ length: 120 }, () => ({ opts: ['a short one', 'a much longer right answer here', 'tiny one'], right: 1, fixed: false })), {}), /is the longest in 100 %/);
    judge('T4 one sorting column nearly always right', tellFaults('T', Array.from({ length: 100 }, () => ({ opts: ['solid', 'liquid'], right: 0, fixed: true })), {}), /"solid" is right in 100 %/);
    judge('T5 copies 1 and 2 alike', tellFaults('T', [], { 1: [{ same: true, keyed: true }, { same: false, keyed: true }] }), /copies 1 and 2 carry the same key pattern/);
    judge('T6 later copies alike', tellFaults('T', [], { 2: [{ same: false, keyed: true }].concat(Array.from({ length: 20 }, (_, i) => ({ same: i < 10, keyed: true }))) }), /later pairs of copies/);
    const sg = tc.sig;
    if (sg) {
      clean('C14 the levels of a clean type', riseFaults('T', sg));
      judge('T7 level 2 the same page as level 1', riseFaults('T', { ...sg, 2: sg[1] }), /level 2 asks no more than level 1/);
      judge('T8 level 3 asks less than level 2', riseFaults('T', { ...sg, 3: { choose: 0, produce: 0, words: 0, own: 0, open: 0, kinds: 0, reason: 0, n: 1, plan: 'x' } }), /level 3 asks no more than level 2/);
      const vI = (lv) => ['', 'Read and circle.', 'Read and check.', 'Read and write.'][lv];
      clean('C15 the verbs of the level instructions', verbFaults('T', { 1: { n: 4, boxPages: 0, circlePages: 4 }, 2: { n: 4, boxPages: 4, circlePages: 0 }, 3: { n: 4, boxPages: 1, circlePages: 2 } }, vI));
      judge('T9 every copy has check boxes, the instruction says circle', verbFaults('T', { 1: { n: 4, boxPages: 4, circlePages: 0 }, 2: { n: 4, boxPages: 4, circlePages: 0 }, 3: { n: 4, boxPages: 1, circlePages: 2 } }, vI), /T L1: every copy has check boxes/);
      judge('T10 the instruction says circle, nothing to circle', verbFaults('T', { 1: { n: 4, boxPages: 2, circlePages: 0 }, 2: { n: 4, boxPages: 4, circlePages: 0 }, 3: { n: 4, boxPages: 1, circlePages: 2 } }, vI), /T L1: the instruction says circle, no copy/);
    }
  }

  // 5. render
  let swept = 0;
  if (!NO_RENDER) {
    const puppeteer = require(require.resolve('puppeteer', { paths: [WG] }));
    const { renderInstance } = require(path.join(WG, 'render', 'render-instance.js'));
    const OUTD = path.join(require('os').tmpdir(), 'verify-curr-en-tx3');
    fs.mkdirSync(OUTD, { recursive: true });
    const browser = await puppeteer.launch({ headless: 'new' });
    const page = await browser.newPage();
    const swap = async (html, extra) => {
      await page.evaluate((h, xs) => { document.querySelector('main.ws-body').innerHTML = h; const ex = [...document.querySelectorAll('[data-lcs-extra-page]')]; ex.forEach((e, i) => { const body = e.querySelector('main') || e; if (xs[i] != null && body) body.innerHTML = xs[i]; }); }, html, extra || []);
      await page.evaluate(() => Promise.all([...document.images].map((im) => (im.complete ? 1 : new Promise((r) => { im.onload = im.onerror = r; })))));
      await page.evaluate(() => document.fonts.ready.then(() => 1));
    };
    const strsOf = (id, t, lv) => withLevelInstruction(resolveStrings(id, 'en', t), id, lv, 'en');
    try {
      for (const id of POISON_ONLY ? [] : Object.keys(types)) {
        const t = types[id];
        for (const lv of [1, 2, 3]) {
          for (let v = 1; v <= 2; v++) {
            const base = `${id}-L${lv}-v${v}`;
            let r; try { r = await renderInstance({ type: t, theme: null, difficulty: lv, locale: 'en', strings: strsOf(id, t, lv), variant: v, page, outDir: OUTD, baseName: base }); } catch (e) { ok(false, `${base}: ${e.message}`); continue; }
            const bad = [].concat(r.qa.lints || [], r.qa.verify || []);
            ok(!bad.length, `${base}: ${bad.slice(0, 3).join(' | ')}`);
            for (const x of fs.readdirSync(OUTD).filter((n) => n.startsWith(base))) try { fs.unlinkSync(path.join(OUTD, x)); } catch (e) {}
          }
          const seen = new Set(); const faults = [];
          for (let s = 1; s <= SWEEP; s++) {
            const b = buildPage(t, lv, s);
            const h = crypto.createHash('sha1').update(b.html).digest('hex');
            if (seen.has(h)) continue; seen.add(h);
            await swap(b.html, b.extra.map((x) => x.bodyHtml));
            for (const x of await t.verify(page)) faults.push(`seed ${s}: ${x}`);
          }
          swept += seen.size;
          ok(!faults.length, `${id} L${lv} layout sweep (${seen.size} distinct): ${faults.slice(0, 4).join(' | ')} [${faults.length}]`);
        }
        process.stdout.write(id + ' ');
      }
      // 6b. render poisons: a page spoiled in the browser must fail its verify, each against the clean page
      if (!NO_POISON) {
        let t, base, baseX;
        const set = async (id, lv) => { t = types[id] || loadType(id); await renderInstance({ type: t, theme: null, difficulty: lv, locale: 'en', strings: strsOf(id, t, lv), variant: 1, page, outDir: OUTD, baseName: 'poison-' + id }); base = await page.evaluate(() => document.querySelector('main.ws-body').innerHTML); baseX = await page.evaluate(() => [...document.querySelectorAll('[data-lcs-extra-page]')].map((e) => (e.querySelector('main') || e).innerHTML)); await swap(base, baseX); clean(`CR ${id} L${lv} in the browser`, await t.verify(page)); };
        const RP = async (name, fn, re) => { await swap(base, baseX); await page.evaluate(fn); judge(name, await t.verify(page), re); };
        await set('G3-918', 1);
        await RP('R1 the page too tall (a part grown by 200 px)', () => { const c = document.querySelector('[data-dk^="c3-tx3-"] [data-dk-box]'); c.style.marginTop = '200px'; }, /stack is \d+ px|exceeds|footer/);
        await RP('R2 the page too short (only its first part left)', () => { [...document.querySelectorAll('[data-tx-part]')].slice(1).forEach((c) => c.remove()); }, /stack is \d+ px/);
        await RP('R3 a reading line below its size', () => { document.querySelector('.t2-read').style.fontSize = '11px'; }, /reading line below/);
        await RP('R4 a check box below 22 px', () => { document.querySelector('.c3-opt svg').style.width = '12px'; }, /check box below 22/);
        await RP('R5 a sentence over four lines', () => { const e = [...document.querySelectorAll('[data-tx-line]')].sort((p, q) => q.textContent.length - p.textContent.length)[0]; e.style.width = '60px'; }, /runs over four lines/);
        await set('G3-919', 3);
        await RP('R6 a writing row too low for a child', () => { const r = document.querySelector('[data-dk-writerow]'); r.style.height = '20px'; r.style.overflow = 'hidden'; }, /writing row \d+ px tall/);
        await RP('R7 a record part with a right answer', () => { document.querySelector('[data-t2-record]').dataset.c3Right = '1'; }, /record part carries a right answer/);
        await set('G1-866', 1);
        await RP('R8 a number box below 40 × 34 px', () => { const b = document.querySelector('[data-tx-nbox] > .c3-box'); b.style.width = '20px'; b.style.height = '20px'; }, /number box below 40/);
        await set('K-822', 3);
        await RP('R9 a picture shrunk to 20 px', () => { const im = document.querySelector('[data-dk^="c3-tx3-"] img'); im.style.width = '20px'; im.style.height = '20px'; im.style.minWidth = '0'; }, /a picture 20 px wide/);
        await RP('R10 a picture option below 52 px', () => { const p = document.querySelector('.t2-pick'); p.style.width = '30px'; p.style.height = '30px'; p.style.overflow = 'hidden'; p.style.padding = '0'; }, /picture option below 52/);
        await set('G2-840', 1);
        await RP('R11 two number-line letters on one place', () => { const m = [...document.querySelectorAll('[data-tx-letter]')]; m[1].setAttribute('transform', `translate(${m[0].getBoundingClientRect().left - m[1].getBoundingClientRect().left} 0)`); }, /overlap/);
        await set('G1-862', 1);
        await RP('R12 a measuring unit moved off the row', () => { const u = document.querySelectorAll('[data-tx-row] [data-tx-unit]')[1]; u.setAttribute('transform', 'translate(30 0)'); }, /gap or an overlap/);
      }
    } finally { await browser.close(); try { fs.rmSync(OUTD, { recursive: true, force: true }); } catch (e) {} }
    console.log(`\nrender + layout sweep: ${swept} distinct pages (seeds 1..${SWEEP})`);
  }
  if (!NO_POISON) console.log(`poisons: ${killed} of ${poisons} killed`);
  console.log(`\n${fails.length ? 'FAIL' : 'PASS'} — ${pass} assertions passed, ${fails.length} failed (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
  for (const x of fails.slice(0, Number(process.env.GATE_SHOW || 40))) console.log('  x ' + String(x).slice(0, 400));
  process.exit(fails.length ? 1 : 0);
})();
