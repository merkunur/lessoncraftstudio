/**
 * math-de-c4.js — the factory of Batch DE-MATH-C4 (German Mathematik, Vorschule and Klasse 1-3, Daily Teaching System
 * G5 C4, 2026-12-17): the 34 German pages for the last open curriculum lines of the German registries (NRW
 * Bildungsgrundsätze, LehrplanPLUS Bayern, NRW Lehrplan, Sachsen, KMK), each at the line's own grade. See
 * C:\Users\rkgen\lcs-stage-d\stage-f\vorschule-de\c4\math\DESIGN.md for the lines each page serves.
 *   modes  math-de-c4-k1.js (Vorschule, Klasse 1) · math-de-c4-2.js (Klasse 2) · math-de-c4-3.js (Klasse 3)
 *   kit    math-de-c2-kit.js, drawings math-de-c2-art.js + math-de-c4-art.js, engines math-de-c2-calc.js (the C2 files
 *          are only imported, never edited)
 * German only (`onlyLocales: ['de']`; another locale refuses); themeless; PDF; three levels; a page for the teacher
 * ("Für die Lehrkraft") with the Lösung of every closed item and what counts in every writing or drawing task.
 * The root is data-dk="c3-mc-c4<mode>", so the DE-3c, DK and C2 in-page checks run on these pages unchanged.
 * Gate: qa/verify-de-math-c4.js.
 */
'use strict';
const DK = require('./dk-kinder.js');
const KIT = require('./math-de-c2-kit.js');

const MODES = Object.assign({}, require('./math-de-c4-k1.js').MODES, require('./math-de-c4-2.js').MODES, require('./math-de-c4-3a.js').MODES, require('./math-de-c4-3b.js').MODES);

function makeMathC4Type({ id, slug, mode, band, exerciseType, i18n, skill = null }) {
  if (!MODES[mode]) throw new Error('math-de-c4: unknown mode ' + mode);
  const t = {
    id, slug, gradeBand: band, assetClass: 'icon-placement', exerciseType,
    themeAxis: { applicable: false },
    onlyLocales: ['de'],
    difficulty: { 1: {}, 2: {}, 3: {} },
    i18n,
    mcMode: 'c4' + mode,
    build({ difficulty: lv, locale }, ctx) {
      const L = String(locale || 'en').slice(0, 2);
      if (L !== 'de') throw new Error(`${id}: printed in German only (no ${locale} page; the type teaches a German Mathematik lesson)`);
      const level = Number(lv) || 2;
      KIT.S.startPage(ctx.seedVariant || ctx.variant || 1);
      KIT.start(level, band, ctx.rng);
      const out = MODES[mode](level, ctx.rng, ctx);
      return {
        bodyHtml: `<style>${DK.CSS}${KIT.CSS}[data-dk^="c3-mc-"]>*{flex-shrink:0}</style><div class="dk-root" data-ws-content data-dk="c3-mc-c4${mode}" data-mc-band="${band}" data-c3-level="${level}" style="justify-content:flex-start;gap:${out.gap || 10}px">${out.html}</div>`,
        meta: { mode, level, tasks: KIT.page().tasks.slice() },
        extraPages: out.extraPages,
      };
    },
    levelSetWords(meta) { return (meta.tasks || []).map((x) => 'task:' + x); },
    async verify(page) {
      return [].concat(await page.evaluate(DK.dkVerifyInPage), await page.evaluate(KIT.K.c3VerifyInPage), await page.evaluate(KIT.mcVerifyInPage));
    },
  };
  if (skill) t.skillSentence = { de: skill };
  return t;
}

module.exports = { makeMathC4Type, MODES };
