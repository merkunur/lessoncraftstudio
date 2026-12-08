/**
 * lit-de-3c.js — the factory of Batch DE-3c (German Klasse 3 Deutsch, Daily Teaching System Stage F-3, 2026-12-07):
 * seventeen German pages G3-691 … G3-707 (talking together: the Klassenrat, I-messages, discussing, giving reasons,
 * asking back, du or Sie; writing: the structure of a story, planning together, writing with suspense, the checklist,
 * the writing conference, the fair copy, the report, thinking of the reader, describing an object, instructions, spoken
 * and written language; the lines de-3-220 … de-3-225 and de-3-243 … de-3-253 of
 * lcs-stage-d/stage-f/batch-de-3c/LINES.md). One mode each; the modes live in lit-de-3c-1.js (G3-691 … G3-698) and
 * lit-de-3c-2.js (G3-699 … G3-707), the kit and the in-page check in lit-de-3c-kit.js, the drawings in
 * lit-de-3c-art.js, every text and fact in data/literacy/lit-de-3c.js.
 * German only (another locale refuses); themeless; PDF only. Every page fills its body (dk-kinder.js's check: the stack
 * 620-740 px, no collisions); a teacher's page follows the child's pages. Gate: qa/verify-f-de-3c.js.
 * Planner pages (G3-698 Schreibplan, G3-704 leser) hold no closed item: the same on every copy except for the reizwort
 * or the trip, which follow the copy number.
 */
'use strict';
const DK = require('./dk-kinder.js');
const K = require('./lit-de-3c-kit.js');
const M1 = require('./lit-de-3c-1.js');
const M2 = require('./lit-de-3c-2.js');

const MODES = Object.assign({}, M1.MODES, M2.MODES);
/** the modes whose page is the same on every copy (planners with no closed item) */
const TEMPLATE_MODES = new Set(['schreibplan', 'leser']);

/** makeLitDe3cType({ id, slug, mode, exerciseType, i18n, printTitle }) */
function makeLitDe3cType({ id, slug, mode, exerciseType, i18n, printTitle }) {
  if (!MODES[mode]) throw new Error('lit-de-3c: unknown mode ' + mode);
  return {
    id, slug, gradeBand: 'G3', assetClass: 'icon-placement', exerciseType,
    themeAxis: { applicable: false },
    onlyLocales: ['de'],
    difficulty: { 1: {}, 2: {}, 3: {} },
    i18n,
    // (Stage F-5, 2026-12-08) the unit check's cards and writing tasks (de-checks.js); the page build is untouched
    ...require('./de-checks.js').hooks(id),
    ...(printTitle ? { printTitle } : {}),
    c3Mode: mode,
    build({ difficulty: lv, locale }, ctx) {
      const L = String(locale || 'en').slice(0, 2);
      if (L !== 'de') throw new Error(`${id}: printed in German only (no ${locale} page; the type teaches a German Deutsch lesson)`);
      const level = Number(lv) || 2;
      const out = MODES[mode](level, ctx.rng, ctx);
      return {
        bodyHtml: `<style>${DK.CSS}${K.CSS}${M1.CSS}</style><div class="dk-root" data-ws-content data-dk="c3-${mode}" data-c3-level="${level}" style="justify-content:space-between;gap:9px">${out.html}</div>`,
        meta: { mode, level, ...out.meta },
        ...(out.extraPages ? { extraPages: out.extraPages } : {}),
      };
    },
    levelSetWords(meta) { return Object.entries(meta).filter(([k]) => !['mode', 'level'].includes(k)).flatMap(([k, v]) => [].concat(v).map((x) => k + ':' + x)); },
    async verify(page) {
      return [].concat(await page.evaluate(DK.dkVerifyInPage), await page.evaluate(K.c3VerifyInPage));
    },
  };
}

module.exports = { makeLitDe3cType, MODES, TEMPLATE_MODES, c3VerifyInPage: K.c3VerifyInPage };
