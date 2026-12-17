/**
 * lit-de-c2.js — the factory of Batch DE-LIT-C2 (German Deutsch Klasse 1-3 and Kita/Vorschule themes, Daily Teaching
 * System G5 C3, 2026-12-17): the German pages for the curriculum lines no German page taught (KMK, LehrplanPLUS Bayern,
 * NRW Bildungsgrundsätze and Lehrplan, Sachsen). See
 * C:\Users\rkgen\lcs-stage-d\stage-f\vorschule-de\litc2\DESIGN-LITC2.md for the lines each page serves.
 *   modes  lit-de-c2-k.js (Kita/Vorschule, Klasse 1) · lit-de-c2-2.js (Klasse 2) · lit-de-c2-3.js (Klasse 3)
 *   kit    lit-de-c2-kit.js (on su-de-1-kit.js and lit-de-3c-kit.js, only imported) · drawings lit-de-c2-art.js
 *   words, texts and facts  data/literacy/lit-de-c2-k.js, lit-de-c2-2.js, lit-de-c2-3.js
 * German only (`onlyLocales: ['de']`; another locale refuses); themeless; PDF; three levels; a page for the teacher
 * ("Für die Lehrkraft") with the Lösung of every closed item, the text to read aloud and what counts in every writing or
 * drawing task. Gate: qa/verify-de-lit-c2.js.
 */
'use strict';
const DK = require('./dk-kinder.js');
const KIT = require('./lit-de-c2-kit.js');

const MODES = Object.assign({}, require('./lit-de-c2-k.js').MODES, require('./lit-de-c2-2.js').MODES, require('./lit-de-c2-3.js').MODES);

function makeLitC2Type({ id, slug, mode, band, exerciseType, i18n }) {
  if (!MODES[mode]) throw new Error('lit-de-c2: unknown mode ' + mode);
  return {
    id, slug, gradeBand: band, assetClass: 'icon-placement', exerciseType,
    themeAxis: { applicable: false },
    onlyLocales: ['de'],
    difficulty: { 1: {}, 2: {}, 3: {} },
    i18n,
    lcMode: mode,
    build({ difficulty: lv, locale }, ctx) {
      const L = String(locale || 'en').slice(0, 2);
      if (L !== 'de') throw new Error(`${id}: printed in German only (no ${locale} page; the type teaches a German Deutsch or Kita lesson)`);
      const level = Number(lv) || 2;
      KIT.S.startPage(ctx.seedVariant || ctx.variant || 1);
      KIT.start(level, band, ctx.rng);
      const out = MODES[mode](level, ctx.rng, ctx);
      return {
        bodyHtml: `<style>${DK.CSS}${KIT.CSS}[data-dk^="c3-lc-"]>*{flex-shrink:0}[data-dk^="c3-lc-"]>[data-lc-fill]{flex-shrink:1}</style><div class="dk-root" data-ws-content data-dk="c3-lc-${mode}" data-lc-band="${band}" data-c3-level="${level}" style="justify-content:flex-start;gap:${out.gap || 10}px">${out.html}</div>`,
        meta: { mode, level, tasks: KIT.page().tasks.slice() },
        extraPages: out.extraPages,
      };
    },
    levelSetWords(meta) { return (meta.tasks || []).map((x) => 'task:' + x); },
    async verify(page) {
      return [].concat(await page.evaluate(DK.dkVerifyInPage), await page.evaluate(KIT.K.c3VerifyInPage), await page.evaluate(KIT.lcVerifyInPage));
    },
  };
}

module.exports = { makeLitC2Type, MODES };
