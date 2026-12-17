/**
 * math-de-c2.js — the factory of Batch DE-MATH-C2 (German Mathematik, Vorschule and Klasse 1-3, Daily Teaching System
 * G5 C3, 2026-12-17): the 45 German pages for the curriculum lines no German page taught (KMK, LehrplanPLUS Bayern, NRW,
 * Sachsen) and the three symbol-free Vorschule pages de-math-k-1 … de-math-k-3. See
 * C:\Users\rkgen\lcs-stage-d\stage-f\vorschule-de\mathc2\DESIGN-MATHC2.md for the lines each page serves.
 *   modes  math-de-c2-k.js (Vorschule, Klasse 1) · math-de-c2-2.js (Klasse 2) · math-de-c2-3.js (Klasse 3)
 *   kit    math-de-c2-kit.js (on su-de-1-kit.js and lit-de-3c-kit.js, only imported) · drawings math-de-c2-art.js ·
 *          engines math-de-c2-calc.js
 * German only (`onlyLocales: ['de']`; another locale refuses); themeless; PDF; three levels; a page for the teacher
 * ("Für die Lehrkraft") with the Lösung of every closed item and what counts in every writing or drawing task.
 * Gate: qa/verify-de-math-c2.js.
 */
'use strict';
const DK = require('./dk-kinder.js');
const KIT = require('./math-de-c2-kit.js');

const MODES = Object.assign({}, require('./math-de-c2-k.js').MODES, require('./math-de-c2-2.js').MODES, require('./math-de-c2-3.js').MODES);

function makeMathC2Type({ id, slug, mode, band, exerciseType, i18n }) {
  if (!MODES[mode]) throw new Error('math-de-c2: unknown mode ' + mode);
  return {
    id, slug, gradeBand: band, assetClass: 'icon-placement', exerciseType,
    themeAxis: { applicable: false },
    onlyLocales: ['de'],
    difficulty: { 1: {}, 2: {}, 3: {} },
    i18n,
    mcMode: mode,
    build({ difficulty: lv, locale }, ctx) {
      const L = String(locale || 'en').slice(0, 2);
      if (L !== 'de') throw new Error(`${id}: printed in German only (no ${locale} page; the type teaches a German Mathematik lesson)`);
      const level = Number(lv) || 2;
      KIT.S.startPage(ctx.seedVariant || ctx.variant || 1);
      KIT.start(level, band, ctx.rng);
      const out = MODES[mode](level, ctx.rng, ctx);
      return {
        bodyHtml: `<style>${DK.CSS}${KIT.CSS}[data-dk^="c3-mc-"]>*{flex-shrink:0}</style><div class="dk-root" data-ws-content data-dk="c3-mc-${mode}" data-mc-band="${band}" data-c3-level="${level}" style="justify-content:flex-start;gap:${out.gap || 10}px">${out.html}</div>`,
        meta: { mode, level, tasks: KIT.page().tasks.slice() },
        extraPages: out.extraPages,
      };
    },
    levelSetWords(meta) { return (meta.tasks || []).map((x) => 'task:' + x); },
    async verify(page) {
      return [].concat(await page.evaluate(DK.dkVerifyInPage), await page.evaluate(KIT.K.c3VerifyInPage), await page.evaluate(KIT.mcVerifyInPage));
    },
  };
}

module.exports = { makeMathC2Type, MODES };
