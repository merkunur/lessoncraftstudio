/**
 * K-285 — Dot-to-Dot 1 to 20 (nt20-B; `dot-to-dot`, K, K.CC.A.1 / d3 K.CC.A.2).
 * One big hidden picture as numbered dots: find the coral dot 1, draw to 2,
 * to 3 … and a whale / rocket / star appears. A counting strip along the
 * bottom is the counting-sequence apparatus. d1 = "finish the picture" (dots
 * 1-10 numbered, the rest pre-printed in light ink) · d2 = 1…20 · d3 = the
 * counting-on window 11…30 (K.CC.A.2: count forward from a number other
 * than 1). The answer path is never drawn; every label placement is
 * collision-checked. Figure names are never printed (the reveal is the point).
 */
'use strict';
const dotFigure = require('../../primitives/dot-figure.js');
const { numberStrip } = require('../../templates/components-b2.js');
const { COLLATION } = require('../../data/b2/collation.js');
const { DOT_FIGURES } = require('../../data/b2/figures.js');
const sceneDotFigure = require('../../primitives/scene-dot-figure.js');
const platform = require('../../lib/platform/index.js');
const FL = require('../../lib/fl-art.js');

// ---------------------------------------------------------------- Level Set (2026-10-06): the 200 scene pictures
// The published page of every face (level 2, copy 1) is built exactly as before. Every NEW page takes its picture from
// the Color by Number scenes (data/d2d/<id>.json, tools/d2d-build.js): the scene is printed, its hero's outline is the
// dots. A copy's picture is pool[offset + seedVariant - 1], the pool = the scenes whose outline keeps its shape at that
// level's dot count, in a complexity band of the level (simple at level 1, complex at level 3), so no picture comes
// twice in one face. Settings per face and level: LEVEL_SET[id][level] — merged over the face's published config.
const LS_BANDS = { low: [0, 1 / 3], mid: [1 / 3, 2 / 3], high: [2 / 3, 1], lowHalf: [0, 1 / 2], highHalf: [1 / 2, 1], all: [0, 1] };
const EASY = { labelPx: 24, chip: 34, lite: true };
const HARD = { labelPx: 18, strip: false };
// v2 (2026-10-07, after the operator's review): the picture keeps its own lines; the numbered dots replace ONE stretch
// of its outline (data/d2d fit[N]), so a face's dot count = the numbers it prints. No grey pre-printed remainder.
const levelsFixed = (offset) => ({
  1: { ...EASY, scene: { n: 20, band: 'low', offset } },
  2: { scene: { n: 20, band: 'mid', offset } },
  3: { ...HARD, scene: { n: 20, band: 'high', offset } },
});
const levelsWindow = (offset) => ({   // 1-10, 11-20, 10 back to 1: ten numbers at every level
  1: { ...EASY, count: 10, window: null, scene: { n: 10, band: 'low', offset } },
  2: { count: 10, window: null, scene: { n: 10, band: 'mid', offset } },
  3: { ...HARD, count: 10, window: null, scene: { n: 10, band: 'high', offset } },
});
const levelsOpen = (offset) => ({   // count by 2s / 5s / 10s: ten numbers (2-20, 5-50, 10-100); the harder level twenty (2-40 …)
  1: { ...EASY, count: 10, window: null, scene: { n: 10, band: 'low', offset } },
  2: { count: 10, window: null, scene: { n: 10, band: 'mid', offset } },
  3: { ...HARD, count: 20, window: null, scene: { n: 20, band: 'high', offset, avoid: [{ n: 10, band: 'low' }, { n: 10, band: 'mid' }] } },
});
const LEVEL_SET = {
  'K-285': levelsFixed(0),
  'K-296': levelsFixed(3),
  'G1-294': levelsFixed(7),
  'K-294': levelsWindow(0),
  'K-295': levelsWindow(5),
  'K-308': levelsWindow(10),
  'G1-285': levelsOpen(0),
  'G2-304': levelsOpen(5),
  'G2-314': levelsOpen(10),
  // the whole alphabet (level 3) has the fewest pictures; levels 1 and 2 leave those to it (no picture twice in a face)
  'K-309': {
    1: { ...EASY, count: 10, scene: { n: 10, band: 'all', offset: 15, avoid: [{ n: 'alpha', band: 'all' }, { n: 20, band: 'mid' }] } },
    2: { count: 20, scene: { n: 20, band: 'mid', offset: 15, avoid: [{ n: 'alpha', band: 'all' }] } },
    3: { ...HARD, count: 'alpha', scene: { n: 'alpha', band: 'all', offset: 0 } },
  },
};
let _scenes = null, _review = null, _index = null;
function d2dReview() { return (_review = _review || require('../../data/d2d/review.js')); }
// the 200 scenes (data/d2d/<id>.json, ~150 KB each). In Node every scene is read whole, as before. In a maker (the
// browser) only data/d2d/index.json is preloaded — each scene's fit summary and, per figure setting, which scenes'
// numbers find room (tools/build-d2d-index.js) — and the ONE picture a page uses is fetched when it is drawn
// (lib/platform: a missing art file is fetched and the build retried; makers 2026-11-02)
const D2D_DIR = require('path').join(__dirname, '..', '..', 'data', 'd2d');
const d2dIndex = () => (_index = _index || platform.readJson(require('path').join(D2D_DIR, 'index.json')));
function d2dScenes() {
  if (_scenes) return _scenes;
  // the index lists every scene file, sorted by name (the order the folder was read before; tools/build-d2d-index.js
  // --check keeps it current): Node reads each whole, a maker keeps the light entries
  const list = d2dIndex().scenes;
  _scenes = platform.kind === 'browser' ? list.map((e) => ({ ...e, light: true })) : list.map((e) => platform.readJson(require('path').join(D2D_DIR, e.id + '.json')));
  return _scenes;
}
/** a scene with its outline and art (a light index entry is read in full only here) */
const fullScene = (s) => (s.light ? platform.readJson(require('path').join(D2D_DIR, s.id + '.json')) : s);
/** the copy number that picks a level's picture: a Level Set wave's seedVariant (an integer) or the variant; a maker's
 *  fresh-seed retry passes "<variant>.<k>" and moves k pictures on (2026-11-02: "1.1" made the index fractional) */
function copyOf(ctx) {
  const s = String((ctx && (ctx.seedVariant || ctx.variant)) || 1);
  if (/^\d+$/.test(s)) return +s;
  const [v, k] = s.split('.');
  return (+v || 1) + (+k || 0);
}
/** the ANSWER KEY of a dot-to-dot (makers 2026-11-02): the path joined in order, dot 1 to the last numbered dot (and back
 *  to dot 1 when the outline is closed), drawn over the picture under nothing else — the finished picture a teacher
 *  checks. The worksheet itself is never touched: `key` is false on every catalogue build. */
function withPath(fig, closed) {
  const pts = fig.points.slice(0, fig.labels.length).concat(closed ? [fig.points[0]] : []);
  const line = `<polyline points="${pts.map(([x, y]) => x.toFixed(1) + ',' + y.toFixed(1)).join(' ')}" fill="none" stroke="#F2784B" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round" data-lcs-key-sample="1"/>`;
  // the key's title carries " — Answer Key" and may take a second line: the picture is drawn 6 % smaller there (its
  // viewBox unchanged), so the key never reaches the footer
  return fig.svg.replace(/<\/svg>\s*$/, line + '</svg>').replace(/^(<svg\b[^>]*?)\swidth="([\d.]+)"\sheight="([\d.]+)"/, (m, h, w, hh) => `${h} width="${(+w * 0.94).toFixed(1)}" height="${(+hh * 0.94).toFixed(1)}"`);
}
/** the key of a figure setting in the index (a short, stable string hash) */
function figKey(fig) { const t = JSON.stringify(fig); let h1 = 5381, h2 = 52711; for (let i = 0; i < t.length; i++) { const c = t.charCodeAt(i); h1 = (h1 * 33) ^ c; h2 = (h2 * 33) ^ c; } return (h1 >>> 0).toString(36) + (h2 >>> 0).toString(36); }
/** the pool of a level: scenes whose outline keeps its shape at n dots AND whose numbers all find a free place with
 *  this level's figure settings (fig = the sceneDotFigure options minus the scene), ordered by complexity, in the band */
const _placeable = new Map();
function d2dPool(sc, n, fig, alphaLen) {
  // pictures refused after reading their solved sheets (data/d2d/review.js); a refusal at n dots holds at every larger
  // count too (more dots follow the same tail, wing or ears more closely, so the same numbers bunch)
  const R = d2dReview(), refused = {};
  for (const k of Object.keys(R)) if (+k <= n) Object.assign(refused, R[k]);
  const fits = (s) => {
    if (!fig) return true;
    const key = s.id + '|' + JSON.stringify(fig);
    if (!_placeable.has(key)) {
      let ok = true;
      if (s.light) {   // a maker: the index says (a setting the index does not know is tried — the page is then gated)
        const set = d2dIndex().placeable[figKey(fig)];
        ok = !set || set.includes(s.id);
      } else {
        // fig.minGap (G1-486): the dots must also keep that many px apart at this width — the type's verify refuses a
        // page whose dots crowd, and the browser must not pick such a picture either (it reads this test from the index)
        try {
          const f = sceneDotFigure({ scene: s, ...fig });
          if (fig.minGap) for (let i = 0; ok && i < f.points.length; i++) for (let j = i + 1; ok && j < f.points.length; j++) if (Math.hypot(f.points[i][0] - f.points[j][0], f.points[i][1] - f.points[j][1]) < fig.minGap) ok = false;
        } catch (e) { ok = false; }
      }
      _placeable.set(key, ok);
    }
    return _placeable.get(key);
  };
  const avoid = new Set((sc.avoid || []).flatMap((a) => { const an = a.n === 'alpha' ? alphaLen : a.n; return an ? d2dPool(a, an, null, alphaLen).map((s) => s.id) : []; }));
  const ok = d2dScenes().filter((s) => s.fit[n] && s.fit[n].ok && !refused[s.id] && !avoid.has(s.id) && !(sc.no10 && s.fit[10] && s.fit[10].ok));
  const cx = (s) => (s.fit[20] && s.fit[20].complexity) || s.fit[n].complexity;
  ok.sort((a, b) => cx(a) - cx(b) || (a.id < b.id ? -1 : 1));
  const [lo, hi] = LS_BANDS[sc.band];
  // the band is cut BEFORE the placement test: levels with different numeral sizes must cut the same bands, or one
  // picture lands in two levels of a face (found 2026-10-07: G1-294 fish at L2 and L3)
  return ok.slice(Math.floor(lo * ok.length), Math.floor(hi * ok.length)).filter(fits);
}

/** a picture of the flagship library (docs/makers/FLAGSHIP.md): one drawing, its own lines are the whole picture */
function libScene(key) {
  const sc = platform.readJson(require('path').join(FL.DIR, 'd2d', FL.slugOf(key) + '.json'));
  for (const v of Object.values(sc.fit)) if (v.ok && !v.ink) { v.art = v.lite; v.ink = v.liteInk; }
  return sc;
}
/** does the figure keep this level's rules? (fig.minGap: G1-486, K-505 … the dots keep that many px apart) */
function figureOf(scene, fig) {
  const f = sceneDotFigure({ scene, ...fig });
  if (fig.minGap) for (let i = 0; i < f.points.length; i++) for (let j = i + 1; j < f.points.length; j++) if (Math.hypot(f.points[i][0] - f.points[j][0], f.points[i][1] - f.points[j][1]) < fig.minGap) throw new Error('dots too close');
  return f;
}
/**
 * The picture of a page: the teacher's own choice, else the next of her theme, else the copy's place in the published pool
 * (a published copy is drawn as it always was), and past that pool the next picture of the library, so New version never
 * runs dry. Reports the library pool to the screen (role "art": the picker and the theme tiles).
 * → { scene, f } or null when only the caller's hand figures are left
 */
const _libFigs = new Map();   // every figure setting a library page was asked for (tools/build-d2d-index.js measures each)
/** the library slugs refused at a figure setting: index.libRefused = { slugs, sets: { <figKey>: base64 bitset over slugs } } */
const _libBad = new Map();
function libRefusedFor(key) {
  if (_libBad.has(key)) return _libBad.get(key);
  const R = d2dIndex().libRefused, out = new Set();
  const b64 = R && R.sets && R.sets[key];
  if (b64) {
    const bin = typeof atob === 'function' ? atob(b64) : Buffer.from(b64, 'base64').toString('binary');
    for (let i = 0; i < R.slugs.length; i++) if (bin.charCodeAt(i >> 3) & (1 << (i & 7))) out.add(R.slugs[i]);
  }
  _libBad.set(key, out);
  return out;
}
function pageScene(pool, at, n, fig, ctx, sv, keep) {   // keep(key): a template's own condition on a picture (G1-547: a one-word name)
  // the library pictures whose numbers find no free place with THIS figure setting never reach the picker or the theme
  // tiles (flagship visual check 2026-11-08: a teacher's pick of such a picture was refused, e.g. kitchen bw/saucepan at
  // 10 dots); measured per setting by tools/build-d2d-index.js (index.libRefused), a setting it does not know is gated
  _libFigs.set(figKey(fig), fig);
  const bad = libRefusedFor(figKey(fig));
  const lib = FL.keys('d2d', (fit) => fit[n] != null).filter((k) => !bad.has(FL.slugOf(k)) && (!keep || keep(k)));
  const walk = (list, start) => {
    for (let k = 0; k < Math.min(24, list.length); k++) {
      const scene = libScene(list[(start + k) % list.length]);   // a file not fetched yet throws to the platform's retry
      try { return { scene, f: figureOf(scene, fig) }; } catch (e) { /* no room for a number here: the next picture */ }
    }
    return null;
  };
  const w = FL.wish(ctx), hit = FL.choose(ctx, lib, sv);
  let got = null;
  if (hit && hit === w.key) { const scene = libScene(hit); got = { scene, f: figureOf(scene, fig) }; }
  else if (hit) { const mine = lib.filter((k) => FL.groupOf(k) === w.group); got = walk(mine, mine.indexOf(hit)); }
  else if (sv - 1 >= pool.length) got = walk(lib, sv - 1 - pool.length);
  if (!got && pool.length && sv - 1 < pool.length) {
    const tries = Math.min(24, pool.length);
    for (let k = 0; k < tries && !got; k++) { const scene = fullScene(pool[(at + k) % pool.length]); try { got = { scene, f: sceneDotFigure({ scene, ...fig }) }; } catch (e) { if (k === tries - 1) throw e; } }
  }
  FL.report(ctx, lib, got ? got.scene.hero : null);
  return got;
}

module.exports = {
  id: 'K-285',
  slug: 'dot-to-dot-1-to-20',
  gradeBand: 'K',
  assetClass: 'geometry',
  exerciseType: 'dot-to-dot',
  themeAxis: { applicable: false },
  difficulty: {
    1: { count: 20, window: 10, startAt: 1, chip: 34 },
    2: { count: 20, window: null, startAt: 1, chip: 26 },
    3: { count: 20, window: null, startAt: 11, chip: 26 },
  },
  i18n: {
    en: {
      title: 'Dot-to-Dot 1 to 20',
      instruction: 'Start at the orange dot. Join the dots in number order to finish the picture.',
    },
  },

  // `locale` is destructured only because the alphabet face needs the locale's
  // own printed strip; the numeric faces ignore it.
  /** what makes a Level Set copy different: its picture */
  levelSetWords: (m) => (m.scene ? [m.scene, '#' + m.scene] : [String(m.figure)]),

  build({ difficulty, locale }, ctx) {
    // the published page (level 2, copy 1) is built as before — EXCEPT the faces that printed a grey pre-drawn remainder
    // (window): the operator's review 2026-10-07 ("the drawn part … as if the continuation of the connected dots"); those
    // published pages are rebuilt as a scene page and republished in place
    const w0 = FL.wish(ctx);
    const fresh = !(Number(difficulty) === 2 && ((ctx && ctx.variant) || 1) === 1) || !!(this.difficulty[2] && this.difficulty[2].window) || !!(w0.key || w0.group);
    const lsKnobs = fresh && LEVEL_SET[this.id] && LEVEL_SET[this.id][difficulty];
    if (lsKnobs) return this._buildScene({ ...this.difficulty[2], ...lsKnobs }, (locale || 'en').slice(0, 2), ctx);
    const d = this.difficulty[difficulty];
    const rng = ctx.rng;
    const loc = (locale || 'en').slice(0, 2);
    const figure = d.figure ? DOT_FIGURES.find((f) => f.key === d.figure) : rng.pick(DOT_FIGURES);
    if (!figure) throw new Error(`K-285: unknown figure ${d.figure}`);
    // step comes from the CONFIG. `dotFigure` has always accepted it, has always
    // stamped `data-lcs-step`, and verify() has always checked both the figure
    // labels and the strip chips against `start + i*step` — the only thing pinning
    // this whole family to counting by ones was this literal. Defaulting to 1 keeps
    // every shipped coordinate byte-identical (b2-baseline: 0 drift).
    // letters:true joins the dots in ALPHABET order instead of number order —
    // a different ordering system, and a genuine pre-K/K printable genre. The
    // sequence comes from the locale's own PRINTED strip (COLLATION), not from
    // a-z, so Italian's 21 letters and the Nordic ae/oe/aa are honoured.
    const alpha = d.letters
      ? (COLLATION[loc] && COLLATION[loc].strip ? [...COLLATION[loc].strip] : null)
      : null;
    if (d.letters && (!alpha || alpha.length < d.count)) throw new Error(`K-285: ${loc} strip has ${alpha ? alpha.length : 0} letters < ${d.count}`);
    const fig = dotFigure({ figure, count: d.count, step: d.step || 1, startAt: d.startAt, window: d.window, size: 560, values: alpha ? alpha.slice(0, d.count) : null });
    const values = fig.labels;
    const strip = numberStrip({ values, chip: d.chip });
    const key = !!(ctx && ctx.answerKey);
    return {
      bodyHtml:
        `<div style="flex:1;display:flex;flex-direction:column;justify-content:space-evenly;align-items:center;gap:14px" data-ws-content>` +
        `<div class="ws-card" style="width:660px;align-items:center;justify-content:center;padding:6px">${key ? withPath(fig, !d.window) : fig.svg}</div>` +
        `<div class="ws-card" style="width:660px;padding:12px 10px;align-items:center">${strip}</div></div>`,
      meta: { figure: figure.key, labels: values },
    };
  },

  /** a Level Set page: the face's published config + the level's settings, the picture from the scene pool */
  _buildScene(d, loc, ctx) {
    const sc = d.scene;
    const alpha = d.letters ? (COLLATION[loc] && COLLATION[loc].strip ? [...COLLATION[loc].strip] : null) : null;
    if (d.letters && !alpha) throw new Error(`${this.id}: ${loc} has no alphabet strip`);
    const count = d.count === 'alpha' ? alpha.length : d.count;
    const n = sc.n === 'alpha' ? count : sc.n;
    if (n !== count) throw new Error(`${this.id}: level picture has ${n} dots, the level counts ${count}`);
    if (alpha && alpha.length < count) throw new Error(`${this.id}: ${loc} strip has ${alpha.length} letters < ${count}`);
    // d.upper (K-473 Capital Letters, 2026-11-02): the same alphabet in capitals (the locale's own: Ñ, ÅÄÖ, ÆØÅ)
    const values = alpha ? alpha.slice(0, count).map((c) => (d.upper ? c.toLocaleUpperCase(loc) : c)) : null;
    const figOpts = { count, step: d.step || 1, startAt: d.startAt, values, lite: true,   // the picture alone, centred and enlarged on every level (operator 2026-10-07)
      labelPx: d.labelPx || 20 };
    const pool = d2dPool(sc, n, figOpts, alpha ? alpha.length : null);
    const sv = copyOf(ctx);
    // past the scene pool (the whole Nordic alphabet has four scene pictures): the hand-drawn figures, which take any
    // number of dots, so "New version" never runs dry (ENGINES-ART §4.3: a gallery needs ≥ 20 pictures); every copy inside
    // the pool — every published one — is drawn as before (makers, 2026-11-02)
    // only the figures whose outline takes this many dots (29 letters: 7 of the 16); none takes 10, so a 10-dot level goes
    // round its scene pool again instead (2026-11-05, operator: "This page couldn't be created" after a few New versions —
    // six templates refused every copy past their pool; the gates had only built copies 1-12)
    const page = pageScene(pool, (sc.offset || 0) + sv - 1, n, figOpts, ctx, sv);
    const takes = !page && sv - 1 >= pool.length ? DOT_FIGURES.filter((f) => { try { dotFigure({ figure: f, count, size: 560 }); return true; } catch (e) { return false; } }) : [];
    if (!page && !takes.length && !pool.length) throw new Error(`${this.id}: no picture for ${count} dots — REFUSED`);
    if (!page && takes.length) {
      const figure = takes[((sc.offset || 0) + sv - 1 - pool.length) % takes.length];
      const hand = dotFigure({ figure, count, step: d.step || 1, startAt: d.startAt, window: null, size: 560, values });
      const hstrip = d.strip === false ? '' : numberStrip({ values: hand.labels, chip: d.chip });
      return {
        bodyHtml:
          `<div style="flex:1;display:flex;flex-direction:column;justify-content:space-evenly;align-items:center;gap:14px" data-ws-content${d.strip === false ? ' data-lcs-nostrip="1"' : ''}>` +
          `<div class="ws-card" style="width:660px;align-items:center;justify-content:center;padding:6px">${ctx && ctx.answerKey ? withPath(hand, true) : hand.svg}</div>` +
          (hstrip ? `<div class="ws-card" style="width:660px;padding:12px 10px;align-items:center">${hstrip}</div>` : '') + `</div>`,
        meta: { figure: figure.key, labels: hand.labels },
      };
    }
    const { scene, f: fig } = page || (() => { const sc0 = fullScene(pool[((sc.offset || 0) + sv - 1) % pool.length]); return { scene: sc0, f: sceneDotFigure({ scene: sc0, ...figOpts }) }; })();
    const strip = d.strip === false ? '' : numberStrip({ values: fig.labels, chip: d.chip });
    return {
      bodyHtml:
        `<div style="flex:1;display:flex;flex-direction:column;justify-content:space-evenly;align-items:center;gap:14px" data-ws-content${d.strip === false ? ' data-lcs-nostrip="1"' : ''}>` +
        `<div class="ws-card"${FL.tap(ctx)} style="width:660px;align-items:center;justify-content:center;padding:6px">${ctx && ctx.answerKey ? withPath(fig, !/data-lcs-open="1"/.test(fig.svg)) : fig.svg}</div>` +
        (strip ? `<div class="ws-card" style="width:660px;padding:12px 10px;align-items:center">${strip}</div>` : '') + `</div>`,
      meta: { figure: scene.id, scene: scene.id, labels: fig.labels },
    };
  },

  async verify(page) {
    return page.evaluate(() => {
      const fails = [];
      const svg = document.querySelector('[data-lcs-prim="dot-figure"]');
      if (!svg) return ['no dot figure'];
      const count = +svg.dataset.lcsCount, step = +svg.dataset.lcsStep, start = +svg.dataset.lcsStart;
      const dots = [...svg.querySelectorAll('[data-lcs-dot]')].map((c) => ({ k: +c.dataset.lcsDot, x: +c.dataset.lcsX, y: +c.dataset.lcsY, el: c }));
      dots.sort((a, b) => a.k - b.k);
      if (dots.length !== count) fails.push(`${dots.length} dots, want ${count}`);
      dots.forEach((dd, i) => { if (dd.k !== i + 1) fails.push(`dot order broken at ${dd.k}`); });
      // labels: sequence and one-per-dot, no two labels equal
      const labels = [...svg.querySelectorAll('[data-lcs-label]')];
      if (labels.length !== count) fails.push(`${labels.length} labels, want ${count}`);
      const texts = labels.map((l) => l.textContent.trim());
      // ⚠ Both label checks coerce with unary + and yield NaN on letters, so an
      // alphabet page would report every label as wrong. In alpha mode the
      // sequence itself is the contract: the labels must be strictly ascending
      // in the locale's own collation, which is what joining a..t means.
      if (svg.dataset.lcsLabelmode === 'alpha') {
        for (let i = 1; i < texts.length; i++) {
          if (!(texts[i - 1].localeCompare(texts[i], document.documentElement.lang || 'en') < 0)) fails.push(`labels ${texts[i - 1]} -> ${texts[i]} are not in alphabet order`);
        }
      } else
      texts.forEach((t, i) => { if (+t !== start + i * step) fails.push(`label ${i + 1} reads ${t}, want ${start + i * step}`); });
      if (new Set(texts).size !== texts.length) fails.push('duplicate labels');
      // exactly one coral (ringed) start dot = dot 1
      const coral = dots.filter((dd) => dd.el.getAttribute('fill') === '#F2784B');
      if (coral.length !== 1 || coral[0].k !== 1) fails.push('start dot is not exactly dot 1');
      // rendered spacing ≥ 22 px, no self-intersection of the closed sequence
      for (let i = 0; i < dots.length; i++) for (let j = i + 1; j < dots.length; j++) {
        const dist = Math.hypot(dots[i].x - dots[j].x, dots[i].y - dots[j].y);
        if (dist < 22) fails.push(`dots ${i + 1},${j + 1} only ${dist.toFixed(0)}px apart`);
      }
      const seg = (a, b, c, dd) => {
        const cr = (p, q, r) => (q.x - p.x) * (r.y - p.y) - (q.y - p.y) * (r.x - p.x);
        const d1 = cr(c, dd, a), d2 = cr(c, dd, b), d3 = cr(a, b, c), d4 = cr(a, b, dd);
        return ((d1 > 0) !== (d2 > 0)) && ((d3 > 0) !== (d4 > 0)) && d1 && d2 && d3 && d4;
      };
      // the drawn path (dots + pre-printed remainder) as one closed sequence
      const pre = svg.querySelector('[data-lcs-preprinted]');
      let seq = dots.map((dd) => ({ x: dd.x, y: dd.y }));
      if (pre) {
        const pts = pre.getAttribute('points').trim().split(/\s+/).map((p) => { const [x, y] = p.split(',').map(Number); return { x, y }; });
        // must start at the last numbered dot and end at dot 1
        const last = dots[dots.length - 1], first = dots[0];
        if (Math.hypot(pts[0].x - last.x, pts[0].y - last.y) > 1 || Math.hypot(pts[pts.length - 1].x - first.x, pts[pts.length - 1].y - first.y) > 1) fails.push('pre-printed remainder does not join the numbered dots');
        seq = seq.concat(pts.slice(1, -1));
      }
      const n = seq.length;
      // an OPEN stretch (scene pages v2, data-lcs-open): the dots replace part of the outline; last dot → dot 1 is the
      // picture's own line, not a segment the child draws
      const open = svg.dataset.lcsOpen === '1', m = open ? n - 1 : n;
      for (let i = 0; i < m; i++) for (let j = i + 1; j < m; j++) {
        if (j === i + 1 || (i === 0 && j === n - 1)) continue;
        if (seg(seq[i], seq[(i + 1) % n], seq[j], seq[(j + 1) % n])) fails.push(`path self-intersects at ${i + 1}/${j + 1}`);
      }
      // the answer path is never drawn: no polyline/path runs through two consecutive NUMBERED dots
      const near = (p, dd) => Math.hypot(p.x - dd.x, p.y - dd.y) < 2;
      for (const pl of svg.querySelectorAll('polyline')) {
        const pts = pl.getAttribute('points').trim().split(/\s+/).map((p) => { const [x, y] = p.split(',').map(Number); return { x, y }; });
        for (let k = 0; k + 1 < pts.length; k++) {
          const a = dots.find((dd) => near(pts[k], dd)), b = dots.find((dd) => near(pts[k + 1], dd));
          if (a && b && Math.abs(a.k - b.k) === 1) fails.push(`answer segment ${a.k}-${b.k} is drawn`);
        }
      }
      // labels: bboxes overlap no other label bbox, no dot circle; inside the stage
      // the numbers' INK boxes (2026-10-07): getBBox is the 1.6 em text box, mostly empty space above and below the
      // glyphs; the ink is what a child sees touch. Measured with the page's own font (canvas 'middle' = SVG 'central').
      const ctx2 = document.createElement('canvas').getContext('2d');
      const boxes = labels.map((l) => {
        const bb = l.getBBox(), cs = getComputedStyle(l);
        ctx2.font = cs.fontWeight + ' ' + parseFloat(l.getAttribute('font-size') || cs.fontSize) + 'px ' + cs.fontFamily;
        ctx2.textBaseline = 'middle';
        const m = ctx2.measureText(l.textContent), y = +l.getAttribute('y');
        return { x: bb.x, width: bb.width, y: y - m.actualBoundingBoxAscent, height: m.actualBoundingBoxAscent + m.actualBoundingBoxDescent };
      });
      const svgBox = svg.getBBox();
      const W = +svg.getAttribute('width'), H = +svg.getAttribute('height');
      boxes.forEach((b, i) => {
        if (b.x < 0 || b.y < 0 || b.x + b.width > W || b.y + b.height > H) fails.push(`label ${i + 1} outside stage`);
        for (let j = i + 1; j < boxes.length; j++) {
          const c = boxes[j];
          if (!(b.x + b.width < c.x || c.x + c.width < b.x || b.y + b.height < c.y || c.y + c.height < b.y)) fails.push(`labels ${i + 1},${j + 1} overlap`);
        }
        dots.forEach((dd) => {
          const r = +dd.el.getAttribute('r') + 2;
          if (dd.x + r > b.x && dd.x - r < b.x + b.width && dd.y + r > b.y && dd.y - r < b.y + b.height) fails.push(`label ${i + 1} overlaps dot ${dd.k}`);
        });
      });
      void svgBox;
      // strip chips = the label values
      const chips = [...document.querySelectorAll('[data-lcs-strip-value]')].map((c) => +c.dataset.lcsStripValue);
      // a harder Level Set page prints no number strip (data-lcs-nostrip): then there must be none
      const noStrip = !!document.querySelector('[data-lcs-nostrip]');
      if (noStrip ? chips.length !== 0 : chips.length !== count) fails.push(`strip has ${chips.length} chips`);
      if (svg.dataset.lcsLabelmode === 'alpha') {
        const rawChips = [...document.querySelectorAll('[data-lcs-strip-value]')].map((c) => String(c.dataset.lcsStripValue));
        const t2 = [...svg.querySelectorAll('[data-lcs-label]')].map((n) => n.textContent.trim());
        if (!noStrip && rawChips.join('|') !== t2.join('|')) fails.push('strip does not match the figure labels');
      } else
      chips.forEach((v, i) => { if (v !== start + i * step) fails.push(`strip chip ${i + 1} = ${v}`); });
      return fails;
    });
  },
};
// the scene pool and its bands, for the other dot-to-dot builders (G1-486 Dot-to-Dot with Sums)
Object.defineProperty(module.exports, 'd2d', { value: { d2dPool, LS_BANDS, fullScene, figKey, copyOf, withPath, placeable: _placeable, pageScene, libFigs: _libFigs, libScene, figureOf } });
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-285'));
