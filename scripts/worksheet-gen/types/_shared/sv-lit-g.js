/**
 * sv-lit-g.js — the Swedish pages of årskurs 1-3 in svenska and problemlösning (Batch sv-lit-g, Daily Teaching System,
 * 2026-12-21; Lgr22). Two doors, one factory:
 *   nativePage(id, mode, …)  Swedish's own page of a type another language already prints (types/_shared/native/sv.lit-g.js)
 *   makeSvLitG({ id, … })    a type only Swedish needs (types/g2/G2-001 … types/g3/G3-008)
 * A mode is (level, rng, ctx) → { html, meta, title, teacher: [{ label, text }] }; the modes live in sv-lit-g-1.js (årskurs 1),
 * sv-lit-g-2.js (årskurs 2), sv-lit-g-3.js (årskurs 3) and sv-lit-g-ma.js (problemlösning), their texts in data/literacy/sv-lit-g-*.js.
 */
'use strict';
const DK = require('./dk-kinder.js');
const P = require('./sv-lit-g-kit.js');
const { K, X, S } = P;

const MODES = Object.assign({}, require('./sv-lit-g-1.js'), require('./sv-lit-g-2.js'), require('./sv-lit-g-3.js'), (({ calc, losning, ...m }) => m)(require('./sv-lit-g-ma.js')));

function page(mode, grade, args, ctx) {
  const L = String((args && args.locale) || 'sv').slice(0, 2);
  if (L !== 'sv') throw new Error(`sv-lit-g ${mode}: a Swedish page only (no ${L} page)`);
  if (!MODES[mode]) throw new Error('sv-lit-g: no mode ' + mode);
  const level = Number(args.difficulty) || 2;
  S.startPage(P.vNo(ctx));
  const out = MODES[mode](level, ctx.rng, ctx);
  return {
    bodyHtml: `<style>${DK.CSS}${P.CSS}</style><div class="dk-root" data-ws-content data-dk="c3-t3-svg-${mode}" data-c3-level="${level}" data-t3-grade="${grade}" data-sg-grade="${grade}" lang="sv" style="justify-content:space-between;gap:9px">${out.html}</div>`,
    meta: { mode, level, ...out.meta },
    extraPages: [P.teacherPage(out.title, out.teacher)],
  };
}
const verify = async (pg) => [].concat(await pg.evaluate(DK.dkVerifyInPage), await pg.evaluate(K.c3VerifyInPage), await pg.evaluate(X.t3VerifyInPage), await pg.evaluate(P.sgVerifyInPage));
const levelSetWords = (meta) => Object.entries(meta).filter(([k]) => !['mode', 'level', 'native'].includes(k)).flatMap(([k, v]) => [].concat(v).map((x) => k + ':' + x));
const gradeOf = (id) => 'g' + id[1];

/** an entry of types/_shared/native/sv.lit-g.js */
function nativePage(id, mode, skill, o = {}) {
  return {
    build: (args, ctx) => page(mode, gradeOf(id), args, ctx),
    verify, levelSetWords,
    chain: (t) => ({ skillSentence: Object.assign({}, t.skillSentence, { sv: skill }) }),
    ...o,
  };
}
/** a type of its own */
function makeSvLitG({ id, slug, mode, exerciseType, skill }) {
  return {
    id, slug, gradeBand: id.slice(0, 2), assetClass: 'icon-placement', exerciseType,
    themeAxis: { applicable: false }, onlyLocales: ['sv'],
    difficulty: { 1: {}, 2: {}, 3: {} }, svgMode: mode,
    skillSentence: { sv: skill },
    build: (args, ctx) => page(mode, gradeOf(id), args, ctx),
    verify, levelSetWords,
  };
}
module.exports = { MODES, page, nativePage, makeSvLitG };
