/**
 * kita-de.js — the factory of Batch DE-KITA (German Kita Themen, Daily Teaching System, 2026-12-16): fifteen German Kita
 * pages K-984 … K-998 for the NEEDS rows de-p-1 … de-p-15 of docs/daily-teaching-system/year/YEAR-ADAPT.de.kita-themen.md
 * (the Kita lessons no German page taught). One mode each (kita-de-modes.js); the kit of batch SU-1 (su-de-1-kit.js), the
 * drawings in code kita-de-art.js, every word data/kita/kita-de.js. German only; themeless; PDF; three levels that are
 * three different pages; a page for the adults ("Für die Erwachsenen") with how it goes, the key, the custom and the
 * safety rule follows. Gate: qa/verify-de-kita.js.
 */
'use strict';
const DK = require('./dk-kinder.js');
const S = require('./su-de-1-kit.js');
const { MODES, CSS } = require('./kita-de-modes.js');

function makeKitaDeType({ id, slug, mode, exerciseType, i18n }) {
  if (!MODES[mode]) throw new Error('kita-de: unknown mode ' + mode);
  return {
    id, slug, gradeBand: 'K', assetClass: 'icon-placement', exerciseType,
    themeAxis: { applicable: false },
    onlyLocales: ['de'],
    difficulty: { 1: {}, 2: {}, 3: {} },
    i18n,
    kitaMode: mode,
    build({ difficulty: lv, locale }, ctx) {
      const L = String(locale || 'en').slice(0, 2);
      if (L !== 'de') throw new Error(`${id}: printed in German only (no ${locale} page; the type teaches a German Kita lesson)`);
      const level = Number(lv) || 2;
      S.startPage(ctx.seedVariant || ctx.variant || 1);
      const out = MODES[mode](level, ctx.rng, ctx);
      return {
        bodyHtml: `<style>${DK.CSS}${S.CSS}${CSS}[data-dk^="c3-s1-kita-"]>*{flex-shrink:0}</style><div class="dk-root" data-ws-content data-dk="c3-s1-kita-${mode}" data-c3-level="${level}" style="justify-content:flex-start;gap:10px">${out.html}</div>`,
        meta: { mode, level, ...out.meta },
        ...(out.extraPages ? { extraPages: out.extraPages } : {}),
      };
    },
    levelSetWords(meta) { return Object.entries(meta).filter(([k]) => !['mode', 'level'].includes(k)).flatMap(([k, v]) => [].concat(v).map((x) => k + ':' + x)); },
    async verify(page) {
      return [].concat(await page.evaluate(DK.dkVerifyInPage), await page.evaluate(S.K.c3VerifyInPage), await page.evaluate(S.s1VerifyInPage));
    },
  };
}

module.exports = { makeKitaDeType, MODES };
