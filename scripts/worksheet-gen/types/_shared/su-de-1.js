/**
 * su-de-1.js — the factory of Batch SU-1 (German Sachunterricht Klasse 1, Daily Teaching System, 2026-12-08): eighteen
 * German pages G1-751 … G1-768 for the Klasse-1 lessons of scripts/units/year/design.de.sachunterricht.json that no
 * German-published type teaches. One mode each: su-de-1-modes.js (pictures all exist) and su-de-1-modes-2.js (wait for
 * drawings: a named slot stands where a drawing is missing; WAITS lists them). The kit is su-de-1-kit.js, the drawings in
 * code su-de-1-art.js, every word and fact data/sach/su-de-1.js. German only; themeless; PDF; three levels; a teacher's
 * page with the key and the facts follows. Gate: qa/verify-su-de-1.js.
 */
'use strict';
const DK = require('./dk-kinder.js');
const S = require('./su-de-1-kit.js');
const M1 = require('./su-de-1-modes.js');
const M2 = require('./su-de-1-modes-2.js');

const MODES = Object.assign({}, M1.MODES, M2.MODES);
/** the modes whose pages carry drawing slots (never published before the drawings exist). Empty since art batch A
 *  (2026-12-08): kreis, ernte, laub, frueh, feste, stellen and koerper draw their page drawings (su-de-1-kit.js fig { art }) */
const WAITS = new Set([]);
/** the levels whose page is the same kind of page of the child's own (no closed item) */
const TEMPLATE_LEVELS = { tag: [3], leben: [3], pflege: [3] };

function makeSuDe1Type({ id, slug, mode, exerciseType, i18n, printTitle }) {
  if (!MODES[mode]) throw new Error('su-de-1: unknown mode ' + mode);
  return {
    id, slug, gradeBand: 'G1', assetClass: 'icon-placement', exerciseType,
    themeAxis: { applicable: false },
    onlyLocales: ['de'],
    difficulty: { 1: {}, 2: {}, 3: {} },
    i18n,
    ...(printTitle ? { printTitle } : {}),
    s1Mode: mode,
    s1Waits: WAITS.has(mode),
    // (the Sachunterricht check cards: scripts/assessments builds each unit check from them; the page itself is untouched)
    ...require('./de-checks.js').hooks(id),
    build({ difficulty: lv, locale }, ctx) {
      const L = String(locale || 'en').slice(0, 2);
      if (L !== 'de') throw new Error(`${id}: printed in German only (no ${locale} page; the type teaches a German Sachunterricht lesson)`);
      const level = Number(lv) || 2;
      S.startPage(ctx.seedVariant || ctx.variant || 1);
      const out = MODES[mode](level, ctx.rng, ctx);
      return {
        bodyHtml: `<style>${DK.CSS}${S.CSS}</style><div class="dk-root" data-ws-content data-dk="c3-s1-${mode}" data-c3-level="${level}" style="justify-content:space-between;gap:9px">${out.html}</div>`,
        meta: { mode, level, ...out.meta },
        ...(out.extraPages ? { extraPages: out.extraPages } : {}),
      };
    },
    levelSetWords(meta) { return Object.entries(meta).filter(([k]) => !['mode', 'level', 'slots', 'art'].includes(k)).flatMap(([k, v]) => [].concat(v).map((x) => k + ':' + x)); },
    async verify(page) {
      return [].concat(await page.evaluate(DK.dkVerifyInPage), await page.evaluate(S.K.c3VerifyInPage), await page.evaluate(S.s1VerifyInPage));
    },
  };
}

module.exports = { makeSuDe1Type, MODES, WAITS, TEMPLATE_LEVELS };
