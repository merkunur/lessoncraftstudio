/**
 * curr-en-t4.js — the factory of the English C3 batch T4 (Daily Teaching System, curriculum lines of
 * lcs-stage-d/stage-f/curr-en/t4/LINES-T4.md, 2026-12-15): the preschool Head Start ELOF lines (K-768 … K-771,
 * K-774 … K-776: pages a preschool theme week hands out, the teacher reads every word), Kindergarten K-772 and K-773,
 * Grade 1 G1-802, Grade 2 G2-777 and G2-778, Grade 3 G3-841 and G3-842. American English only (another locale
 * refuses); themeless; PDF only. The modes live in curr-en-t4-k.js and curr-en-t4-g.js, the kit and the in-page check in
 * curr-en-t4-kit.js, the drawings in curr-en-t4-art.js, every text and fact in data/curr-en/t4.js. Every page fills its
 * body (dk-kinder.js: the stack 620-740 px, no collisions); the teacher's page (how to use it, what to read aloud, the
 * key) follows the child's page. Gate: qa/verify-curr-en-t4.js.
 *
 * Built on the T3/T2 kits, the DE-3c kit, the SU-1 kit and the SK people (dk-social-k-art.js), imported and never changed.
 */
'use strict';
const DK = require('./dk-kinder.js');
const X = require('./curr-en-t4-kit.js');
const MK = require('./curr-en-t4-k.js').MODES;
const MG = require('./curr-en-t4-g.js').MODES;
const B = require('../../data/curr-en/t4.js');

/** the grade a page is made for: p = preschool (a K- id a preschool theme hands out), k, g1, g2, g3 */
const PRESCHOOL = new Set(['K-768', 'K-769', 'K-770', 'K-771', 'K-774', 'K-775', 'K-776']);
const GRADE_OF = (id) => (PRESCHOOL.has(id) ? 'p' : id.startsWith('K-') ? 'k' : id.startsWith('G1-') ? 'g1' : id.startsWith('G2-') ? 'g2' : 'g3');
const BAND = { p: 'K', k: 'K', g1: 'G1', g2: 'G2', g3: 'G3' };

/* ================================================================ the bank's own faults, at load */
let HAVE_PICTURES = true;
try { require('../../image-cache/resolve.js').manifest(); } catch (e) { HAVE_PICTURES = false; }
function bankFaults(b = B) {
  const f = [];
  const distinct = (where, list) => { if (new Set(list).size !== list.length) f.push(`${where}: an item twice (${list.join(' / ')})`); };
  distinct('BAKE', b.BAKE.map((x) => x[0])); distinct('CLOTHES', b.CLOTHES.map((x) => x[0])); distinct('ZOO', b.ZOO.map((x) => x[0])); distinct('COUNT', b.COUNT.map((x) => x[0]));
  if (b.CLOTHES.some((x) => !/ bw\//.test(x[0]))) f.push('CLOTHES: a colour picture on a coloring page');
  if (b.BAKE.concat(b.CENTERS, b.ZOO, b.COUNT).some((x) => / bw\//.test(x[0]))) f.push('a black-and-white picture among the colour pictures');
  for (const x of b.TRUSTED_DO) distinct('trusted do', [x[1], ...x[2]]);
  if (b.TRUSTED.filter((x) => x[1]).length < 4 || b.TRUSTED.filter((x) => !x[1] && !x[2]).length < 2) f.push('TRUSTED: too few lines of a kind');
  for (const [k, p] of Object.entries(b.PLACES)) { const kinds = p.facts.map((x) => x[0]); if (['land', 'weather', 'home', 'food', 'celebration'].some((x) => !kinds.includes(x))) f.push(`PLACES ${k}: a kind of fact missing`); for (const x of p.facts) if (x[1] === x[2]) f.push(`PLACES ${k}: the item copies its card sentence`); }
  for (const [k, , , need] of b.PLACES_WHY) if (!b.PLACES[k] || need.some((x) => !b.PLACES[k].facts.some((y) => y[0] === x))) f.push(`PLACES_WHY ${k}: needs a fact the place has not`);
  for (const m of b.MOVES) { distinct('move how ' + m.id, [m.how[0], ...m.howWrong]);  if (!b.KINDS.includes(m.kind)) f.push(`MOVES ${m.id}: kind ${m.kind}`); }
  distinct('MOVES why', b.MOVES.map((m) => m.why));
  for (const kd of b.KINDS) if (!b.MOVES.some((m) => m.kind === kd)) f.push(`MOVES: no ${kd}`);
  for (const m of b.MODELS) { if (m.tests.length !== 3) f.push(`MODELS ${m.id}: not three tests`); if (new Set(m.tests.map((t) => t.d + '/' + t.sp)).size !== 1) f.push(`MODELS ${m.id}: the fan changes between tests`); if (m.tests[2].fail !== 'nothing failed') f.push(`MODELS ${m.id}: the last test still fails`); distinct('fails ' + m.id, m.tests.map((t) => t.fail)); }
  if (b.FAIR.filter((x) => x[1]).length < 3 || b.FAIR.filter((x) => !x[1]).length < 3) f.push('FAIR: too few tests of a kind');
  distinct('REASONS', b.PHOTO_PLACES.map((p) => p.reason)); if (b.PHOTO_PLACES.some((p) => !b.REASONS.includes(p.reason))) f.push('PHOTO_PLACES: a reason not in REASONS');
  if (HAVE_PICTURES) {
    const { fileUri } = require('../../image-cache/resolve.js');
    const seen = new Set();
    const walk = (v) => { if (typeof v === 'string') { const m = /^([A-Za-z][A-Za-z0-9 ]*)\/([a-z0-9_-]+)$/.exec(v); if (m && !seen.has(v)) { seen.add(v); try { fileUri(m[1], m[2]); } catch (e) { f.push('no library picture ' + v); } } } else if (v && typeof v === 'object') Object.values(v).forEach(walk); };
    walk(b);
    for (const p of ['spring/watering_can', 'weather/sun', 'body parts/eye', 'body parts/ear', 'body parts/mouth', 'body parts/lip', 'body parts/hand', 'body parts/foot', 'zoo animals/camel', 'birds/toucan', 'camping/mountain', 'beach/wave', 'beach/lighthouse', 'around the house/fan']) walk(p);
  }
  return f;
}
const FAULTS = bankFaults();
if (FAULTS.length) throw new Error('curr-en-t4 bank: ' + FAULTS.slice(0, 6).join('; '));

/** makeCurrEnT4Type({ id, slug, mode, exerciseType, i18n, printTitle }) */
function makeCurrEnT4Type({ id, slug, mode, exerciseType, i18n, printTitle }) {
  const grade = GRADE_OF(id);
  const fn = (grade === 'p' || grade === 'k' ? MK : MG)[mode];
  if (!fn) throw new Error('curr-en-t4: unknown mode ' + mode + ' for ' + id);
  return {
    id, slug, gradeBand: BAND[grade], assetClass: 'icon-placement', exerciseType,
    themeAxis: { applicable: false },
    onlyLocales: ['en'],
    difficulty: { 1: {}, 2: {}, 3: {} },
    i18n,
    ...(printTitle ? { printTitle } : {}),
    c3Mode: mode,
    t4Grade: grade,
    build({ difficulty: lv, locale }, ctx) {
      const L = String(locale || 'en').slice(0, 2);
      if (L !== 'en') throw new Error(`${id}: printed in American English only (no ${locale} page; the type teaches an English curriculum line)`);
      const level = Number(lv) || 2;
      const out = fn(level, ctx.rng, ctx);
      const title = (i18n.en && i18n.en.title) || id;
      return {
        bodyHtml: `<style>${DK.CSS}${X.CSS}</style><div class="dk-root" data-ws-content data-dk="c3-t4-${mode}" data-c3-level="${level}" data-t4-grade="${grade}" data-t2-grade="${grade === 'p' ? 'k' : grade}" style="justify-content:space-between;gap:9px">${out.html}</div>`,
        meta: { mode, level, ...out.meta },
        extraPages: [X.teacherPage(title, out.teacher)],
      };
    },
    levelSetWords(meta) { return Object.entries(meta).filter(([k]) => !['mode', 'level'].includes(k)).flatMap(([k, v]) => [].concat(v).map((x) => k + ':' + x)); },
    async verify(page) {
      return [].concat(await page.evaluate(DK.dkVerifyInPage), await page.evaluate(X.K.c3VerifyInPage), await page.evaluate(X.t4VerifyInPage));
    },
  };
}

module.exports = { makeCurrEnT4Type, bankFaults, GRADE_OF, PRESCHOOL, MODES_K: MK, MODES_G: MG };
