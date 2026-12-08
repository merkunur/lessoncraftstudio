/**
 * lit-de-3b.js — the factory of Batch DE-3b (German Klasse 3 Deutsch, Daily Teaching System Stage F-3, 2026-12-07):
 * twenty-one German pages G3-670 … G3-690 (Sachtexte, books, talks and presenting, poems, reading aloud and theatre; the
 * lines de-3-254 … de-3-274 of lcs-stage-d/stage-f/batch-de-3b/LINES.md). One mode each; the modes live in
 * lit-de-3b-1.js (G3-670 … G3-680) and lit-de-3b-2.js (G3-681 … G3-690), the kit and the in-page check in
 * lit-de-3b-kit.js, the drawings in lit-de-3b-art.js, every text and fact in data/literacy/lit-de-3b.js.
 * German only (another locale refuses); themeless; PDF only. Every page fills its body (dk-kinder.js's check: the stack
 * 620-740 px, no collisions); a teacher's page follows the child's pages. Gate: qa/verify-f-de-3b.js.
 * Planner pages (Buchvorstellung, Gespräch, Hörprotokoll, Referat, Rückmeldung, Vorlese-Plan, Lernlandkarte) are the
 * same on every copy by design: they hold no closed item, the child fills them with its own book, talk or topic.
 */
'use strict';
const DK = require('./dk-kinder.js');
const K = require('./lit-de-3b-kit.js');
const M1 = require('./lit-de-3b-1.js');
const M2 = require('./lit-de-3b-2.js');

const MODES = Object.assign({}, M1.MODES, M2.MODES);
/** the modes whose page is the same on every copy (planners with no closed item) */
const TEMPLATE_MODES = new Set(['buchvorstellung', 'gespraech', 'hoerbuch', 'referat', 'rueckmeldung', 'lieblingstext', 'lernlandkarte']);

/** makeLitDe3bType({ id, slug, mode, exerciseType, i18n, printTitle }) */
function makeLitDe3bType({ id, slug, mode, exerciseType, i18n, printTitle }) {
  if (!MODES[mode]) throw new Error('lit-de-3b: unknown mode ' + mode);
  return {
    id, slug, gradeBand: 'G3', assetClass: 'icon-placement', exerciseType,
    themeAxis: { applicable: false },
    onlyLocales: ['de'],
    difficulty: { 1: {}, 2: {}, 3: {} },
    i18n,
    // (Stage F-5, 2026-12-08) the unit check's cards and writing tasks (de-checks.js); the page build is untouched
    ...require('./de-checks.js').hooks(id),
    ...(printTitle ? { printTitle } : {}),
    d3Mode: mode,
    build({ difficulty: lv, locale }, ctx) {
      const L = String(locale || 'en').slice(0, 2);
      if (L !== 'de') throw new Error(`${id}: printed in German only (no ${locale} page; the type teaches a German Deutsch lesson)`);
      const level = Number(lv) || 2;
      const out = MODES[mode](level, ctx.rng, ctx);
      return {
        bodyHtml: `<style>${DK.CSS}${K.CSS}</style><div class="dk-root" data-ws-content data-dk="d3-${mode}" data-d3-level="${level}" style="justify-content:space-between;gap:9px">${out.html}</div>`,
        meta: { mode, level, ...out.meta },
        ...(out.extraPages ? { extraPages: out.extraPages } : {}),
      };
    },
    levelSetWords(meta) { return Object.entries(meta).filter(([k]) => !['mode', 'level'].includes(k)).flatMap(([k, v]) => [].concat(v).map((x) => k + ':' + x)); },
    async verify(page) {
      return [].concat(await page.evaluate(DK.dkVerifyInPage), await page.evaluate(K.d3VerifyInPage));
    },
  };
}

module.exports = { makeLitDe3bType, MODES, TEMPLATE_MODES, d3VerifyInPage: K.d3VerifyInPage };
